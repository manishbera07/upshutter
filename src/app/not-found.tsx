import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return <section className="not-found"><div className="not-found__inner"><span className="not-found__code">404 / PAGE NOT FOUND</span><h1>This page moved on.</h1><p>The page you are looking for may have moved or is no longer available.</p><Link className="button button--dark" href="/"><ArrowLeft size={16} />Back to home</Link></div></section>;
}