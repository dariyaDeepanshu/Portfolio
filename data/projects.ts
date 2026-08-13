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
    slug: "aegis-platform",
    title: "Aegis — Enterprise Agentic AI Platform",
    summary:
      "A production-shaped multi-agent platform: a Supervisor decomposes a goal, a Planner turns it into a DAG, and specialist agents execute, critique, and self-correct — grounded in RAG, a knowledge graph, and long-term memory, gated by guardrails and human approval.",
    tags: ["Multi-Agent", "RAG", "Knowledge Graph", "FastAPI", "Neo4j", "Observability"],
    featured: true,
    year: "2026",
    github: "https://github.com/dariyaDeepanshu/AEGIS-PLATFORM",
    sections: [
      {
        heading: "Problem",
        body: [
          "A single-agent chatbot can answer a question; it can't own a goal. Decomposing a task, executing it across specialist tools, catching its own mistakes, and knowing when to stop and ask a human is a fundamentally different system — and most agent demos skip straight past the plumbing that makes that trustworthy: budgets, retries, approval gates, and a full trace of what happened and why.",
        ],
      },
      {
        heading: "Approach",
        body: [
          "A Supervisor classifies the incoming goal and owns the budget; a Planner emits a typed plan as a DAG of steps with dependencies, tool hints, and approval flags; an orchestrator walks the DAG dispatching each node to Research or Coding agents, which retrieve from a RAG corpus and a Neo4j knowledge graph, call sandboxed tools, and write to long-term memory.",
          "A Critic agent scores every artifact against a rubric and triggers bounded self-correction retries with the critique fed back in; any step flagged `requires_approval` blocks on a human-in-the-loop queue rather than proceeding unsupervised. A Memory agent distills durable facts back into long-term memory and the knowledge graph after each run.",
          "Every LLM call, tool call, retrieval, and decision is emitted as a span with tokens, cost, and latency attached, feeding a live Runs dashboard. The whole stack runs end-to-end on a laptop with no API keys and no GPU via a deterministic local model provider, then scales to real LLMs, Postgres+pgvector, Redis, Neo4j, and Kafka by flipping environment variables — the same code path, not a separate demo mode.",
        ],
      },
      {
        heading: "Results",
        body: [
          "The full agent loop — Supervisor → Planner → Research/Coding → Critic → Memory, with HITL gates and knowledge-graph writes — runs seeded and observable out of the box: `python -m app.scripts.seed` populates users, docs, the knowledge graph, and prompts, and a posted goal streams through the Runs page live.",
          "The feature surface (RAG, MCP tool protocol, planning, reflection, observability, cost tracking, prompt versioning, guardrails, RBAC, HITL, evals, knowledge graph) is each mapped to a concrete module rather than left as an architecture diagram with nothing behind it — see the feature map in the repo.",
        ],
      },
      {
        heading: "What I learned",
        body: [
          "The hard part of a multi-agent system isn't getting one agent to call tools — it's the coordination layer: a typed plan DAG, a budget the Supervisor actually enforces, and a Critic that can send work back rather than rubber-stamping it. Making the whole thing runnable with zero external dependencies forced every one of those pieces to be a real, swappable interface instead of a hardcoded call to one provider.",
        ],
      },
    ],
  },
  {
    slug: "openincident",
    title: "OpenIncident — MCP Server Suite for On-Call Debugging",
    summary:
      "A production-grade suite of four Model Context Protocol servers — Postgres, observability, runbooks, Kubernetes — behind a gateway enforcing OAuth2, per-user capability policy, rate limits, secret scanning, dry-run mutations, and a hash-chained audit trail.",
    tags: ["MCP", "Agentic AI", "OAuth2", "Postgres", "Kubernetes", "Security"],
    featured: true,
    year: "2026",
    github: "https://github.com/dariyaDeepanshu/OPENINCIDENT",
    sections: [
      {
        heading: "Problem",
        body: [
          "Letting an LLM agent near production systems during an incident is only safe if the tool surface it gets is narrow, audited, and hard to abuse — not \"give the model SQL access\" wrapped in a single-file MCP server. Most MCP repos stop at wrapping one API; the parts that actually matter before a company lets an agent touch production — capability scoping, a tamper-evident audit trail, and safe-by-construction mutations — are usually missing entirely.",
        ],
      },
      {
        heading: "Approach",
        body: [
          "Four MCP servers — `mcp-postgres-safe` (cost-limited read-only SQL with PII column redaction against a real embedded Postgres), `mcp-observability` (Prometheus-shaped metrics and structured log search), `mcp-runbooks` (incident runbooks as searchable resources), and `mcp-k8s-guarded` (pod status/logs always live; restart/scale mutations dry-run by default, requiring an explicit confirmation token and idempotent under retry) — sit behind a single gateway.",
          "The gateway (`opincident-gateway`) enforces OAuth2 client-credentials auth, per-user capability policy, token-bucket rate limits, outbound secret scanning, OpenTelemetry tracing, and a hash-chained audit log, spawning each server as a stdio subprocess and re-exposing every tool with a hand-written schema rather than a generic passthrough.",
          "A threat model with a live, runnable prompt-injection demo shows an agent that fully obeys a poisoned log line getting blocked twice at the tool layer (destructive SQL rejected, PII table denied) plus a separate block on a credential smuggled through tool arguments.",
        ],
      },
      {
        heading: "Results",
        body: [
          "91 tests passing across the workspace against real backends (real Postgres, real SQLite/FTS5, a real hash-chained audit log) — not mocks — including an end-to-end gateway suite driving real HTTP with a real bearer token, and a standalone MCP conformance suite passing 9/9 checks against all four real servers.",
          "A ten-scenario evaluation with a real local tool-calling agent (Qwen2.5-7B-Instruct via Ollama) went from 5/10 incidents solved unaided to 6/10 solved with full MCP tool access, zero hallucinated tool calls across 51 total calls. Two measured experiments: a concise-but-complete tool description beat both a one-liner and the most detailed variant on correct-invocation rate; a structured error with an actionable hint took recovery from 40% to 100% on the same underlying failure.",
        ],
      },
      {
        heading: "What I learned",
        body: [
          "Tool schemas are the actual API surface an agent operates against — hand-writing them instead of passing through a generic wrapper is what makes capability scoping enforceable at all. And a security story is only convincing when it's a runnable demo that shows the attack actually getting blocked, not a paragraph describing a mitigation.",
        ],
      },
    ],
  },
  {
    slug: "creditlens",
    title: "CreditLens — Cost-Sensitive Credit-Risk Decisioning",
    summary:
      "A loan-default risk platform that optimises expected profit per applicant instead of AUC — calibrating probabilities, auditing for disparate impact, and monitoring drift against a temporal, leakage-audited pipeline.",
    tags: ["Credit Risk", "Fairness", "MLflow", "Feast", "SHAP", "Drift Monitoring"],
    featured: true,
    year: "2026",
    github: "https://github.com/dariyaDeepanshu/CREDITLENS",
    sections: [
      {
        heading: "Problem",
        body: [
          "Tabular data, imbalanced classes, a business decision at the end, and regulators watching is the most common shape of real-world ML work — and most treatments of it stop at a leaderboard metric. A model that reports a great AUC but is deployed at a 0.5 threshold, unaudited for disparate impact, and untested against a leakage bug isn't a decisioning system; it's a benchmark score.",
        ],
      },
      {
        heading: "Approach",
        body: [
          "A point-in-time windowed feature pipeline (DuckDB SQL over Polars/Arrow, not naive pandas groupby) feeds a Feast feature store, with a temporal train/test split rather than a random one and a leakage audit that found and fixed a real point-in-time bug — with mechanical enforcement in CI so a disallowed column reaching the model fails the build, not just the doc.",
          "Three baselines that mean something — base rate, an 8-feature logistic, and a WoE + logistic scorecard with real IV screening and correlation pruning — precede a LightGBM/CatBoost champion (Optuna-tuned, MLflow-tracked), whose probabilities are then calibrated (isotonic/Platt, fit on validation only) and fed into a cost-sensitive decision threshold with a closed-form profit-optimal solution.",
          "A Fairlearn audit tests one mitigation and measures its actual accuracy cost rather than declaring victory; a FastAPI decision service returns SHAP top-3 adverse-action reason codes on every response (a real legal requirement in lending); and a 12-month simulated production stream with an income-reporting shift, a bureau-score recalibration, and a new region category exercises PSI/KS drift detection and an automated retrain trigger.",
        ],
      },
      {
        heading: "Results",
        body: [
          "The champion model beats the strongest baseline (the WoE scorecard banks actually use) by only +0.0039 AUC — the modelling wasn't the lever. Calibrating probabilities and picking the profit-optimal threshold (t* = margin/(margin+LGD) ≈ 0.118, nowhere near 0.5) turned the decision policy from losing money on net to earning cu 10,018 per applicant in expected margin.",
          "The unscreened WoE scorecard scores worse than the plain 8-feature logistic baseline — a genuine negative finding kept in the model card rather than dropped. `tests/test_train_serve_skew.py` proves Feast's historical and online retrieval reproduce the same `build_features()` output exactly, not just assumes they do.",
        ],
      },
      {
        heading: "What I learned",
        body: [
          "In a regulated tabular-ML setting, the decision layer — calibration and a cost-sensitive threshold — moved more real-world value than any model architecture choice did. A leakage bug with an almost-invisible AUC impact was still worth catching and documenting, because the lesson generalises even when that one instance barely moved the number.",
        ],
      },
    ],
  },
  {
    slug: "clausecraft",
    title: "ClauseCraft — Fine-Tuned Contract Clause Extraction",
    summary:
      "A fine-tuned 7B open model extracting 41 CUAD clause categories from commercial contracts into validated structured JSON, benchmarked against frontier-proxy, zero-shot, regex, and extractive baselines with a full fine-tune-vs-API cost/accuracy breakeven analysis.",
    tags: ["LLM Fine-Tuning", "LoRA", "DPO", "CUAD", "vLLM", "Contract Analysis"],
    featured: true,
    year: "2026",
    github: "https://github.com/dariyaDeepanshu/CLAUSE-CRAFT",
    sections: [
      {
        heading: "Problem",
        body: [
          "Extracting 41 clause categories from commercial contracts into structured data is exactly the kind of task teams reach for a frontier API for, without ever measuring whether a fine-tuned open model would get most of the accuracy at a fraction of the per-document cost. That's a cost/accuracy tradeoff, not a foregone conclusion — and it's only worth trusting if every number behind it is real and reproducible.",
        ],
      },
      {
        heading: "Approach",
        body: [
          "A 7B open model is fine-tuned via LoRA SFT and then DPO on CUAD contract data, benchmarked against a local frontier-proxy model, a zero-shot small-model baseline, a regex heuristic baseline, and a DeBERTa extractive baseline — with every hyperparameter recorded in `training/configs/*.yaml` and every adapter's wall-clock training time logged alongside it.",
          "A governance pass runs a contamination check against the eval set and a general-capability (forgetting) probe comparing the base and fine-tuned model, so a clause-extraction accuracy gain can't silently come from data leakage or a model that lost general competence to get there. `notebooks/breakeven.py` turns serving latency/throughput benchmarks (via vLLM) into an explicit fine-tune-vs-API cost model.",
          "The repo is explicit about its own limits: every number is measured on a single RTX 4000 Ada (20GB) GPU, and any run that hasn't completed is marked `TBD` in the results table rather than filled in with a plausible-looking placeholder.",
        ],
      },
      {
        heading: "Results",
        body: [
          "A full five-way comparison — regex, frontier-proxy zero-shot, frontier-proxy few-shot+schema, base 7B zero-shot, and the fine-tuned (SFT+DPO) 7B — runs through the same `eval/harness.py` scoring path, with the cost model in `docs/cost_model.md` and the breakeven chart making the fine-tune-vs-API decision an explicit, inspectable calculation rather than a claimed headline number.",
        ],
      },
      {
        heading: "What I learned",
        body: [
          "A fine-tune-vs-API decision is only trustworthy if it's backed by a governance check that rules out contamination and capability loss — an accuracy gain without those checks could just as easily be leakage. Being upfront about `TBD` where a run genuinely hasn't finished, instead of estimating a number, is what makes the rest of the table worth trusting.",
        ],
      },
    ],
  },
  {
    slug: "triageflow",
    title: "TriageFlow — Versioned Support-Triage Infrastructure",
    summary:
      "A self-hosted n8n stack for AI support triage — ingest, classify, draft a grounded reply, and require human approval before sending — built as workflows-as-code: linted, tested, and deployed by CI rather than a screenshot of a canvas.",
    tags: ["n8n", "Agentic AI", "RAG", "CI/CD", "Grafana", "Workflow Automation"],
    featured: false,
    year: "2026",
    github: "https://github.com/dariyaDeepanshu/TRIAGE-FLOW",
    sections: [
      {
        heading: "Problem",
        body: [
          "n8n automation projects are usually shown as a screenshot of a canvas, which tells a reviewer nothing about engineering judgement — no idempotency, no retry policy, no way to know if the workflow behaves the same after a redeploy. Support triage specifically has real failure modes (duplicate tickets, a malformed inbound payload, an LLM outage mid-draft) that a canvas screenshot can't demonstrate handling.",
        ],
      },
      {
        heading: "Approach",
        body: [
          "Support requests from email, a web form, and Slack are ingested idempotently, deduplicated, schema-validated and classified with one retry on failure, enriched, and drafted into a grounded reply by a retrieval service reached through a custom TypeScript n8n node — then held for human approval in Slack before anything sends. Every step chains `retryOnFail` and a `settings.errorWorkflow` into exponential backoff, a dead-letter queue, and a Slack alert.",
          "The entire workflow set lives in git as JSON exports generated by `scripts/gen-workflows.js`, checked by a custom linter that verifies every node has error handling, retry policy on I/O nodes, and no hardcoded secrets, and deployed to a running n8n instance by a two-pass script that resolves cross-workflow references to real ids. CI lints, checks for generator drift, runs both packages' test suites, and deploys on merge to main.",
          "Five chaos drills (killed worker, LLM outage, malformed input, oversized attachment, prompt injection) are documented, two of them run against live code — one of which found and fixed a real bug where malformed JSON returned a 500 instead of a 400. A 200-ticket synthetic evaluation harness and an ROI calculator both state upfront, explicitly, what their numbers do and don't prove.",
        ],
      },
      {
        heading: "Results",
        body: [
          "The custom n8n node builds, lints, and passes 9 tests; the RAG/classification service passes 17, including a regression test for the bug the chaos drills caught; the workflow linter is verified against both the real workflows and a deliberately broken fixture; `tests/idempotency.test.js` replays the same webhook 5× against a running stack and asserts exactly one ticket row and exactly one send.",
          "The repo draws an explicit line between what's real and verified (the node, the service, the linter, the two-pass deploy script, the Postgres schema and Grafana dashboard, the eval harness) and what's a template needing real credentials and a real CRM endpoint before going live — stated directly rather than left for a reviewer to discover.",
        ],
      },
      {
        heading: "What I learned",
        body: [
          "Treating n8n workflows as versioned, linted, CI-deployed artifacts — not a canvas you edit in place — is what turns a low-code demo into something with the same guarantees as a tested service. A chaos drill that actually runs against live code and finds a real bug is worth more than five drills only described in a doc.",
        ],
      },
    ],
  },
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
