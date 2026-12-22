"use client";
import { useState } from "react";
import { latestViews } from "@/lib/latest-work";
export default function LatestWork() {
  const [index, setIndex] = useState(0);
  const [file, title, kind, alt] = latestViews[index];
  return (
    <section id="latest-work" className="latest-work journal-wrap">
      <p className="eyeline">Latest work · Nearing completion</p>
      <h2 className="editorial-title">Construction progress</h2>
      <div className="latest-layout">
        <figure aria-live="polite">
          <div className="latest-frame">
            <img
              key={file}
              className="enter"
              src={"/images/" + file + ".webp"}
              alt={alt}
              loading="lazy"
            />
          </div>
          <figcaption>
            <span className="eyeline">{kind}</span>
            <strong>{title}</strong>
          </figcaption>
        </figure>
        <div
          className="latest-picker"
          role="group"
          aria-label="Choose a project view"
        >
          {latestViews.map(([src, label, type], i) => (
            <button
              key={src}
              type="button"
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
            >
              <img src={"/images/" + src + ".webp"} loading="lazy" alt="" />
              <span>
                <small>{type}</small>
                {label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
