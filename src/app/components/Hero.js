"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import WorldMap from "./WorldMap";
import HKMap from "./HKMap";
import RiskSpots from "./RiskSpots";

export default function Hero() {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  // 🌍 WORLD MAP
  const worldScale = useTransform(scrollYProgress, [0, 0.5], [1, 2.5]);
  const worldOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  // 🏙️ HK MAP
  const hkOpacity = useTransform(scrollYProgress, [0.4, 0.7], [0, 1]);
  const hkScale = useTransform(scrollYProgress, [0.4, 0.7], [0.8, 1.1]);

  return (
    <section
      ref={ref}
      className="relative h-[150vh] bg-[#0B0F1A] text-white"
    >
      {/* Sticky viewport */}
      <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">

        {/* 🌍 WORLD MAP */}
        <motion.div
          style={{ scale: worldScale, opacity: worldOpacity }}
          className="absolute inset-0"
        >
          <WorldMap />
          <RiskSpots />
        </motion.div>


        {/* ✨ HERO TEXT */}
        <motion.div
          style={{ opacity: worldOpacity }}
          className="relative z-10 text-center px-6"
        >
          <h1 className="text-5xl md:text-7xl font-semibold tracking-tight leading-[1.1]">
            AI-Powered{" "}
            <span className="text-cyan-400">Geospatial Intelligence</span>
          </h1>

          <p className="mt-6 max-w-2xl mx-auto text-black-400 text-lg leading-relaxed">
            Transforming satellite and geospatial data into real-time insights
            for disaster prediction, risk analysis, and resilient decision-making.
          </p>
        </motion.div>

        {/* 🌫️ Fade into next section */}
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-b from-transparent to-[#0B0F1A]" />
      </div>
    </section>
  );
}