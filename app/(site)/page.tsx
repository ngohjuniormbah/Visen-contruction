import { metrics } from "@/lib/company";
import Link from "next/link";
import Consultation from "@/components/Consultation";
import { FieldGallery, Reviews } from "@/components/FieldGallery";
import { latestViews } from "@/lib/latest-work";
import { listProjects } from "@/lib/store";
export const dynamic = "force-dynamic";
export const metadata = { title: "Home" };
const siteViewsByOriginalImage: Partial<
  Record<string, (typeof latestViews)[number]>
> = {
  "/images/steel-core.webp": latestViews[2],
  "/images/concrete-formwork.webp": latestViews[4],
  "/images/commissioned-architecture.webp": latestViews[1],
  "/images/kestrel-center.webp": latestViews[2],
  "/images/alder-pavilion.webp": latestViews[0],
  "/images/northgate-hub.webp": latestViews[5],
  "/images/ridgecrest-residence.webp": latestViews[3],
};

export default async function Page() {
  const projects = await listProjects(true);
  const cards = projects.slice(0, 4).map((project) => {
    const view = siteViewsByOriginalImage[project.image];
    if (view) {
      const [file, title, kind, description] = view;
      return {
        code: project.code,
        image: `/images/${file}.webp`,
        title,
        alt: description,
        description,
        detail: "",
        label: kind,
      };
    }
    return {
      ...project,
      alt: project.title,
      label: [project.sector, project.scale, project.phase]
        .filter(Boolean)
        .join(" · "),
    };
  });
  return (
    <main className="flex-1">
      <section className="relative overflow-hidden hero">
        <img
          src="/images/steel-core.webp"
          alt="Multi-story commercial building under construction with exposed structural steel and concrete core"
          className="absolute inset-0 w-full h-full object-cover"
          fetchPriority="high"
        />
        <div
          className="absolute inset-0 bg-dark-background/75"
          aria-hidden="true"
        ></div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-24 lg:py-32">
          <div className="max-w-3xl mx-auto flex flex-col gap-6">
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-dark-on-surface text-center text-balance">
              Precision structural builds, delivered on schedule.
            </h1>
            <p className="font-body text-body-lg text-dark-on-surface-variant text-center text-pretty max-w-prose mx-auto">
              Visen Construction partners with commercial developers, civic
              institutions, and private owners to execute structural steel,
              architectural concrete, and turnkey design-build projects.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <Link
                href="/contact-book"
                className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change"
              >
                <span className="font-label text-label-lg">
                  Book a Site Consultation
                </span>
              </Link>
              <Link
                href="/our-projects"
                className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-light-surface-container-lowest text-light-primary border border-light-primary hover:bg-light-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change"
              >
                <span className="font-label text-label-lg">
                  Explore Our Projects
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className="border-y border-light-outline-variant bg-light-surface-container">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {metrics.map(([value, label]) => (
              <div key={label} className="flex flex-col gap-1">
                <span className="font-headline text-headline-lg tabular-nums">
                  {value}
                </span>
                <span className="text-body-md text-light-on-surface-variant">
                  {label}
                </span>
              </div>
            ))}
          </div>
          <Link className="section-link" href="/about">
            Company profile &amp; leadership →
          </Link>
        </div>
      </section>
      <section
        id="services"
        className="scroll-mt-20 max-w-7xl mx-auto px-6 lg:px-8 py-16 flex flex-col gap-16"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-light-outline-variant pb-8">
          <div className="flex flex-col gap-2">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
              Our Services
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose">
              Disciplined execution across pre-construction, structural
              engineering, and turnkey delivery.
            </p>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-light-surface-container-lowest text-light-primary border border-light-primary hover:bg-light-surface-container transition-colors duration-state-change"
          >
            <span className="font-label text-label-lg">View All Services</span>
          </Link>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <div className="group relative overflow-hidden rounded">
              <img
                src={`/images/${latestViews[4][0]}.webp`}
                alt={latestViews[4][3]}
                className="w-full h-80 object-cover transition-transform duration-300 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-dark-background/75 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col justify-end p-6 pointer-events-none">
                <span className="font-mono text-mono-md text-dark-on-surface-variant uppercase">
                  SITE PHOTOGRAPH
                </span>
                <span className="font-headline text-title-lg text-dark-on-surface">
                  Concrete Beams &amp; Timber Supports
                </span>
              </div>
            </div>
          </div>
          <div className="lg:col-span-6 flex flex-col gap-5">
            <h3 className="font-headline text-headline-md text-light-on-surface text-balance">
              Commercial Contracting &amp; Structural Engineering
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty max-w-prose">
              Every Visen project begins with rigorous geotechnical due
              diligence, line-item cost modeling, and constructability reviews
              before a single yard of concrete is poured. Our field teams
              self-perform deep foundations, post-tensioned slabs, board-formed
              architectural concrete, and heavy structural steel erection.
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty max-w-prose">
              By maintaining direct accountability over critical-path structural
              work and open-book GMP bidding, we eliminate schedule drift and
              ensure every milestone meets seismic and engineering tolerances.
            </p>
            <div className="pt-2">
              <Link
                href="/services"
                className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-state-change"
              >
                <span className="font-label text-label-lg">
                  Explore Structural Scope
                </span>
              </Link>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pt-8 border-t border-light-outline-variant">
          <div className="lg:col-span-6 flex flex-col gap-5">
            <h3 className="font-headline text-headline-md text-light-on-surface text-balance">
              Integrated Delivery from Blueprint to Commissioning
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty max-w-prose">
              For commercial headquarters, civic facilities, and custom
              architectural residences, our Design-Build model unites
              architectural coordination, 3D BIM clash detection, permitting,
              and site supervision under one accountable contract.
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty max-w-prose">
              From early material procurement through MEP systems commissioning
              and final occupancy handover, clients receive weekly site logs and
              transparent budget tracking until the finished structure is ready
              for operation.
            </p>
            <div className="pt-2">
              <Link
                href="/contact-book"
                className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-state-change"
              >
                <span className="font-label text-label-lg">
                  Request a Proposal
                </span>
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="group relative overflow-hidden rounded">
              <img
                src={`/images/${latestViews[1][0]}.webp`}
                alt={latestViews[1][3]}
                className="w-full h-80 object-cover transition-transform duration-300 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-dark-background/75 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col justify-end p-6 pointer-events-none">
                <span className="font-mono text-mono-md text-dark-on-surface-variant uppercase">
                  ARCHITECTURAL RENDERING
                </span>
                <span className="font-headline text-title-lg text-dark-on-surface">
                  Roof Terrace Design
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section
        id="projects"
        className="scroll-mt-20 max-w-7xl mx-auto px-6 lg:px-8 pb-16 flex flex-col gap-10"
      >
        <div className="text-center max-w-2xl mx-auto flex flex-col gap-3">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
            Our Projects
          </h2>
          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
            Explore our latest site work and selected projects.
          </p>
        </div>
        <div className="latest-teaser journal-dark">
          <img
            src="/images/visen-site-overview.webp"
            alt="Current site with blockwork walls and timber supports"
            loading="lazy"
            width={1080}
            height={810}
          />
          <div>
            <p className="eyeline">Latest work · Nearing completion</p>
            <h3>From the site</h3>
            <p>
              See the concrete frame, masonry elevations, and reinforcement
              details alongside an architectural rendering.
            </p>
            <Link className="hero-link" href="/our-projects#latest-work">
              View construction progress →
            </Link>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {cards.map((p) => (
            <article
              key={p.code}
              className="group bg-light-surface-container-lowest rounded-md overflow-hidden flex flex-col h-full"
            >
              {p.image && (
                <div className="relative overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.alt}
                    className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                  />
                  {p.detail && <span className="image-detail">{p.detail}</span>}
                </div>
              )}
              <div className="p-6 flex flex-col gap-3">
                <header>
                  <span className="font-mono text-mono-md uppercase">
                    {p.label}
                  </span>
                  <h3 className="font-headline text-title-lg">{p.title}</h3>
                </header>
                <p className="text-body-md">{p.description}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="flex justify-center pt-2">
          <Link
            href="/our-projects"
            className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-state-change"
          >
            <span className="font-label text-label-lg">
              View Full Portfolio
            </span>
          </Link>
        </div>
      </section>
      <FieldGallery />
      <Reviews />
      <Consultation compact />
    </main>
  );
}
