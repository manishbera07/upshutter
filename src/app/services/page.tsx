import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ServiceGrid } from "@/components/ServiceGrid";
import { services } from "@/lib/content";

export const metadata: Metadata = { title: "Services", description: "Explore Upshutter's digital, technology, marketing, data, and business transformation services.", alternates: { canonical: "/services" } };

const groups = [...new Set(services.map((service) => service.category))];

export default function ServicesPage() {
  return <><PageHero eyebrow="Our services" title={<>Connected capabilities. <span>Practical progress.</span></>} intro="Bring the right expertise together around your business priorities, from a focused project to a connected transformation." /><section className="catalog-section"><div className="container">{groups.map((group) => {
    const items = services.filter((service) => service.category === group);
    return <section className="catalog-group" key={group}><h2 className="catalog-group__title">{group}<span>{String(items.length).padStart(2, "0")} capabilities</span></h2><ServiceGrid items={items} /></section>;
  })}<div className="service-cta" style={{ marginTop: 58 }}><p>Not sure where to begin? Tell us what you are trying to change and we can explore a useful next step together.</p><Link className="button button--dark" href="/contact">Discuss your needs <ArrowUpRight size={16} /></Link></div></div></section></>;
}