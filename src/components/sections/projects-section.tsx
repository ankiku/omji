"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

type Project = {
  title: string;
  category: string;
  location: string;
  gradient: string;
  before: string;
  after: string;
  blurb: string;
};

const projects: Project[] = [
  {
    title: "Suryagarh Residence",
    category: "Luxury Villas",
    location: "Naila, Jaipur",
    gradient: "from-[#c9a882] to-[#5c4330]",
    before: "linear-gradient(135deg,#8a735f,#3d3028)",
    after: "linear-gradient(135deg,#e8d0b8,#9a7b3c)",
    blurb: "Stepped sandstone massing with private jharokha courts and marble arrival.",
  },
  {
    title: "Rani Bagh Heritage Home",
    category: "Heritage Homes",
    location: "C-Scheme, Jaipur",
    gradient: "from-terracotta to-charcoal",
    before: "linear-gradient(135deg,#a87868,#2a2420)",
    after: "linear-gradient(135deg,#f2ebe2,#c9a962)",
    blurb: "Adaptive reuse of a royal haveli envelope with discreet modern services.",
  },
  {
    title: "Desert Crown Resort",
    category: "Hotels & Resorts",
    location: "Pushkar corridor",
    gradient: "from-sunset to-bronze",
    before: "linear-gradient(135deg,#7a5c45,#1a1816)",
    after: "linear-gradient(135deg,#f0d9bc,#c4836a)",
    blurb: "Courtyard planning, arrival water court, and brass-lit loggias.",
  },
  {
    title: "OMJI Commerce One",
    category: "Commercial Spaces",
    location: "Tonk Road, Jaipur",
    gradient: "from-marble to-sandstone",
    before: "linear-gradient(135deg,#6b6560,#1a1816)",
    after: "linear-gradient(135deg,#faf6ef,#d8c4a8)",
    blurb: "Glass-sandstone hybrid façade engineered for desert climate loads.",
  },
  {
    title: "Aravali Industrial Park",
    category: "Industrial Projects",
    location: "Mahindra SEZ",
    gradient: "from-charcoal to-bronze",
    before: "linear-gradient(135deg,#3a3632,#0f0e0d)",
    after: "linear-gradient(135deg,#c9a882,#6b5344)",
    blurb: "High-bay fabrication halls with precision slab tolerances.",
  },
];

const categories = [
  "All",
  "Luxury Villas",
  "Heritage Homes",
  "Hotels & Resorts",
  "Commercial Spaces",
  "Industrial Projects",
] as const;

function BeforeAfter({ before, after }: { before: string; after: string }) {
  const [pct, setPct] = useState(52);
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-royal-gold/25">
      <div
        className="absolute inset-0"
        style={{ backgroundImage: after }}
      />
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: before,
          clipPath: `inset(0 ${100 - pct}% 0 0)`,
        }}
      />
      <input
        type="range"
        min={8}
        max={92}
        value={pct}
        onChange={(e) => setPct(Number(e.target.value))}
        className="absolute inset-0 z-10 w-full cursor-ew-resize opacity-0"
        aria-label="Before and after comparison"
      />
      <div
        className="pointer-events-none absolute inset-y-0 z-20 w-px bg-ivory/90 shadow-[0_0_24px_rgba(0,0,0,0.35)]"
        style={{ left: `${pct}%` }}
      />
      <div
        className="pointer-events-none absolute top-1/2 z-20 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-royal-gold/60 bg-ivory/90 text-[10px] uppercase tracking-[0.2em] text-charcoal"
        style={{ left: `${pct}%` }}
      >
        Drag
      </div>
      <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-charcoal/70 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-ivory">
        Before
      </span>
      <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-charcoal/70 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-ivory">
        After
      </span>
    </div>
  );
}

export function ProjectsSection() {
  const [filter, setFilter] = useState<string>("All");
  const [active, setActive] = useState<Project | null>(null);

  const filtered = useMemo(() => {
    if (filter === "All") return projects;
    return projects.filter((p) => p.category === filter);
  }, [filter]);

  return (
    <section
      id="projects"
      className="relative bg-charcoal py-28 text-ivory lg:py-36"
    >
      <div className="pointer-events-none absolute inset-0 opacity-40">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(201,169,98,0.25),transparent_50%)]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.45em] text-royal-gold/80">
              Projects
            </p>
            <h2 className="mt-4 font-heading text-4xl text-ivory lg:text-[2.75rem]">
              Cinematic builds across Rajasthan.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ivory/65">
              From luxury villas in Jaipur to hotel construction across
              Rajasthan — each OMJI landmark is choreographed like a royal
              arrival sequence.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setFilter(c)}
                className={`rounded-full border px-4 py-2 text-[10px] uppercase tracking-[0.22em] transition ${
                  filter === c
                    ? "border-royal-gold bg-royal-gold/15 text-ivory"
                    : "border-ivory/15 text-ivory/55 hover:border-royal-gold/40"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          {filtered.map((p) => (
            <motion.article
              layout
              key={p.title}
              className="group overflow-hidden rounded-3xl border border-ivory/10 bg-ivory/[0.04]"
            >
              <button
                type="button"
                onClick={() => setActive(p)}
                className="block w-full text-left"
              >
                <div
                  className={`relative aspect-[16/11] overflow-hidden bg-gradient-to-br ${p.gradient}`}
                >
                  <motion.div
                    className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.22),transparent_55%)]"
                    initial={false}
                    whileHover={{ scale: 1.04 }}
                    transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                  />
                  <div className="absolute inset-0 mix-blend-soft-light bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22n%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23n)%22 opacity=%220.08%22/%3E%3C/svg%3E')]" />
                  <span className="absolute left-5 top-5 rounded-full border border-ivory/25 bg-charcoal/40 px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-ivory/90 backdrop-blur-md">
                    {p.category}
                  </span>
                </div>
                <div className="space-y-3 p-7">
                  <h3 className="font-heading text-2xl text-ivory">{p.title}</h3>
                  <p className="text-xs uppercase tracking-[0.28em] text-royal-gold/80">
                    {p.location}
                  </p>
                  <p className="text-sm leading-relaxed text-ivory/65">{p.blurb}</p>
                  <span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-ivory/50 transition group-hover:text-royal-gold">
                    Open cinematic view
                  </span>
                </div>
              </button>
              <div className="px-7 pb-7">
                <BeforeAfter before={p.before} after={p.after} />
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-center justify-center bg-charcoal/80 p-4 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 24, opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-royal-gold/30 bg-ivory p-6 text-charcoal shadow-2xl lg:p-10"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="absolute right-4 top-4 rounded-full border border-charcoal/10 p-2 text-charcoal hover:border-royal-gold/40"
                aria-label="Close"
                onClick={() => setActive(null)}
              >
                <X size={20} />
              </button>
              <p className="text-xs uppercase tracking-[0.4em] text-bronze">
                {active.category}
              </p>
              <h3 className="mt-3 font-heading text-3xl">{active.title}</h3>
              <p className="mt-2 text-sm text-charcoal/60">{active.location}</p>
              <p className="mt-6 text-sm leading-relaxed text-charcoal/75">
                {active.blurb} This presentation mirrors our drone documentation
                — measured reveals, sun angles studied for sandstone depth, and
                brass highlights composed for twilight.
              </p>
              <div className="mt-8">
                <BeforeAfter before={active.before} after={active.after} />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
