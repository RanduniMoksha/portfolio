"use client";

import { ReactNode, useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

export default function SpotlightCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  // 0 = card enters from the bottom, 1 = card leaves at the top
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  // Sharp and full size through the middle, dim, small and soft at the edges
  const points = [0, 0.35, 0.65, 1];
  const opacity = useTransform(scrollYProgress, points, [0.25, 1, 1, 0.25]);
  const scale = useTransform(scrollYProgress, points, [0.9, 1, 1, 0.9]);
  const filter = useTransform(scrollYProgress, points, ["blur(3px)", "blur(0px)", "blur(0px)", "blur(3px)"]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ opacity, scale, filter }} className="motion-reduce:!transform-none motion-reduce:!opacity-100 motion-reduce:!filter-none max-md:h-full">
        {children}
      </motion.div>
    </div>
  );
}
