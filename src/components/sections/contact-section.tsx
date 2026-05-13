"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export function ContactSection() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
    window.setTimeout(() => setSent(false), 4000);
  }

  return (
    <section
      id="contact"
      className="relative bg-marble py-28 lg:py-36"
      itemScope
      itemType="https://schema.org/ContactPage"
    >
      <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-2 lg:px-10">
        <div>
          <p className="text-xs uppercase tracking-[0.45em] text-bronze">
            Contact
          </p>
          <h2 className="mt-4 font-heading text-4xl text-charcoal lg:text-[2.75rem]">
            Begin your build with OMJI atelier.
          </h2>
          <p className="mt-6 text-sm leading-relaxed text-charcoal/70">
            For luxury home builders in Jaipur, heritage villa construction, or
            hotel construction across Rajasthan — request a private consultation
            with our principal engineers.
          </p>

          <address
            className="mt-10 not-italic"
            itemProp="address"
            itemScope
            itemType="https://schema.org/PostalAddress"
          >
            <p className="font-heading text-lg text-charcoal">Jaipur Office</p>
            <p className="mt-2 text-sm text-charcoal/70">
              <span itemProp="streetAddress">
                14, Royal Atlas Business Bay, Tonk Road
              </span>
              <br />
              <span itemProp="addressLocality">Jaipur</span>,{" "}
              <span itemProp="addressRegion">Rajasthan</span>{" "}
              <span itemProp="postalCode">302015</span>
              <br />
              <span itemProp="addressCountry">India</span>
            </p>
            <p className="mt-4 text-sm">
              <a
                className="text-royal-gold hover:underline"
                href="tel:+911412345678"
                itemProp="telephone"
              >
                +91 141 234 5678
              </a>
              <br />
              <a
                className="text-charcoal/70 hover:text-royal-gold"
                href="mailto:studio@omjiconstruction.com"
                itemProp="email"
              >
                studio@omjiconstruction.com
              </a>
            </p>
          </address>
        </div>

        <motion.form
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-3xl border border-royal-gold/30 bg-ivory/80 p-8 shadow-[0_24px_80px_rgba(58,42,28,0.08)] backdrop-blur-xl"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block text-xs uppercase tracking-[0.22em] text-bronze">
              Name
              <input
                required
                name="name"
                className="mt-2 w-full rounded-xl border border-royal-gold/35 bg-marble/60 px-4 py-3 text-sm text-charcoal outline-none ring-0 transition focus:border-royal-gold"
                placeholder="Your name"
              />
            </label>
            <label className="block text-xs uppercase tracking-[0.22em] text-bronze">
              Phone
              <input
                required
                name="phone"
                className="mt-2 w-full rounded-xl border border-royal-gold/35 bg-marble/60 px-4 py-3 text-sm text-charcoal outline-none transition focus:border-royal-gold"
                placeholder="+91 ..."
              />
            </label>
          </div>
          <label className="mt-5 block text-xs uppercase tracking-[0.22em] text-bronze">
            Project type
            <select
              name="type"
              className="mt-2 w-full rounded-xl border border-royal-gold/35 bg-marble/60 px-4 py-3 text-sm text-charcoal outline-none transition focus:border-royal-gold"
              defaultValue="Luxury residence"
            >
              <option>Luxury residence</option>
              <option>Heritage villa</option>
              <option>Hotel / resort</option>
              <option>Commercial</option>
              <option>Industrial</option>
            </select>
          </label>
          <label className="mt-5 block text-xs uppercase tracking-[0.22em] text-bronze">
            Message
            <textarea
              name="message"
              rows={4}
              className="mt-2 w-full rounded-xl border border-royal-gold/35 bg-marble/60 px-4 py-3 text-sm text-charcoal outline-none transition focus:border-royal-gold"
              placeholder="Tell us about your land, timelines, and aspirations."
            />
          </label>
          <button
            type="submit"
            className="mt-8 w-full rounded-full bg-charcoal py-3 text-xs uppercase tracking-[0.3em] text-ivory transition hover:bg-charcoal/90"
          >
            Request consultation
          </button>
          {sent && (
            <p className="mt-4 text-center text-xs text-royal-gold">
              Thank you — our studio will respond within one business day.
            </p>
          )}
        </motion.form>
      </div>

      <div className="mx-auto mt-14 max-w-7xl px-6 lg:px-10">
        <div className="overflow-hidden rounded-3xl border border-royal-gold/25 shadow-[0_20px_80px_rgba(26,24,22,0.08)]">
          <iframe
            title="OMJI Construction Jaipur office map"
            className="h-[320px] w-full grayscale contrast-[0.92]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d227748.1280641734!2d75.63722989999999!3d26.8854477!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396c4adf4c65e681%3A0x06e2c0d331fc4a30!2sJaipur%2C%20Rajasthan!5e0!3m2!1sen!2sin!4v1710000000000!5m2!1sen!2sin"
          />
        </div>
      </div>
    </section>
  );
}
