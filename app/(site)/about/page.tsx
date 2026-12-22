import PageHero from "@/components/PageHero";
import { company, metrics } from "@/lib/company";
import Link from "next/link";
export const metadata = { title: "Company & Leadership" };
export default function About() {
  return (
    <main className="service-page">
      <PageHero
        label="Company profile"
        title="Visen Construction."
        description="We deliver general contracting, structural concrete and steel, and integrated design-build services."
        image="visen-site-overview"
        alt="Blockwork walls and timber supports on a Visen construction site"
        target="leadership"
        action="Meet our leadership"
      />
      <section className="journal-wrap profile-spread" id="leadership">
        <div>
          <p className="eyeline">Leadership</p>
          <h2 className="editorial-title">{company.ceo}</h2>
          <p className="mt-4 text-xl">Chief Executive Officer</p>
        </div>
        <div className="cap-body">
          <h3>Company enquiries</h3>
          <p>
            For project proposals, partnerships, and general enquiries, contact
            Visen Construction.
          </p>
          <a href={"tel:" + company.phone}>{company.phone}</a>
        </div>
      </section>
      <section className="journal-dark">
        <div className="journal-wrap">
          <h2 className="editorial-title">Project delivery in figures</h2>
          <dl className="company-metrics">
            {metrics.map(([value, label]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <Link href="/our-projects" className="section-link">
            Explore our projects →
          </Link>
        </div>
      </section>
    </main>
  );
}
