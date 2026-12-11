import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { processSteps } from "@/lib/content";

export const metadata: Metadata = { title: "Our Process", description: "Discover how Upshutter moves from business understanding to implementation and continuous improvement.", alternates: { canonical: "/process" } };

export default function ProcessPage() {
  return <><PageHero eyebrow="Our process" title={<>Thoughtful by design. <span>Useful in practice.</span></>} intro="A clear process helps us understand your context, make informed decisions, and deliver solutions that can evolve with your business." /><section className="catalog-section"><div className="container"><div className="process-list">{processSteps.map((step, index) => <Reveal key={step.number} delay={index * .035}><article className="process-step"><div className="process-step__top"><span>{step.number}</span><span aria-hidden="true" /></div><h2>{step.name}</h2><p>{step.description}</p></article></Reveal>)}</div><div className="service-cta" style={{ marginTop: 45 }}><p>Each engagement is shaped around your goals, scale, and operating context. We can start with one step or work across the full journey.</p><Link className="button button--dark" href="/contact">Talk through your project <ArrowUpRight size={16} /></Link></div></div></section></>;
}