"use client";

import { motion } from "framer-motion";
import HKMap from "./HKMap";

export default function WhatWeDo() {
  return (
    <section className="relative bg-white text-black py-20 pb-28  px-6 md:px-20 overflow-hidden -mt-16" >

      {/* 🌍 HK MAP BACKGROUND */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="text-gray-300 opacity-20 scale-110">
          <HKMap />
        </div>
      </div>

      {/* CONTENT */}
      <div className="relative z-10 max-w-6xl mx-auto">

        {/* 🔥 MISSION */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-5xl text-[#419D78] font-semibold text-center leading-tight max-w-4xl mx-auto"
        >
          Empowering communities, governments, and first responders with
          intelligent, scalable disaster solutions
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-center text-500 text-[#131200] mt-6 max-w-2xl mx-auto"
        >
          From prediction and early warning to response and recovery.
        </motion.p>

        {/* 🧩 CARDS */}
        <div className="mt-20 grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Prediction & Early Warning",
              desc: "AI-powered forecasting using satellite, weather, and terrain data.",
              img: "/icons/predict.svg",
            },
            {
              title: "Real-Time Response",
              desc: "Live monitoring and adaptive decision support during disasters.",
              img: "/icons/response.svg",
            },
            {
              title: "Recovery & Risk Assessment",
              desc: "Post-event analysis to improve resilience and reduce future risk.",
              img: "/icons/recovery.svg",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group p-6 rounded-xl border border-black/10 bg-white shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
            >
              {/* ICON */}
              <div className="mb-4">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-10 h-10 opacity-80 group-hover:opacity-100 transition"
                />
              </div>

              <h3 className="text-lg font-semibold mb-2 text-[#419D78] group-hover:text-cyan-600 transition">
                {item.title}
              </h3>

              <p className="text-gray-600 text-sm leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}