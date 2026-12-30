export const card = "rounded-2xl bg-[#16152d]";
export const primary = "rounded-full bg-[#7455ff] px-7 py-3 text-sm font-semibold transition hover:brightness-110";
export const ghost = "rounded-full bg-[#2a2842] px-7 py-3 text-sm font-semibold transition hover:brightness-125";
export const accent = "text-violet-400";
export const section = "mx-auto max-w-6xl scroll-mt-20 px-6 py-16 max-md:scroll-mt-24 max-md:px-5";

export function Pills({ items }: { items: string }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.split(",").map((i) => (
        <li key={i} className="rounded-full bg-[#222140] px-3.5 py-1.5 text-xs text-slate-300">{i}</li>
      ))}
    </ul>
  );
}

export function Title({ children, sub, eyebrow }: { children: React.ReactNode; sub?: string; eyebrow?: string }) {
  return (
    <div className="mb-10 text-center">
      {eyebrow && <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">{eyebrow}</p>}
      <h2 className="text-3xl font-bold md:text-4xl">{children}</h2>
      {sub && <p className="mt-3 text-sm text-slate-400">{sub}</p>}
    </div>
  );
}
