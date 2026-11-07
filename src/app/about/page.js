"use client";

import Navbar from "../components/Navbar";
import { motion } from "framer-motion";

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <main className="bg-[#B0A084] text-black">

        {/* HERO */}
        <section className="pt-40 pb-24 px-6 md:px-20 text-center">
          <div className="max-w-4xl mx-auto">

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-semibold mb-6"
            >
              About Us
            </motion.h1>

            <p className="text-white/80 text-lg leading-relaxed">
              Pengbo Intelligence Lab is a Hong Kong-based research and technology company focused on climate risk, ESG-related financial analysis, and insurance analytics. We develop models and tools to help organizations understand uncertainty and its implications for business decisions.
            </p>

          </div>
        </section>

        {/* MAIN CONTENT */}
        <section className="px-6 md:px-20 pb-24">
          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">

            {/* TEXT */}
            <div>
              <p className="mb-6 leading-relaxed text-black/90">
                We focus on the full disaster lifecycle—from prediction and early
                warning to emergency evacuation, rescue, and risk assessment.
                Our AI agents integrate real-time data across typhoons, storm
                surges, coastal erosion, and inland flooding to deliver intelligent
                decision support for complex, high-risk environments.
              </p>

              <p className="leading-relaxed text-black/80">
                By empowering governments, communities, and first responders with
                adaptive and autonomous tools, our mission is to reduce human and
                economic losses—making proactive disaster management accessible,
                efficient, and scalable.
              </p>
            </div>

            {/* IMAGE */}
            <div className="overflow-hidden rounded-xl">
              <img
                src="/about/office1.png"
                alt="Pengbo Office"
                className="w-full h-80 object-cover"
              />
            </div>

          </div>
        </section>

        {/* IMAGE GRID */}
        <section className="px-6 md:px-20 pb-24">
          <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">

            {["office4.jpg", "office2.jpg", "office3.jpg"].map((img, i) => (
              <div key={i} className="overflow-hidden rounded-xl">
                <img
                  src={`/about/${img}`}
                  alt="Office"
                  className="w-full h-64 object-cover hover:scale-105 transition duration-500"
                />
              </div>
            ))}

          </div>
        </section>

        {/* CONTACT INFO */}
        <section className="bg-black text-white py-20 px-6 md:px-20">
          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10">

            <div>
              <h2 className="text-2xl font-semibold mb-6">Contact</h2>

              <p className="mb-2">Email: info@pbintelligences.com</p>
              <p className="mb-2">Telephone: +852 5348 2116</p>
              <p className="mb-2">
                Website: https://pbintelligences.com/
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold mb-6">Address</h2>

              <p className="text-white/80 leading-relaxed">
                Units 603–608, Level 6, Core C Cyberport 3,
                <br />
                100 Cyberport Road, Hong Kong
              </p>
            </div>

          </div>
        </section>

      </main>
    </>
  );
}
