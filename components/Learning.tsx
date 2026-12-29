import { card, section, Pills, Title } from "./ui";

const learning = [
  ["Backend Engineering", "In Progress", "Developing scalable backend systems, RESTful APIs, authentication, and efficient server-side applications.", "Python,FastAPI,Laravel,Spring Boot"],
  ["Python Data Analysis", "Completed", "Data visualisation and analysis using pandas and matplotlib.", "Python,Pandas,Matplotlib,Jupyter"],
  ["RAG & Intelligent Retrieval", "In Progress", "Exploring semantic search, hybrid retrieval, embeddings, and context-grounded LLM applications.", "RAG,ChromaDB,BM25,Embeddings"],
  ["GraphQL API", "Completed", "Modern API development with GraphQL and Apollo.", "GraphQL,Apollo,Node.js,PostgreSQL"],
  ["Machine Learning & Deep Learning", "Ongoing", "Implementing various ML algorithms from scratch.", "Python,NumPy,Scikit-learn,TensorFlow"],
  ["Cloud & Deployment", "Learning", "Learning deployment, containerization, and modern development workflows.", "Docker,Git,Render,Postman"],
];

const icons = ["bg-violet-600", "bg-emerald-600", "bg-purple-500", "bg-pink-600", "bg-amber-500", "bg-teal-600"];
const badges: Record<string, string> = {
  "In Progress": "bg-violet-500/25 text-violet-300",
  Completed: "bg-emerald-500/20 text-emerald-300",
  Ongoing: "bg-amber-500/20 text-amber-300",
  Learning: "bg-teal-500/20 text-teal-300",
};

export default function Learning() {
  return (
    <section id="learning" className={section}>
      <Title eyebrow="Continuous learning" sub="Exploring new technologies and sharpening skills through hands-on practice projects">Learning Journey</Title>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {learning.map(([name, status, text, tags], i) => (
          <article key={name} className={`${card} p-5`}>
            <div className="flex items-start gap-3">
              <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg font-bold ${icons[i % icons.length]}`}>{name[0]}</span>
              <div>
                <h3 className="font-bold">{name}</h3>
                <span className={`mt-1 inline-block rounded-full px-3 py-1 text-xs ${badges[status]}`}>{status}</span>
              </div>
            </div>
            <p className="my-4 text-sm leading-6 text-slate-400">{text}</p>
            <Pills items={tags} />
          </article>
        ))}
      </div>
    </section>
  );
}
