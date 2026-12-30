"use client";

import { useEffect, useState } from "react";

const nav = ["Home", "About", "Skills", "Projects", "Contact"];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const sections = nav
      .map((name) => document.getElementById(name.toLowerCase()))
      .filter((section): section is HTMLElement => section !== null);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;

        const marker = window.innerHeight * 0.36;
        const current = sections.find((section) => {
          const bounds = section.getBoundingClientRect();
          return bounds.top <= marker && bounds.bottom > marker;
        });
        const closest = current ?? sections.reduce((nearest, section) => {
          const bounds = section.getBoundingClientRect();
          const distance = bounds.top > marker ? bounds.top - marker : marker - bounds.bottom;
          const nearestBounds = nearest.getBoundingClientRect();
          const nearestDistance = nearestBounds.top > marker ? nearestBounds.top - marker : marker - nearestBounds.bottom;
          return distance < nearestDistance ? section : nearest;
        });

        setActiveSection(closest.id);
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-20 bg-[#0b0b1f]/85 backdrop-blur max-md:hidden">
      <nav className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 md:px-[4%]">
        <a href="#home" className="font-bold">Randuni Moksha</a>
        <div className="flex gap-5 text-sm text-slate-300">
          {nav.map((label) => (
            <a
              key={label}
              href={`#${label.toLowerCase()}`}
              className={activeSection === label.toLowerCase() ? "text-violet-400" : "hover:text-violet-400"}
            >
              {label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
