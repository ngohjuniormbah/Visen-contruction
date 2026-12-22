import PageHero from "@/components/PageHero";
import { photographs } from "@/lib/editorial";
export const metadata = { title: "Site Gallery" };
export default function Gallery() {
  return (
    <main className="service-page">
      <PageHero
        label="Site gallery"
        title="Construction in detail."
        description="A photographic record of structural work, materials, and completed buildings."
        image="concrete-formwork"
        alt="Steel reinforcement prepared for a concrete pour"
        target="photographs"
        action="View the photographs"
      />
      <section id="photographs" className="journal-wrap">
        <div className="journal-heading">
          <h2 className="editorial-title">Field photographs</h2>
        </div>
        <div className="capability-grid">
          {photographs.map(([image, title, category, alt]) => (
            <figure key={image}>
              <div className="service-image">
                <img
                  src={"/images/" + image + ".webp"}
                  loading="lazy"
                  alt={alt}
                />
              </div>
              <figcaption className="cap-body">
                <span className="eyeline">{category}</span>
                <h3>{title}</h3>
                <p>{alt}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </main>
  );
}
