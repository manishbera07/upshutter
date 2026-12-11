import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const copyrightYear = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer__main">
          <div className="footer__brand">
            <Link className="brand" href="/" aria-label="Upshutter home"><span className="brand__plate"><Image className="brand__image" src="/upshutter_white_transparent.png" alt="" width={2064} height={371} /></span></Link>
            <p>Your partner in digital transformation, technology, and business growth.</p>
          </div>
          <div className="footer__column"><h2>Explore</h2><Link href="/about">About Upshutter</Link><Link href="/services">Our services</Link><Link href="/industries">Industries</Link><Link href="/process">Our process</Link></div>
          <div className="footer__column"><h2>Discover</h2><Link href="/insights">Insights</Link><Link href="/contact">Contact</Link><Link href="/privacy">Privacy policy</Link><Link href="/terms">Terms of use</Link></div>
          <div className="footer__column"><h2>Start a conversation</h2><p>Tell us what you&apos;re working toward.</p><Link href="/contact">Share your project <ArrowUpRight size={13} /></Link></div>
        </div>
        <div className="footer__bottom"><span>© {copyrightYear} Upshutter. All rights reserved.</span><div className="footer__legal"><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></div></div>
      </div>
    </footer>
  );
}