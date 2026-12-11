import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = { title: "About", description: "Learn about Upshutter's approach to digital transformation and business technology.", alternates: { canonical: "/about" } };

const values = [
  ["01", "Curiosity", "We listen carefully and ask the questions that reveal what matters."],
  ["02", "Clarity", "We make complex decisions easier to understand and act on."],
  ["03", "Responsibility", "We consider people, privacy, security, and long-term impact."],
  ["04", "Partnership", "We work openly with your teams, capabilities, and context."],
];

export default function AboutPage() {
  return <>
    <section className="page-hero"><div className="container page-hero__inner"><p className="eyebrow eyebrow--light"><span className="eyebrow__line" />About Upshutter</p><h1>Digital progress, <span>with people at the center.</span></h1><p className="page-hero__intro">We help organizations become more digitally capable by connecting business thinking with thoughtful technology and practical delivery.</p></div></section>
    <section className="prose-section"><div className="container prose-grid"><aside className="prose-aside"><p className="eyebrow"><span className="eyebrow__line" />Who we are</p><h2>A partner for the work ahead.</h2></aside><div className="prose-content"><h2>Our vision</h2><p>We believe organizations can use technology to create more useful services, clearer decisions, and more connected ways of working. Our vision is a business world where digital capability is practical, inclusive, and shaped around real needs.</p><h2>Our mission</h2><p>Upshutter brings business strategy, technology, data, and digital experience together. We work with businesses, startups, SMEs, and enterprises to understand the challenge, choose a considered path, and deliver solutions their teams can use.</p><h2>Our approach</h2><p>Every engagement begins with context. We seek to understand your goals and constraints before recommending a path. We favor clear communication, deliberate choices, and delivery that accounts for integration, adoption, and ongoing improvement.</p><p>Our work spans digital platforms, marketing, enterprise systems, analytics, AI, operations, and emerging technology. The right combination depends on your situation, not a standard package.</p><div className="values-grid">{values.map(([number, title, copy]) => <Reveal key={number}><article className="value-item"><span>{number}</span><h3>{title}</h3><p>{copy}</p></article></Reveal>)}</div><h2>Our commitment</h2><p>We aim to be a thoughtful, dependable partner: honest about tradeoffs, attentive to the details that shape a solution, and focused on building digital capability that serves your organization.</p><Link className="button button--dark" href="/contact">Start a conversation <ArrowUpRight size={16} /></Link></div></div></section>
  </>;
}