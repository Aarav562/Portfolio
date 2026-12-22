import type { SkillName } from "./profile";

/**
 * Project content. Only projects with a public repository belong here.
 * Every sentence in `points` is also a passage the hero search can find, so keep each one self-contained.
 */
export type Project = {
  /** Used in element ids, e.g. "ara" gives "ara-1". */
  slug: string;
  title: string;
  date: string;
  summary: string;
  points: string[];
  stack: string[];
  /** Entries of the skills section this project uses, checked against its requirements. */
  skills: SkillName[];
  repo: string;
  team?: boolean;
};

export const ara: Project = {
  slug: "ara",
  title: "ARA, the Academic Research Assistant",
  date: "Aug 2026 to now",
  summary:
    "Ask your papers a question by text or voice. Each citation opens the PDF at the highlighted lines.",
  points: [
    "The model never writes a reference. It can only point to passages the search found, and the server turns those into a paper, a page and an excerpt.",
    "A LangGraph agent sends each question to paper search, web search or a calculator. Paper search fuses BM25 with bge-m3 embeddings, then reranks what it finds.",
    "Reranking is the slow part, so I tested giving it 15 passages instead of 30. Retrieval got 44% faster with no significant loss in recall.",
    "GitHub Actions runs 100+ backend tests on every push, then builds the production Docker image and starts it.",
  ],
  stack: ["LangGraph", "FastAPI", "React", "TypeScript", "PostgreSQL", "ChromaDB", "Ollama", "Docker"],
  skills: [
    "LangGraph", "LangChain", "Ollama", "Hybrid search", "Reranking", "LLM evaluation",
    "FastAPI", "Pydantic", "PostgreSQL", "ChromaDB", "Python", "TypeScript", "React",
    "Docker", "Git", "GitHub Actions",
  ],
  repo: "https://github.com/Aarav562/Academic-Research-Assistant",
};

export const ragApi: Project = {
  slug: "rag-api",
  title: "Conversational RAG API",
  date: "Dec 2026",
  summary:
    "Upload a document, ask follow-up questions with citations, and book an interview in the same conversation.",
  points: [
    "Follow-ups are rewritten into standalone questions before the search. When the evidence is missing, the source list comes back empty.",
    "A booking is read back to the user and saved only after they confirm it. Confirming twice reuses the same row.",
    "Redis checks a session's revision in one atomic step, so two requests at once can't overwrite each other.",
  ],
  stack: ["FastAPI", "Qdrant", "Redis", "PostgreSQL", "Docker Compose", "pytest"],
  skills: [
    "FastAPI", "Pydantic", "PostgreSQL", "Redis", "Qdrant", "Python", "Docker", "Git",
  ],
  repo: "https://github.com/Aarav562/Conversational-RAG-API",
};

export const novartis: Project = {
  slug: "novartis",
  title: "Breast cancer progression ranking",
  date: "Dec 2026",
  summary:
    "Ranks advanced breast cancer patients by risk of earlier progression, for the Novartis competition on Kaggle.",
  points: [
    "Registry and trial patients get separate models, because the score never compares the two groups.",
    "Compressing 85 disease-history features with PCA before a Cox model cut the overfitting gap from 0.064 to 0.015.",
    "The public score did not follow. The first and simplest submission is still the best, at 0.71.",
  ],
  stack: ["Python", "Cox regression", "PCA", "XGBoost"],
  skills: [
    "Python", "Pandas", "NumPy", "Scikit-learn", "XGBoost", "Git",
  ],
  repo: "https://github.com/Aarav562/Novartis-Breast-Cancer-Progression-Prediction",
};

/** Older work: one line each, no evidence panel. */
export const earlier: Project[] = [
  {
    slug: "admission-chatbot",
    title: "Admission chatbot",
    date: "Mar 2026",
    summary:
      "RAG chatbot over 489 questions and answers from 9 university departments, built as a team with FastAPI and LangGraph.",
    points: [],
    stack: ["FastAPI", "LangGraph", "ChromaDB", "React"],
    skills: [
      "LangGraph", "LangChain", "Hugging Face", "ChromaDB", "FastAPI", "Pandas",
      "Streamlit", "React", "Python", "Git",
    ],
    repo: "https://github.com/nabinkoirala452/AI-Based-Admission-Assistance-Chatbot",
    team: true,
  },
  {
    slug: "fake-news",
    title: "Fake news detection",
    date: "Feb 2026",
    summary:
      "Classical text classifiers on two datasets: 99.5% F1 on long articles, about 62% accuracy on short political claims.",
    points: [],
    stack: ["Scikit-learn", "TensorFlow", "NLTK"],
    skills: [
      "Scikit-learn", "TensorFlow", "Pandas", "NumPy", "Python", "Git",
    ],
    repo: "https://github.com/Aarav562/Fake-News-Detection-Comparative-Analysis-of-Classical-vs-Neural-NLP-Models",
  },
];
