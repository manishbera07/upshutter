import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, MoveUpRight } from "lucide-react";
import { BusinessWorkflow } from "@/components/BusinessWorkflow";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceGrid } from "@/components/ServiceGrid";
import { industries, processSteps, services } from "@/lib/content";

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Upshutter",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  description: "Digital transformation, technology, marketing, and business solutions.",
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
      <section className="hero" aria-labelledby="hero-title"><div className="hero__glow" aria-hidden="true" /><div className="container hero__layout">
        <div className="hero__copy"><p className="eyebrow eyebrow--light"><span className="eyebrow__line" />Your partner in digital transformation</p><h1 id="hero-title">Transforming businesses through <span>technology &amp; innovation.</span></h1><p className="hero__intro">We bring technology, AI, data, marketing, and business strategy together to help organizations work smarter and grow with purpose.</p><div className="hero__actions"><Link className="button button--primary" href="/contact">Let&apos;s discuss your project <ArrowUpRight size={17} /></Link><Link className="button button--text-light" href="/services">Explore our services <ArrowRight size={16} /></Link></div><div className="hero__proof"><span className="hero__proof-rule" />One partner. Connected capabilities. Progress with purpose.</div></div>
        <BusinessWorkflow />
        <a className="hero__scroll" href="#capabilities"><span>Scroll to explore</span><ArrowDown size={14} /></a>
      </div></section>

      <section className="intro-band" id="capabilities"><div className="container intro-band__layout"><Reveal><p className="eyebrow"><span className="eyebrow__line" />A connected view of your business</p></Reveal><Reveal delay={0.08}><h2>Make your next move <span>make sense.</span></h2></Reveal><Reveal delay={0.16}><p className="intro-band__body">Progress rarely comes from one tool alone. We connect the systems, experiences, and decisions that move your business forward, then help you put them to work.</p></Reveal><Reveal delay={0.22}><ul className="check-list">{["Digital platforms built around your business", "Data and AI that support better decisions", "Connected operations, teams, and customers", "Marketing that makes your value easier to find"].map((item) => <li key={item}><Check size={16} />{item}</li>)}</ul></Reveal></div></section>

      <section className="section section--white"><div className="container"><SectionHeading eyebrow="What we do" title="The right expertise, " titleAccent="working together." description="From a focused digital project to a connected transformation, bring the capabilities you need into one clear plan." href="/services" linkText="View all services" /><ServiceGrid items={services.slice(0, 8)} /></div></section>

      <section className="section section--ink"><div className="container why-section__layout"><div className="why-section__lead"><Reveal><p className="eyebrow eyebrow--light"><span className="eyebrow__line" />Why Upshutter</p></Reveal><Reveal delay={0.08}><h2>A partner for the <span>whole picture.</span></h2></Reveal><Reveal delay={0.16}><p>Good transformation connects business priorities to technology choices. We help you see the whole picture, make deliberate decisions, and move from strategy into practical delivery.</p></Reveal><Reveal delay={0.22}><Link className="text-link text-link--light" href="/about">Get to know us <ArrowUpRight size={16} /></Link></Reveal></div><div className="principles-list">{[["01", "Business first", "We start with the people, goals, and realities behind the brief."], ["02", "Built to connect", "We consider how new capabilities fit with your existing ecosystem."], ["03", "Clear by design", "We make complex choices understandable and actionable."], ["04", "Progress that lasts", "We plan for adoption, support, and continuous improvement."]].map(([number, title, copy], index) => <Reveal key={number} delay={index * 0.06}><article className="principle"><span className="principle__number">{number}</span><div><h3>{title}</h3><p>{copy}</p></div><MoveUpRight size={17} aria-hidden="true" /></article></Reveal>)}</div></div></section>

      <section className="section section--mist"><div className="container"><SectionHeading eyebrow="Who we work with" title="Built around your " titleAccent="industry." description="Every sector has its own pressures and possibilities. We shape technology around the work your business actually does." href="/industries" linkText="Explore industries" /><div className="industry-strip">{industries.map((industry, index) => <Link className="industry-strip__item" href={`/industries#${industry.slug}`} key={industry.slug}><span className="industry-strip__index">{String(index + 1).padStart(2, "0")}</span><span>{industry.name}</span><ArrowUpRight size={15} /></Link>)}</div></div></section>

      <section className="section section--white"><div className="container"><SectionHeading eyebrow="How we work" title="A clear path from idea " titleAccent="to impact." description="A considered process makes room for discovery, informed decisions, and useful outcomes at every stage." href="/process" linkText="See our process" /><div className="process-preview">{processSteps.map((step) => <Reveal key={step.number}><article className="process-preview__step"><span>{step.number}</span><h3>{step.name}</h3><p>{step.description}</p></article></Reveal>)}</div></div></section>

      <section className="section section--mist"><div className="container"><SectionHeading eyebrow="Featured solutions" title="Start with the change " titleAccent="you want to make." description="Explore a few connected solution pathways. Each can be shaped to fit your business, systems, and priorities." href="/services" linkText="Explore all capabilities" /><div className="solution-grid">{[["01", "Connected commerce", "Bring storefront experience, customer data, and order operations into a considered digital commerce plan.", "/services/ecommerce-solutions", "E-commerce · CRM · Analytics"], ["02", "Operational intelligence", "Connect operational information and business reporting to give teams a clearer view of their work.", "/services/data-analytics-business-intelligence", "Data · BI · Integration"], ["03", "Practical automation", "Find repeatable workflows where automation can reduce unnecessary manual handoffs and effort.", "/services/business-automation", "Workflow · AI · Enablement"]].map(([number, title, copy, href, tags]) => <Reveal key={number}><article className="solution-item"><span className="solution-item__number">{number}</span><h3>{title}</h3><p>{copy}</p><span className="solution-item__tags">{tags}</span><Link className="text-link" href={href}>Explore solution <ArrowUpRight size={15} /></Link></article></Reveal>)}</div></div></section>

      <section className="feature-band"><div className="container feature-band__layout"><div><p className="eyebrow eyebrow--light"><span className="eyebrow__line" />Connected solutions</p><h2>Technology should make the <span>complex feel clear.</span></h2></div><div><p>Bring your platforms, data, and workflows into better alignment. We help you identify the right next step, from a sharper digital experience to a more connected operating model.</p><Link className="button button--outline-light" href="/services">Explore our capabilities <ArrowUpRight size={16} /></Link></div></div></section>

      <section className="contact-banner"><div className="container contact-banner__layout"><div><p className="eyebrow"><span className="eyebrow__line" />Start a conversation</p><h2>Where could your business <span>go from here?</span></h2></div><Link className="button button--dark" href="/contact">Let&apos;s talk <ArrowUpRight size={17} /></Link></div></section>
    </>
  );
}
