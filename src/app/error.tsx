"use client";

import { useEffect } from "react";
import Link from "next/link";
import { RotateCcw } from "lucide-react";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => { console.error(error); }, [error]);
  return <section className="not-found"><div className="not-found__inner"><span className="not-found__code">SOMETHING WENT WRONG</span><h1>This page is unavailable.</h1><p>Try loading this page again, or return to the homepage.</p><div className="error-actions"><button className="button button--dark" onClick={reset} type="button"><RotateCcw size={15} />Try again</button><Link className="text-link" href="/">Back to home</Link></div></div></section>;
}