export const dynamic = "force-dynamic";
import PageHero from "@/components/PageHero";
import Consultation from "@/components/Consultation";
export const metadata = { title: "Contact & Book" };
export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ scope?: string }>;
}) {
  return (
    <main className="service-page">
      <PageHero
        label="Consultations"
        title="Plan your project."
        description="Request a 45-minute consultation with our estimating team to discuss the site, scope, and delivery schedule."
        image="alder-pavilion"
        alt="Timber and concrete elevation of the Alder Civic Pavilion"
        target="consultation"
        action="Choose a consultation time"
      />
      <Consultation scope={(await searchParams).scope} />
    </main>
  );
}
