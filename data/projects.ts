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
  text: "A privacy-focused legal RAG chatbot that helps Sri Lankan citizens understand selected laws through simple, context-grounded answers. Features hybrid retrieval, semantic search, BM25, cross-encoder reranking, and locally hosted LLMs.",
  tags: [
    "Completed Project",
    "AI/RAG",
    "Full-Stack Development"
  ],
  stack: "React, Python, FastAPI, ChromaDB, BM25, Ollama, SQLite",
  media: ["/projects/lankalex/1.png",
    "/projects/lankalex/2.png", 
    "/projects/lankalex/3.png",
    "/projects/lankalex/4.png",
    "/projects/lankalex/5.png",
    "/projects/lankalex/6.png",
    "/projects/lankalex/7.png",
    "/projects/lankalex/8.png",
  ],
  details: "#",
  demo: "#",
},

{
  name: "SmartNest",
  sub: "Smart Home Monitoring & Control System",
  text: "An Android-based IoT application for managing and monitoring smart home devices with real-time Firebase integration and device automation.",
  tags: [
    "IoT",
    "Android Development",
    "Firebase",
    "Real-Time Systems"
  ],
  stack: "Kotlin, Android SDK, XML, Firebase, JavaScript, HTML, CSS",
  media: ["/projects/smartnest/1.png",
    "/projects/smartnest/2.png",
  ],
  details: "#",
  demo: "#"
},


{
  name: "Potato Disease Classification",
  sub: "Deep Learning-Based Potato Leaf Disease Detection",
  text: "A machine learning web application that detects potato leaf diseases from uploaded images, classifying them as Healthy, Early Blight, or Late Blight. Provides real-time predictions, confidence scores, and basic disease care recommendations.",
  tags: [
    "Completed Project",
    "Deep Learning",
    "Image Classification",
  ],
  stack: "Python, TensorFlow, FastAPI, React, NumPy, Pillow, Docker, TensorFlow Serving",
  media: ["/projects/potatoDisease/1.png",
    "/projects/potatoDisease/2.png",
    "/projects/potatoDisease/3.png",
    "/projects/potatoDisease/4.png",
  ],
  details: "#",
  demo: "#"
},

{
  name: "Diabetes Prediction System",
  sub: "Machine Learning-Based Diabetes Risk Prediction",
  text: "A machine learning web application that analyzes patient health indicators to predict diabetes risk. Integrates a trained classification model with a FastAPI backend and interactive React frontend to provide predictions and confidence scores.",
  tags: [
    "Completed Project",
    "Machine Learning",
    "Scikit-Learn",
  ],
  stack: "Python, Scikit-learn, Pandas, NumPy, FastAPI, React, JavaScript, Joblib",
  media: ["/projects/diabetesPrediction/1.png",
    "/projects/diabetesPrediction/2.png",
  ],
  details: "#",
  demo: "#"
},
{
  name: "spiCeylon",
  sub: "Spices Buying & Selling Management System",
  text: "A web-based management system designed to streamline spice purchasing, supplier coordination, and business operations. Features role-based access, order management, notifications, feedback, and reporting using an MVC architecture.",
  tags: [
    "Full-Stack Development",
    "MVC Architecture"
  ],
  stack: "HTML, CSS, JavaScript, PHP, MySQL",
  media: ["/projects/spiCeylon/1.png",
    "/projects/spiCeylon/2.png",
    "/projects/spiCeylon/3.png",
    "/projects/spiCeylon/4.png",
    "/projects/spiCeylon/5.png",
    "/projects/spiCeylon/6.png",
    "/projects/spiCeylon/7.png",
    "/projects/spiCeylon/8.png",
    "/projects/spiCeylon/9.png",
    "/projects/spiCeylon/10.png",
    "/projects/spiCeylon/11.png",
  ],
  details: "#",
  demo: "#"
},
];