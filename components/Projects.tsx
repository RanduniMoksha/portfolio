"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, type Variants } from "motion/react";
import { projects } from "@/data/projects";
import { extras } from "@/data/projectExtras";
import { ArrowRight, ArrowUpRight, Code2, Play } from "lucide-react";
import { section, Title } from "./ui";
import SpotlightCard from "@/components/SpotlightCard";

const isVideo = (src: string) => src.endsWith(".mp4");

const DELAY = 4; // seconds between slides

const slide: Variants = {
  enter: (dir: number) => ({ x: dir * 40, opacity: 0, scale: 0.98 }),
  center: { x: 0, opacity: 1, scale: 1, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } },
  exit: (dir: number) => ({ x: dir * -40, opacity: 0, scale: 0.98, transition: { duration: 0.25 } }),
};

const button = "inline-flex h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold text-white";

const hover = { whileHover: { scale: 1.04, y: -2 }, whileTap: { scale: 0.97 } };

export function Gallery({ name, media, autoPlay = true }: { name: string; media: string[]; autoPlay?: boolean }) {
  const [[index, direction], setPage] = useState([0, 1]);
  const [paused, setPaused] = useState(false);
  const reducedMotion = useReducedMotion();
  const strip = useRef<HTMLDivElement>(null);
  const active = media[index];
  const images = media.filter((src) => !isVideo(src));
  // never auto-advance away from a video, or for people who prefer less motion
  const playing = autoPlay && !paused && !reducedMotion && images.length > 1 && !!active && !isVideo(active);

  const show = (next: number) => setPage([next, next > index ? 1 : -1]);

  // keep the selected thumbnail centered in the bar, without scrolling the page
  useEffect(() => {
    const bar = strip.current;
    const thumb = bar?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (!bar || !thumb) return;
    bar.scrollTo({ left: thumb.offsetLeft - (bar.clientWidth - thumb.offsetWidth) / 2, behavior: "smooth" });
  }, [index]);

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => {
      const next = images[(images.indexOf(active) + 1) % images.length];
      setPage([media.indexOf(next), 1]);
    }, DELAY * 1000);
    return () => clearTimeout(timer);
  }, [playing, active, images, media]);

  return (
    <div
      className="min-w-0"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#111026] shadow-[0_30px_70px_-25px_rgba(116,85,255,.6)] max-md:rounded-none max-md:border-0 max-md:bg-transparent max-md:shadow-none">
        <div aria-hidden="true" className="flex gap-1.5 border-b border-white/10 px-4 py-3 max-md:hidden">
          <span className="h-2.5 w-2.5 rounded-full bg-fuchsia-500/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-violet-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
        </div>
      <div className="relative aspect-[16/9] overflow-hidden">
        {!active ? (
          <p className="flex h-full items-center justify-center text-sm text-slate-500">Screenshots coming soon</p>
        ) : (
          <AnimatePresence initial={false} mode="wait" custom={direction}>
            <motion.div key={active} custom={direction} variants={slide} initial="enter" animate="center" exit="exit" className="absolute inset-0">
              {isVideo(active) ? (
                <video src={active} controls playsInline className="h-full w-full object-contain" />
              ) : (
                <Image src={active} alt={`${name} screenshot`} fill quality={90} sizes="(min-width: 768px) 60vw, 100vw" className="object-cover object-top" />
              )}
            </motion.div>
          </AnimatePresence>
        )}
        {playing && (
          <motion.div
            key={active}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: DELAY, ease: "linear" }}
            className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-[#7455ff]"
          />
        )}
      </div>
      </div>
      {media.length > 1 && (
        <motion.div ref={strip} layoutScroll className="relative mt-3 overflow-x-auto p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden max-md:hidden">
          <div className="mx-auto flex w-max gap-2.5">
          {media.map((src, i) => (
            <motion.button
              key={src}
              {...hover}
              type="button"
              onClick={() => show(i)}
              aria-label={isVideo(src) ? `Play ${name} demo video` : `Show ${name} screenshot ${i + 1}`}
              aria-pressed={i === index}
              className={`relative h-12 w-20 shrink-0 overflow-hidden rounded-md border border-white/10 transition-opacity ${i === index ? "" : "opacity-50 hover:opacity-100"}`}
            >
              {isVideo(src) ? (
                <span className="text-xs font-semibold">▶ Demo</span>
              ) : (
                <Image src={src} alt="" fill sizes="80px" className="object-cover object-top" />
              )}
              {i === index && (
                <motion.span
                  layoutId={`active-thumb-${name}`}
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-md border-2 border-violet-400 shadow-[inset_0_0_10px_rgba(167,139,250,.6)]"
                />
              )}
            </motion.button>
          ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}

export default function Projects() {
  const carousel = useRef<HTMLDivElement>(null);
  const [activeProject, setActiveProject] = useState(0);
  const reducedMotion = useReducedMotion();

  const updateActiveProject = () => {
    const track = carousel.current;
    if (!track) return;

    const center = track.getBoundingClientRect().left + track.clientWidth / 2;
    const closest = Array.from(track.children).reduce(
      (nearest, card, index, cards) => {
        const bounds = card.getBoundingClientRect();
        const distance = Math.abs(bounds.left + bounds.width / 2 - center);
        const nearestBounds = cards[nearest].getBoundingClientRect();
        const nearestDistance = Math.abs(nearestBounds.left + nearestBounds.width / 2 - center);
        return distance < nearestDistance ? index : nearest;
      },
      0,
    );

    setActiveProject(closest);
  };

  return (
    <section id="projects" className={section}>
      <Title eyebrow="Portfolio" sub="My latest work in web development, AI/ML and cloud solutions">Featured Projects</Title>
      <div
        ref={carousel}
        onScroll={updateActiveProject}
        className="space-y-8 max-md:-mx-5 max-md:flex max-md:space-y-0 max-md:snap-x max-md:snap-mandatory max-md:gap-4 max-md:overflow-x-auto max-md:px-5 max-md:pb-3 max-md:[scrollbar-width:none] max-md:[&::-webkit-scrollbar]:hidden"
      >
        {projects.map((p, i) => {
          const slug = p.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
          // YouTube link from projectExtras, otherwise the .mp4 in media
          const video = extras[slug]?.youtube || p.media.find(isVideo);

          const { team, github } = extras[slug] ?? {};
          const demo = p.demo && p.demo !== "#" ? p.demo : "";

          return (
          <SpotlightCard key={p.name} className="max-md:h-[640px] max-md:w-[86vw] max-md:shrink-0 max-md:snap-center">
              <article className="group/card relative rounded-[2rem] bg-gradient-to-br from-[#7455ff]/70 via-white/10 to-fuchsia-500/50 p-px transition duration-300 hover:-translate-y-1 hover:shadow-[0_30px_80px_-30px_rgba(116,85,255,.7)] max-md:h-full">
                <div className={`relative grid items-center gap-10 overflow-hidden rounded-[calc(2rem-1px)] bg-[#131228] p-6 md:p-10 max-md:h-full max-md:grid-rows-[auto_1fr] max-md:grid-cols-1 max-md:gap-0 max-md:p-0 ${i % 2 ? "lg:grid-cols-[1fr_1.25fr]" : "lg:grid-cols-[1.25fr_1fr]"}`}>
                  <div aria-hidden="true" className={`absolute -top-32 h-72 w-72 rounded-full bg-[#7455ff]/20 blur-3xl transition group-hover/card:bg-[#7455ff]/30 ${i % 2 ? "-right-24" : "-left-24"}`} />
                  <div className={`relative min-w-0 max-md:shrink-0 ${i % 2 ? "lg:order-2" : ""}`}>
                    <Gallery name={p.name} media={p.media.filter((src) => !isVideo(src))} />
                    {p.tags.includes("Live") && (
                      <span className="absolute left-3 top-3 z-10 rounded-full border border-emerald-300/30 bg-[#0b0b1f]/90 px-3 py-1 text-sm font-semibold text-emerald-300 md:hidden">
                        Live
                      </span>
                    )}
                  </div>

                  <div className="relative min-w-0 max-md:flex max-md:min-h-0 max-md:flex-col max-md:p-4">
                    <div className="flex items-start justify-between gap-4 max-md:hidden">
                      <ul className="flex flex-wrap gap-2">
                        {p.tags.map((tag) => (
                          <li key={tag} className={`rounded-full border px-3 py-1 text-xs font-medium ${tag === "Live" ? "border-emerald-400/30 bg-emerald-500/10 text-emerald-300" : "border-violet-400/30 bg-violet-500/10 text-violet-200"}`}>
                            {tag}
                          </li>
                        ))}
                        {team && <li className="rounded-full border border-fuchsia-400/30 bg-fuchsia-500/10 px-3 py-1 text-xs font-medium text-fuchsia-200">{team}</li>}
                      </ul>
                      <span aria-hidden="true" className="text-5xl font-extrabold leading-none text-white/10">{String(i + 1).padStart(2, "0")}</span>
                    </div>

                    <h3 className="mt-3 text-4xl font-extrabold tracking-tight max-md:mt-0 max-md:text-2xl">{p.name}</h3>
                    <p className="mt-1 bg-gradient-to-r from-violet-300 to-fuchsia-300 bg-clip-text font-semibold text-transparent max-md:line-clamp-1 max-md:text-base">{p.sub}</p>
                    <p className="mt-4 line-clamp-4 text-sm leading-7 text-slate-400 max-md:mt-2 max-md:line-clamp-2 max-md:text-[15px] max-md:leading-6">{p.text}</p>

                    <ul className="mt-5 flex flex-wrap gap-2 max-md:hidden">
                      {p.stack.split(",").map((t) => (
                        <li key={t} className="rounded-md bg-white/5 px-2.5 py-1 text-xs text-slate-300">{t}</li>
                      ))}
                    </ul>
                    <ul className="mt-3 hidden flex-wrap gap-2 max-md:flex">
                      {p.stack.split(",").slice(0, 3).map((t) => (
                        <li key={t} className="rounded-md bg-white/5 px-2.5 py-1 text-xs text-slate-300">{t}</li>
                      ))}
                    </ul>

                    <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/10 pt-6 max-md:mt-auto max-md:flex-col max-md:items-stretch max-md:gap-2 max-md:border-0 max-md:pt-4">
                      <motion.a {...hover} href={`/projects/${slug}`} className={`${button} bg-gradient-to-r from-[#7455ff] to-[#9b5cff] shadow-[0_10px_30px_-10px_rgba(116,85,255,.9)] max-md:w-full max-md:flex-none`}>
                        View Details <ArrowRight size={16} />
                      </motion.a>
                      {video && (
                        <motion.a {...hover} href={video} target="_blank" rel="noopener noreferrer" className={`${button} border border-violet-400/40 hover:bg-violet-500/15 max-md:w-full max-md:flex-none`}>
                          <Play size={15} className="fill-current text-violet-300" /> Demo Video
                        </motion.a>
                      )}
                      {demo && (
                        <motion.a {...hover} href={demo} className={`${button} text-slate-300 hover:text-white max-md:w-full max-md:flex-none`}>
                          Live Demo <ArrowUpRight size={16} />
                        </motion.a>
                      )}
                      {github && (
                        <motion.a {...hover} href={github} target="_blank" rel="noopener noreferrer" className={`${button} text-slate-300 hover:text-white max-md:w-full max-md:flex-none`}>
                          <Code2 size={16} /> GitHub
                        </motion.a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
          </SpotlightCard>
          );
        })}
      </div>
      <div className="mt-4 flex justify-center gap-1 md:hidden" aria-label="Choose a project">
        {projects.map((p, index) => (
          <button
            key={p.name}
            type="button"
            aria-label={`Go to project ${index + 1}: ${p.name}`}
            aria-current={activeProject === index ? "true" : undefined}
            onClick={() => carousel.current?.children[index]?.scrollIntoView({
              behavior: reducedMotion ? "auto" : "smooth",
              block: "nearest",
              inline: "center",
            })}
            className="flex size-11 items-center justify-center"
          >
            <span className={`h-2 rounded-full transition-all ${activeProject === index ? "w-6 bg-violet-400" : "w-2 bg-white/30"}`} />
          </button>
        ))}
      </div>
    </section>
  );
}