"use client";

import { MotionConfig, motion, type Variants } from "motion/react";
import { section, Title } from "./ui";

const skillCategories = [
  {
    title: "Web Development",
    skills: ["React", "Next.js", "TypeScript", "JavaScript", "Vue.js", "HTML5", "CSS3", "Tailwind CSS", "Vite"],
  },
  {
    title: "Backend Development",
    skills: ["Python", "FastAPI", "Laravel", "Spring Boot", "REST APIs", "JWT Authentication", "SQLAlchemy"],
  },
  {
    title: "AI & Machine Learning",
    skills: ["Machine Learning", "Deep Learning", "Small Language Models", "LLMs", "TensorFlow", "Scikit-learn", "RAG", "Embeddings", "Hybrid Search"],
  },
  {
    title: "Database & Search",
    skills: ["PostgreSQL", "MySQL", "SQLite", "ChromaDB", "pgvector", "BM25", "SQL"],
  },
  {
    title: "Mobile & Tools",
    skills: ["Kotlin", "Android", "Firebase", "Docker", "Git", "GitHub", "Postman"],
  },
];

const gridVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1], staggerChildren: 0.03, delayChildren: 0.1 },
  },
};

const pillVariants: Variants = {
  hidden: { opacity: 0, scale: 0.88 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.3, ease: "easeOut" } },
};

export default function SkillsSection() {
  return (
    <MotionConfig reducedMotion="user">
      <section id="skills" className={section}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5 }}
        >
          <Title eyebrow="What I Work With" sub="Technologies I use to build web, mobile and AI solutions">My Skills</Title>
        </motion.div>

        {/* Bento grid: the fifth card spans the full width */}
        <motion.div
          variants={gridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {skillCategories.map((category) => (
            <motion.div
              key={category.title}
              variants={cardVariants}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="rounded-3xl bg-[#16152d] border border-white/10 p-7 md:last:col-span-2 transition-[border-color,box-shadow] duration-300 hover:border-violet-500/40 hover:shadow-[0_20px_50px_-20px_rgba(116,85,255,.5)]"
            >
              <h3 className="text-xl font-bold text-white mb-5">{category.title}</h3>

              <div className="flex flex-wrap gap-2.5">
                {category.skills.map((skill) => (
                  <motion.span
                    key={skill}
                    variants={pillVariants}
                    whileHover={{ scale: 1.07, y: -1 }}
                    whileTap={{ scale: 0.96 }}
                    className="px-3.5 py-1.5 rounded-lg text-sm font-medium bg-violet-500/10 text-violet-200 border border-violet-400/25 hover:bg-[#7455ff]/30 hover:text-white hover:border-violet-400 cursor-default transition-colors"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>
    </MotionConfig>
  );
}