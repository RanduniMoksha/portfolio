"use client";

import Image from "next/image";
import { Poppins } from "next/font/google";
import { accent } from "./ui";
import { ArrowRight, Download } from "lucide-react";
import { MotionConfig, motion, type Variants } from "motion/react";

const poppins = Poppins({ subsets: ["latin"], weight: ["700", "800"] });

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.14, delayChildren: 0.1 } },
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

export default function Hero() {
  return (
    <MotionConfig reducedMotion="user">
    <section id="home" className="scroll-mt-20">
      <div className="relative flex flex-col overflow-hidden bg-[#0b0b1f] md:min-h-[calc(100svh-4rem)] md:justify-center">
        {/* background blocks */}

        {/* heading and buttons */}
        <motion.div variants={container} initial="hidden" animate="visible" className="relative z-10 px-6 py-12 md:pl-[8%]">
          <motion.h1 variants={item} className={`${poppins.className} text-[clamp(2.4rem,5.4vw,6.5rem)] font-extrabold leading-[1.15] tracking-tight`}>
            <span className={accent}>AI/ML</span> &amp; Full-Stack
            <br />
            Development
          </motion.h1>
          <motion.p variants={item} className={`${poppins.className} mt-6 text-[clamp(1.8rem,4.2vw,5rem)] font-bold leading-[1.2] tracking-tight`}>
            Building <span className={accent}>Intelligent</span>
            <br />
            Software Solutions
          </motion.p>
          <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-4">
            <motion.a
              {...press}
              href="#contact"
              className="group inline-flex h-14 min-w-44 items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#8a6bff] to-[#6d4aff] px-8 text-sm font-semibold text-white shadow-[0_10px_30px_-8px_rgba(116,85,255,.7)] ring-1 ring-inset ring-white/20 transition-[box-shadow,background-color,border-color] duration-200 hover:shadow-[0_16px_36px_-8px_rgba(116,85,255,.85)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-400"
            >
              Hire me
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </motion.a>
            <motion.a
              {...press}
              href="/resume.pdf"
              download
              className="group inline-flex h-14 min-w-44 items-center justify-center gap-2 rounded-full border border-violet-300/25 bg-white/5 px-8 text-sm font-semibold text-white transition-[box-shadow,background-color,border-color] duration-200 hover:border-violet-300/60 hover:bg-violet-400/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-400"
            >
              Resume
              <Download size={18} className="text-violet-300 transition-transform group-hover:translate-y-0.5" />
            </motion.a>
          </motion.div>
        </motion.div>

        {/* photo with introduction */}
        <div className="relative h-[34rem] overflow-hidden md:absolute md:bottom-0 md:right-0 md:top-6 md:h-auto md:w-[46%]">
          <motion.div
            aria-hidden="true"
            animate={{ opacity: [0.25, 0.5, 0.25], scale: [0.96, 1.05, 0.96] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-x-[10%] bottom-[20%] top-[8%] rounded-full bg-purple-600/60 blur-2xl"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative"
          >
            <Image src="/profile.jpeg" alt="Randuni Moksha" width={1000} height={1000} priority quality={90} sizes="(min-width: 768px) 46vw, 100vw" className="mx-auto -mt-[7%] h-auto w-[80%]" />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b1f]/95 via-transparent via-45% to-transparent" />
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45, ease: "easeOut" }}
            className="absolute inset-x-0 bottom-0 z-20 px-6 pb-10 md:px-[10%]"
          >
            <p className="text-xl text-violet-400">Hey, I’m</p>
            <p className="mt-2 text-3xl font-bold">Randuni Moksha</p>
            <p className="mt-3 max-w-md text-sm leading-6 text-slate-300">
              Computer Science undergraduate at UCSC, passionate about Software Engineering and AI/ML, with experience building full-stack applications and intelligent solutions.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
    </MotionConfig>
  );
}