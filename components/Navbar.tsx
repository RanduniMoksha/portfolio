const nav = ["Home", "About", "Skills", "Projects", "Contact"];
export default function Navbar() {
  return (
    <header className="sticky top-0 z-20 bg-[#0b0b1f]/85 backdrop-blur">
      <nav className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 md:px-[4%]">
        <a href="#home" className="font-bold">Randuni Moksha</a>
        <div className="flex gap-5 text-sm text-slate-300">
          {nav.map((n) => <a key={n} href={`#${n.toLowerCase()}`} className="hover:text-violet-400">{n}</a>)}
        </div>
      </nav>
    </header>
  );
}
