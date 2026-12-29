// Edit only this file to add or change projects.
// Leave details or demo as "" to hide that button.

type Project = {
  name: string;
  sub: string;
  text: string;
  tags: string[];
  stack: string; // separate with commas, no spaces
  media: string[]; // screenshots and .mp4 videos from public/
  details: string;
  demo: string;
};

export const projects: Project[] = [

{
  name: "Nexora",
  sub: "Smart University Guidance System",
  text: "A full-stack university guidance platform helping Sri Lankan A/L students discover suitable degree programmes based on their results and eligibility, featuring an AI-powered advisor using a hybrid RAG architecture.",
  tags: [
    "Live",
    "Full-Stack Development",
    "AI / RAG"
  ],
  stack: "React, Vite, Tailwind CSS, Python, FastAPI, PostgreSQL, pgvector, Google Gemini, JWT",
  media: [
    "/projects/nexora/1.png",
    "/projects/nexora/2.png",
    "/projects/nexora/3.png",
    "/projects/nexora/4.png",
    "/projects/nexora/5.png",
    "/projects/nexora/6.png",
    "/projects/nexora/7.png",
    "/projects/nexora/8.png",
    "/projects/nexora/9.png",
    "/projects/nexora/10.png",
    "/projects/nexora/11.png",
    "/projects/nexora/13.png",
    "/projects/nexora/12.png",
  ],
  details: "#",
  demo: "https://smart-university-guidance-lk-7b3n.vercel.app/",
},

{
  name: "LankaLex",
  sub: "AI-Powered Sri Lankan Legal Information Assistant",
  text: "A privacy-focused AI legal assistant that uses RAG and locally running language models to provide context-grounded answers about selected Sri Lankan laws.",
  tags: [
    "Completed Project",
    "AI/ML",
    "Retrieval-Augmented Generation",
    "Full-Stack Development"
  ],
  stack: "React,Python,FastAPI,ChromaDB,BM25,Ollama,SQLite",
  media: ["/projects/lankalex/1.png"],
  details: "#",
  demo: "https://www.youtube.com/watch?v=wN-S6DjBIdg&t=2s",
},
  {
    name: "Project 3",
    sub: "Short subtitle",
    text: "Two sentences about what it does.",
    tags: ["Completed Project"],
    stack: "React",
    media: [],
    details: "#",
    demo: "#",
  },
  {
    name: "Project 4",
    sub: "Short subtitle",
    text: "Two sentences about what it does.",
    tags: ["Completed Project"],
    stack: "React",
    media: [],
    details: "#",
    demo: "#",
  },
  {
    name: "Project 5",
    sub: "Short subtitle",
    text: "Two sentences about what it does.",
    tags: ["Completed Project"],
    stack: "React",
    media: [],
    details: "#",
    demo: "#",
  },
  {
    name: "Project 6",
    sub: "Short subtitle",
    text: "Two sentences about what it does.",
    tags: ["Completed Project"],
    stack: "React",
    media: [],
    details: "#",
    demo: "#",
  },
  {
    name: "Project 7",
    sub: "Short subtitle",
    text: "Two sentences about what it does.",
    tags: ["Completed Project"],
    stack: "React",
    media: [],
    details: "#",
    demo: "#",
  },
];