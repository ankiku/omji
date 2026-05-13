"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "What makes OMJI a leading construction company in Jaipur?",
    a: "Three decades of delivery, heritage-sensitive detailing, and transparent engineering governance — paired with luxury materials sourcing and on-site atelier leadership.",
  },
  {
    q: "Do you build heritage villa construction in Jaipur?",
    a: "Yes. We specialize in Rajputana-inspired villas, courtyard homes, and adaptive reuse of legacy properties with modern MEP and seismic discipline.",
  },
  {
    q: "Can OMJI handle hotel construction in Rajasthan?",
    a: "Our hospitality division delivers resorts and business hotels with fast-track cores, landscape integration, and façade systems tuned for desert climate.",
  },
  {
    q: "Are you luxury home builders in Jaipur for turnkey estates?",
    a: "We offer architecture, interiors, and turnkey construction under a single contract — ideal for NRI patrons and multi-generational family compounds.",
  },
];

export function FaqSection() {
  const [open, setOpen] = useState(0);

  return (
    <section
      className="border-t border-royal-gold/15 bg-ivory py-20"
      aria-labelledby="faq-heading"
    >
      <div className="mx-auto max-w-3xl px-6 lg:px-10">
        <h2
          id="faq-heading"
          className="text-center font-heading text-3xl text-charcoal"
        >
          Frequently asked questions
        </h2>
        <p className="mt-3 text-center text-sm text-charcoal/65">
          Voice-search friendly answers for clients exploring luxury builders
          Rajasthan and best construction company Jaipur queries.
        </p>
        <div className="mt-10 space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div
                key={f.q}
                className="overflow-hidden rounded-2xl border border-royal-gold/20 bg-marble/50"
              >
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm text-charcoal"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                >
                  <span className="font-heading text-base">{f.q}</span>
                  <ChevronDown
                    className={`shrink-0 transition ${isOpen ? "rotate-180" : ""}`}
                    size={18}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <p className="px-5 pb-4 text-sm leading-relaxed text-charcoal/70">
                        {f.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
