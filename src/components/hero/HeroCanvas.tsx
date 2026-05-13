"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";

const HeroScene = dynamic(
  () => import("./HeroScene").then((m) => m.HeroScene),
  { ssr: false, loading: () => <HeroCanvasFallback /> },
);

function HeroCanvasFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-gradient-to-b from-[#f0d9bc] via-[#e8d0b8] to-[#d8c4a8]">
      <motion.div
        className="h-12 w-12 rounded-full border-2 border-royal-gold/40 border-t-royal-gold"
        animate={{ rotate: 360 }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "linear" }}
      />
    </div>
  );
}

export function HeroCanvas() {
  return (
    <div className="absolute inset-0">
      <HeroScene />
    </div>
  );
}
