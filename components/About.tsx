import { accent, section, Pills, Title } from "./ui";

export default function About() {
  return (
    <section id="about" className={section}>
      <Title eyebrow="Who I am"><span className={accent}>About me</span></Title>
      <p className="mb-6 inline-block rounded-full bg-[#222140] px-4 py-2 text-xs text-slate-300">Computer Science undergraduate · University of Colombo School of Computing</p>
          <h3 className="mb-4 text-2xl font-bold">Passionate about Software Engineering and Artificial Intelligence.</h3>
      <div className="mb-6 space-y-2 text-sm leading-7 text-slate-400">
        <p>I’m a Computer Science undergraduate passionate about building scalable software and intelligent applications. My experience spans full-stack development, backend engineering, and applied AI.</p>
        <p>I enjoy working across the software development lifecycle, from designing web applications and RESTful APIs to integrating Machine Learning, LLMs, and Retrieval-Augmented Generation (RAG) into intelligent systems.</p>
        <p>Driven by curiosity, I’m always exploring emerging technologies and turning ideas into reliable, user-focused software.</p>
      </div>
      <Pills items="Full-stack,Backend,Machine Learning,LLMs & Generative AI,RAG & Intelligent Retrieval" />
    </section>
  );
}
