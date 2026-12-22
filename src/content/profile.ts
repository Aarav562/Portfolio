export const profile = {
  name: "Aarav D.C",
  role: "AI Engineer",
  url: "https://aaravdc.com.np",
  email: "dcaarav6@gmail.com",
  github: "https://github.com/Aarav562",
  linkedin: "https://www.linkedin.com/in/aarav-dc",
  /** Served from public/resume.pdf. */
  resume: "/resume.pdf",
  statement:
    "I build retrieval systems for language models, and test each part to see whether it helped.",
} as const;

export const bio = [
  "I'm a final-year B.Tech student in Computer Science (AI & ML) at Vignan's Foundation for Science, Technology & Research in Guntur, India.",
  "Most of my work is on the parts of an LLM application that decide whether an answer is right: chunking, retrieval, reranking and evaluation. I build the Python backends around them too.",
];

/** `id` is the element id on the page, so the hero search can link to the exact entry. */
export type Fact = { id: string; label: string; title: string; date?: string; detail?: string };

export const facts: Fact[] = [
  {
    id: "experience",
    label: "Experience",
    title: "ML Data Annotator, STREET",
    date: "Jan to Apr 2026",
    detail:
      "Labelled 50+ hours of football footage for computer vision models, and refined the labelling guidelines with the ML engineers.",
  },
  {
    id: "education",
    label: "Education",
    title: "B.Tech, Computer Science (AI & ML), Vignan's University",
    date: "2023 to 2027",
  },
  {
    id: "scholarship",
    label: "Scholarship",
    title: "COMPEX, fully funded by the Government of India",
  },
  {
    id: "practice",
    label: "Practice",
    title: "450+ data structures and algorithms problems on LeetCode and GeeksforGeeks",
  },
];

export const contactLine =
  "I'm looking for AI and ML internships, and I'm happy to talk about retrieval, evaluation or anything on this page.";

/** `icon` is a symbol in public/icons/skills.svg. */
export const skills = [
  {
    id: "skills-llm",
    label: "LLMs and retrieval",
    items: [
      { name: "LangGraph", icon: "langgraph" },
      { name: "LangChain", icon: "langchain" },
      { name: "Ollama", icon: "ollama" },
      { name: "vLLM", icon: "vllm" },
      { name: "Hugging Face", icon: "huggingface" },
      { name: "Hybrid search", icon: "hybrid-search" },
      { name: "Reranking", icon: "reranking" },
      { name: "LLM evaluation", icon: "evaluation" },
    ],
  },
  {
    id: "skills-ml",
    label: "Machine learning",
    items: [
      { name: "PyTorch", icon: "pytorch" },
      { name: "TensorFlow", icon: "tensorflow" },
      { name: "Scikit-learn", icon: "scikit-learn" },
      { name: "XGBoost", icon: "xgboost" },
      { name: "Pandas", icon: "pandas" },
      { name: "NumPy", icon: "numpy" },
    ],
  },
  {
    id: "skills-backend",
    label: "Backend and data",
    items: [
      { name: "FastAPI", icon: "fastapi" },
      { name: "Pydantic", icon: "pydantic" },
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "MySQL", icon: "mysql" },
      { name: "Redis", icon: "redis" },
      { name: "Qdrant", icon: "qdrant" },
      { name: "ChromaDB", icon: "chromadb" },
    ],
  },
  {
    id: "skills-languages",
    label: "Languages",
    items: [
      { name: "Python", icon: "python" },
      { name: "SQL", icon: "sql" },
      { name: "TypeScript", icon: "typescript" },
      { name: "Java", icon: "java" },
      { name: "C++", icon: "cplusplus" },
    ],
  },
  {
    id: "skills-tools",
    label: "Tools",
    items: [
      { name: "Docker", icon: "docker" },
      { name: "Git", icon: "git" },
      { name: "GitHub Actions", icon: "github-actions" },
      { name: "React", icon: "react" },
      { name: "Streamlit", icon: "streamlit" },
      { name: "n8n", icon: "n8n" },
      { name: "Postman", icon: "postman" },
    ],
  },
] as const;

export type SkillName = (typeof skills)[number]["items"][number]["name"];
