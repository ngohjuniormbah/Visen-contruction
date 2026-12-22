import { hasStorage } from "@/lib/store";
import Link from "next/link";
import { company } from "@/lib/company";
import BookingForm from "./BookingForm";
import { ArrowUpRight, Clock3, MapPin } from "lucide-react";
export default function Consultation({
  compact = false,
  scope,
}: {
  compact?: boolean;
  scope?: string;
}) {
  return (
    <section className="consultation" id="consultation">
      <div className="journal-wrap">
        {compact && (
          <div className="consult-intro">
            <div>
              <p className="eyeline">Contact &amp; scheduling</p>
              <h2 className="editorial-title">
                Plan your project
                <br />
                with Visen.
              </h2>
            </div>
            <p>
              Meet with a senior estimator for a 45-minute review of your site,
              construction scope, and next steps.
            </p>
          </div>
        )}
        <div className="consult-grid">
          <aside className="office">
            <img
              src={
                compact
                  ? "/images/visen-apartment-court.webp"
                  : "/images/visen-street-elevation.webp"
              }
              alt={
                compact
                  ? "Apartment building with illuminated balconies and a palm-lined lawn"
                  : "Street-side view of the concrete frame and masonry facade"
              }
              loading="lazy"
            />
            <div className="office-info">
              <h2>Portland estimating desk</h2>
              <a href={"tel:" + company.phone}>
                {company.phone} <ArrowUpRight size={18} />
              </a>
              <a href={"mailto:" + company.email}>
                {company.email} <ArrowUpRight size={18} />
              </a>
              <address>
                <MapPin size={17} />
                440 NW Industrial Way, Suite 300
                <br />
                Portland, OR 97209
              </address>
              <p>
                <Clock3 size={17} />
                Mon–Fri · 07:30–17:30 Pacific
              </p>
            </div>
            <Link className="mx-6 mb-6 inline-block underline" href="/contact">
              Company contacts →
            </Link>
          </aside>
          <div className="booking-sheet">
            <h2>
              {compact ? "Request a consultation" : "Book a consultation"}
            </h2>
            {hasStorage() ? (
              <BookingForm compact={compact} initialScope={scope} />
            ) : (
              <p>
                Call{" "}
                <a className="underline" href={"tel:" + company.phone}>
                  {company.phone}
                </a>{" "}
                to arrange your consultation.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
