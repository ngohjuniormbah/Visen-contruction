import { latestViews } from "@/lib/latest-work";
import PageHero from "@/components/PageHero";
export const metadata = { title: "Site Gallery" };
export default function Gallery() {
  return (
    <main className="service-page">
      <PageHero
        label="Site gallery"
        title="Construction in detail."
        description="Site photographs and an architectural rendering from Visen’s latest work."
        image="visen-beam-layout"
        alt="Overhead view of the concrete beam layout and timber supports"
        target="photographs"
        action="View the photographs"
      />
      <section id="photographs" className="journal-wrap">
        <div className="journal-heading">
          <h2 className="editorial-title">Project views</h2>
        </div>
        <div className="capability-grid">
          {latestViews.map(([image, title, category, alt]) => (
            <figure key={image}>
              <a
                className="service-image block"
                href={"/images/" + image + ".webp"}
                aria-label={"Open full image: " + title}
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
