"use client";
import Link from "next/link";
import { featuredViews as photographs } from "@/lib/latest-work";
import { reviews } from "@/lib/editorial";
import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

export function FieldGallery() {
  const [index, setIndex] = useState(0);
  const [image, title, category, alt] = photographs[index];
  return (
    <section id="gallery" className="journal-dark">
      <div className="journal-wrap">
        <div className="journal-heading">
          <h2 className="editorial-title">Site gallery</h2>
          <div className="flex gap-2">
            {[-1, 1].map((d) => (
              <button
                key={d}
                className="round-control"
                aria-label={d < 0 ? "Previous image" : "Next image"}
                onClick={() =>
                  setIndex(
                    (index + d + photographs.length) % photographs.length,
                  )
                }
              >
                {d < 0 ? <ArrowLeft /> : <ArrowRight />}
              </button>
            ))}
          </div>
        </div>
        <figure aria-live="polite" className="gallery-stage">
          <img
            key={image}
            className="enter"
            src={"/images/" + image + ".webp"}
            alt={alt}
            loading="lazy"
          />
          <figcaption>
            <span className="eyeline">{category}</span>
            <strong>{title}</strong>
          </figcaption>
        </figure>
        <Link className="section-link" href="/gallery">
          View full gallery →
        </Link>
        <div className="gallery-picker" aria-label="Select gallery image">
          {photographs.map(([src, label], i) => (
            <button
              key={src}
              aria-label={"Show " + label}
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
            >
              <img src={"/images/" + src + ".webp"} alt="" loading="lazy" />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Reviews() {
  const [active, setActive] = useState(0);
  return (
    <section id="reviews" className="reviews-band">
      <div className="journal-wrap review-layout">
        <div>
          <h2 className="editorial-title">Client reviews</h2>
          <Link className="section-link" href="/reviews">
            Read all reviews →
          </Link>
          <div className="review-picker">
            {reviews.map(([name, org], i) => (
              <button
                key={name}
                aria-pressed={active === i}
                onClick={() => setActive(i)}
              >
                <span>
                  {name}
                  <small>{org}</small>
                </span>
                <ArrowRight size={17} />
              </button>
            ))}
          </div>
        </div>
        <div aria-live="polite">
          <blockquote key={active} className="review-quote enter">
            <span aria-hidden="true">“</span>
            {reviews[active][2]}
            <footer>
              {reviews[active][0]} · {reviews[active][1]}
            </footer>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
