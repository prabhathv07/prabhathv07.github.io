export const personal = {
  name: "Prabhath Vinay Vipparthi",
  firstName: "Prabhath",
  lastName: "Vipparthi",
  role: "AI/ML Engineer",
  tagline: "Practical ML, measured carefully.",
  location: "East Newark, NJ",
  email: "prabhathvipparthi7@gmail.com",
  phone: "973-418-9427",
  linkedin: "https://www.linkedin.com/in/prabhath-vipparthi-90544b225",
  linkedinLabel: "in/prabhath-vipparthi",
  github: "https://github.com/prabhathv07",
  githubLabel: "@prabhathv07",
  status: "East Newark, NJ · Onsite · Hybrid · Remote · Anywhere in the US",
};

export const heroBio =
  "AI/ML Engineer with about four years of experience across Scale AI and HCLTech. My work includes LLM/RAG applications, NLP classification, model evaluation, and data pipelines. Previously a Data Scientist at HCLTech. M.S. in Data Science, NJIT.";

export const heroNote =
  "Interested in AI/ML Engineer and ML Engineer roles, and in Data Scientist or Data Engineer roles where the fit is strong. Based in East Newark, NJ. Onsite, hybrid, or remote — anywhere in the US.";

export const stats = [
  {
    value: "5.97M",
    label: "Records processed",
    note: "NYC TLC trip data · medallion architecture",
  },
  {
    value: "665",
    label: "Tests & data checks",
    note: "Badge 351 · FinSight 146 · user management 138 · taxi 30",
  },
  {
    value: "~130",
    label: "Symbols / day",
    note: "FinSight pre-market briefing pipeline",
  },
  {
    value: "7",
    label: "Projects shown",
    note: "AI, ML, analytics, and data engineering",
  },
];

export const summary =
  "I'm Prabhath Vinay Vipparthi, an AI/ML Engineer with about four years of experience across Scale AI and HCLTech. My work includes LLM/RAG applications, NLP classification, model evaluation, and data pipelines. Previously, as a Data Scientist at HCLTech, I worked on churn modeling, forecasting, and analytical data workflows. I hold an M.S. in Data Science from NJIT and focus on practical, well-tested ML work.";

export type Experience = {
  title: string;
  company: string;
  period: string;
  location: string;
  bullets: string[];
  href?: string;
};

export const experiences: Experience[] = [
  {
    title: "AI/ML Engineer",
    company: "Scale AI",
    period: "Jan 2026 – Present",
    location: "United States",
    bullets: [
      "Built Python, SQL, and PySpark pipelines processing 150K+ records, cutting manual validation effort by 30%.",
      "Prepared training and evaluation datasets and engineered statistical and ML features (Pandas, NumPy, Scikit-learn) for automated anomaly and data-quality detection.",
      "Built classification models (Scikit-learn, PyTorch) with cross-validation, precision/recall analysis, and threshold tuning to improve minority-class detection.",
      "Integrated Hugging Face transformers and embeddings for text classification and semantic evaluation, reducing manual review activity by 25%.",
      "Implemented embedding-based retrieval workflows and Python REST APIs for similarity search and AI/LLM evaluation.",
      "Supported deployment and monitoring using MLflow, Docker, Azure, Databricks, and Vertex AI.",
      "Monitored model quality, data drift, latency, and pipeline failures; optimized PySpark workloads reducing processing time by 28%.",
    ],
  },
  {
    title: "Data Scientist",
    company: "HCLTech",
    period: "Jun 2021 – Jul 2024",
    location: "India",
    bullets: [
      "Partnered with enterprise business stakeholders to translate retention and growth objectives into churn and forecasting use cases.",
      "Conducted EDA and statistical analysis (Python, Pandas, NumPy, SQL) to uncover customer behavior patterns and key churn drivers.",
      "Engineered 30+ customer-level features (purchase frequency, recency, transaction value, engagement) for predictive modeling.",
      "Built and compared Logistic Regression, Random Forest, and Gradient Boosting classifiers with cross-validation and ROC-AUC, improving high-risk customer recall by 18%.",
      "Developed demand forecasting models reducing forecast error by ~15%, supporting operational planning.",
      "Processed 250K+ transaction records with PySpark and Databricks, cutting recurring batch runtime by 35%.",
      "Automated data and model workflows using Airflow, AWS, and MLflow to support recurring churn and forecast analysis.",
    ],
  },
];

export type CaseStudy = {
  problem: string;
  architecture: string[];
  solution: string[];
  results: string[];
};

export type Project = {
  number: string;
  title: string;
  category: string;
  tag: string;
  description: string;
  stack: string[];
  metrics: { label: string; value: string }[];
  footer: string;
  github?: string;
  demo?: string;
  featured?: boolean;
  caseStudy?: CaseStudy;
};

export const projects: Project[] = [
  {
    number: "01",
    title: "FinSight — Pre-Market Intelligence Platform",
    category: "AI / RAG",
    tag: "Featured · Live Project",
    description:
      "Live pre-market briefing project that runs every weekday morning. It processes about 130 symbols, computes RSI and moving-average indicators, generates commentary with Gemini 2.5 Flash, stores briefings in Postgres with pgvector, and emails confirmed subscribers via Resend. A retrieval-augmented Q&A layer answers questions over briefing history with inline date citations. Retrieval quality was evaluated on an offline fixture, read-only MCP tools expose briefing and symbol data for inspection, a LangChain integration adds a custom retriever, structured tools, and a structured answer chain, and Kubernetes Kustomize manifests are validated (not a live-cluster production deployment).",
    stack: [
      "FastAPI",
      "PostgreSQL · pgvector",
      "Gemini 2.5 Flash",
      "RAG",
      "LangChain",
      "Kubernetes",
      "GitHub Actions",
      "Render · Resend",
    ],
    metrics: [
      { label: "Symbols", value: "~130 / day" },
      { label: "Tests", value: "146 passing" },
      { label: "LLM", value: "Gemini 2.5" },
      { label: "Vector store", value: "pgvector" },
    ],
    footer: "146 tests · LangChain integration · validated Kubernetes manifests",
    github: "https://github.com/prabhathv07/finsight",
    featured: true,
    caseStudy: {
      problem:
        "I wanted a pre-market brief that read like it was written for me — not a generic newsletter. Something that ingested my watchlist every morning, computed the indicators I actually use (RSI, moving averages), and turned raw numbers into a paragraph of context. And it had to be cheap to run, because I wasn't paying $50/month for it.",
      architecture: [
        "GitHub Actions cron triggers weekday morning at market open",
        "FastAPI service pulls ~130 symbols, computes RSI + moving-average indicators",
        "Gemini 2.5 Flash generates per-symbol commentary from the indicator payload",
        "Everything persists to PostgreSQL with pgvector — briefings, embeddings, subscriber list",
        "Resend delivers email to confirmed subscribers",
        "Separate RAG endpoint: user question → embed → pgvector similarity search → cited answer",
        "Offline retrieval evaluation on a 36-chunk, 28-query fixture; read-only MCP tools for briefing search, symbol history, symbol comparison, and indicator explanations",
        "LangChain custom retriever, structured tools, and structured answer chain with citation validation; Kubernetes Kustomize manifests with probes, resource limits, and ConfigMap/Secret wiring, validated but not deployed to a live cluster",
      ],
      solution: [
        "Chose Gemini 2.5 Flash over larger models — cheaper, fast enough for the batch, quality was fine for structured commentary",
        "pgvector instead of a dedicated vector DB — one Postgres, one connection pool, one thing to monitor",
        "Confirmed opt-in only. No spam list, no scraping — real subscribers with an unsubscribe link",
        "Inline date citations on RAG answers so users can trace claims back to specific briefings",
      ],
      results: [
        "Running every weekday since launch, ~130 symbols per run, live on Render",
        "146 automated tests covering the briefing, retrieval, evaluation, MCP tool, LangChain, and Kubernetes manifest paths",
        "Reranked hybrid retrieval reached Recall@5 1.000, MRR 0.964, and nDCG@5 0.914 on the offline fixture; this is sample-fixture evidence, not a production-quality claim",
        "RAG layer answers plain-English questions over the briefing history with date citations",
      ],
    },
  },
  {
    number: "02",
    title: "AI Digital Badge Classification — NJIT Graduate Capstone",
    category: "NLP / AI Systems",
    tag: "Featured · NJIT Graduate Capstone",
    description:
      "NJIT graduate capstone prototype/showcase: an AI-assisted classification system automating NJIT's institutional taxonomy across 3 dimensions with confidence-scored classification and human review, validated on a 20-badge human-labeled evaluation set. Built a 4-layer text extraction pipeline — 130+ lexicon phrase patterns, 44 regex rules, spaCy Bloom's taxonomy matcher, and an LLM stub — handling OBv3 JSON, guided forms, and free-text inputs. Implemented a deterministic 3-stage rule engine (19 rules) with immutable audit logs, plain-English decision explanations, and human-in-the-loop override workflows.",
    stack: ["FastAPI", "spaCy", "React / Vite", "SQLite", "Python", "GitHub Actions"],
    metrics: [
      { label: "Review", value: "Human-in-loop" },
      { label: "Capstone team tests", value: "351" },
      { label: "Pipeline layers", value: "4" },
      { label: "Rules", value: "19" },
    ],
    footer: "351-test capstone team suite · confidence-scored, human-reviewed",
    github: "https://github.com/prabhathv07/AI_Digital_Badge_Classification",
    featured: true,
    caseStudy: {
      problem:
        "NJIT's LDI team was manually classifying every micro-credential submission against a 3-dimension institutional taxonomy — subject area, learning outcome type, and Bloom's level. Slow, inconsistent between reviewers, and impossible to audit six months later. They needed AI-assist, not AI-replace: fast enough to help, transparent enough to challenge.",
      architecture: [
        "Ingest layer accepts OBv3 JSON, guided form submissions, and free-text uploads through FastAPI endpoints",
        "4-layer text extraction: 130+ lexicon phrase patterns → 44 regex rules → spaCy Bloom's taxonomy matcher → LLM stub",
        "3-stage deterministic rule engine (19 rules total) maps extracted signals to taxonomy dimensions",
        "Every decision written to an immutable audit log with plain-English rationale",
        "React/Vite reviewer UI for human-in-the-loop overrides; SQLite persistence. The public showcase repo CI only checks the sanitized excerpts; it does not run the capstone team test suite",
      ],
      solution: [
        "Chose deterministic rules over an LLM-only approach for the classification core so every prediction is inspectable and reproducible",
        "Kept the LLM stub as a fallback for edge cases the rules don't cover — never as the primary path",
        "Built the audit log first, before the models, because that's what the compliance team needed to sign off",
        "351-test capstone team suite covering unit, integration, and full workflow paths in the full capstone codebase, which is not included in the public showcase repo",
      ],
      results: [
        "Confidence-scored classification across all three dimensions, validated on a 20-badge human-labeled evaluation set with human review",
        "Every classification comes with a decision trace a non-technical reviewer can read",
        "Human override workflow captured so future model iterations learn from corrections",
      ],
    },
  },
  {
    number: "03",
    title: "NYC Taxi Medallion Data Pipeline",
    category: "Data Engineering",
    tag: "Medallion Architecture",
    description:
      "Data engineering pipeline over 5.97M real NYC TLC Yellow Taxi trips (Jan–Feb 2024): raw Parquet → PySpark/DuckDB pipeline, ported to Snowflake stage/COPY bronze and SQL silver → dbt gold marts → tested incremental merge, snapshot, and freshness checks. The Snowflake run reconciled 5,972,150 bronze and 5,443,386 silver rows at 0.04 credits, with 30 dbt data tests and a dbt build passing 39 checks twice. A streaming layer adds an idempotent Kafka replay producer, Flink event-time demand windows, and Spark Structured Streaming reconciliation, covered by 13 offline tests and a smoke fixture; the live streaming stack has not been run yet.",
    stack: ["PySpark", "Snowflake", "dbt", "Apache Kafka", "Apache Flink", "Spark Streaming", "DuckDB", "Airflow", "Streamlit"],
    metrics: [
      { label: "Clean trips", value: "5.44M" },
      { label: "dbt data tests", value: "30" },
      { label: "Revenue", value: "$149.1M" },
      { label: "Warehouse", value: "Snowflake + DuckDB" },
    ],
    footer: "5.97M rows · 30 dbt data tests · Snowflake PASS=39 twice",
    github: "https://github.com/prabhathv07/nyc-taxi-pipeline",
    featured: true,
    caseStudy: {
      problem:
        "Two months of NYC TLC Yellow Taxi trips — 5.97M rows of real fleet data. The point wasn't the analysis (Manhattan makes most of the revenue, no surprise); it was building a pipeline that could actually be trusted. Something with tests, lineage, and a warehouse layer, not just a notebook full of pandas.",
      architecture: [
        "Bronze: raw Parquet files from TLC dropped into object storage",
        "Silver: PySpark cleaning — nulls, outliers, timezone alignment, fare validation",
        "Gold: dbt models building trip facts + zone dimensions in DuckDB and Snowflake, with incremental merge, SCD2 snapshot, freshness, and clustering",
        "30 dbt data tests running as part of the build, with the Snowflake dbt build passing 39 checks twice",
        "Airflow DAG orchestrates the whole thing on a daily schedule",
        "Streaming layer: idempotent Kafka replay producer with versioned events, Flink 15-minute event-time demand windows with watermarks, and Spark Structured Streaming micro-batch reconciliation with checkpointing and deduplication (13 offline tests and smoke fixture; live stack not run yet)",
        "Streamlit dashboard reads directly from DuckDB for exploratory views",
      ],
      solution: [
        "Medallion architecture on purpose — makes each layer's contract obvious, and lets one layer break without corrupting the others",
        "DuckDB for fast local iteration, Snowflake for warehouse execution: internal stage PUT, COPY INTO bronze, SQL silver, dbt gold, auto-suspend, and resource-monitor cost control",
        "dbt tests over hand-written SQL checks — declarative, self-documenting, break the build when they fail",
        "Airflow instead of cron so the DAG's failure modes are inspectable",
      ],
      results: [
        "5.44M clean trips after silver-layer filtering (out of 5.97M raw)",
        "Snowflake dbt build PASS=39 twice; revenue reconciled to $149,135,136.96 at 0.04 credits",
        "Manhattan drives 75% of total revenue ($111.9M of $149.1M)",
      ],
    },
  },
  {
    number: "04",
    title: "StarCoder2 Self-Alignment Pipeline",
    category: "LLM Alignment",
    tag: "Featured · LLM Data Pipeline",
    description:
      "Adapted the SelfOSSInstruct methodology from the StarCoder2 paper to generate a TypeScript instruction-tuning dataset. Extracted functions from The Stack v2 using tree-sitter AST parsing and TypeScript compiler type-checking, then ran an S→C→I→R chain (Seed → Concepts → Instructions → Responses) via StarCoder2-3B on a T4 GPU. Produced 448 complete instruction-response pairs from 5,791 type-checked seeds. Filtered final outputs with model-based quality scoring. A PEFT/LoRA fine-tuning stage adds prompt-masked instruction formatting and held-out evaluation; a small CPU smoke run improved held-out perplexity from 31.84 to 19.90 with 0.49% trainable parameters, without fine-tuning StarCoder2 itself.",
    stack: [
      "vLLM",
      "Hugging Face",
      "tree-sitter",
      "StarCoder2-3B",
      "Arrow / Datasets",
      "PEFT / LoRA",
      "Fine-Tuning",
      "Python",
    ],
    metrics: [
      { label: "Quality seeds", value: "5,791" },
      { label: "Raw files", value: "30,000" },
      { label: "Pairs", value: "448" },
      { label: "Inference", value: "vLLM · bs 32" },
    ],
    footer: "30k files → 5,791 seeds → 448 pairs · PEFT/LoRA CPU smoke run",
    github: "https://github.com/prabhathv07/StarCoder2-Self-Alignment-Pipeline",
    featured: true,
    caseStudy: {
      problem:
        "The StarCoder2 paper describes SelfOSSInstruct — using a model to bootstrap its own instruction-tuning dataset from raw source code. I wanted to reproduce the main pipeline stages for TypeScript on modest hardware (single T4 GPU) and understand the practical filtering and inference steps involved.",
      architecture: [
        "The Stack v2 as raw source: 30,000 TypeScript files sampled",
        "tree-sitter AST parser extracts individual function definitions",
        "TypeScript compiler type-checks each function — only type-safe seeds survive (5,791 remain)",
        "S→C→I→R chain: Seed → Concepts → Instructions → Responses, each stage a separate vLLM inference batch",
        "StarCoder2-3B running via vLLM (batch size 32) for throughput on the T4",
        "Model-based quality filter on final pairs — 448 kept from the raw generation",
      ],
      solution: [
        "Chose type-checking as the seed filter — cheap, deterministic, catches the noise before you spend GPU on it",
        "vLLM over vanilla transformers for the inference loop — 3× throughput on the same hardware",
        "Kept each pipeline stage independently resumable; a T4 crash at stage 3 doesn't re-run stages 1 and 2",
        "Model-based quality scoring so the final dataset filters itself rather than requiring manual review",
      ],
      results: [
        "448 complete instruction-response pairs from 5,791 type-checked seeds",
        "Full pipeline reproducible on a single T4 GPU (~$0.35/hour)",
        "Documented the stage-by-stage filtering and generation process so the experiment can be reviewed and repeated",
        "PEFT/LoRA pipeline with held-out loss/perplexity evaluation; CPU smoke run on DistilGPT2 improved perplexity 31.84 to 19.90 with 0.49% trainable parameters (small-scale proof, not a StarCoder2 fine-tune)",
      ],
    },
  },
  {
    number: "05",
    title: "Olist SQL Analysis & Hypothesis Testing",
    category: "Analytics",
    tag: "Experimentation",
    description:
      "SQL analysis on real Olist Brazilian e-commerce data (99,441 orders across 96,096 customers). Six DuckDB window-function queries power a monthly cohort retention matrix. A formal power analysis and two-proportion z-test confirmed a payment-method retention hypothesis as null (p = 0.76) with 80% statistical power on a 0.34 pp minimum detectable effect.",
    stack: ["DuckDB", "statsmodels", "scipy", "pandas", "Window functions"],
    metrics: [
      { label: "Customers", value: "96k" },
      { label: "p-value", value: "0.76" },
      { label: "MDE", value: "0.34 pp" },
      { label: "Power", value: "80%" },
    ],
    footer: "96k customers · 6 SQL queries",
    github: "https://github.com/prabhathv07/olist-sql-experimentation",
  },
  {
    number: "06",
    title: "Loan Approval Risk Prediction",
    category: "Machine Learning",
    tag: "Finance",
    description:
      "Classification project on 20,000 loan applications (36 features, 76.1% rejection baseline). Applied SMOTE on training folds only to avoid data leakage. Compared 6 models — Logistic Regression, Decision Tree, Random Forest, SVM, KNN, and ANN — with GridSearchCV. SHAP identified CreditScore, AnnualIncome, and DebtToIncomeRatio as top predictors, summarized in a clear model report.",
    stack: ["SMOTE", "SHAP", "Scikit-learn", "TensorFlow", "GridSearchCV"],
    metrics: [
      { label: "Records", value: "20k" },
      { label: "Models", value: "6" },
      { label: "Features", value: "36" },
      { label: "Class imbalance", value: "76%" },
    ],
    footer: "76% rejection baseline · 6 models",
    github: "https://github.com/prabhathv07/Financial-Risk-Loan-Approval",
  },
  {
    number: "07",
    title: "User Management System",
    category: "Backend",
    tag: "DevOps · CI/CD",
    description:
      "FastAPI + PostgreSQL backend project with JWT OAuth2 authentication, role-based access control (Admin, Manager, User), and profile-completion tracking. Worked through CI failures, unique-constraint violations, routing 404s, nested transaction errors, and mocking issues. Added 10 edge-case tests, bringing the suite to 138 passing tests, and set up CI/CD with GitHub Actions and Docker.",
    stack: ["FastAPI", "PostgreSQL", "Docker", "GitHub Actions", "SQLAlchemy"],
    metrics: [
      { label: "Tests", value: "138" },
      { label: "Auth", value: "JWT OAuth2" },
      { label: "Roles", value: "3" },
      { label: "Bugs fixed", value: "5" },
    ],
    footer: "RBAC · 3 roles · JWT OAuth2",
    github: "https://github.com/prabhathv07/user_management",
  },
];

export const projectCategories = [
  "All",
  "AI & LLMs",
  "Machine Learning",
  "Data Engineering",
  "Analytics",
  "Backend",
] as const;

export type SkillGroup = {
  category: string;
  items: string[];
};

export const skills: SkillGroup[] = [
  {
    category: "Languages",
    items: ["Python", "SQL", "TypeScript"],
  },
  {
    category: "ML, DL & NLP",
    items: [
      "PyTorch",
      "TensorFlow",
      "Scikit-learn",
      "XGBoost",
      "Hugging Face",
      "Transformers",
      "spaCy",
      "PEFT / LoRA",
      "Fine-Tuning",
      "Semantic Search",
      "Feature Engineering",
      "Cross-Validation",
      "Hypothesis Testing",
      "Forecasting",
      "SHAP",
      "SMOTE",
      "A/B Testing",
      "Statistical Modeling",
      "EDA",
      "Embeddings",
      "Vector Search",
    ],
  },
  {
    category: "Generative AI & LLMs",
    items: [
      "RAG",
      "Prompt Engineering",
      "LLM Evaluation",
      "LLM-as-a-Judge",
      "LangChain",
      "LangSmith",
      "OpenAI API",
      "Google Gemini",
      "vLLM",
    ],
  },
  {
    category: "Data & Streaming",
    items: [
      "PySpark",
      "Delta Lake",
      "Databricks",
      "Apache Kafka",
      "Spark Streaming",
      "Apache Flink",
      "dbt",
      "Snowflake",
      "Airflow",
      "DuckDB",
      "Medallion Architecture",
      "ETL / ELT",
      "Data Quality Validation",
    ],
  },
  {
    category: "MLOps & Cloud",
    items: [
      "MLflow",
      "Docker",
      "Kubernetes",
      "Vertex AI",
      "Azure",
      "AWS",
      "Model Monitoring",
      "Data Drift Detection",
      "CI/CD",
      "GitHub Actions",
      "Render",
      "Git",
      "Automated Testing",
    ],
  },
  {
    category: "Backend & Databases",
    items: [
      "FastAPI",
      "REST APIs",
      "Pydantic",
      "PostgreSQL",
      "pgvector",
      "SQLAlchemy",
      "SQLite",
      "React / Vite",
    ],
  },
  {
    category: "Analytics & Science",
    items: [
      "Pandas",
      "NumPy",
      "SciPy",
      "statsmodels",
      "Power BI",
      "Tableau",
      "Streamlit",
    ],
  },
];

export const education = [
  {
    degree: "Master of Science in Data Science",
    school: "New Jersey Institute of Technology · Ying Wu College of Computing",
    period: "Graduated May 2026 · Newark, NJ · GPA 3.7",
    detail: "Class of 2026",
  },
];

export type Certification = {
  title: string;
  issuer: string;
  date: string;
  verify?: string;
  featured?: boolean;
  description?: string;
};

export const certifications: Certification[] = [
  {
    title: "AI Fluency for Builders",
    issuer: "Anthropic Education",
    date: "Jul 2026",
    verify: "https://verify.skilljar.com/c/v4retfah555v",
    description:
      "Covers how to design and build production-ready systems using Claude — prompt engineering, tool use, multi-step pipelines, and responsible deployment patterns.",
    featured: true,
  },
  {
    title: "Introduction to Agent Skills",
    issuer: "Anthropic Education",
    date: "Jul 2026",
    verify: "https://verify.skilljar.com/c/w7htfdpog5w3",
    description:
      "Hands-on course covering agentic AI design patterns, tool-calling, memory management, and orchestrating multi-step Claude agent workflows.",
    featured: true,
  },
  {
    title: "AI Fluency: Framework & Foundations",
    issuer: "Anthropic Education",
    date: "Jul 2026",
    verify: "https://verify.skilljar.com/c/dkrh6ss5mx5b",
    description:
      "Core conceptual framework for understanding large language models, their capabilities and limitations, safety considerations, and effective evaluation strategies.",
  },
  {
    title: "Claude Code in Action",
    issuer: "Anthropic Education",
    date: "2026",
    description:
      "Practical course on using Claude Code for agentic software development — AI-assisted coding, project automation, and real-world engineering workflows.",
  },
  {
    title: "Claude Platform 101",
    issuer: "Anthropic Education",
    date: "2026",
    description:
      "Foundation course on the Claude API, platform capabilities, and building AI-powered applications on Anthropic's developer platform.",
  },
  {
    title: "Supervised Machine Learning: Regression and Classification",
    issuer: "DeepLearning.AI · Stanford · Andrew Ng",
    date: "Feb 2025 · Coursera",
    verify: "https://coursera.org/verify/66B4T6HFYKDC",
    description:
      "Covers linear and logistic regression, gradient descent, regularization, and neural network fundamentals — the core curriculum from the original Coursera Machine Learning course.",
    featured: true,
  },
  {
    title: "Google Cloud Network Engineer Professional",
    issuer: "Coursera",
    date: "Nov 2022",
    verify: "https://coursera.org/verify/professional-cert/JT4HRNA839CC",
  },
  {
    title: "AWS Cloud Virtual Internship",
    issuer: "AWS Academy · EduSkills · AICTE",
    date: "Oct — Dec 2021",
  },
  {
    title: "Salesforce Administrator Virtual Internship",
    issuer: "SmartInternz · AICTE",
    date: "Aug — Oct 2022",
    verify:
      "https://smartinternz.com/internships/salesforce_certificates/9d201c59e6aa7ee34e3f1e6e95669d02",
  },
];
