"use client";

import Image from "next/image";
import { Poppins } from "next/font/google";
import { ArrowRight, Download } from "lucide-react";
import { MotionConfig, motion, useReducedMotion, type Variants } from "motion/react";
import type { ReactNode } from "react";

const poppins = Poppins({ subsets: ["latin"], weight: ["700", "800"] });

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.14, delayChildren: 0.38 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const press = {
  whileHover: { scale: 1.04, y: -2 },
  whileTap: { scale: 0.97 },
  transition: { type: "spring", stiffness: 350, damping: 20 },
} as const;

// One headline line that slides up from behind a mask.
function Line({ order, children }: { order: number; children: ReactNode }) {
  return (
    <span className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
      <motion.span
        initial={{ y: "105%", opacity: 0 }}
        animate={{ y: "0%", opacity: 1 }}
        transition={{ duration: 0.65, delay: 0.1 + order * 0.12, ease: [0.22, 1, 0.36, 1] }}
        className="block"
      >
        {children}
      </motion.span>
    </span>
  );
}

// Keyword with a looping purple gradient.
function Shimmer({ children }: { children: ReactNode }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.span
      animate={reduceMotion ? undefined : { backgroundPosition: ["0% 50%", "200% 50%"] }}
      transition={{ duration: 4.5, repeat: Infinity, ease: "linear" }}
      style={{ backgroundSize: "200% auto" }}
      className="inline-block bg-gradient-to-r from-[#a78bfa] via-[#c4b5fd] to-[#a78bfa] bg-clip-text text-transparent"
    >
      {children}
    </motion.span>
  );
}

export default function Hero() {
  return (
    <MotionConfig reducedMotion="user">
    <section id="home" className="scroll-mt-20 max-md:scroll-mt-24">
      <div className="relative flex flex-col overflow-hidden bg-[#0b0b1f] max-md:items-center max-md:px-7 max-md:pt-28 max-md:pb-12 md:min-h-[100svh] md:justify-center">
        {/* background blocks */}

        {/* heading and buttons */}
        <motion.div variants={container} initial="hidden" animate="visible" className="relative z-10 px-6 py-12 max-md:w-full max-md:px-0 max-md:py-0 max-md:text-center md:pl-[8%]">
          <h1 className={`${poppins.className} text-[clamp(2.5rem,5.55vw,6.6rem)] font-extrabold leading-[1.15] tracking-tight max-md:text-[46px] max-md:leading-tight max-md:text-white max-md:text-balance`}>
            <Line order={0}>
              <Shimmer>AI/ML</Shimmer> &amp; <span className="max-md:whitespace-nowrap">Full-Stack</span>
            </Line>
            <Line order={1}>Development</Line>
          </h1>
          <p className={`${poppins.className} mt-6 text-[clamp(1.9rem,4.35vw,5.1rem)] font-bold leading-[1.2] tracking-tight max-md:mt-3 max-md:text-3xl max-md:font-medium max-md:leading-snug max-md:text-white max-md:text-balance`}>
            <Line order={2}>
              Building <Shimmer>Intelligent</Shimmer>
            </Line>
            <Line order={3}>Software Solutions</Line>
          </p>
          <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-4 max-md:mt-6 max-md:w-full max-md:flex-col max-md:flex-nowrap max-md:justify-center max-md:gap-3">
            <motion.a
              {...press}
              href="#contact"
              className="group inline-flex h-14 min-w-44 items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#7c3aed] to-[#6d28d9] px-8 text-sm font-semibold text-white shadow-[0_10px_30px_-8px_rgba(124,58,237,.7)] ring-1 ring-inset ring-white/20 transition-[box-shadow,background-color,border-color] duration-200 hover:shadow-[0_16px_36px_-8px_rgba(124,58,237,.85)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-400 max-md:h-14 max-md:w-full max-md:max-w-[280px] max-md:min-w-0 max-md:flex-none max-md:justify-center max-md:text-base"
            >
              Hire me
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </motion.a>
            <motion.a
              {...press}
              href="/resume.pdf"
              download
              className="group inline-flex h-14 min-w-44 items-center justify-center gap-2 rounded-full border border-violet-300/25 bg-white/5 px-8 text-sm font-semibold text-white transition-[box-shadow,background-color,border-color] duration-200 hover:border-violet-300/60 hover:bg-violet-400/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-400 max-md:h-14 max-md:w-full max-md:max-w-[280px] max-md:min-w-0 max-md:flex-none max-md:justify-center max-md:text-base"
            >
              Resume
              <Download size={18} className="text-violet-300 transition-transform group-hover:translate-y-0.5" />
            </motion.a>
          </motion.div>
        </motion.div>

        {/* photo with introduction */}
        <div className="relative h-[34rem] overflow-hidden max-md:mt-0 max-md:h-auto max-md:w-full max-md:max-w-none max-md:overflow-visible md:absolute md:bottom-0 md:right-0 md:top-6 md:h-auto md:w-[46%]">
          <motion.div
            aria-hidden="true"
            animate={{ opacity: [0.25, 0.5, 0.25], scale: [0.96, 1.05, 0.96] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-x-[10%] bottom-[20%] top-[8%] rounded-full bg-purple-600/60 blur-2xl max-md:hidden"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative max-md:mx-auto max-md:aspect-[4/5] max-md:w-[280px] max-md:overflow-hidden max-md:rounded-t-full"
          >
            <Image src="/profile.jpeg" alt="Randuni Moksha" width={1000} height={1000} priority quality={90} sizes="(min-width: 768px) 46vw, 280px" className="mx-auto -mt-[7%] h-auto w-[80%] max-md:mt-0 max-md:h-full max-md:w-full max-md:object-cover max-md:object-top" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-1/4 bg-gradient-to-t from-[#0b0b1f] to-transparent max-md:block" />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b1f]/95 via-transparent via-45% to-transparent max-md:hidden" />
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45, ease: "easeOut" }}
            className="absolute inset-x-0 bottom-0 z-20 px-6 pb-10 max-md:static max-md:mt-3 max-md:px-0 max-md:pb-0 max-md:text-center md:px-[10%]"
          >
            <p className="text-xl text-violet-400 max-md:text-xl max-md:text-[#b7a4ff]">Hey, I’m</p>
            <p className="mt-2 text-3xl font-bold max-md:mt-1 max-md:text-3xl">Randuni Moksha</p>
            <p className="mt-3 max-w-md text-sm leading-6 text-slate-300 max-md:mx-auto max-md:w-full max-md:px-2 max-md:text-left max-md:text-base max-md:leading-7 max-md:text-[#d6d6e7]">
            Computer Science undergraduate at UCSC, passionate about Software Engineering and AI/ML, with experience building full-stack applications and intelligent solutions.
          </p>
          </motion.div>
        </div>
      </div>
    </section>
    </MotionConfig>
  );
}