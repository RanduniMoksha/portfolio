import Link from "next/link";
import { Montserrat } from "next/font/google";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Code2 } from "lucide-react";
import { projects } from "@/data/projects";
import { primary } from "@/components/ui";
import { Gallery } from "@/components/Projects";
import Reveal from "@/components/Reveal";
import { extras } from "@/data/projectExtras";

const font = Montserrat({ subsets: ["latin"] });

const toSlug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// works with watch?v=, youtu.be/, shorts/ and embed/ links
const youtubeId = (url = "") => url.match(/(?:v=|youtu\.be\/|shorts\/|embed\/)([\w-]{11})/)?.[1];

const panel = "rounded-3xl border border-white/10 bg-[#16152d]";
const chip = "rounded-full border border-violet-400/25 bg-violet-500/10 px-3 py-1.5 text-xs text-violet-200";

function Heading({ number, children }: { number: number; children: string }) {
  return (
    <div>
      <p className="text-xs font-bold tracking-[0.25em] text-violet-400">{String(number).padStart(2, "0")}</p>
      <h2 className="mt-2 text-2xl font-bold text-white md:text-3xl">{children}</h2>
    </div>
  );
}

export function generateStaticParams() {
  return projects.map((p) => ({ slug: toSlug(p.name) }));
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const index = projects.findIndex((p) => toSlug(p.name) === slug);
  if (index === -1) notFound();

  const p = projects[index];
  const next = projects[(index + 1) % projects.length];
  const extra = extras[slug] ?? {};
  const list = extra.features;
  const demo = p.demo && p.demo !== "#" ? p.demo : "";
  const video = youtubeId(extra.youtube);
  // only sections with content are shown, and they are numbered in order
  const showcases = [
    { title: "AI Chatbot", data: extra.chatbot },
    { title: "Admin Dashboard", data: extra.admin },
  ].flatMap(({ title, data }) => (data ? [{ title, ...data }] : []));
  let number = 1;

  return (
    <div className={`${font.className} min-h-screen bg-[#0b0b1f] text-white`}>
      <main className="mx-auto max-w-6xl px-6 py-10">
        <Link href="/#projects" className="inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-white">
          <ArrowLeft size={16} /> Back to projects
        </Link>

        <Reveal>
          <header className="mt-10 grid items-end gap-8 lg:grid-cols-[1.5fr_1fr]">
            <div>
              <ul className="flex flex-wrap gap-2">
                {p.tags.map((tag) => (
                  <li key={tag} className={tag === "Live" ? "rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1.5 text-xs text-emerald-300" : chip}>
                    {tag}
                  </li>
                ))}
                {extra.team && <li className={chip}>{extra.team}</li>}
              </ul>
              <h1 className="mt-5 text-5xl font-extrabold tracking-tight md:text-7xl">{p.name}</h1>
              <p className="mt-3 text-xl font-medium text-violet-300">{p.sub}</p>
              {(demo || video || extra.github) && (
                <div className="mt-7 flex flex-wrap gap-4">
                  {demo && <a href={demo} className={primary}>Live Demo</a>}
                  {video && <a href="#demo" className={primary}>Watch Demo</a>}
                  {extra.github && (
                    <a href={extra.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-violet-400/40 px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-500/15">
                      <Code2 size={16} /> GitHub
                    </a>
                  )}
                </div>
              )}
            </div>
            <div className="border-l-2 border-[#7455ff] pl-6">
              <h2 className="text-xs uppercase tracking-[0.25em] text-slate-400">Built with</h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {p.stack.split(",").map((t) => (
                  <li key={t} className={chip}>{t}</li>
                ))}
              </ul>
            </div>
          </header>
        </Reveal>

        <Reveal delay={150} className="mt-12">
          <Gallery key={p.name} name={p.name} media={p.media} />
        </Reveal>

        <Reveal className="mt-24">
          <section className="grid gap-6 md:grid-cols-[1fr_2fr]">
            <Heading number={number++}>Overview</Heading>
            <div className="space-y-5 text-lg leading-8 text-slate-300">
              {(extra.overview ?? [p.text]).map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>
        </Reveal>

        {list && list.length > 0 && (
          <Reveal className="mt-24">
            <section>
              <Heading number={number++}>Key features</Heading>
              <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {list.map((f) => (
                  <li key={f} className={`${panel} p-6 transition hover:-translate-y-1 hover:border-violet-500/40`}>
                    <CheckCircle2 size={24} className="text-violet-400" />
                    <p className="mt-4 text-sm leading-6 text-slate-200">{f}</p>
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>
        )}

        {video && (
          <Reveal className="mt-24">
            <section id="demo" className="scroll-mt-8">
              <Heading number={number++}>Demo video</Heading>
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${video}`}
                title={`${p.name} demo video`}
                allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                loading="lazy"
                className={`${panel} mt-8 aspect-video w-full`}
              />
            </section>
          </Reveal>
        )}

        {showcases.map((item, i) => (
          <Reveal key={`${slug}-${item.title}`} className="mt-24">
            <section className={item.images.length ? "grid items-center gap-8 lg:grid-cols-5" : `${panel} p-8`}>
              <div className={item.images.length ? `lg:col-span-2 ${i % 2 ? "lg:order-2" : ""}` : ""}>
                <Heading number={number++}>{item.title}</Heading>
                <p className="mt-4 leading-7 text-slate-400">{item.text}</p>
              </div>
              {item.images.length > 0 && (
                <div className="min-w-0 lg:col-span-3">
                  <Gallery name={`${p.name} ${item.title}`} media={item.images} />
                </div>
              )}
            </section>
          </Reveal>
        ))}

        <Link href={`/projects/${toSlug(next.name)}`} className="group mt-24 flex items-center justify-between gap-4 border-t border-white/10 py-8">
          <span>
            <span className="block text-xs uppercase tracking-[0.25em] text-slate-400">Next project</span>
            <span className="mt-2 block text-3xl font-bold text-white transition group-hover:text-violet-300">{next.name}</span>
          </span>
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-[#7455ff] transition group-hover:translate-x-1">
            <ArrowRight size={22} />
          </span>
        </Link>
      </main>
    </div>
  );
}