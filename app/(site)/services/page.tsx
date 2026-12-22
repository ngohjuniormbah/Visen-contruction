import PageHero from "@/components/PageHero";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { services } from "@/lib/catalog";
export const metadata = { title: "Services" };
const scopes = [
  {
    image: "kestrel-center",
    caption: "Kestrel Commerce Center",
    summary:
      "Turnkey construction for corporate offices, medical facilities, and mixed-use buildings, with open-book bidding and weekly schedule reporting.",
    features: [
      "Guaranteed Maximum Price contracts",
      "Subcontractor prequalification and safety audits",
    ],
    scale: "$2M – $45M+",
  },
  {
    image: "concrete-formwork",
    caption: "Reinforcing steel and formwork",
    summary:
      "Self-performed foundations, post-tensioned slabs, board-formed architectural concrete, and heavy structural steel erection.",
    features: [
      "Seismic retrofitting and deep pile foundations",
      "Laser-verified tolerances and material testing",
    ],
    scale: "Self-performed",
  },
  {
    image: "alder-pavilion",
    caption: "Alder Civic Pavilion",
    summary:
      "One team coordinates architectural design, BIM clash detection, permitting, and construction delivery from the earliest plans through occupancy.",
    features: [
      "3D BIM modeling and early procurement",
      "Accelerated delivery by up to 22%",
    ],
    scale: "Single contract",
  },
  {
    image: "ridgecrest-residence",
    caption: "Ridgecrest Residence",
    summary:
      "Custom homes in architectural concrete, steel, and sustainably sourced timber, built in close collaboration with your architect.",
    features: [
      "Net-zero envelope and geothermal readiness",
      "Dedicated client portal and milestone sign-offs",
    ],
    scale: "Custom builds",
  },
];
const phases = [
  [
    "Feasibility & estimating",
    "Site due diligence, geotechnical review, and line-item cost modeling.",
  ],
  [
    "Pre-construction",
    "Permitting, long-lead material procurement, and trade scheduling.",
  ],
  [
    "Site execution",
    "Daily superintendent oversight, quality inspections, and weekly client logs.",
  ],
  [
    "Commissioning",
    "Systems testing, as-built documentation, and warranty handover.",
  ],
];
export default function ServicesPage() {
  return (
    <main className="service-page">
      <PageHero
        label="Construction services"
        title={
          <>
            From groundworks
            <br />
            to handover.
          </>
        }
        description="Commercial contracting, structural construction, and design-build delivery across the Pacific Northwest."
        image="steel-core"
        alt="Steel framing at a Visen construction site"
        target="capabilities"
        action="Explore our services"
      />
      <section id="capabilities" className="journal-wrap">
        <div className="journal-heading">
          <h2 className="editorial-title">Our capabilities</h2>
        </div>
        <div className="capability-grid">
          {scopes.map((s, i) => (
            <article key={s.image}>
              <div className="service-image">
                <img
                  loading="lazy"
                  src={"/images/" + s.image + ".webp"}
                  alt={s.caption}
                />
              </div>
              <div className="cap-body">
                <span className="eyeline">{s.scale}</span>
                <h3>{services[i]}</h3>
                <p>{s.summary}</p>
                <ul>
                  {s.features.map((f) => (
                    <li key={f}>
                      <Check size={16} />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href={"/contact-book?scope=" + i}>
                  Request Proposal <ArrowUpRight size={18} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="journal-dark">
        <div className="journal-wrap">
          <h2 className="editorial-title">How we deliver</h2>
          <ol className="phase-list">
            {phases.map(([title, body]) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </main>
  );
}
