import PageHero from "@/components/PageHero";
import { company } from "@/lib/company";
import Link from "next/link";
export const metadata = { title: "Contact" };
export default function Contact() {
  return (
    <main className="service-page">
      <PageHero
        label="Company contacts"
        title="Contact Visen."
        description="Speak with our team about a build, request a proposal, or arrange a consultation."
        image="visen-site-overview"
        alt="Site overview of concrete and blockwork construction"
        target="enquiries"
        action="Get in touch"
      />
      <section id="enquiries" className="journal-wrap profile-spread">
        <div>
          <p className="eyeline">General &amp; project enquiries</p>
          <h2 className="editorial-title">Contact details</h2>
          <div className="contact-lines">
            <a href={"tel:" + company.phone}>{company.phone}</a>
            <a href={"mailto:" + company.email}>{company.email}</a>
          </div>
        </div>
        <div className="cap-body">
          <span className="eyeline">Company leadership</span>
          <h3>{company.ceo}</h3>
          <p>Chief Executive Officer</p>
          <Link href="/about">View company profile →</Link>
        </div>
      </section>
      <section className="journal-dark">
        <div className="journal-wrap">
          <h2 className="editorial-title">Discuss your project</h2>
          <p className="mt-5">
            Request a 45-minute review of your site, scope, and proposed
            schedule.
          </p>
          <Link className="hero-link" href="/contact-book">
            Book a consultation →
          </Link>
        </div>
      </section>
    </main>
  );
}
