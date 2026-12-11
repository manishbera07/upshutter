import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";

export function SectionHeading({ eyebrow, title, titleAccent, description, href, linkText }: { eyebrow: string; title: string; titleAccent: string; description: string; href?: string; linkText?: string }) {
  return <div className="section-heading"><Reveal><div className="section-heading__copy"><p className="eyebrow"><span className="eyebrow__line" />{eyebrow}</p><h2>{title}<span>{titleAccent}</span></h2><p className="section-heading__description">{description}</p></div></Reveal>{href && linkText && <Link className="text-link" href={href}>{linkText}<ArrowRight size={15} /></Link>}</div>;
}