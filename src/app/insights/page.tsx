import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { insights } from "@/lib/content";

export const metadata: Metadata = { title: "Insights", description: "Perspectives on AI, business technology, digital marketing, automation, and analytics.", alternates: { canonical: "/insights" } };

export default function InsightsPage() {
  return <><PageHero eyebrow="Insights" title={<>Ideas for a more <span>connected business.</span></>} intro="Perspectives on technology, data, and the decisions shaping modern organizations." /><section className="catalog-section"><div className="container"><p className="demo-notice">Demo editorial content: these sample articles are layout examples and must be reviewed and approved before publication.</p><div className="insights-grid">{insights.map((article) => <article className="insight-card" key={article.slug}><div className="insight-card__visual" aria-hidden="true"><span>{article.category}</span></div><div className="insight-card__body"><div className="insight-card__meta"><span>{article.date}</span><span>{article.readTime}</span></div><h2>{article.title}</h2><p>{article.excerpt}</p><Link className="insight-card__link" href={`/insights/${article.slug}`}>Read demo article <ArrowUpRight size={14} /></Link></div></article>)}</div></div></section></>;
}