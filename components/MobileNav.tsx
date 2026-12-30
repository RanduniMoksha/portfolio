"use client";

import { useEffect, useRef, useState } from "react";
import { Briefcase, Code2, Home, Mail, Menu, User, X } from "lucide-react";

const links = [
  { id: "home", label: "Home", Icon: Home },
  { id: "about", label: "About", Icon: User },
  { id: "skills", label: "Skills", Icon: Code2 },
  { id: "projects", label: "Projects", Icon: Briefcase },
  { id: "contact", label: "Contact", Icon: Mail },
];

export default function MobileNav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => {
      let current = "home";
      for (const { id } of links) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) {
          current = id;
        }
      }
      const atBottom =
        window.innerHeight + window.scrollY >= document.body.scrollHeight - 4;
      setActive(atBottom ? "contact" : current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header ref={ref} className="fixed left-4 right-4 top-3 z-[100] md:hidden">
      <div className="flex h-14 w-full items-center justify-between rounded-2xl border border-white/10 bg-[#12122a] pl-5 pr-2 shadow-lg shadow-black/40">
        <a href="#home" className="text-lg font-bold text-white">
          Randuni <span className="text-[#b7a4ff]">Moksha</span>
        </a>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="flex h-10 w-10 items-center justify-center rounded-xl text-white active:bg-white/10"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <nav
        id="mobile-menu"
        className={`mt-2 rounded-2xl border border-white/10 bg-[#12122a] p-2 shadow-2xl shadow-black/60 transition duration-200 motion-reduce:transition-none ${
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
        }`}
      >
        {links.map(({ id, label, Icon }) => (
          <a
            key={id}
            href={`#${id}`}
            onClick={() => setOpen(false)}
            aria-current={active === id ? "true" : undefined}
            className={`flex h-12 items-center gap-3 rounded-xl px-4 text-[15px] ${
              active === id ? "bg-[#7c5cff]/25 text-white" : "text-[#d6d6e7]"
            }`}
          >
            <Icon size={18} className="text-[#b7a4ff]" />
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}
