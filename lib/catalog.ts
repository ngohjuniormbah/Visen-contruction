export const services = [
  "Commercial General Contracting",
  "Structural Concrete & Steel",
  "Integrated Design-Build",
  "Custom Architectural Residences",
];
export const sectors = ["Commercial", "Civic", "Industrial", "Residential"];
export const slots = ["09:00 AM", "11:30 AM", "02:30 PM"];
export const seedProjects = [
  {
    code: "VC-2026-01",
    title: "Kestrel Commerce Center",
    sector: "Commercial",
    image: "/images/kestrel-center.webp",
    detail: "PORTLAND, OR \u00b7 STEEL MOMENT FRAME",
    description:
      "Five-story Class-A office headquarters in downtown Portland featuring matte limestone cladding, steel moment frames, and dual-level underground parking.",
    phase: "Completed",
    scale: "118,000 SQ FT \u00b7 2026",
    published: 1,
  },
  {
    code: "VC-2025-08",
    title: "Alder Civic Pavilion",
    sector: "Civic",
    image: "/images/alder-pavilion.webp",
    detail: "PORTLAND, OR \u00b7 MASS TIMBER & CONCRETE",
    description:
      "Municipal assembly hall and public library wing built with board-formed concrete shear walls and long-span Douglas fir roof trusses.",
    phase: "Completed",
    scale: "42,500 SQ FT \u00b7 2025",
    published: 1,
  },
  {
    code: "VC-2026-04",
    title: "Northgate Logistics Hub",
    sector: "Industrial",
    image: "/images/northgate-hub.webp",
    detail: "TACOMA, WA \u00b7 PRECAST TILT-UP",
    description:
      "Precast tilt-up concrete distribution facility with 36-foot clear height, high-load super-flat slab, and 18 automated loading bays.",
    phase: "In Progress",
    scale: "210,000 SQ FT \u00b7 2026",
    published: 1,
  },
  {
    code: "VC-2025-11",
    title: "Ridgecrest Residence",
    sector: "Residential",
    image: "/images/ridgecrest-residence.webp",
    detail: "LAKE OSWEGO, OR \u00b7 CUSTOM ARCHITECTURAL HOUSE",
    description:
      "Custom hillside residence anchored on micropiles with cantilevered steel roof planes, architectural concrete walls, and walnut millwork.",
    phase: "Completed",
    scale: "6,800 SQ FT \u00b7 2025",
    published: 1,
  },
];
export type Project = (typeof seedProjects)[number];

export const projectPhotos = [
  ["steel-core", "Structural steel"],
  ["concrete-formwork", "Concrete formwork"],
  ["commissioned-architecture", "Commercial facade"],
  ["kestrel-center", "Kestrel Commerce Center"],
  ["alder-pavilion", "Alder Civic Pavilion"],
  ["ridgecrest-residence", "Ridgecrest Residence"],
  ["northgate-hub", "Northgate Logistics Hub"],
].map(([file, label]) => ({ image: "/images/" + file + ".webp", label }));
