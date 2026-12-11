import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { services } from "@/lib/content";

export function generateStaticParams() { return services.map((service) => ({ slug: service.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  return service ? { title: service.title, description: service.short, alternates: { canonical: `/services/${slug}` } } : {};
}

export default function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  return <Suspense fallback={<div className="route-loading" role="status">Loading service</div>}><ServiceDetailContent params={params} /></Suspense>;
}

async function ServiceDetailContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();
  return <><PageHero eyebrow={service.category} title={<>{service.title.split(" & ")[0]} <span>{service.title.includes(" & ") ? `& ${service.title.split(" & ").slice(1).join(" & ")}` : ""}</span></>} intro={service.short} /><section className="service-detail"><div className="container"><div className="service-detail__top"><h2>Make this capability work for your business.</h2><p>{service.overview}</p></div><div className="service-detail__columns"><div><h3>Problems we help solve</h3><ul>{service.problems.map((item) => <li key={item}><Check size={14} />{item}</li>)}</ul></div><div><h3>What we can deliver</h3><ul>{service.deliverables.map((item) => <li key={item}><Check size={14} />{item}</li>)}</ul></div><div><h3>Who it is for</h3><ul>{service.audiences.map((item) => <li key={item}><Check size={14} />{item}</li>)}</ul></div></div><div className="service-cta"><p>Have a challenge connected to {service.title.toLowerCase()}? Let&apos;s understand the context and identify a useful next step.</p><Link className="button button--dark" href={`/contact?service=${service.slug}`}>Enquire about this service <ArrowUpRight size={16} /></Link></div><p style={{ marginTop: 25 }}><Link className="text-link" href="/services"><ArrowLeft size={15} />All services</Link></p></div></section></>;
}