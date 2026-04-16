"use client";

import { motion } from "framer-motion";

export default function Section({ id, title, children }) {
  return (
    <motion.section
      id={id}
      className="py-28 px-6 md:px-20 bg-[#0B0F1A]"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <h2 className="text-3xl md:text-4xl font-semibold mb-12">
        {title}
      </h2>
      {children}
    </motion.section>
  );
}