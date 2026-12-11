"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { industries, services } from "@/lib/content";

type SubmissionState = { kind: "success" | "error"; message: string } | null;

export function ContactForm() {
  const [status, setStatus] = useState<SubmissionState>(null);
  const [submitting, setSubmitting] = useState(false);
  const searchParams = useSearchParams();
  const preselected = services.find((service) => service.slug === searchParams.get("service"))?.title;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus(null);
    setSubmitting(true);
    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = {
      fullName: data.get("fullName"),
      businessEmail: data.get("businessEmail"),
      phone: data.get("phone"),
      company: data.get("company"),
      industry: data.get("industry"),
      services: data.getAll("services"),
      budget: data.get("budget"),
      description: data.get("description"),
      contactMethod: data.get("contactMethod"),
      consent: data.get("consent") === "on",
      website: data.get("website"),
    };

    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const result = await response.json() as { message?: string };
      if (!response.ok) throw new Error(result.message || "We could not send your enquiry. Please try again.");
      form.reset();
      setStatus({ kind: "success", message: result.message || "Your enquiry has been sent." });
    } catch (error) {
      setStatus({ kind: "error", message: error instanceof Error ? error.message : "We could not send your enquiry. Please try again." });
    } finally {
      setSubmitting(false);
    }
  }

  return <form className="contact-form" onSubmit={submit}>
    <div className="honeypot" aria-hidden="true"><label htmlFor="website">Leave this field empty</label><input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" /></div>
    <div className="form-field"><label htmlFor="fullName">Full name *</label><input id="fullName" name="fullName" autoComplete="name" required maxLength={120} /></div>
    <div className="form-field"><label htmlFor="businessEmail">Business email *</label><input id="businessEmail" name="businessEmail" type="email" autoComplete="email" required maxLength={254} /></div>
    <div className="form-field"><label htmlFor="phone">Phone number with country code *</label><input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="+1 555 000 0000" pattern="(?:\+|00)[1-9][0-9\s().-]{6,30}" title="Include a country code, for example +1 555 123 4567." required maxLength={32} /></div>
    <div className="form-field"><label htmlFor="company">Company / organization *</label><input id="company" name="company" autoComplete="organization" required maxLength={160} /></div>
    <div className="form-field"><label htmlFor="industry">Industry *</label><select id="industry" name="industry" required defaultValue=""><option value="" disabled>Select your industry</option>{industries.map((industry) => <option value={industry.name} key={industry.slug}>{industry.name}</option>)}</select></div>
    <div className="form-field"><label htmlFor="budget">Estimated budget <span>(optional)</span></label><input id="budget" name="budget" maxLength={100} placeholder="Range and currency, if known" /></div>
    <fieldset className="form-field form-field--full"><legend>Service required * <span>(select all that apply)</span></legend><div className="service-options">{services.map((service) => <label className="service-option" key={service.slug}><input type="checkbox" name="services" value={service.title} defaultChecked={service.title === preselected} />{service.title}</label>)}</div></fieldset>
    <div className="form-field form-field--full"><label htmlFor="description">Project description *</label><textarea id="description" name="description" required minLength={20} maxLength={5000} placeholder="What would you like to change, improve, or explore?" /></div>
    <fieldset className="form-field form-field--full"><legend>Preferred contact method *</legend><div className="radio-row"><label><input type="radio" name="contactMethod" value="Email" defaultChecked />Email</label><label><input type="radio" name="contactMethod" value="Phone" />Phone</label><label><input type="radio" name="contactMethod" value="WhatsApp" />WhatsApp</label></div></fieldset>
    <label className="consent-row form-field--full"><input type="checkbox" name="consent" required /><span>I agree that Upshutter may use this information to respond to my enquiry. See the <Link href="/privacy">Privacy Policy</Link>. *</span></label>
    {status && <p className={`form-status form-status--${status.kind}`} role={status.kind === "error" ? "alert" : "status"} aria-live="polite">{status.message}</p>}
    <button className="button button--primary form-submit" type="submit" disabled={submitting}>{submitting ? "Sending..." : "Send enquiry"}<ArrowUpRight size={16} /></button>
  </form>;
}