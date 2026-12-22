import { latestViews } from "@/lib/latest-work";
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
        image="visen-beam-layout"
        alt="Overhead view of the concrete beam layout and timber supports"
        target="photographs"
        action="View the photographs"
      />
      <section id="photographs" className="journal-wrap">
        <div className="journal-heading">
          <h2 className="editorial-title">Field photographs</h2>
        </div>
        <div className="capability-grid">
          {[
            ...latestViews.filter((view) => view[2] === "Site photograph"),
            ...photographs,
          ].map(([image, title, category, alt]) => (
            <figure key={image}>
              <a
                className="service-image block"
                href={"/images/" + image + ".webp"}
                aria-label={"Open full photograph: " + title}
              >
                <img
                  src={"/images/" + image + ".webp"}
                  loading="lazy"
                  alt={alt}
                />
              </a>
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
