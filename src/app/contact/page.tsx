import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/PageHero";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = { title: "Contact", description: "Tell Upshutter about your business needs and digital transformation project.", alternates: { canonical: "/contact" } };

export default function ContactPage() {
  const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL;
  const contactPhone = process.env.NEXT_PUBLIC_CONTACT_PHONE;
  const whatsapp = process.env.NEXT_PUBLIC_CONTACT_WHATSAPP;
  const address = process.env.NEXT_PUBLIC_BUSINESS_ADDRESS;

  return <><PageHero eyebrow="Contact" title={<>Let&apos;s make your next move <span>count.</span></>} intro="Tell us what you are working toward. We will use the details to understand your needs and determine a useful next step." /><section className="container contact-layout"><aside className="contact-aside"><p className="eyebrow"><span className="eyebrow__line" />Get in touch</p><h2>A good conversation starts with context.</h2><p>Share what is changing in your business, what you would like to improve, or where you are exploring new possibilities.</p>{contactEmail && <div className="contact-detail"><span className="contact-detail__label">Email</span><a href={`mailto:${contactEmail}`}>{contactEmail}</a></div>}{contactPhone && <div className="contact-detail"><span className="contact-detail__label">Phone</span><a href={`tel:${contactPhone}`}>{contactPhone}</a></div>}{whatsapp && <div className="contact-detail"><span className="contact-detail__label">WhatsApp</span><a href={`https://wa.me/${whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noreferrer">Message our team</a></div>}{address && <div className="contact-detail"><span className="contact-detail__label">Business address</span><p>{address}</p></div>}<div className="contact-detail"><span className="contact-detail__label">What happens next</span><p>We review your enquiry and follow up using your preferred contact method.</p></div></aside><Suspense fallback={<div aria-label="Loading enquiry form" className="contact-form" />}><ContactForm /></Suspense></section></>;
}