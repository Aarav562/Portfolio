import type { ProjectCardProps } from "./ProjectCard";
import type { Metric } from "./EvidencePanel";

type ProjectData = Omit<ProjectCardProps, "media">;

/** Every project here has a public repository. Private work stays off the site. */
export const featuredProject: ProjectData & {
  evidence: { metrics: Metric[]; notes: string[] };
} = {
  index: "FEATURED / 01",
  featured: true,
  title: "ARA: Academic Research Assistant",
  description:
    "Ask your papers a question by text or voice. Each citation opens the PDF at the highlighted lines.",
  highlights: [
    "The model can only point to passages the search found. The server turns those into a paper, a page and an excerpt, so it never writes a reference itself.",
    "BM25 and bge-m3 dense search are fused with Reciprocal Rank Fusion, then reranked by a cross-encoder.",
    "On 80 questions over 8 arXiv papers, Recall@8 rose from 49% to 76% and the top-1 hit rate from 21% to 57%.",
  ],
  tech: ["LangGraph", "FastAPI", "React", "PostgreSQL", "ChromaDB", "Ollama", "Docker"],
  repo: {
    url: "https://github.com/Aarav562/Academic-Research-Assistant",
    path: "Aarav562/Academic-Research-Assistant",
  },
  detailsHref: "https://github.com/Aarav562/Academic-Research-Assistant#readme",
  evidence: {
    metrics: [
      { value: "76%", label: "Recall@8" },
      { value: "57%", label: "Top-1 hit" },
    ],
    notes: ["80 questions · 8 arXiv papers"],
  },
};

export const pairedProjects: ProjectData[] = [
  {
    index: "PROJECT / 02",
    title: "Conversational RAG API",
    description:
      "Upload a document, ask follow-up questions with citations, and book an interview in the same chat.",
    highlights: [
      "Follow-ups are rewritten into standalone questions before the search. If the evidence is missing, the source list comes back empty.",
      "A booking is saved only after an explicit confirmation, and confirming twice never creates a second one.",
    ],
    tech: ["FastAPI", "Qdrant", "Redis", "PostgreSQL", "Docker Compose"],
    repo: {
      url: "https://github.com/Aarav562/Conversational-RAG-API",
      path: "Aarav562/Conversational-RAG-API",
    },
    detailsHref: "https://github.com/Aarav562/Conversational-RAG-API#readme",
  },
  {
    index: "PROJECT / 03",
    title: "Breast Cancer Progression, Kaggle",
    description:
      "Ranks advanced breast cancer patients by risk of earlier progression, for a competition run by Novartis.",
    highlights: [
      "Registry and trial patients get separate models, because the score never compares the two groups.",
      "Replacing a five-model ensemble with PCA and a Cox model cut the overfitting gap from 0.064 to 0.015. The public score stayed at 0.70.",
    ],
    tech: ["Python", "Cox regression", "PCA", "XGBoost"],
    repo: {
      url: "https://github.com/Aarav562/Novartis-Breast-Cancer-Progression-Prediction",
      path: "Aarav562/Novartis-Breast-Cancer-Progression-Prediction",
    },
    detailsHref:
      "https://github.com/Aarav562/Novartis-Breast-Cancer-Progression-Prediction#readme",
  },
];

/** Older work, listed without highlighting it. */
export const earlierProjects: ProjectData[] = [
  {
    index: "EARLIER",
    teamProject: true,
    title: "AI Admission Assistance Chatbot",
    description:
      "RAG chatbot over 489 university Q&A pairs from 9 department sheets, built with FastAPI and LangGraph.",
    highlights: [],
    tech: ["FastAPI", "LangGraph", "ChromaDB", "React"],
    repo: {
      url: "https://github.com/nabinkoirala452/AI-Based-Admission-Assistance-Chatbot",
      path: "nabinkoirala452/AI-Based-Admission-Assistance-Chatbot",
    },
    detailsHref:
      "https://github.com/nabinkoirala452/AI-Based-Admission-Assistance-Chatbot#readme",
  },
  {
    index: "EARLIER",
    title: "Fake News Detection",
    description:
      "Compares classical models on two kinds of text: 99.5% F1 on long articles, about 62% accuracy on short political claims.",
    highlights: [],
    tech: ["Scikit-learn", "TensorFlow/Keras", "NLTK"],
    repo: {
      url: "https://github.com/Aarav562/Fake-News-Detection-Comparative-Analysis-of-Classical-vs-Neural-NLP-Models",
      path: "Aarav562/Fake-News-Detection",
    },
    detailsHref:
      "https://github.com/Aarav562/Fake-News-Detection-Comparative-Analysis-of-Classical-vs-Neural-NLP-Models#readme",
  },
];

export const moreProjectsHref = "https://github.com/Aarav562?tab=repositories";
