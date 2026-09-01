export type SkillGroup = {
  id: string;
  title: string;
  note: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    title: "Languages",
    note: "Primary tools for building and shipping",
    items: ["Python", "TypeScript", "JavaScript", "SQL", "Java", "C++"],
  },
  {
    id: "ml",
    title: "Machine Learning & Deep Learning",
    note: "Model building, training, and evaluation",
    items: [
      "PyTorch",
      "TensorFlow",
      "Transformers",
      "scikit-learn",
      "LightGBM",
      "CatBoost",
      "Optuna",
      "SHAP",
    ],
  },
  {
    id: "llms",
    title: "LLMs, RAG & Agents",
    note: "Retrieval, fine-tuning, and multi-agent systems",
    items: [
      "LangChain",
      "LangGraph",
      "MCP",
      "RAG",
      "vLLM",
      "LoRA / SFT / DPO",
      "FAISS",
      "BM25",
      "Anthropic & OpenAI APIs",
      "Qwen",
    ],
  },
  {
    id: "cv",
    title: "Computer Vision",
    note: "Image and video understanding",
    items: ["VideoMAE", "TimeSFormer", "ViT", "DETR", "OpenCV", "YOLO"],
  },
  {
    id: "mlops",
    title: "MLOps & Data Engineering",
    note: "Reproducible pipelines and feature infrastructure",
    items: [
      "MLflow",
      "DVC",
      "Feast",
      "dbt",
      "DuckDB",
      "Polars",
      "Docker",
      "Kubernetes",
      "GitHub Actions",
      "Kafka",
      "Redis",
    ],
  },
  {
    id: "backend",
    title: "Backend & Serving",
    note: "APIs, storage, and model serving",
    items: [
      "FastAPI",
      "Flask",
      "Streamlit",
      "PostgreSQL / pgvector",
      "Neo4j",
      "SQLite",
      "REST",
      "n8n",
    ],
  },
  {
    id: "observability",
    title: "Observability & Cloud",
    note: "Running systems you can see into",
    items: ["Prometheus", "Grafana", "OpenTelemetry", "AWS", "Azure", "GCP"],
  },
];

export const practices = [
  "Every project ships with a real evaluation harness and documented metrics",
  "Honest baselines before novel methods — including negative results",
  "Reproducible pipelines: config-driven, containerised, CI-checked",
  "Calibrated confidence and explicit refusal over confident guessing",
  "Safety enforced in code, not prompts",
  "Cost and latency measured, not estimated",
];
