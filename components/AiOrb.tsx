"use client";

import { motion, useReducedMotion } from "framer-motion";

export default function AiOrb({ size = 40, isThinking = false }: { size?: number; isThinking?: boolean }) {
  const still = useReducedMotion();
  // Swirl and pulse faster while a reply is being generated.
  const speed = isThinking ? 2.4 : 8;
  const spin = (turn: number, duration: number) =>
    still ? {} : { animate: { rotate: turn }, transition: { duration, repeat: Infinity, ease: "linear" as const } };

  return (
    <div aria-hidden="true" style={{ width: size, height: size }} className="relative shrink-0 select-none">
      {/* Soft halo. A radial gradient stays round, unlike a blurred box. */}
      <motion.div
        className="absolute rounded-full"
        style={{
          inset: -size * 0.25,
          background: "radial-gradient(circle, rgba(139,92,246,0.7) 35%, rgba(99,102,241,0) 70%)",
        }}
        animate={still ? {} : { scale: [1, 1.12, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: isThinking ? 1.4 : 3.5, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Sphere. clip-path keeps the moving layers inside the circle. */}
      <div
        className="absolute inset-0 isolate overflow-hidden rounded-full"
        style={{ clipPath: "circle(50%)", background: "#312e81" }}
      >
        <motion.div
          className="absolute"
          style={{
            inset: "-20%",
            filter: `blur(${size * 0.08}px)`,
            background: "conic-gradient(#6366f1, #a855f7, #312e81, #818cf8, #c084fc, #312e81, #6366f1)",
          }}
          {...spin(360, speed)}
        />
        <motion.div
          className="absolute inset-0"
          style={{
            background: "radial-gradient(circle at 68% 70%, rgba(216,180,254,0.9), rgba(216,180,254,0) 45%)",
          }}
          {...spin(-360, speed * 1.4)}
        />
        {/* Highlight and rim give it a glass depth. */}
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background: "radial-gradient(circle at 32% 26%, rgba(255,255,255,0.85), rgba(255,255,255,0) 32%)",
            boxShadow: `inset 0 0 ${size * 0.18}px rgba(224,231,255,0.65), inset 0 0 0 1px rgba(255,255,255,0.35)`,
          }}
        />
      </div>
    </div>
  );
}