export type Metric = { label: string; value: string; note?: string };

export type CaseSection = {
  heading: string;
  body: string[];
  bullets?: string[];
};

export type StackGroup = { group: string; items: string[] };

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  category: string;
  year: string;
  featured: boolean;
  status?: string;
  role: string;
  timeline: string;
  github?: string;
  demo?: string;
  tags: string[];
  stack: StackGroup[];
  metrics: Metric[];
  highlights: string[];
  sections: CaseSection[];
};

export const projects: Project[] = [
  {
    slug: "aegis-platform",
    title: "AEGIS Platform",
    tagline: "An enterprise multi-agent system that behaves like an AI employee, not a chatbot.",
    summary:
      "A production-oriented multi-agent platform that decomposes goals into executable plans, coordinates specialist agents, and instruments every step for cost, latency, and traceability. Runs locally with no API keys or GPU, and scales to real infrastructure through configuration.",
    category: "Agentic AI",
    year: "2026",
    featured: true,
    status: "Production-grade",
    role: "Solo — architecture, agent design, infrastructure, observability",
    timeline: "2026",
    github: "https://github.com/dariyaDeepanshu/AEGIS-PLATFORM",
    tags: ["Multi-agent", "FastAPI", "pgvector", "Neo4j", "Kafka", "Kubernetes"],
    stack: [
      { group: "Orchestration", items: ["Python", "FastAPI", "Supervisor / Planner / Specialist agents", "MCP tool protocol"] },
      { group: "Knowledge & memory", items: ["PostgreSQL + pgvector", "Neo4j knowledge graph", "Redis", "RAG", "Long-term memory"] },
      { group: "Messaging & scale", items: ["Kafka", "Docker Compose", "Kubernetes"] },
      { group: "Observability", items: ["Prometheus", "Grafana", "Execution traces", "Prompt versioning"] },
      { group: "Governance", items: ["RBAC", "Human-in-the-loop approval", "Safety guardrails", "Cost & latency budgets"] },
    ],
    metrics: [
      { label: "Runs with", value: "0 API keys", note: "Local models by default; frontier APIs optional" },
      { label: "Agent roles", value: "5", note: "Supervisor, Planner, Research, Coding, Critic, Memory" },
      { label: "Deployment", value: "Compose → K8s", note: "Same artefact, environment-driven config" },
      { label: "Every step", value: "Instrumented", note: "Cost, latency, and full execution trace" },
    ],
    highlights: [
      "Supervisor agent decomposes a goal; a planner compiles it into a directed acyclic graph of tasks.",
      "Specialist agents (research, coding, critic, memory) execute nodes with bounded self-correction retries.",
      "Knowledge graph plus vector store give agents durable, queryable context across sessions.",
      "Enterprise controls built in: RBAC, human approval gates, guardrails, and per-run cost ceilings.",
      "Provider-agnostic: swap local models for frontier APIs without touching agent code.",
    ],
    sections: [
      {
        heading: "The problem",
        body: [
          "Most 'AI agent' demos are a single model in a while-loop. They cannot be reasoned about, budgeted, audited, or safely given access to real systems — which is exactly what an organisation needs before it will let an agent do anything important.",
          "AEGIS treats the agent as a system to be engineered: planned, observed, bounded, and reviewable.",
        ],
      },
      {
        heading: "Approach",
        body: [
          "A supervisor agent receives a goal and decomposes it. A planner turns that decomposition into a DAG of concrete tasks with explicit dependencies, so execution order is a property of the plan rather than an emergent accident.",
          "Specialist agents own narrow responsibilities — research, coding, criticism, memory management — and communicate through typed messages. A critic agent reviews outputs before they are accepted, and failed nodes retry within a fixed budget instead of looping forever.",
        ],
      },
      {
        heading: "Architecture",
        body: [
          "Requests flow: frontend → gateway → supervisor → planner → specialist agents → knowledge graph / vector DB → tools and APIs → human approval gates. Every layer is instrumented.",
          "Durable context lives in two stores: a Neo4j knowledge graph for entities and relationships, and PostgreSQL with pgvector for semantic retrieval. Redis handles short-lived state and Kafka carries events between components.",
        ],
        bullets: [
          "Tool calling standardised on the MCP protocol so new capabilities are additive.",
          "Prompt versioning makes prompt changes reviewable like code.",
          "Prometheus and Grafana expose cost, latency, and error rate per agent and per run.",
        ],
      },
      {
        heading: "Enterprise capabilities",
        body: [
          "Role-based access control scopes what each user — and each agent acting on their behalf — is allowed to touch. Human-in-the-loop approval workflows pause execution before consequential actions. Safety guardrails and per-run cost and latency budgets keep runaway behaviour contained.",
        ],
      },
      {
        heading: "What I took from it",
        body: [
          "The hard part of agentic AI is not the reasoning loop — it is everything around it: planning as an explicit artefact, observability that survives contact with production, and governance a security team would actually sign off on.",
        ],
      },
    ],
  },
  {
    slug: "openincident",
    title: "OpenIncident",
    tagline: "A production-grade MCP server suite that lets AI agents debug incidents without compromising security.",
    summary:
      "Four specialised Model Context Protocol servers behind a policy gateway, built so an on-call AI agent can safely query production databases, metrics, logs, and Kubernetes during an incident. Capability scoping, hash-chained audit trails, and safe-by-construction mutations — validated by 91 tests against real backends.",
    category: "LLM Infrastructure",
    year: "2026",
    featured: true,
    status: "MIT licensed · 91 passing tests",
    role: "Solo — server design, policy gateway, threat model, evaluation harness",
    timeline: "2026",
    github: "https://github.com/dariyaDeepanshu/OPENINCIDENT",
    tags: ["MCP", "OAuth2", "OpenTelemetry", "PostgreSQL", "Kubernetes", "Security"],
    stack: [
      { group: "Core", items: ["Python 3.11+", "uv", "stdio subprocess model", "Hand-written tool schemas"] },
      { group: "Backends", items: ["Embedded PostgreSQL", "SQLite + FTS5", "Prometheus queries", "Kubernetes API"] },
      { group: "Gateway", items: ["OAuth2", "Token-bucket rate limiting", "Outbound secret scanning", "Hash-chained audit log"] },
      { group: "Assurance", items: ["pytest (real backends)", "MCP conformance suite", "OpenTelemetry tracing", "Prompt-injection demos"] },
    ],
    metrics: [
      { label: "MCP servers", value: "4", note: "postgres-safe, observability, runbooks, k8s-guarded" },
      { label: "Tests", value: "91 passing", note: "Against real backends, not mocks" },
      { label: "Eval harness", value: "10 incidents", note: "Benchmarked with Qwen2.5-7B locally" },
      { label: "Audit trail", value: "Hash-chained", note: "Tamper-evident by construction" },
    ],
    highlights: [
      "mcp-postgres-safe: schema-aware, cost-limited SQL with PII redaction and role-based table access.",
      "mcp-k8s-guarded: pod operations that default to dry-run and require explicit confirmation tokens.",
      "Gateway spawns each backend as a stdio subprocess and re-exposes every tool with an explicit, hand-written signature.",
      "Outbound responses are scanned for secrets; every call is written to a hash-chained audit log.",
      "Threat model ships with executable demos, including live prompt-injection blocking.",
    ],
    sections: [
      {
        heading: "The problem",
        body: [
          "During an incident, the fastest responder is often the one who can query the database, read the metrics, search the logs, and check the pods — all at once. That is also exactly the access you do not want to hand to an autonomous agent without controls.",
          "Most MCP projects wrap an API and stop. OpenIncident is about the three things that come after: capability scoping, auditability, and mutations that are safe by construction.",
        ],
      },
      {
        heading: "The four servers",
        body: [
          "Each server is narrow and hardened rather than general.",
        ],
        bullets: [
          "mcp-postgres-safe — schema-aware SQL with query-cost limits, PII redaction, and per-role table access.",
          "mcp-observability — Prometheus metric queries and structured log search.",
          "mcp-runbooks — full-text search over incident procedures and post-mortems.",
          "mcp-k8s-guarded — pod operations with dry-run defaults and explicit confirmation tokens for anything destructive.",
        ],
      },
      {
        heading: "The policy gateway",
        body: [
          "The gateway runs as an HTTP server and spawns each backend as a stdio subprocess, then re-exposes every tool with an explicit, hand-written signature. That design choice matters: the tool schema is the real API surface, not a generic pass-through that leaks capability.",
          "On top of that it adds OAuth2 authentication, per-user capability policies, token-bucket rate limiting, outbound secret scanning, response-size enforcement, and a hash-chained audit trail that makes tampering detectable.",
        ],
      },
      {
        heading: "Evidence it works",
        body: [
          "91 tests run against real embedded backends rather than mocks. A conformance suite checks all four servers against the MCP specification. An evaluation harness benchmarks the system against 10 seeded incidents using a local Qwen2.5-7B model, and security demos show prompt-injection attempts being blocked in real time.",
        ],
      },
      {
        heading: "What I took from it",
        body: [
          "Giving a model a tool is easy. Giving it a tool that a security review would approve — scoped, audited, and impossible to misuse into a destructive action — is the actual engineering, and it is most of the work.",
        ],
      },
    ],
  },
  {
    slug: "drift-aware-medical-ai",
    title: "Drift-Aware Medical AI",
    tagline: "Detects and explains distribution shift in a chest X-ray classifier — with no new labels required.",
    summary:
      "A monitoring pipeline that watches a multi-label chest X-ray model for distribution shift over time, using nine statistical two-sample tests across pixels, embeddings, and predictions. An autonomous agent chains detection to root-cause analysis to a plain-language explanation and a concrete engineering recommendation.",
    category: "Medical AI · Reliability",
    year: "2026",
    featured: true,
    status: "Research / MLOps pipeline — not a clinical tool",
    role: "Solo — MSc dissertation: pipeline, agent, evaluation",
    timeline: "2026",
    github: "https://github.com/dariyaDeepanshu/DriftModel",
    tags: ["PyTorch", "Drift detection", "FastAPI", "Kafka", "Calibration"],
    stack: [
      { group: "Modelling", items: ["Python", "PyTorch", "DenseNet-style backbone", "Multi-label classification"] },
      { group: "Drift detection", items: ["MMD", "Wasserstein", "C2ST", "BBSD", "Entropy tests", "9 tests total"] },
      { group: "Agent", items: ["Detection → analysis → explanation → recommendation", "Rule-based reporting", "Optional Phi-3"] },
      { group: "Serving", items: ["FastAPI", "Kafka streaming", "pytest", "Containerised service"] },
    ],
    metrics: [
      { label: "Best detector", value: "AUROC ≈ 0.91", note: "Single test; ensembling did not improve it" },
      { label: "Cross-source", value: "0.877 → 0.841", note: "Macro AUROC, CheXpert → NIH ChestX-ray14" },
      { label: "Streaming latency", value: "6.6 ms mean", note: "p95 11.1 ms per batch" },
      { label: "Calibration", value: "Per-disease", note: "Beats a single global temperature" },
    ],
    highlights: [
      "Nine two-sample tests run on pixel statistics, learned embeddings, and model predictions — no new annotations needed.",
      "Root-cause analysis ranks metadata and image features by effect size and correctly surfaces injected corruptions.",
      "The agent produces a human-readable explanation of what shifted and quantifies the impact on calibration.",
      "Per-disease temperature scaling keeps confidence scores meaningful as the input distribution moves.",
      "Trained on CheXpert, stress-tested against NIH ChestX-ray14 for genuine cross-source drift.",
    ],
    sections: [
      {
        heading: "The problem",
        body: [
          "Medical imaging models degrade quietly. A classifier that performs well at release drifts as scanners, protocols, and patient populations change — and in healthcare, silent failure is the most dangerous kind.",
          "The catch: you rarely get fresh labels in production. Drift detection has to work on unlabelled data.",
        ],
      },
      {
        heading: "Approach",
        body: [
          "A backbone model performs multi-label chest X-ray classification. Around it, a monitoring layer runs nine statistical two-sample tests — MMD, Wasserstein distance, a classifier two-sample test, black-box shift detection, entropy-based tests and others — across three representations: raw pixels, learned embeddings, and the model's own output distribution.",
          "When drift is flagged, root-cause analysis ranks candidate drivers (metadata fields, image features, injected corruptions) by effect size, so the output is not just 'something changed' but 'this is what changed and by how much'.",
        ],
      },
      {
        heading: "The agent loop",
        body: [
          "An autonomous agent chains four steps: detect drift, analyse its cause, explain it in plain language, and recommend an engineering response — from temperature re-scaling to flagging a batch for retraining. Explanations are rule-based by default, with an optional small language model (Phi-3) for narrative reporting.",
        ],
      },
      {
        heading: "Results",
        body: [
          "The strongest single detector reached AUROC ≈ 0.91; combining detectors into an ensemble did not help. Root-cause attribution reliably identified injected corruptions as the top drivers. Cross-dataset evaluation showed macro AUROC moving from 0.877 on CheXpert to 0.841 on NIH ChestX-ray14 — a measurable, explainable drop.",
          "The streaming service processes batches at 6.6 ms mean latency (p95 11.1 ms). Per-disease temperature scaling consistently beat a single global temperature for calibration.",
        ],
      },
      {
        heading: "Scope",
        body: [
          "This is a research and monitoring pipeline for an ML operations team, not a clinical decision-support tool. The point is reliability engineering: knowing when a deployed model can no longer be trusted, and why.",
        ],
      },
    ],
  },
  {
    slug: "creditlens",
    title: "CreditLens",
    tagline: "A loan-decisioning platform that optimises expected profit per applicant, not AUC.",
    summary:
      "A credit-risk decisioning system that treats the business objective as the target. The champion model barely beats a scorecard baseline on AUC — but calibration plus a profit-optimal threshold turns a loss-making policy into roughly €10,000 of expected margin per applicant, with fairness auditing and drift monitoring built in.",
    category: "Applied ML · Fintech",
    year: "2026",
    featured: true,
    status: "Production-grade reference implementation",
    role: "Solo — feature pipeline, modelling, decision policy, fairness, CI",
    timeline: "2026",
    github: "https://github.com/dariyaDeepanshu/CREDITLENS",
    tags: ["LightGBM", "CatBoost", "Feast", "MLflow", "Fairlearn", "SHAP"],
    stack: [
      { group: "Features", items: ["DuckDB", "Polars / Arrow", "Point-in-time aggregation", "Feast feature store"] },
      { group: "Models", items: ["LightGBM", "CatBoost", "WoE scorecard baseline", "Optuna", "MLflow"] },
      { group: "Decision policy", items: ["Probability calibration", "Cost-sensitive threshold (~0.118)", "Expected-profit objective"] },
      { group: "Governance", items: ["Fairlearn audit", "SHAP adverse-action codes", "PSI / KS drift monitor", "GitHub Actions"] },
    ],
    metrics: [
      { label: "Model gain", value: "+0.0039 AUC", note: "Champion vs a WoE scorecard — deliberately small" },
      { label: "Policy impact", value: "≈ €10,018", note: "Expected margin per applicant after calibration + threshold" },
      { label: "Decision threshold", value: "~0.118", note: "Profit-optimal, not the default 0.5" },
      { label: "Drift monitor", value: "12 months", note: "Simulated production with PSI / KS detection" },
    ],
    highlights: [
      "The headline result is deliberately contrarian: architecture contributed almost nothing; the decision policy contributed everything.",
      "Leakage auditing is enforced mechanically in CI, with strictly temporal train/test splits.",
      "Three production-grade baselines including a Weight-of-Evidence scorecard — the thing banks actually use.",
      "Fairness mitigation with Fairlearn, reported alongside its measured accuracy cost.",
      "SHAP-based adverse-action reason codes for regulatory compliance.",
    ],
    sections: [
      {
        heading: "The problem",
        body: [
          "Credit-risk projects almost always optimise AUC and then pick a 0.5 threshold. Neither of those is the business problem. The lender cares about expected profit per applicant, subject to fairness and regulatory constraints.",
          "CreditLens is built to demonstrate what changes when you make the money the objective.",
        ],
      },
      {
        heading: "Feature engineering",
        body: [
          "Features are computed with DuckDB and Polars over Arrow, using point-in-time windowed aggregation so no feature can see the future. They are served through Feast with explicit train/serve skew validation, because the gap between training and serving is where credit models quietly break.",
        ],
      },
      {
        heading: "Modelling and the decision policy",
        body: [
          "LightGBM and CatBoost are tuned with Optuna and tracked in MLflow, benchmarked against three baselines including a Weight-of-Evidence scorecard. The champion model beats the scorecard by just +0.0039 AUC.",
          "Then the decision policy does the real work: probability calibration makes the scores trustworthy, and a cost-sensitive threshold (~0.118 rather than 0.5) is chosen to maximise expected profit. Together they move the policy from loss-making to roughly €10,018 expected margin per applicant.",
        ],
      },
      {
        heading: "Governance",
        body: [
          "Leakage is audited with mechanical CI enforcement. Fairness is audited with Fairlearn and mitigations are reported with their accuracy trade-off rather than hidden. A drift monitor simulates 12 months of production traffic with PSI and KS detection, and every declined application gets SHAP-based adverse-action reason codes.",
        ],
      },
      {
        heading: "What I took from it",
        body: [
          "For a large class of tabular problems, the model is a solved commodity. Calibration, threshold selection, and the framing of the objective are where the value — and the risk — actually live.",
        ],
      },
    ],
  },
  {
    slug: "triage-flow",
    title: "TRIAGE-FLOW",
    tagline: "A self-hosted AI support-triage system built as production workflow engineering, not a demo.",
    summary:
      "An n8n-based pipeline that ingests support tickets from email, forms, and Slack, then classifies, enriches, and drafts responses for human approval. Workflows are stored as code with custom linting, two-tier retries with dead-letter queues, JSON-Schema output validation, and a 200-ticket evaluation harness.",
    category: "LLM Systems · Workflow",
    year: "2026",
    featured: false,
    status: "Production-grade",
    role: "Solo — workflow design, custom nodes, evaluation, chaos testing",
    timeline: "2026",
    github: "https://github.com/dariyaDeepanshu/TRIAGE-FLOW",
    tags: ["n8n", "TypeScript", "PostgreSQL", "Redis", "Grafana", "RAG"],
    stack: [
      { group: "Orchestration", items: ["n8n (queue mode)", "Node.js / TypeScript", "Docker Compose"] },
      { group: "Data", items: ["PostgreSQL", "Redis", "Postgres views for reporting"] },
      { group: "Reliability", items: ["Two-tier retry + exponential backoff", "Dead-letter queues", "Idempotency guarantees", "JSON Schema validation"] },
      { group: "Ops", items: ["Grafana dashboards", "GitHub Actions CI", "Custom workflow linter", "5 chaos drills"] },
    ],
    metrics: [
      { label: "Eval harness", value: "200 tickets", note: "Synthetic, with explicitly documented metrics" },
      { label: "Chaos drills", value: "5", note: "One found and fixed a real bug" },
      { label: "Workflows", value: "As code", note: "Git-tracked, linted, CI-validated" },
      { label: "Pipeline", value: "7 stages", note: "Ingest → dedup → classify → enrich → draft → approve → deliver" },
    ],
    highlights: [
      "Workflows live in Git with a custom linter that fails CI on missing error handling, absent retry policies, or hardcoded secrets.",
      "Two-tier retry with exponential backoff and dead-letter queues; idempotency keys prevent duplicate processing.",
      "A proprietary TypeScript n8n node wraps a RAG service; a classification service adds TF-IDF retrieval and prompt-injection guards.",
      "Structured outputs are validated against JSON Schema before they can move downstream.",
      "Grafana dashboards track deflection rate, edit rate, time-to-first-response, SLA compliance, and per-ticket cost.",
    ],
    sections: [
      {
        heading: "The problem",
        body: [
          "'Automate support with AI' is easy to prototype and hard to run. The prototype breaks on duplicate tickets, malformed model output, a provider timeout, or a prompt-injection attempt buried in a customer message.",
          "TRIAGE-FLOW is built to show what production-grade looks like for this class of system.",
        ],
      },
      {
        heading: "The pipeline",
        body: [
          "Tickets arrive from email, web forms, and Slack. They are deduplicated, classified, enriched with retrieved context, and turned into a draft response. A human approves or edits before anything is sent, and SLA timers run throughout.",
        ],
      },
      {
        heading: "Engineering rigour",
        body: [
          "Every workflow is code in Git. A custom linter enforces error handling, retry policies, and no hardcoded secrets, and CI validates schemas and lints before merge. Retries are two-tier with exponential backoff and dead-letter queues; idempotency keys guarantee a ticket is never processed twice.",
          "Model outputs are validated against JSON Schema. The classification service uses TF-IDF retrieval and includes prompt-injection guards. A custom TypeScript node wraps the RAG service so retrieval is a first-class, testable step.",
        ],
      },
      {
        heading: "Proving it",
        body: [
          "A 200-ticket synthetic evaluation harness measures the pipeline with metrics that are documented explicitly rather than implied. Five chaos drills deliberately break dependencies — one of them surfaced a real bug that was then fixed. Postgres views feed Grafana dashboards for volume, deflection, edit rate, time-to-first-response, SLA compliance, and per-ticket cost.",
        ],
      },
    ],
  },
  {
    slug: "clause-craft",
    title: "CLAUSE-CRAFT",
    tagline: "A fine-tuned 7B model that extracts 41 contract-clause categories into validated JSON — with a full cost/accuracy analysis.",
    summary:
      "A fine-tuned 7B language model that extracts all 41 CUAD clause categories from commercial contracts into structured, schema-validated JSON. The project is really a rigorous comparison of fine-tuning versus API approaches, benchmarked on a single RTX 4000 Ada with no synthetic numbers.",
    category: "LLMs · Fine-tuning",
    year: "2026",
    featured: false,
    status: "Benchmarked on real hardware",
    role: "Solo — data pipeline, training, evaluation, serving benchmarks",
    timeline: "2026",
    github: "https://github.com/dariyaDeepanshu/CLAUSE-CRAFT",
    tags: ["LoRA", "SFT", "DPO", "vLLM", "CUAD", "Model governance"],
    stack: [
      { group: "Training", items: ["7B open base model", "LoRA adapters", "Supervised fine-tuning", "Direct Preference Optimisation"] },
      { group: "Baselines", items: ["Regex heuristics", "Zero-shot & few-shot frontier LLM (14B)", "DeBERTa extractive"] },
      { group: "Serving", items: ["vLLM", "Quantization comparisons", "Latency / throughput benchmarks"] },
      { group: "Hardware", items: ["Single RTX 4000 Ada (20 GB)", "End-to-end reproducibility scripts"] },
    ],
    metrics: [
      { label: "Clause types", value: "41", note: "Full CUAD taxonomy" },
      { label: "Output", value: "Validated JSON", note: "Schema-checked, not free text" },
      { label: "Approaches compared", value: "5", note: "Regex, zero-shot, few-shot, extractive, fine-tuned" },
      { label: "Reported on", value: "Real GPU", note: "No synthetic benchmark numbers" },
    ],
    highlights: [
      "Fine-tunes a 7B base with LoRA, then aligns output format and precision with SFT followed by DPO.",
      "Benchmarked against regex, a 14B frontier LLM (zero- and few-shot), and a DeBERTa extractive model.",
      "vLLM serving benchmarks with quantization comparisons for latency and throughput.",
      "A cost-breakeven analysis showing exactly when fine-tuning pays off versus paying per API call.",
      "Ships a model card, governance documentation, contamination checks, and a general-capability evaluation.",
    ],
    sections: [
      {
        heading: "The problem",
        body: [
          "Contract review is a structured-extraction task: given a document, find every clause of 41 types and return it as data. The open question for a team is whether to fine-tune a small model or just call a big one — and that decision is usually made on vibes.",
          "CLAUSE-CRAFT answers it with measurements.",
        ],
      },
      {
        heading: "Training",
        body: [
          "A 7B open base model is fine-tuned with LoRA adapters. Supervised fine-tuning teaches the task and the output schema; Direct Preference Optimisation then sharpens format adherence and extraction precision on the cases where SFT alone is ambiguous.",
          "Output is validated JSON against a fixed schema — the model is not trusted to be well-formed, it is checked.",
        ],
      },
      {
        heading: "The comparison",
        body: [
          "Five approaches are benchmarked head to head: regex heuristics, a 14B frontier LLM zero-shot, the same model few-shot, a DeBERTa extractive model, and the fine-tuned 7B. Every number is measured on a single RTX 4000 Ada — no synthetic data is used for reporting.",
        ],
        bullets: [
          "vLLM serving benchmarks with quantization variants for latency and throughput.",
          "Contamination checking and a general-capability evaluation to confirm fine-tuning did not damage the base model.",
          "A cost-breakeven analysis: at what volume does fine-tuning beat per-call API pricing.",
        ],
      },
      {
        heading: "What I took from it",
        body: [
          "Fine-tuning versus API is an economics question with a real answer for any given workload. The engineering value is in producing that answer credibly — reproducibly, on real hardware, with governance attached.",
        ],
      },
    ],
  },
  {
    slug: "askwarehouse",
    title: "AskWarehouse",
    tagline: "A text-to-SQL agent that self-corrects, asks for clarification, and refuses to guess.",
    summary:
      "A natural-language analytics agent over a 16M-row synthetic warehouse. It retrieves only the schema it needs, self-critiques its SQL, repairs errors using database feedback, asks for clarification on genuinely ambiguous questions, and returns charts alongside the query. Safety is enforced in code, not prompts.",
    category: "LLMs · Text-to-SQL",
    year: "2026",
    featured: false,
    status: "Evaluated on 109 gold questions",
    role: "Solo — agent, retrieval, safety layer, evaluation",
    timeline: "2026",
    github: "https://github.com/dariyaDeepanshu/AskWarehouse",
    tags: ["Qwen2.5-Coder", "DuckDB", "dbt", "sqlglot", "Streamlit"],
    stack: [
      { group: "Model", items: ["Qwen2.5-Coder-7B-Instruct", "4-bit via transformers + bitsandbytes", "Optional OpenAI / Anthropic providers"] },
      { group: "Data", items: ["DuckDB (read-only)", "~16M-row synthetic warehouse", "dbt semantic layer"] },
      { group: "Retrieval", items: ["Embeddings-based schema retrieval", "Fuzzy-matched value index"] },
      { group: "Safety", items: ["sqlglot AST parsing", "EXPLAIN cost checks", "PII deny-lists", "Forced LIMIT + timeouts", "Audit logging"] },
    ],
    metrics: [
      { label: "Execution accuracy", value: "64.2%", note: "On 109 gold questions over a 16M-row warehouse" },
      { label: "Valid SQL", value: "90.8%", note: "Syntactically and semantically executable" },
      { label: "Ambiguity detection", value: "95%", note: "On a 40-question ambiguity eval" },
      { label: "Median latency", value: "1.6–1.7 s", note: "Single-call configurations" },
    ],
    highlights: [
      "Schema retrieval via embeddings means the model sees the tables it needs, not the whole warehouse.",
      "A self-critique step catches SQL errors before execution; a repair loop reuses the database's own error messages for up to three retries.",
      "Detects genuinely ambiguous questions and asks for clarification instead of confidently answering the wrong one.",
      "Safety is code: read-only connections at the storage layer, AST guards that reject non-SELECT and PII access, forced LIMITs and statement timeouts.",
      "Ships a failure taxonomy and ablation studies showing where each accuracy gain comes from.",
    ],
    sections: [
      {
        heading: "The problem",
        body: [
          "Text-to-SQL demos work on toy schemas and fall apart on a real warehouse: too many tables to fit in context, ambiguous business terms, and the constant risk that a generated query does something it should not.",
          "AskWarehouse is built around those three failure modes.",
        ],
      },
      {
        heading: "How it answers a question",
        body: [
          "Relevant tables are retrieved with embeddings so the prompt stays small. The model drafts SQL, critiques its own draft, and — if execution fails — enters a repair loop that feeds the database error back in, up to three attempts. If the question is genuinely ambiguous, the agent stops and asks rather than guessing.",
          "Results come back as a chart next to the generated SQL, so the answer is always inspectable.",
        ],
      },
      {
        heading: "Safety as code",
        body: [
          "Database connections are read-only at the storage layer. Every query is parsed into an AST with sqlglot and rejected if it is not a SELECT or if it touches PII deny-listed columns. EXPLAIN cost checks block expensive scans, LIMIT clauses are forced, statements time out, and everything is written to an audit log.",
        ],
      },
      {
        heading: "Evaluation",
        body: [
          "On 109 gold questions over the 16M-row warehouse: 64.2% execution accuracy and 90.8% valid SQL, at 1.6–1.7 s median latency for single-call configurations. On a separate 40-question ambiguity set the agent correctly identifies ambiguous questions 95% of the time. The repository includes a failure taxonomy and ablations attributing each improvement to its cause.",
        ],
      },
    ],
  },
  {
    slug: "filingsiq",
    title: "FilingsIQ",
    tagline: "Question answering over SEC 10-K filings that recomputes its own numbers and refuses to guess.",
    summary:
      "A QA system for SEC 10-K filings built around numerical accuracy and verifiability. Every answer cites source chunks, derived figures are recomputed in plain Python and checked, and the system declines to answer out-of-corpus questions. Runs entirely on a local GPU with zero paid API dependency.",
    category: "LLMs · RAG",
    year: "2026",
    featured: false,
    status: "Evaluated on a 40-question benchmark",
    role: "Solo — ingestion, retrieval, verification layer, evaluation",
    timeline: "2026",
    github: "https://github.com/dariyaDeepanshu/filingsiq",
    tags: ["Qwen2.5-3B", "BM25", "bge-small", "FastAPI", "EDGAR"],
    stack: [
      { group: "Model", items: ["Qwen2.5-3B-Instruct", "Local GPU by default", "bge-small-en-v1.5 embeddings"] },
      { group: "Retrieval", items: ["SQLite + BM25 lexical search", "Dense embeddings", "Hard metadata filtering by company & year"] },
      { group: "Parsing", items: ["Custom HTML → markdown", "Table-atomic parsing", "Fiscal-year reconciliation"] },
      { group: "Verification", items: ["Provenance checks vs cited chunks", "Arithmetic recomputation in Python", "Refusal calibration"] },
    ],
    metrics: [
      { label: "Accuracy (answered)", value: "91.7%", note: "40-question extractive benchmark, 3 companies, 2 years" },
      { label: "Hallucination rate", value: "8.3%", note: "The other side of the same number" },
      { label: "Coverage", value: "60%", note: "Deliberately low — strict refusal over guessing" },
      { label: "Latency", value: "~4.6 s avg", note: "~12 s at p95" },
    ],
    highlights: [
      "Pulls live 10-K filings from EDGAR and parses tables atomically, preserving row labels and multi-year columns.",
      "Fiscal-year reconciliation handles companies whose financial year is not the calendar year.",
      "Derived metrics — growth rates, margins, deltas — are recomputed in plain Python and validated, not trusted from the model.",
      "A retry loop regenerates failed claims once with feedback; out-of-corpus questions are confidently refused.",
      "The README documents real bugs found in testing: hash collisions silencing data, XBRL fiscal-year ambiguity, small-model subtotal confusion.",
    ],
    sections: [
      {
        heading: "The problem",
        body: [
          "Financial QA is unforgiving. A RAG system that is 95% right on prose can still be dangerously wrong on a number, and a plausible-sounding wrong figure from a 10-K is worse than 'I don't know'.",
          "FilingsIQ optimises for being right or silent, in that order.",
        ],
      },
      {
        heading: "Ingestion and retrieval",
        body: [
          "Filings are pulled live from EDGAR and converted from HTML to markdown with a custom parser that keeps tables atomic — row labels and multi-year columns stay intact. Retrieval combines BM25 lexical search with dense embeddings over SQLite, and hard metadata filters restrict to the right company and year before ranking.",
        ],
      },
      {
        heading: "The verification layer",
        body: [
          "This is the part that matters. Every claim is checked against the specific chunks it cites. Every derived number — a growth rate, a margin, a year-over-year delta — is recomputed in plain Python and compared. If a claim fails verification, the system regenerates it once with feedback; if it still fails, it is dropped. Questions outside the corpus are refused rather than answered.",
        ],
      },
      {
        heading: "Results and honesty",
        body: [
          "On a 40-question extractive benchmark across three companies and two years: 91.7% accuracy on answered questions, 8.3% hallucination, ~4.6 s average latency. Coverage is only 60% — a deliberate trade, because the strict refusal threshold prioritises correctness. The README transparently lists the bugs found during testing and how they were fixed.",
        ],
      },
    ],
  },
  {
    slug: "action-recognition-vit",
    title: "Action Recognition with Vision Transformers",
    tagline: "Video action classification and spatio-temporal localisation — with an honest negative result.",
    summary:
      "A five-stage study of video action recognition using VideoMAE and TimeSFormer for classification, and a DETR-style head with a frozen backbone for localisation. VideoMAE reaches 92.55% top-1 with spatial augmentation; the localisation head converges but fails to generalise — a documented negative result.",
    category: "Computer Vision · Video",
    year: "2026",
    featured: false,
    status: "Advanced ML coursework — multi-seed results",
    role: "Solo — training pipeline, ablations, interpretability",
    timeline: "2026",
    github: "https://github.com/dariyaDeepanshu/Action_Recognition_Using-_Vision_transformer",
    tags: ["VideoMAE", "TimeSFormer", "DETR", "PyTorch", "HMDB51"],
    stack: [
      { group: "Backbones", items: ["VideoMAE", "TimeSFormer", "Pretrained on Kinetics-400", "Hugging Face"] },
      { group: "Localisation", items: ["DETR-style decoder", "Learnable object queries", "Frozen VideoMAE backbone", "Per-frame box + temporal extent"] },
      { group: "Training", items: ["PyTorch", "TensorBoard", "Cosine / step / warmup schedulers", "Uniform / random / dense sampling"] },
      { group: "Analysis", items: ["Multi-seed robustness", "Attention rollout", "t-SNE embeddings", "Cross-dataset transfer"] },
    ],
    metrics: [
      { label: "Classification top-1", value: "90.43%", note: "VideoMAE vs 84.57% for TimeSFormer" },
      { label: "Best config", value: "92.55% ± 1.57", note: "VideoMAE + spatial augmentation, mean of 3 seeds" },
      { label: "Biggest single gain", value: "+1.6 pts", note: "From spatial augmentation alone" },
      { label: "Localisation", value: "0.069 video-mAP@0.5", note: "Negative result — documented, not hidden" },
    ],
    highlights: [
      "VideoMAE fine-tuned end to end beat TimeSFormer by ~6 points on a 25-class HMDB51 subset.",
      "Spatial augmentation was the single largest improvement; dense temporal sampling and temporal augmentation actually hurt.",
      "The DETR-style localisation head uses a frozen backbone to prevent catastrophic forgetting.",
      "Interpretability throughout: attention rollout, t-SNE of embeddings, cross-dataset transfer analysis.",
      "The localisation head is reported as a clear negative result, attributed to class imbalance and insufficient training epochs.",
    ],
    sections: [
      {
        heading: "The problem",
        body: [
          "Recognising actions in video needs reasoning over time, not just frames. Beyond classification, the harder task is localisation — saying where and when an action happens, not just that it happened.",
          "This project works through both, in five progressive stages.",
        ],
      },
      {
        heading: "Classification",
        body: [
          "VideoMAE and TimeSFormer backbones pretrained on Kinetics-400 are fine-tuned on a 25-class HMDB51 subset. VideoMAE reached 90.43% top-1 against TimeSFormer's 84.57%. A systematic ablation over sampling strategies, augmentation, and learning-rate schedules found the best configuration at 92.55% ± 1.57 across three seeds — with spatial augmentation contributing the largest single gain and dense temporal sampling hurting.",
        ],
      },
      {
        heading: "Localisation",
        body: [
          "A DETR-style decoder with learnable object queries sits on a frozen VideoMAE backbone, predicting per-frame bounding boxes plus the temporal extent of each action on the 21-class JHMDB dataset. It converged during training but reached only 0.069 video-mAP@0.5 — the head failed to generalise, with only periodic actions showing any success.",
        ],
      },
      {
        heading: "Why the negative result matters",
        body: [
          "The localisation failure is reported in full and attributed to extreme class imbalance and too few training epochs. Being able to run an experiment, get a bad number, and explain it honestly is a core research skill — and more useful than a cherry-picked figure.",
        ],
      },
    ],
  },
  {
    slug: "dialect-robust-nlp",
    title: "Dialect-Robust Sentiment & Sarcasm Detection",
    tagline: "Text classification that holds up across English varieties — where sarcasm inverts the label.",
    summary:
      "Transformer-based sentiment and sarcasm detection designed to stay robust across regional varieties of English, where the hardest case is text that says one thing and means the opposite. Baselines with classical models establish what the transformer actually adds.",
    category: "NLP",
    year: "2026",
    featured: false,
    role: "Solo — data pipeline, modelling, evaluation",
    timeline: "2026",
    github: "https://github.com/dariyaDeepanshu/Dialect-Robust-NLP-for-Sentiment-Sarcasm-Detection-across-English-varieties",
    tags: ["Transformers", "NLP", "Sarcasm", "Robustness"],
    stack: [
      { group: "Modelling", items: ["Fine-tuned transformer", "Joint sentiment + sarcasm heads", "Classical baselines"] },
      { group: "Focus", items: ["Cross-dialect robustness", "English varieties", "Irony / sarcasm handling"] },
      { group: "Tooling", items: ["Python", "scikit-learn", "Hugging Face Transformers"] },
    ],
    metrics: [
      { label: "Task", value: "2 heads", note: "Sentiment and sarcasm, jointly predicted" },
      { label: "Robustness axis", value: "English varieties", note: "Performance measured across dialects, not just overall" },
      { label: "Baselines", value: "Classical + transformer", note: "To isolate what the transformer adds" },
    ],
    highlights: [
      "Sarcasm inverts sentiment — a model trained only on literal labels confidently misreads exactly the text people most want analysed.",
      "A joint model predicts sentiment and sarcasm together, using the sarcasm signal to correct sentiment on ironic inputs.",
      "Evaluation is stratified by English variety, so dialect robustness is measured rather than assumed.",
      "Classical baselines make the transformer's contribution explicit instead of taking it on faith.",
    ],
    sections: [
      {
        heading: "The problem",
        body: [
          "Sentiment models are usually evaluated on one distribution of English and reported as a single number. That hides two failures: they degrade on dialects underrepresented in training, and they break on sarcasm, where the surface sentiment is the opposite of the intended one.",
        ],
      },
      {
        heading: "Approach",
        body: [
          "A fine-tuned transformer jointly predicts sentiment and sarcasm. The sarcasm head acts as a correction signal for the sentiment head on ironic inputs. Classical models (TF-IDF with linear classifiers) provide baselines so the transformer's added value is measurable, and evaluation is broken out by English variety rather than pooled.",
        ],
      },
      {
        heading: "What I took from it",
        body: [
          "A multi-task head is a cheap way to inject a linguistic prior, and stratified evaluation is the only way to notice that an aggregate score is hiding a dialect gap.",
        ],
      },
    ],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export const projectSlugs = projects.map((p) => p.slug);
