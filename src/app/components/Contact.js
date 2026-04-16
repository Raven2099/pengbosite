"use client";

import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section
      id="contact"
      className="bg-[#0B0F1A] text-white py-28 px-6 md:px-20"
    >
      <div className="max-w-5xl mx-auto text-center">

        {/* HEADER */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-5xl font-semibold mb-6"
        >
          Get in Touch
        </motion.h2>

        <p className="text-gray-400 mb-10 max-w-2xl mx-auto">
          Connect with our team to explore how our AI-driven geospatial solutions
          can support your organization’s risk management and decision-making needs.
        </p>

        {/* CTA BUTTONS */}
        <div className="flex flex-col md:flex-row gap-4 justify-center mb-16">

          {/* EMAIL */}
          <a
            href="mailto:info@pbintelligences.com"
            className="px-6 py-3 bg-cyan-500 text-black rounded-lg hover:bg-cyan-400 transition"
          >
            Email Us
          </a>

          {/* PHONE */}
          <a
            href="tel:+85253482116"
            className="px-6 py-3 border border-white/20 rounded-lg hover:border-cyan-400 transition"
          >
            Call +852 5348 2116
          </a>

        </div>

        

      </div>
    </section>
  );
}