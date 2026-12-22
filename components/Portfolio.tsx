"use client";
import LatestWork from "./LatestWork";
import PageHero from "./PageHero";
import { useState } from "react";
import Link from "next/link";
import { projectPhotos, sectors, type Project } from "@/lib/catalog";
export default function Portfolio({ projects }: { projects: Project[] }) {
  const [sector, setSector] = useState("All Sectors");
  const visible = projects.filter(
    (p) => sector === "All Sectors" || p.sector === sector,
  );
  return (
    <main className="service-page">
      <PageHero
        label="Project portfolio"
        title="Our projects."
        description="Explore commercial, civic, industrial, and residential construction through its structure, scale, and delivery stage."
        image="visen-front-elevation"
        alt="Front elevation of a multi-storey building under construction"
        target="latest-work"
        action="See our latest work"
      />
      <LatestWork />
      <section id="portfolio" className="journal-wrap">
        <div className="journal-heading">
          <h2 className="editorial-title">Selected work</h2>
        </div>
        <div
          role="group"
          aria-label="Filter projects by sector"
          className="flex flex-wrap gap-2"
        >
          {["All Sectors", ...sectors].map((s) => (
            <button
              className="pill"
              key={s}
              aria-pressed={s === sector}
              onClick={() => setSector(s)}
            >
              {s}
            </button>
          ))}
        </div>
        <div className="mt-8 capability-grid">
          {visible.map((p) => (
            <article key={p.code} className="group flex flex-col enter">
              {projectPhotos.some((photo) => photo.image === p.image) && (
                <div className="relative overflow-hidden">
                  <img
                    className="h-72 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                  />
                  <span className="image-detail">{p.detail}</span>
                </div>
              )}
              <div className="cap-body flex flex-col gap-3 grow">
                <div className="flex gap-2 items-center justify-between">
                  <p className="font-mono text-mono-md uppercase">
                    {p.code} · {p.sector}
                  </p>
                  <span
                    className={
                      p.phase === "Completed" ? "badge" : "badge pending"
                    }
                  >
                    {p.phase}
                  </span>
                </div>
                <h3>{p.title}</h3>
                {p.description && (
                  <p className="text-body-md">{p.description}</p>
                )}
                <div className="flex flex-wrap justify-between items-center gap-3 border-t border-light-outline-variant mt-auto pt-4">
                  <span className="font-mono text-mono-md">{p.scale}</span>
                  <Link
                    href="/contact-book"
                    className="font-label text-label-lg text-light-primary hover:underline"
                  >
                    Inquire on similar build →
                  </Link>
                </div>
              </div>
            </article>
          ))}
          {!visible.length && <p>No published projects in this sector yet.</p>}
        </div>
      </section>
    </main>
  );
}
