import type { ReactNode } from "react";

export function PageHero({ eyebrow, title, intro }: { eyebrow: string; title: ReactNode; intro: string }) {
  return <section className="page-hero"><div className="container page-hero__inner"><p className="eyebrow eyebrow--light"><span className="eyebrow__line" />{eyebrow}</p><h1>{title}</h1><p className="page-hero__intro">{intro}</p></div></section>;
}