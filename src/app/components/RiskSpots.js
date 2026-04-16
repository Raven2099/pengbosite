"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const randomPos = () => ({ top: Math.random() * 90 + 5, left: Math.random() * 90 + 5 });

function Dot({ initialDelay }) {
  const [cycle, setCycle] = useState(0);
  const [pos, setPos] = useState(null);
  const [size] = useState(() => Math.random() * 8 + 4);
  const [intensity] = useState(() => Math.random());

  useEffect(() => {
    setPos(randomPos());
  }, [cycle]);

  if (!pos) return null;

  return (
    <motion.div
      key={cycle}
      className="absolute rounded-full bg-red-500"
      style={{
        top: `${pos.top}%`,
        left: `${pos.left}%`,
        width: `${size}px`,
        height: `${size}px`,
        boxShadow: "none",
      }}
      animate={{ opacity: [0, 0.5 * intensity, 0] }}
      transition={{ duration: 5, delay: cycle === 0 ? initialDelay : 0, ease: "easeInOut" }}
      onAnimationComplete={() => setCycle((c) => c + 1)}
    />
  );
}

export default function RiskSpots() {
  return (
    <div className="absolute inset-0 pointer-events-none">
      {Array.from({ length: 17 }, (_, i) => <Dot key={i} initialDelay={Math.random() * 2} />)}
    </div>
  );
}
