export type SkillGroup = {
  id: string;
  title: string;
  note: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "ai",
    title: "AI & Computer Vision",
    note: "Model building, training, and vision systems",
    items: [
      "PyTorch",
      "TensorFlow",
      "Transformers",
      "Scikit-learn",
      "OpenCV",
      "YOLO",
      "SAM",
      "VideoMAE",
      "ViT",
    ],
  },
  {
    id: "llms",
    title: "LLMs & RAG",
    note: "Retrieval, agentic pipelines, and verification",
    items: ["RAG", "Qwen2.5", "Phi-3", "FAISS", "BM25", "sentence-transformers", "sqlglot", "Prompt engineering"],
  },
  {
    id: "backend",
    title: "Backend & Data",
    note: "Serving models and building APIs",
    items: ["FastAPI", "Streamlit", "REST", "DuckDB", "dbt", "Docker", "Kafka"],
  },
  {
    id: "mlops",
    title: "MLOps",
    note: "Shipping and maintaining models in production",
    items: ["MLflow", "Calibration & ECE", "pytest", "GitHub Actions", "Docker"],
  },
  {
    id: "cloud",
    title: "Cloud",
    note: "Training and deployment infrastructure",
    items: ["AWS", "Azure", "GCP"],
  },
];
