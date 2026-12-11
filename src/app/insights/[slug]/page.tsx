import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import { articleBody, insights } from "@/lib/content";

export function generateStaticParams() { return insights.map((article) => ({ slug: article.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = insights.find((item) => item.slug === slug);
  return article ? { title: article.title, description: article.excerpt, alternates: { canonical: `/insights/${slug}` } } : {};
}

export default function InsightArticle({ params }: { params: Promise<{ slug: string }> }) {
  return <Suspense fallback={<div className="route-loading" role="status">Loading article</div>}><InsightContent params={params} /></Suspense>;
}

async function InsightContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = insights.find((item) => item.slug === slug);
  if (!article) notFound();
  return <article className="container article"><p className="eyebrow"><span className="eyebrow__line" />{article.category}</p><div className="article__meta"><span>Demo editorial content</span><span>{article.readTime}</span></div><h1>{article.title}</h1><p className="article__summary">{article.excerpt}</p><p className="demo-notice">Demo content for layout demonstration. Review and approve before publication.</p><div className="article__body prose-content">{articleBody.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div><p style={{ marginTop: 32 }}><Link className="text-link" href="/insights"><ArrowLeft size={15} />Back to insights</Link></p></article>;
}