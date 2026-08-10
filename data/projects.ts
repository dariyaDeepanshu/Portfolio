export type Project = {
  slug: string;
  title: string;
  summary: string;
  tags: string[];
  featured: boolean;
  year: string;
  github?: string;
  demo?: string;
  // Case-study sections rendered on /projects/[slug]
  sections: { heading: string; body: string[] }[];
};

export const projects: Project[] = [
  {
    slug: "drift-ai",
    title: "Drift-Aware Medical AI",
    summary:
      "An agentic system that detects, explains, and mitigates model drift in chest X-ray classification — keeping medical AI reliable after deployment.",
    tags: ["Agentic AI", "Medical Imaging", "PyTorch", "FastAPI", "Kafka", "Drift Detection"],
    featured: true,
    year: "2026",
    github: "https://github.com/dariyaDeepanshu/DriftModel",
    sections: [
      {
        heading: "Problem",
        body: [
          "Medical imaging models degrade silently. A classifier that performs well at release can drift as scanners, populations, and acquisition protocols change — and in healthcare, silent failure is the most dangerous kind.",
          "This is built and evaluated as a monitoring pipeline for an ML operations team, not a clinical decision-support tool. It treats drift as a first-class engineering problem: detect it early without new labels, trace it to a likely cause, explain it in plain English, and recommend a response.",
        ],
      },
      {
        heading: "Approach",
        body: [
          "A chest X-ray classifier is trained once on CheXpert, then monitored against a cross-source drift stream from NIH ChestX-ray14 using nine unsupervised two-sample drift tests — MMD, energy distance, Wasserstein, PSI, BBSD, C2ST, entropy, trainable MMD, and UMAP+JSD — run on pixels, embeddings, and predictions, with a streaming ensemble that votes across a rolling window.",
          "`orchestrator.py` is the always-on agent: for each incoming batch it chains Detect → Analyze → Explain → Recommend end to end without a human driving each step. The Explanation Agent produces a rule-based and an LLM-generated (Phi-3) report; the Recommendation Agent picks from a fixed catalogue of responses — recalibrate, update a threshold, or flag a slice for retraining or targeted triage.",
          "Root-cause attribution ranks metadata and image-level candidates by effect size to identify what actually drove a shift, validated live by injecting a known corruption and confirming the agent recovers it as the top driver.",
        ],
      },
      {
        heading: "Results",
        body: [
          "The best single detector (Wasserstein / C2ST) reaches AUROC ≈0.91; the 4-detector ensemble does not beat the best single detector in any of 16 tested conditions — an honest negative result, reported as such rather than hidden.",
          "Streaming detection holds AUROC 0.989 at a mean latency of 6.6ms per batch (p95 11.1ms) under genuinely incremental arrival, not offline batching. Cross-dataset generalisation drops from 0.877 (CheXpert) to 0.841 (NIH) macro AUROC on five shared diseases.",
          "Per-disease temperature scaling meaningfully outperforms a single global temperature, which barely moves calibration error (0.1094 → 0.1063) — the 14 diseases don't share one correction direction or magnitude.",
        ],
      },
      {
        heading: "What I learned",
        body: [
          "The ensemble not beating the best single detector was initially disappointing, then became the most useful result in the write-up — an honest negative finding, with the failure mode documented in an ethics/risk log, is worth more to an ML ops team than a cherry-picked win.",
          "Reliability work is mostly about what happens after the model ships. Building the monitoring and orchestration layer taught me more about production ML than training the classifier did.",
        ],
      },
    ],
  },
  {
    slug: "action-recognition",
    title: "Video Action Recognition & Localisation",
    summary:
      "Human action classification and spatio-temporal localisation in video using VideoMAE, TimeSFormer, and a DETR-style detection head on HMDB51 and JHMDB.",
    tags: ["VideoMAE", "TimeSFormer", "DETR", "ViT", "PyTorch", "Computer Vision"],
    featured: true,
    year: "2025",
    github: "https://github.com/dariyaDeepanshu/Action_Recognition_Using-_Vision_transformer",
    sections: [
      {
        heading: "Problem",
        body: [
          "Recognising actions in video requires reasoning over time, not just frames. Frame-level classifiers miss the motion cues that define actions like falling, waving, or running — and going beyond classification to localise where and when an action happens in a clip is a harder problem again.",
        ],
      },
      {
        heading: "Approach",
        body: [
          "Two Kinetics-pretrained backbones — VideoMAE and TimeSFormer — are fine-tuned end-to-end for 25-class classification on HMDB_simp (1,250 clips, seeded reproducible split). A one-factor-at-a-time ablation isolates the effect of temporal sampling strategy, augmentation type, and LR schedule; a 3-seed robustness check quantifies how much accuracy moves on identical settings.",
          "For localisation, a DETR-style detector with learnable object queries and classification/bounding-box/temporal-extent heads is trained on top of the frozen VideoMAE backbone, evaluated on JHMDB (928 clips, 21 classes, per-frame boxes from joint annotations).",
        ],
      },
      {
        heading: "Results",
        body: [
          "VideoMAE beats TimeSFormer by 5.86pp Top-1 (90.43% vs. 84.57%) while being the smaller, cheaper model — 86.3M vs. 121.3M params, 135.1 vs. 190.1 GFLOPs/clip. TimeSFormer overfits fast, hitting 100% training accuracy within a few epochs on 875 clips.",
          "Ablations: spatial augmentation gives the largest single gain over baseline (+1.6pt Top-1); dense sampling and temporal augmentation both hurt accuracy relative to uniform sampling; warmup+cosine slightly beats plain cosine, and a step schedule underperforms both.",
          "Across three seeds, VideoMAE's Top-1 ranges 92.02%–94.68% on the same configuration — evidence that a single-run number understates the true variance of the setup.",
        ],
      },
      {
        heading: "What I learned",
        body: [
          "Sampling and augmentation strategy changed accuracy more than swapping backbones did. Multi-seed evaluation is what actually revealed that — a single lucky (or unlucky) run would have told a different, wrong story.",
        ],
      },
    ],
  },
  {
    slug: "askwarehouse",
    title: "AskWarehouse — Text-to-SQL Analytics Agent",
    summary:
      "An agent that answers business questions over a real multi-table warehouse by writing SQL, repairing its own errors from the database's feedback, and returning a chart plus the SQL it used — running entirely on a local, free model.",
    tags: ["Agentic AI", "Text-to-SQL", "LLM", "DuckDB", "dbt", "Streamlit"],
    featured: true,
    year: "2026",
    github: "https://github.com/dariyaDeepanshu/AskWarehouse",
    sections: [
      {
        heading: "Problem",
        body: [
          "Business users need to ask a warehouse questions in plain English, but a text-to-SQL system that returns confident, wrong SQL is worse than one that asks for clarification or fails safely. Safety and correctness had to be built as code, not hoped for from a prompt.",
        ],
      },
      {
        heading: "Approach",
        body: [
          "The pipeline: schema retrieval by embedding — never the full schema — then an ambiguity check, dialect-aware SQL generation, self-critique, and a stack of static guards before execution: a read-only AST check via `sqlglot` that rejects anything that isn't SELECT/WITH or touches a PII-denylisted column, a forced LIMIT, and an EXPLAIN-based cost check using the database's own cardinality estimates.",
          "Execution runs against DuckDB opened `read_only=True` at the storage-engine level, so a write attempt fails regardless of what the generated SQL says. On error, a repair loop feeds the exact database error message back to the model for up to three attempts, before falling back to a clarification question or a refusal.",
          "Everything runs on a local Qwen2.5-Coder-7B-Instruct model (4-bit quantised) — zero per-query API cost — with a provider interface that swaps in a hosted model transparently if an API key is set.",
        ],
      },
      {
        heading: "Results",
        body: [
          "On BIRD mini-dev (100 stratified questions), execution accuracy climbed from 32.0% (single-shot, full schema) to 42.0% with the full pipeline: schema retrieval and a value index each added a few points, self-critique alone cost a point on its own, and the repair loop was the single biggest jump — turning a wrong-column guess into a corrected second attempt using the database's own error as feedback.",
          "On a hand-written 109-question evaluation against the project's own warehouse (with a semantic layer): 64.2% execution accuracy, 90.8% valid SQL. Ambiguity detection reaches 95% accuracy with a 0% over-ask rate (never asks on a question that was actually clear) and a 10% under-ask rate.",
        ],
      },
      {
        heading: "What I learned",
        body: [
          "Safety enforced as code — AST parsing and a read-only connection opened before generation even runs — is categorically more trustworthy than safety hoped for from a system prompt. And the repair loop, not a smarter single-shot prompt, was what actually moved accuracy the most.",
        ],
      },
    ],
  },
  {
    slug: "filingsiq",
    title: "FilingsIQ — Verifiable RAG over SEC Filings",
    summary:
      "A RAG system for SEC 10-K filings where every number is cited to a source chunk, every derived number is recomputed and checked, and the system refuses rather than guesses when the corpus doesn't support an answer.",
    tags: ["RAG", "LLM Verification", "SEC EDGAR", "Local LLM", "FastAPI"],
    featured: true,
    year: "2026",
    github: "https://github.com/dariyaDeepanshu/filingsiq",
    sections: [
      {
        heading: "Problem",
        body: [
          "LLMs answer financial questions fluently and sometimes wrongly — a fabricated revenue figure stated with total confidence is worse than no answer at all. Grounding every claim in a source, and actually checking derived numbers rather than trusting the model's arithmetic, is what turns a fluent guesser into something a financial analyst could rely on.",
        ],
      },
      {
        heading: "Approach",
        body: [
          "Real 10-K filings are pulled from EDGAR and parsed with table-atomic extraction, so a balance sheet round-trips into a clean markdown grid with row labels and fiscal-year columns intact rather than dissolving into unstructured text.",
          "Retrieval is hybrid (SQLite + BM25) with hard metadata filtering applied before retrieval, not after — including fiscal-year-end edge cases, like resolving a bare 'in 2024' for NVIDIA (fiscal year ends late January) to FY2025, the label that actually covers most of calendar 2024. Generation and embeddings both run locally — Qwen2.5-3B-Instruct and BAAI/bge-small-en-v1.5 — with no API key required.",
          "The verifier is the core of the system: every derived claim (growth rate, margin, delta) is independently recomputed in plain Python and checked against what the model claimed. A claim that fails verification gets exactly one regeneration attempt with the failure as feedback; if it still fails, the system refuses rather than looping.",
        ],
      },
      {
        heading: "Results",
        body: [
          "Verified live against real filings (Apple, Microsoft, Nvidia), not synthetic fixtures. The verifier is proven correct on four cases: a correct claim passes, a fabricated number is caught by the provenance check, a correct derived arithmetic claim (YoY growth) passes, and a hallucinated arithmetic claim is caught by recomputation. An unrecognised formula name fails closed rather than being trusted.",
          "The company/fiscal-year metadata filter is a SQL WHERE clause, so retrieval precision holds as the corpus scales to more companies — cross-company questions without a named company are the harder case that gets worse as the pool grows, which is documented rather than glossed over.",
        ],
      },
      {
        heading: "What I learned",
        body: [
          "A verifier that recomputes numbers instead of trusting the model's arithmetic catches exactly the failure mode that matters in finance. Refusing to answer when the corpus doesn't support a claim is a feature worth designing for, not an edge case to patch over later.",
        ],
      },
    ],
  },
  {
    slug: "dialect-sentiment",
    title: "Dialect-Robust Sentiment & Sarcasm Detection",
    summary:
      "Sentiment and sarcasm classification evaluated across English varieties, with class-imbalance-aware metrics that surface what accuracy alone hides.",
    tags: ["NLP", "Transformers", "Sarcasm Detection", "Dialect Robustness"],
    featured: false,
    year: "2024",
    github:
      "https://github.com/dariyaDeepanshu/Dialect-Robust-NLP-for-Sentiment-Sarcasm-Detection-across-English-varieties",
    sections: [
      {
        heading: "Problem",
        body: [
          "Sarcasm inverts sentiment, and sentiment models trained on one English variety misread dialectal and ironic text — exactly the text people most want analysed, and exactly where standard classifiers are weakest.",
        ],
      },
      {
        heading: "Approach",
        body: [
          "A TF-IDF + logistic regression baseline establishes a floor before moving to a fine-tuned transformer, evaluated with class-imbalance-aware metrics (macro F1 alongside accuracy) since sarcastic examples are a small minority of the data.",
        ],
      },
      {
        heading: "Results",
        body: [
          "The baseline reaches 76.3% accuracy but only 42.2% F1 on the minority sarcastic class (103 sarcastic vs. 647 non-sarcastic examples) — a concrete illustration of exactly the problem the project targets: a headline accuracy number that hides poor performance on the class that actually matters.",
        ],
      },
      {
        heading: "What I learned",
        body: [
          "On an imbalanced, dialect-shifted task, accuracy is close to meaningless on its own — macro F1 on the minority class is the number that tells you whether the model is actually doing its job.",
        ],
      },
    ],
  },
];

export const getProject = (slug: string) =>
  projects.find((p) => p.slug === slug);
