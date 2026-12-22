import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import Motion from "@/components/Motion";
export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col">
      <a className="skip" href="#content">
        Skip to content
      </a>
      <SiteHeader />
      <div id="content" className="flex-1">
        {children}
      </div>
      <Motion />
      <footer className="border-t border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-mono text-mono-md">
            © 2026 Visen Construction LLC · CC-904821
          </p>
          <nav
            aria-label="Footer"
            className="flex flex-wrap justify-center gap-5 font-label text-label-lg"
          >
            <Link href="/services">Services</Link>
            <Link href="/our-projects">Our Projects</Link>
            <Link href="/about">Company</Link>
            <Link href="/gallery">Gallery</Link>
            <Link href="/reviews">Reviews</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/contact-book">Book a consultation</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
