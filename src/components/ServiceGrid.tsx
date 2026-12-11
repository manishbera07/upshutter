import Link from "next/link";
import { ArrowUpRight, BarChart3, BrainCircuit, Cloud, Compass, Cpu, Globe2, Landmark, Map, Megaphone, PanelsTopLeft, PenTool, ShieldCheck, ShoppingBag, Smartphone, Truck, UsersRound, Workflow } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { Service } from "@/lib/content";
import { Reveal } from "@/components/Reveal";

const icons: Record<string, LucideIcon> = {
  globe: Globe2, megaphone: Megaphone, "pen-tool": PenTool, "brain-circuit": BrainCircuit,
  "chart-no-axes-combined": BarChart3, "panels-top-left": PanelsTopLeft, truck: Truck,
  smartphone: Smartphone, cloud: Cloud, "shield-check": ShieldCheck, workflow: Workflow,
  "shopping-bag": ShoppingBag, compass: Compass, cpu: Cpu, "users-round": UsersRound,
  landmark: Landmark, map: Map,
};

export function ServiceGrid({ items }: { items: Service[] }) {
  return <div className="service-grid">{items.map((service, index) => {
    const Icon = icons[service.icon] ?? Globe2;
    return <Reveal key={service.slug} delay={index % 4 * 0.035}><Link className="service-card" href={`/services/${service.slug}`}><span className="service-card__icon"><Icon size={18} strokeWidth={1.6} /></span><ArrowUpRight className="service-card__arrow" size={17} /><h3>{service.title}</h3><p>{service.short}</p></Link></Reveal>;
  })}</div>;
}