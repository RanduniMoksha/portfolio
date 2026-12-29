"use client";

import { Fragment, ReactNode, useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";

export default function ScrollHighlightText({ text, className = "" }: { text: string; className?: string }) {
  const containerRef = useRef<HTMLParagraphElement>(null);

  // Tracks scroll progress while this paragraph moves up the screen
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.8", "end 0.4"],
  });

  const words = text.split(" ");

  return (
    <p ref={containerRef} className={`text-2xl font-semibold leading-snug md:text-4xl ${className}`}>
      {words.map((word, index) => (
        <Fragment key={index}>
          <Word progress={scrollYProgress} range={[index / words.length, (index + 1) / words.length]}>
            {word}
          </Word>{" "}
        </Fragment>
      ))}
    </p>
  );
}

function Word({ children, progress, range }: { children: ReactNode; progress: MotionValue<number>; range: [number, number] }) {
  // Goes from dim (0.2) to bright (1)
  const opacity = useTransform(progress, range, [0.2, 1]);

  return (
    <motion.span style={{ opacity }} className="text-white motion-reduce:!opacity-100">
      {children}
    </motion.span>
  );
}
