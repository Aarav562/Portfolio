/**
 * Skills section content: edit this list to change the cards.
 * Each icon is a local SVG in public/icons/skills, drawn on a square viewBox so every icon renders at the same size.
 * Brand marks are monochrome versions of the official marks; REST API, RAG and SQL use line icons.
 */
export type Skill = {
  name: string;
  /** Path under /public, e.g. "/icons/skills/fastapi.svg". */
  icon: string;
};

export type SkillCategory = {
  title: string;
  /** Small accent line icon shown beside the title. */
  icon: string;
  skills: Skill[];
};

const icon = (file: string) => `/icons/skills/${file}.svg`;

export const skillCategories: SkillCategory[] = [
  {
    title: "Backend Development",
    icon: icon("category-backend"),
    skills: [
      { name: "Pydantic", icon: icon("pydantic") },
      { name: "FastAPI", icon: icon("fastapi") },
      { name: "REST API", icon: icon("rest-api") },
      { name: "MySQL", icon: icon("mysql") },
    ],
  },
  {
    title: "AI",
    icon: icon("category-ai"),
    skills: [
      { name: "RAG", icon: icon("rag") },
      { name: "PyTorch", icon: icon("pytorch") },
      { name: "Ollama", icon: icon("ollama") },
      { name: "LangGraph", icon: icon("langgraph") },
      { name: "LangChain", icon: icon("langchain") },
    ],
  },
  {
    title: "Data Analytics",
    icon: icon("category-data"),
    skills: [
      { name: "SQL", icon: icon("sql") },
      { name: "Pandas", icon: icon("pandas") },
      { name: "Matplotlib", icon: icon("matplotlib") },
      { name: "Tableau", icon: icon("tableau") },
      { name: "Power BI", icon: icon("power-bi") },
    ],
  },
];
