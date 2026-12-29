type Showcase = { text: string; images: string[] };
type Extra = { overview?: string[]; features?: string[]; youtube?: string; chatbot?: Showcase; admin?: Showcase };

// Extras per project, keyed by the name in the page address.
// Anything you leave out or leave empty is not shown.
export const extras: Record<string, Extra> = {
  nexora: {
    overview: [
      "Nexora is a full-stack university guidance platform for Sri Lankan G.C.E. A/L students. It brings 215 government university degree programmes into one place, so students can explore what is open to them.",
      "Students can find suitable options based on their examination results, subject combinations, Z-Scores and each programme's admission requirements.",
      "An AI-powered advisor built with a hybrid RAG architecture combines semantic retrieval of UGC handbook content with structured database queries to give student-specific guidance.",
      "The platform is built with React, Vite and Tailwind CSS on the front end and Python with FastAPI on the back end, using PostgreSQL with pgvector, Google Gemini and JWT.",
    ],
    features: [
      "Explore 215 government university degree programmes",
      "Find suitable options from A/L results, subject combinations and Z-Scores",
      "AI advisor built on a hybrid RAG architecture",
      "Semantic search of the UGC handbook combined with database queries",
    ],
    youtube: "https://www.youtube.com/watch?v=xEqWCV-O5Fs", // paste your YouTube link here

    // admin: { text: "What admins can do.", images: ["/projects/nexora/admin-1.png"] },
  },
  lankalex: {
  overview: [
    "LankaLex is a privacy-focused AI-powered legal information assistant designed to help users explore selected Sri Lankan laws and understand relevant legal provisions.",
    "The system uses Retrieval-Augmented Generation (RAG) to retrieve relevant legal information from a locally stored legal knowledge base before generating answers.",
    "It combines semantic search using ChromaDB, keyword-based retrieval using BM25, and exact legal section lookup to identify relevant provisions. A neural reranker improves the relevance of retrieved legal content.",
    "The application uses React for the frontend and Python with FastAPI for the backend. It integrates the all-MiniLM embedding model, Qwen2.5 running locally through Ollama, and SQLite for chat history.",
  ],

  features: [
    "Ask questions about selected Sri Lankan laws using natural language",
    "Retrieve relevant legal provisions using semantic and keyword search",
    "Find exact legal sections and display supporting legal content",
    "Generate context-grounded answers using a locally running language model",
    "View relevant legal provisions and source information",
    "Access previous conversations through chat history",
  ],

  youtube: "https://www.youtube.com/watch?v=wN-S6DjBIdg&t=2s",

  // admin: { text: "What admins can do.", images: ["/projects/lankalex/admin-1.png"] },
},
  // lankalex: { youtube: "https://youtu.be/VIDEO_ID" },
};