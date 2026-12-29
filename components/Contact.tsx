import { card, primary, ghost, section, Title } from "./ui";

// Replace with your own links
const email = "mailto:you@example.com";
const linkedin = "https://linkedin.com/in/your-username";
const github = "https://github.com/your-username";
const social = [["GitHub", github], ["LinkedIn", linkedin], ["Email", email]];

export default function Contact() {
  return (
    <section id="contact" className={section}>
      <div className={`${card} px-6 py-12 text-center`}>
        <Title eyebrow="Let’s connect" sub="I’m always open to discussing new projects, creative ideas, or opportunities to be part of your visions.">Get In Touch</Title>
        <div className="flex flex-wrap justify-center gap-4">
          <a href={email} className={primary}>Send me an email</a>
          <a href={linkedin} className={ghost}>Connect on LinkedIn</a>
        </div>
        <div className="mt-10 border-t border-white/10 pt-6">
          <p className="mb-4 text-xs text-slate-400">Find me on social media</p>
          <div className="flex flex-wrap justify-center gap-3">
            {social.map(([label, href]) => (
              <a key={label} href={href} className="rounded-full bg-[#222140] px-5 py-2 text-xs hover:bg-[#2a2842]">{label}</a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
