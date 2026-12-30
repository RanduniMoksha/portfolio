import { Montserrat } from "next/font/google";
import Navbar from "@/components/Navbar";
import MobileNav from "@/components/MobileNav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Learning from "@/components/Learning";
import Contact from "@/components/Contact";

import Reveal from "@/components/Reveal";
import styles from "@/components/animations.module.css";
import PortfolioChat from "@/components/PortfolioChat";

const font = Montserrat({ subsets: ["latin"] });

export default function Home() {
  return (
    <div className={`${font.className} min-h-screen bg-[#0b0b1f] text-white`}>
      <MobileNav />
      <div className="max-md:overflow-x-clip">
        <style>{`html{scroll-behavior:smooth;font-size:110%}`}</style>
        <Navbar />
        <main>
          <Reveal><Hero /></Reveal>
          <Reveal><About /></Reveal>
          <Reveal><Skills /></Reveal>
          <Projects />
          <Learning />
          <Contact />
        </main>
      </div>
      <PortfolioChat />
    </div>
  );
}
