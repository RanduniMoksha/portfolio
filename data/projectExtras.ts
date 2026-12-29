type Showcase = { text: string; images: string[] };
type Extra = { team?: string; github?: string; overview?: string[]; features?: string[]; youtube?: string; chatbot?: Showcase; admin?: Showcase };

// Extras per project, keyed by the name in the page address.
// Anything you leave out or leave empty is not shown.
export const extras: Record<string, Extra> = {
  nexora: {
    team: "Solo project", // "Solo project" or "Group project"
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
  },

lankalex: {
  team: "Solo project",
  overview: [
    "LankaLex is a privacy-focused, AI-powered legal information assistant designed to help Sri Lankan citizens explore selected legislation and understand legal provisions in simple language.",

    "The system uses a Retrieval-Augmented Generation (RAG) architecture to retrieve relevant information from a locally stored collection of Sri Lankan statutory documents before generating answers.",

    "It implements hybrid retrieval by combining semantic vector search using ChromaDB, keyword-based retrieval using BM25, and exact statutory-section lookup. Retrieved results are merged and reranked using a BAAI/bge-reranker-base cross-encoder to improve retrieval relevance.",

    "The application is developed using React for the frontend and Python with FastAPI for the backend. It integrates all-MiniLM embeddings, the Qwen2.5 1.5B language model running locally through Ollama, and SQLite for chat history and full-text search."
  ],

  features: [
    "Ask natural-language questions about selected Sri Lankan legislation",
    "Retrieve relevant legal provisions using hybrid semantic and keyword search",
    "Identify exact statutory sections mentioned in user queries",
    "Improve retrieval accuracy using cross-encoder reranking",
    "Generate context-grounded legal explanations using a locally hosted LLM",
    "Display supporting legal provisions and verify answer citations",
    "Stream AI-generated responses in real time",
    "Maintain conversation history with full-text search",
    "Detect out-of-scope questions and safely reject unsupported queries",
    "Evaluate and compare language model responses using Gemini"
  ],
  youtube: "https://www.youtube.com/watch?v=wN-S6DjBIdg&t=2s",
},

smartnest: {
  team: "Group project",
  github: "https://github.com/tharushikasethani/SmartNestApp",
  overview: [
    "SmartNest is a group-developed Android-based Smart Home Monitoring and Control System designed to help users manage and monitor IoT devices across multiple homes, floors, and rooms.",

    "The system integrates an Android application with Firebase Realtime Database and a web-based hardware simulator to demonstrate IoT device interactions and real-time data synchronization.",

    "It provides a hierarchical smart home management structure with interactive floor plans, allowing users to monitor device statuses and remotely control connected appliances.",

    "The project combines Android development, cloud-based data management, and IoT simulation to demonstrate the practical implementation of a connected smart home environment."
  ],

  features: [
    "Manage multiple homes, floors, and rooms",
    "Visualize rooms and devices using interactive floor plans",
    "Monitor and control smart switches, outlets, and appliances",
    "Monitor camera feeds and device statuses",
    "Configure device automation and scheduling",
    "Track device activities and status changes",
    "Simulate IoT devices and sensor interactions through a web interface",
    "Synchronize device updates in real time using Firebase",
    "Manage user authentication using Firebase Authentication"
  ],
},

"potato-disease-classification": {
  team: "Solo project",
  github: "https://github.com/RanduniMoksha/potato-disease-classification",
  overview: [
    "Developed a deep learning-based web application to identify potato leaf diseases from uploaded images.",

    "Trained a TensorFlow image classification model to recognize three categories: Healthy, Early Blight, and Late Blight.",

    "Integrated the trained model with a FastAPI backend and TensorFlow Serving, while building an interactive React frontend for image uploading and real-time predictions.",

    "Containerized the machine learning model using Docker to support a structured deployment workflow."
  ],

  features: [
    "Upload potato leaf images using drag-and-drop functionality",
    "Preview uploaded images before prediction",
    "Classify leaves into Healthy, Early Blight, and Late Blight",
    "Display predicted disease categories and confidence scores",
    "Provide basic disease care recommendations",
    "Generate predictions through REST API integration",
    "Serve the trained model using TensorFlow Serving",
    "Support containerized deployment using Docker"
  ],
},

"diabetes-prediction-system": {
  team: "Solo project",
  github : "https://github.com/RanduniMoksha/Diabetes-Prediction",
  overview: [
    "Developed a machine learning-based web application to predict the likelihood of diabetes using patient health indicators.",

    "Implemented a complete machine learning workflow, including data preprocessing, exploratory data analysis, feature selection, feature scaling, and model evaluation.",

    "Trained and evaluated classification models using accuracy, precision, recall, F1-score, and confusion matrix metrics.",

    "Integrated the trained model with a FastAPI REST API and an interactive React frontend to collect health information and display prediction results."
  ],

  features: [
    "Collect patient health information through an interactive form",
    "Predict the likelihood of diabetes using a trained ML model",
    "Display prediction results and confidence scores",
    "Preprocess and scale input features before prediction",
    "Evaluate model performance using classification metrics",
    "Save and load trained models using Joblib",
    "Connect the frontend and backend through REST APIs"
  ],
},
spiceylon: {
  team: "Group project",
  github: "https://github.com/samithna25/spi-Ceylon",
  overview: [
    "spiCeylon is a web-based Spices Buying and Selling Management System developed as a second-year university group project to streamline spice purchasing, supplier coordination, and business operations.",

    "The application follows the Model-View-Controller (MVC) architectural pattern, providing a structured and maintainable approach to web application development.",

    "It supports multiple user roles, including Admin, Buyer, Supplier, Courier, and Branch, with dedicated functionalities for managing business activities.",

    "Developed using PHP, MySQL, HTML, CSS, and JavaScript, the system demonstrates practical full-stack web development and database management."
  ],

  features: [
    "Manage spice orders and supplier information",
    "Support role-based access for five user categories",
    "Manage notifications and business announcements",
    "Handle customer ratings, feedback, and complaints",
    "Generate reports and maintain transaction history",
    "Monitor user activities and system operations",
    "Maintain consistent data across system modules"
  ],
},
};