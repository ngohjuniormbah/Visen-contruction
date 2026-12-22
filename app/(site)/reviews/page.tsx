import PageHero from "@/components/PageHero";
import { reviews } from "@/lib/editorial";
import Link from "next/link";
export const metadata = { title: "Client Reviews" };
export default function ReviewsPage() {
  return (
    <main className="service-page">
      <PageHero
        label="Client reviews"
        title="The client perspective."
        description="Clients describe the decisions, communication, and construction work behind their projects."
        image="visen-street-elevation"
        alt="Street view of a building under construction with projecting balconies"
        target="client-reviews"
        action="Read client reviews"
      />
      <section id="client-reviews" className="journal-wrap">
        <h2 className="editorial-title">In their words</h2>
        {reviews.map(([name, org, quote]) => (
          <figure key={name} className="review-record">
            <figcaption>
              <strong>{name}</strong>
              <div className="eyeline">{org}</div>
            </figcaption>
            <blockquote>“{quote}”</blockquote>
          </figure>
        ))}
        <Link className="section-link" href="/our-projects">
          Explore the portfolio →
        </Link>
      </section>
    </main>
  );
}
