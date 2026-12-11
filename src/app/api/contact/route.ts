import { NextResponse } from "next/server";
import { services } from "@/lib/content";

type ContactPayload = {
  fullName?: unknown;
  businessEmail?: unknown;
  phone?: unknown;
  company?: unknown;
  industry?: unknown;
  services?: unknown;
  budget?: unknown;
  description?: unknown;
  contactMethod?: unknown;
  consent?: unknown;
  website?: unknown;
};

const text = (value: unknown) => typeof value === "string" ? value.trim() : "";
const escapeHtml = (value: string) => value.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" })[char] ?? char);
const allowedServices = new Set(services.map((service) => service.title));
const allowedIndustries = new Set(["Manufacturing", "Retail", "Education", "Healthcare", "Agriculture", "Logistics", "Real Estate", "Hospitality", "Startups", "Professional Services"]);

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > 20_000) return NextResponse.json({ message: "The enquiry is too large to submit." }, { status: 413 });

  const origin = request.headers.get("origin");
  const requestHost = request.headers.get("host");
  if (origin && requestHost) {
    try {
      if (new URL(origin).host !== requestHost) return NextResponse.json({ message: "This request could not be verified." }, { status: 403 });
    } catch {
      return NextResponse.json({ message: "This request could not be verified." }, { status: 403 });
    }
  }

  let payload: ContactPayload;
  try { payload = await request.json() as ContactPayload; } catch { return NextResponse.json({ message: "Please submit a valid enquiry." }, { status: 400 }); }

  if (text(payload.website)) return NextResponse.json({ message: "Your enquiry has been sent." });

  const fullName = text(payload.fullName);
  const businessEmail = text(payload.businessEmail);
  const phone = text(payload.phone);
  const company = text(payload.company);
  const industry = text(payload.industry);
  const budget = text(payload.budget);
  const description = text(payload.description);
  const contactMethod = text(payload.contactMethod);
  const selectedServices = Array.isArray(payload.services) ? payload.services.map(text) : [];

  if (fullName.length < 2 || fullName.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(businessEmail) || businessEmail.length > 254 || !/^(?:\+|00)[1-9][0-9\s().-]{6,30}$/.test(phone) || company.length < 2 || company.length > 160 || !allowedIndustries.has(industry) || selectedServices.length === 0 || selectedServices.length > services.length || selectedServices.some((item) => !allowedServices.has(item)) || budget.length > 100 || description.length < 20 || description.length > 5000 || !["Email", "Phone", "WhatsApp"].includes(contactMethod) || payload.consent !== true) {
    return NextResponse.json({ message: "Please check the required fields and try again." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from) return NextResponse.json({ message: "Enquiry delivery is not configured yet. Please contact the site owner to complete the email setup." }, { status: 503 });

  const fields = [
    ["Name", fullName], ["Business email", businessEmail], ["Phone", phone], ["Company", company],
    ["Industry", industry], ["Services", selectedServices.join(", ")], ["Estimated budget", budget || "Not provided"],
    ["Preferred contact method", contactMethod], ["Project description", description],
  ] as const;
  const plainText = fields.map(([label, value]) => `${label}:\n${value}`).join("\n\n");
  const html = fields.map(([label, value]) => `<p><strong>${escapeHtml(label)}</strong><br>${escapeHtml(value).replace(/\n/g, "<br>")}</p>`).join("");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [to], reply_to: businessEmail, subject: `New Upshutter enquiry from ${fullName}`, text: plainText, html }),
    });
    if (!response.ok) return NextResponse.json({ message: "We could not deliver your enquiry right now. Please try again later." }, { status: 502 });
    return NextResponse.json({ message: "Thank you. Your enquiry has been sent, and we will follow up using your preferred contact method." });
  } catch {
    return NextResponse.json({ message: "We could not connect to the email service. Please try again later." }, { status: 502 });
  }
}