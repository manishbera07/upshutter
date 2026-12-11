import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { industries } from "@/lib/content";

export const metadata: Metadata = { title: "Industries", description: "Digital opportunities shaped around the needs of different industries.", alternates: { canonical: "/industries" } };

export default function IndustriesPage() {
  return <><PageHero eyebrow="Industries" title={<>Digital opportunity, <span>in your context.</span></>} intro="Understand the systems, people, and operating realities of your sector, then shape technology around the work that matters." /><section className="catalog-section"><div className="container"><div className="industry-grid">{industries.map((industry, index) => <article className="industry-card" id={industry.slug} key={industry.slug}><span className="industry-card__index">{String(index + 1).padStart(2, "0")}</span><h2>{industry.name}</h2><p>{industry.description}</p><div className="industry-card__tags">{industry.opportunities.map((item) => <span key={item}>{item}</span>)}</div></article>)}</div></div></section></>;
}