"use client";

import Image from "next/image";
import { motion, useReducedMotion, MotionConfig, type Variants } from "framer-motion";
import { card, section, Pills, Title } from "./ui";

const learning = [
  ["Backend Engineering", "In Progress", "Building scalable backend systems, RESTful APIs, authentication, database integration, and efficient server-side applications.", "Python,FastAPI,Laravel,Spring Boot,JWT,SQL"],
  ["Full-Stack Web Development", "Completed", "Developing responsive full-stack applications by integrating modern frontend frameworks with backend services and databases.", "React,TypeScript,JavaScript,Vite,Tailwind CSS,PostgreSQL"],
  ["RAG & Intelligent Retrieval", "In Progress", "Exploring Retrieval-Augmented Generation, semantic search, hybrid retrieval, embeddings, and context-grounded AI applications.", "RAG,ChromaDB,BM25,pgvector,Ollama,Qwen2.5"],
  ["Machine Learning & Deep Learning", "Ongoing", "Developing predictive models and deep learning applications through data preprocessing, model training, evaluation, and deployment.", "Python,Scikit-learn,TensorFlow,Pandas,NumPy,Model Evaluation"],
  ["Mobile & IoT Development", "Completed", "Building Android applications and exploring connected device management, Firebase integration, and real-time IoT synchronization.", "Kotlin,Android,Firebase,XML,Material Design"],
  ["Cloud, Deployment & DevOps", "Learning", "Exploring application deployment, containerization, model serving, API testing, and modern software development workflows.", "Docker,Git,GitHub,GitLab,Postman,Render"],
];

const icons = ["bg-violet-600", "bg-emerald-600", "bg-purple-500", "bg-pink-600", "bg-amber-500", "bg-teal-600"];

// Same order as the cards above
const iconFiles = [
  "/icons/backend.png",
  "/icons/fullstack.png",
  "/icons/rag.png",
  "/icons/ml.png",
  "/icons/mobile.png",
  "/icons/cloud.png",
];

const badges: Record<string, string> = {
  "In Progress": "bg-violet-500/25 text-violet-300",
  Completed: "bg-emerald-500/20 text-emerald-300",
  Ongoing: "bg-amber-500/20 text-amber-300",
  Learning: "bg-teal-500/20 text-teal-300",
};

const gridVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09 } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30, scale: 0.96 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
  hover: { y: -5, transition: { duration: 0.25, ease: "easeOut" } },
};

const iconVariants: Variants = {
  visible: { scale: 1, rotate: 0 },
  hover: { scale: 1.1, rotate: -5, transition: { type: "spring", stiffness: 350, damping: 18 } },
};

export default function Learning() {
  const reduceMotion = useReducedMotion();

  return (
    <MotionConfig reducedMotion="user">
      <section id="learning" className={section}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Title eyebrow="Continuous learning" sub="Exploring new technologies and sharpening skills through hands-on practice projects">Learning Journey</Title>
        </motion.div>

        <motion.div
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          variants={gridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {learning.map(([name, status, text, tags], i) => {
            const pulse = status !== "Completed" && !reduceMotion;

            return (
              <motion.article
                key={name}
                variants={cardVariants}
                whileHover="hover"
                className={`${card} p-5 transition-shadow duration-300 hover:ring-1 hover:ring-purple-500/70`}
              >
                <div className="flex items-start gap-3">
                  <motion.span
                    variants={iconVariants}
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${icons[i % icons.length]}`}
                  >
                    {/* Remove the className if your icons are multicoloured */}
                    <Image src={iconFiles[i]} alt="" width={22} height={22} className="brightness-0 invert" />
                  </motion.span>
                  <div>
                    <h3 className="font-bold">{name}</h3>
                    <motion.span
                      animate={pulse ? { opacity: [0.7, 1, 0.7] } : undefined}
                      transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                      className={`mt-1 inline-block rounded-full px-3 py-1 text-xs ${badges[status]}`}
                    >
                      {status}
                    </motion.span>
                  </div>
                </div>
                <p className="my-4 text-sm leading-6 text-slate-400">{text}</p>
                <Pills items={tags} />
              </motion.article>
            );
          })}
        </motion.div>
      </section>
    </MotionConfig>
  );
}