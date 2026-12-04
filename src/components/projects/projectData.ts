import type { ProjectCardProps } from "./ProjectCard";
import type { Metric } from "./EvidencePanel";

type ProjectData = Omit<ProjectCardProps, "media">;

/** Featured card content (Figma "ARA: Academic Research Assistant"). */
export const featuredProject: ProjectData & {
  evidence: { metrics: Metric[]; notes: string[] };
} = {
  index: "FEATURED / 01",
  featured: true,
  title: "ARA: Academic Research Assistant",
  description:
    "Voice-first and text research assistant over academic PDFs, running on a fully local LLM stack.",
  highlights: [
    "LangGraph agent rewrites follow-up questions from chat history, then routes each query to paper retrieval, web search or an AST-based safe calculator.",
    "Hybrid retrieval: BM25 + bge-m3 dense search fused with Reciprocal Rank Fusion, cross-encoder reranking, and answers cited by file and page number.",
    "Evaluated on 80 questions over 8 arXiv papers with an LLM judge and 15 ablations: Recall@8 49% → 76%, top-1 hit 21% → 57%; a no-reranker mode keeps 73% recall at ~0.1s retrieval.",
  ],
  tech: ["Python", "LangGraph", "LangChain", "Ollama", "ChromaDB", "bge-m3", "Streamlit", "Edge-TTS"],
  repo: {
    url: "https://github.com/Aarav562/Academic-Voice-Research-Assistant",
    path: "Aarav562/Academic-Voice-Research-Assistant",
  },
  detailsHref: "https://github.com/Aarav562/Academic-Voice-Research-Assistant#readme",
  evidence: {
    metrics: [
      { value: "76%", label: "Recall@8" },
      { value: "57%", label: "Top-1 hit" },
      { value: "~0.1s", label: "Retrieval¹" },
    ],
    notes: ["80 questions · 8 arXiv papers", "¹ No-reranker mode · 73% recall"],
  },
};

/** The two half-width cards in "Project row 1". */
export const pairedProjects: ProjectData[] = [
  {
    index: "PROJECT / 02",
    teamProject: true,
    title: "Vignan Placement Agent",
    description:
      "AI assistant for the university placement cell: fetches Gmail, sorts placement-drive emails into cards, drafts and sends announcements to Telegram, and answers natural-language questions over the placement SQL database.",
    highlights: [
      "Generates company-specific prep material from Tavily web search.",
      "Exported to Excel and broadcast to students.",
    ],
    tech: ["FastAPI", "React (Vite)", "LangChain", "Groq", "SQLite", "Gmail API", "Telegram Bot"],
    repo: {
      url: "https://github.com/nabinkoirala452/Placement-Agent",
      path: "nabinkoirala452/Placement-Agent",
    },
    detailsHref: "https://github.com/nabinkoirala452/Placement-Agent#readme",
  },
  {
    index: "PROJECT / 03",
    teamProject: true,
    title: "AI Admission Assistance Chatbot",
    description:
      "RAG chatbot meant to be embedded on the university website, answering admission, eligibility, deadline and department questions.",
    highlights: [
      "489 Q&A pairs across 9 department sheets in persistent ChromaDB.",
      "LangGraph flow with retrieval, LLM relevance grading and generation.",
      "FastAPI REST endpoints with department filtering.",
    ],
    tech: ["FastAPI", "LangGraph", "ChromaDB", "LLaMA 3 (Groq)", "React"],
    repo: {
      url: "https://github.com/nabinkoirala452/AI-Based-Admission-Assistance-Chatbot",
      path: "nabinkoirala452/AI-Based-Admission-Assistance-Chatbot",
    },
    detailsHref:
      "https://github.com/nabinkoirala452/AI-Based-Admission-Assistance-Chatbot#readme",
  },
];

/** "Project row 2": full-width card without media. */
export const fakeNewsProject: ProjectData = {
  index: "PROJECT / 04",
  title: "Fake News Detection: Classical vs Neural NLP",
  description:
    "Comparative study of Logistic Regression, Naive Bayes, SVM and BiLSTM on short political claims (LIAR) and long-form articles (ISOT).",
  highlights: [
    "SVM reaches 99.5% F1 on ISOT.",
    "BiLSTM lifts LIAR accuracy from ~62% to 88.9%.",
    "Finding: dataset characteristics matter more than model complexity.",
  ],
  tech: ["Python", "Scikit-learn", "TensorFlow/Keras", "NLTK", "TF-IDF"],
  repo: {
    url: "https://github.com/Aarav562/Fake-News-Detection-Comparative-Analysis-of-Classical-vs-Neural-NLP-Models",
    path: "Aarav562/Fake-News-Detection",
  },
  detailsHref:
    "https://github.com/Aarav562/Fake-News-Detection-Comparative-Analysis-of-Classical-vs-Neural-NLP-Models#readme",
};

/** Full-width card with the dashboard screenshot. It has no repo, so "Details →" opens the live Tableau Public dashboard. */
export const attritionProject: ProjectData = {
  index: "PROJECT / 05",
  title: "Employee Attrition Dashboard",
  description:
    "Interactive Tableau dashboard over 2,800 employee records, linking workload, overtime, salary, performance and job satisfaction to attrition by department and role level.",
  highlights: ["2,800 employee records.", "Attrition by department and role level."],
  tech: ["Tableau", "Data Visualization", "CSV / EDA"],
  detailsHref:
    "https://public.tableau.com/app/profile/aarav.dc/viz/EmployeeAttrition_17877513632320/ExecutiveOverview",
};

export const moreProjectsHref = "https://github.com/Aarav562?tab=repositories";
