"use client";

import { motion } from "framer-motion";
import Navbar from "../components/Navbar";

const services = [
  {
    title: "AI-Powered Risk Modeling",
    desc: "Advanced AI agents process satellite, IoT, and geospatial data to quantify both historical and unprecedented risks across climate and geopolitical domains.",
    points: [
      "Multi-source data fusion (satellite, UAV, IoT)",
      "Predictive modeling for extreme events",
      "Scenario simulation for planning and resilience",
    ],
    img: "/solutions/analytics.jpg",
    color: "#9649CB",
  },
  {
    title: "Disaster Monitoring & Early Warning",
    desc: "Real-time tracking of typhoons, floods, wildfires, and coastal hazards to enable early intervention and proactive decision-making.",
    points: [
      "Live environmental monitoring",
      "Automated alert systems",
      "Dynamic hazard detection pipelines",
    ],
    img: "/solutions/model.jpg",
    color: "#19535F",
  },
  {
    title: "Disaster Response & Mitigation",
    desc: "Track disaster impact continuously to support emergency response and civilian risk mitigation.",
    points: [
      "Impact tracking across regions",
      "Resource allocation insights",
      "Humanitarian response optimization",
    ],
    img: "/solutions/risk.jpg",
    color: "#9649CB",
  },
  {
    title: "Risk Assessment & Advisory",
    desc: "Comprehensive analytics for governments, insurers, and enterprises to manage long-term risk exposure.",
    points: [
      "Hazard and vulnerability analysis",
      "Regulatory support",
      "Strategic planning insights",
    ],
    img: "/solutions/aerial.jpg",
    color: "#19535F",
  },
];

export default function SolutionsPage() {
  return (
    <>
      <Navbar />

      <main className="bg-white text-black">

        {/* HERO */}
        <section className="bg-[#0B0F1A] text-white px-6 md:px-20 pt-40 pb-24 text-center">
  <div className="max-w-6xl mx-auto">
    <motion.h1
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-4xl md:text-6xl font-semibold tracking-tight mb-6"
    >
      Advanced Solutions for Disaster Intelligence
    </motion.h1>

    <p className="text-cyan-500 opacity/80 max-w-3xl mx-auto text-lg leading-relaxed">
      We integrate AI agents with remote sensing, GIS, IoT, digital twins,
      and UAV systems to enable end-to-end disaster resilience—from
      prediction and early warning to response and recovery.
    </p>
  </div>
</section>

        {/* SERVICES */}
        <section className="bg-[#12263A] text-black py-32">
  <div className="max-w-6xl mx-auto px-6 md:px-20 space-y-28">

    {services.map((service, i) => (
      <motion.div
        key={i}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="grid md:grid-cols-2 gap-12 items-center"
      >

        {/* IMAGE */}
        <div className={`${i % 2 === 1 ? "md:order-2" : ""}`}>
          <div className="overflow-hidden rounded-xl shadow-md">
            <img
              src={service.img}
              alt={service.title}
              className="w-full h-80 object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>
        </div>

        {/* TEXT */}
        <div className={`${i % 2 === 1 ? "md:order-1" : ""}`}>

          {/* Accent line */}
          <div
            className="w-12 h-1 mb-4 rounded"
            style={{ backgroundColor: service.color }}
          />

          <h2 className="text-2xl md:text-3xl font-semibold mb-4">
            {service.title}
          </h2>

          <p className="text-cyan-500 mb-6 leading-relaxed">
            {service.desc}
          </p>

          <ul className="space-y-2 text-sm text-white">
            {service.points.map((point, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span
                  className="mt-1"
                  style={{ color: service.color }}
                >
                  •
                </span>
                {point}
              </li>
            ))}
          </ul>

        </div>

      </motion.div>
    ))}

  </div>
</section>

        {/* MISSION */}
        <section className="bg-black text-white py-28 px-6 md:px-20 text-center">
  <div className="max-w-4xl mx-auto">

    <h2 className="text-[#305252] text-3xl md:text-5xl font-semibold mb-6">
      Our Mission
    </h2>

    <p className="text-white/80 text-lg leading-relaxed">
      Our mission is to empower communities, governments, and first
      responders with intelligent, scalable, and proactive disaster
      solutions—reducing loss of life and assets across the full disaster
      lifecycle, from prediction to recovery.
    </p>

  </div>
</section>

      </main>
    </>
  );
}