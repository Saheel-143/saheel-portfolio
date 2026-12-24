export interface SkillGroup {
  category: string;
  description: string;
  skills: string[];
  highlight?: boolean;
}

export interface ExperienceItem {
  role: string;
  period: string;
  type: string;
  highlights: string[];
  tools: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  status: string;
  location: string;
  coursework: string[];
}

export type ProjectStatus =
  | 'implemented'
  | 'academic-prototype'
  | 'resume-project'
  | 'prototype-concept'
  | 'concept';

export type ProjectCategory = 'implemented' | 'additional' | 'concepts';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  status: ProjectStatus;
  statusLabel: string;
  category: ProjectCategory;
  description: string;
  details: string[];
  techStack: string[];
  githubUrl?: string;
  verificationNote: string;
  metrics?: ProjectMetric[];
  featured?: boolean;
}

export interface AcademicArea {
  title: string;
  items: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
}

export const skillGroups: SkillGroup[] = [
  {
    category: 'Programming Languages',
    description: 'Core languages for analytics, scripting, systems foundations, and web interfaces.',
    skills: ['Python', 'SQL', 'R', 'C', 'HTML', 'CSS', 'JavaScript'],
    highlight: true,
  },
  {
    category: 'Python Libraries & Frameworks',
    description: 'Scientific computing, ML modeling, deep learning, APIs, and interactive apps.',
    skills: [
      'Pandas',
      'NumPy',
      'Matplotlib',
      'Seaborn',
      'Scikit-learn',
      'TensorFlow',
      'Keras',
      'XGBoost',
      'Streamlit',
      'FastAPI',
      'Tkinter',
    ],
    highlight: true,
  },
  {
    category: 'Machine Learning',
    description: 'Supervised and unsupervised algorithms across classification, regression, and clustering.',
    skills: [
      'Linear Regression',
      'Multiple Regression',
      'Logistic Regression',
      'KNN',
      'K-Means',
      'Decision Tree',
      'Random Forest',
      'SVM',
      'Naive Bayes',
      'XGBoost',
      'Classification',
      'Regression',
      'Clustering',
    ],
  },
  {
    category: 'AI & Data Science',
    description: 'End-to-end data workflows from raw preprocessing through rigorous evaluation.',
    skills: [
      'Data Preprocessing',
      'Data Cleaning',
      'Data Integration',
      'Exploratory Data Analysis (EDA)',
      'Feature Engineering',
      'Feature Selection',
      'PCA',
      'Statistical Analysis',
      'Predictive Analytics',
      'Model Evaluation',
      'Cross-Validation',
      'Data-Driven Decision Making',
    ],
  },
  {
    category: 'Data Visualization & BI',
    description: 'Communicating insights through clean executive dashboards and KPI reporting.',
    skills: [
      'Power BI',
      'Power BI Dashboards',
      'Excel',
      'Matplotlib',
      'Seaborn',
      'Charts & Visuals',
      'KPI Reporting',
      'Communicating Data Insights',
    ],
  },
  {
    category: 'Databases & Data Engineering',
    description: 'Relational storage, analytical querying, and foundational data engineering concepts.',
    skills: [
      'MySQL',
      'SQLite',
      'DBMS',
      'SQL Queries',
      'Data Warehousing',
      'Data Mining',
      'ETL Concepts',
      'Data Integration',
    ],
  },
  {
    category: 'Cloud & API Technologies',
    description: 'Cloud platforms, serverless foundations, cognitive AI APIs, and REST integration.',
    skills: [
      'AWS',
      'AWS S3',
      'AWS Lambda',
      'AWS EC2',
      'AWS EBS',
      'GCP',
      'Google Cloud Platform',
      'Azure',
      'Microsoft Azure Cognitive Services',
      'Gemini API',
      'API Integration',
    ],
  },
  {
    category: 'Developer Tools',
    description: 'Day-to-day notebooks, IDEs, database GUIs, and version control.',
    skills: [
      'Jupyter Notebook',
      'Google Colab',
      'VS Code',
      'MySQL Workbench',
      'RStudio',
      'Git',
      'GitHub',
    ],
  },
  {
    category: 'Other Technical Areas',
    description: 'Computer science fundamentals supporting reliable software and ML delivery.',
    skills: [
      'Object-Oriented Programming',
      'Operating Systems',
      'Computer Networks',
      'Basic Web Development',
      'Technical Documentation',
    ],
  },
];

export const experiences: ExperienceItem[] = [
  {
    role: 'Data Analytics Intern',
    period: 'Internship Experience',
    type: 'Data Analytics & Reporting',
    highlights: [
      'Cleaned and processed Excel datasets using Python and Pandas.',
      'Generated reports and visualizations to support data analysis.',
      'Worked with donor datasets as part of data cleaning and visualization tasks.',
    ],
    tools: ['Python', 'Pandas', 'Excel', 'Power BI', 'Data Validation'],
  },
];

export const education: EducationItem[] = [
  {
    degree: 'B.Tech – Artificial Intelligence & Data Science',
    institution: 'B.S. Abdur Rahman Crescent Institute of Science and Technology',
    status: 'Currently pursuing',
    location: 'Chennai, Tamil Nadu',
    coursework: [
      'Machine Learning Lab Practice',
      'Data Warehousing & Data Mining',
      'Cloud Computing',
      'Operating Systems',
      'Networking Methodology',
      'Network Security',
      'AI Ethics',
    ],
  },
];

export const projects: ProjectItem[] = [
  // --- Implemented & Publicly Documented GitHub Repositories ---
  {
    id: 'netpilot-ai',
    title: 'NetPilot AI',
    subtitle: 'Autonomous Network Troubleshooting Agent',
    status: 'implemented',
    statusLabel: 'Implemented · GitHub',
    category: 'implemented',
    featured: true,
    description:
      'Multi-agent network diagnostic web application using React, FastAPI, WebSockets, and local LLMs (Ollama) with a deterministic rule-based fallback to execute real ping, DNS, traceroute, and TCP port checks and deliver OSI-layer root cause analysis.',
    details: [
      'Coordinates four specialized agents: Master Troubleshooting, Network Monitoring, DNS Diagnostic, and Network Connectivity.',
      'Performs real ICMP ping, hop-by-hop traceroute, authoritative DNS queries (A, AAAA, MX, NS, TXT, CNAME), TCP handshake probes, and SSL/TLS inspection.',
      'Built on a zero-budget local architecture combining SQLite (WAL mode), Ollama local LLM support, and an offline deterministic reasoning engine.',
    ],
    techStack: ['React', 'Vite', 'Tailwind CSS', 'FastAPI', 'WebSockets', 'SQLite', 'Ollama', 'psutil', 'dnspython'],
    githubUrl: 'https://github.com/Saheel-143/netpilot-ai',
    verificationNote: 'Public GitHub repository verified (JavaScript/Python, non-fork).',
  },
  {
    id: 'predictive-maintenance-system',
    title: 'Intelligent Predictive Maintenance System',
    subtitle: 'Supervised ML Failure Classification Platform',
    status: 'implemented',
    statusLabel: 'Implemented · GitHub',
    category: 'implemented',
    featured: true,
    description:
      'Full-stack industrial milling machine failure prediction application trained with supervised classification models (XGBoost, Random Forest, Decision Tree, SVM, KNN, Logistic Regression) on the UCI AI4I 2020 dataset.',
    details: [
      'Drops identifier and failure-mode columns (UDI, Product ID, TWF, HDF, PWF, OSF, RNF) to prevent target and data leakage.',
      'Tuned via 5-fold stratified cross-validation with GridSearchCV on 8,000 training records and evaluated on an untouched 2,000-record test set.',
      'Serves real trained model predictions from a Flask REST API backed by SQLite telemetry logging and a React + Recharts dashboard.',
    ],
    techStack: ['Python', 'Flask', 'XGBoost', 'Scikit-learn', 'Pandas', 'NumPy', 'React', 'Tailwind CSS', 'SQLite'],
    githubUrl: 'https://github.com/Saheel-143/predictive-maintenance-system',
    verificationNote:
      'Previously listed as a project idea in the resume; now implemented and published as a public GitHub repository.',
    metrics: [
      { label: 'XGBoost Accuracy', value: '98.30%' },
      { label: 'F1-Score', value: '76.06%' },
      { label: 'ROC-AUC', value: '96.89%' },
    ],
  },
  {
    id: 'ai-dataset-insight-platform',
    title: 'AI Dataset Insight Platform',
    subtitle: 'Automated Dataset Exploration & QA Chatbot',
    status: 'implemented',
    statusLabel: 'Implemented · GitHub',
    category: 'implemented',
    featured: true,
    description:
      'Cloud-ready web platform for CSV/XLS/XLSX exploration, parametric statistical profiling, IQR outlier cleaning, 9 interactive visualization types, executive PDF report generation, and a dataset-aware deterministic Python chatbot.',
    details: [
      'Dual-mode zero-budget architecture: runs locally with SQLite + disk storage, and includes adapter support for AWS Lambda (Mangum), S3, DynamoDB, and Cognito.',
      'Automates semantic column typing, missing-value & outlier handling, interactive Recharts visualization, and multi-page ReportLab PDF exports.',
      'Eliminates paid third-party AI API dependencies with a deterministic natural-language intent QA engine.',
    ],
    techStack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'FastAPI', 'Pandas', 'SciPy', 'ReportLab', 'SQLite', 'AWS'],
    githubUrl: 'https://github.com/Saheel-143/ai-dataset-insight-platform',
    verificationNote:
      'Listed as a proposed project in the resume; now implemented and published as a public GitHub repository.',
  },
  {
    id: 'healthgen-ai',
    title: 'HealthGen AI',
    subtitle: 'Multimodal & Multilingual AI Health Assistant',
    status: 'implemented',
    statusLabel: 'Implemented · GitHub',
    category: 'implemented',
    featured: true,
    description:
      'Multimodal health information assistant combining natural-language chat, lab-report and medicine-package analysis, Azure AI Vision OCR, voice input/narration, emergency keyword detection, and multilingual support.',
    details: [
      'Supports voice input and speech synthesis across English, Tamil, Hindi, Telugu, Malayalam, and Kannada via Web Speech APIs.',
      'Integrates FastAPI REST endpoints with Google Gemini API and Azure AI Vision OCR for educational health explanations.',
      'Includes client-side emergency keyword detection, 12 categorized health topics, and localStorage conversation history.',
    ],
    techStack: ['Python', 'FastAPI', 'HTML', 'CSS', 'JavaScript', 'Gemini API', 'Azure AI Vision', 'Web Speech API'],
    githubUrl: 'https://github.com/Saheel-143/HEALTHGEN-AI-HEALTH-ASSISTANT',
    verificationNote: 'Public GitHub repository verified. Intended for educational health information only.',
  },
  {
    id: 'donor-data-cleaning',
    title: 'Donor Data Cleaning & Visualization',
    subtitle: 'Automated Python Validation & Power BI Reporting',
    status: 'implemented',
    statusLabel: 'Implemented · GitHub',
    category: 'implemented',
    featured: true,
    description:
      'Automated donor-data cleaning, validation, and BI reporting pipeline processing NEW-DONORS and EXISTING-DONORS Excel worksheets with Power BI dashboards.',
    details: [
      'Removed duplicate donor IDs, empty rows, unnecessary columns, and whitespace inconsistencies.',
      'Standardized donor names and payment modes, and validated mobile numbers, email addresses, and PAN formats.',
      'Exported cleaned Excel datasets and built data-quality reports with interactive Power BI dashboard visualizations.',
    ],
    techStack: ['Python', 'Pandas', 'Excel', 'Power BI'],
    githubUrl: 'https://github.com/Saheel-143/data_cleaning',
    verificationNote: 'Featured in the resume and verified as a public GitHub repository.',
  },
  {
    id: 'disastershield-ai',
    title: 'DisasterShield AI',
    subtitle: 'Emergency Resource Allocation Decision-Support System',
    status: 'academic-prototype',
    statusLabel: 'Academic Prototype · GitHub',
    category: 'implemented',
    featured: true,
    description:
      'Academic operations-research and decision-support prototype (CSDX 507) optimizing emergency relief allocation across Floods, Cyclones, Earthquakes, and Landslides using six optimization algorithms and geospatial visualization.',
    details: [
      'Implements Linear Programming (SciPy HiGHS), Integer Programming (Google OR-Tools SCIP), Greedy Urgency Heuristic, Genetic Algorithm (DEAP), Simulated Annealing, and NSGA-II (pymoo).',
      'Evaluates equitable relief distribution under severe supply deficits, blocked routes, and multi-objective cost/latency trade-offs.',
      'Explicitly classified in its repository documentation as an academic course project / prototype rather than a production deployment.',
    ],
    techStack: ['Python', 'SciPy', 'OR-Tools', 'DEAP', 'pymoo', 'Machine Learning', 'Geospatial Viz'],
    githubUrl: 'https://github.com/Saheel-143/disastershield-ai',
    verificationNote:
      'Listed as a proposed project in the resume; now published on GitHub as an academic prototype (CSDX 507).',
  },

  // --- Additional Resume Projects (no invented repository or demo links) ---
  {
    id: 'penny-finance',
    title: 'Penny – Personal Finance Management App',
    subtitle: 'Personal Finance Application (Resume Project)',
    status: 'resume-project',
    statusLabel: 'Resume Project',
    category: 'additional',
    description:
      'Personal finance management application listed in the resume, built using Python, Streamlit, and SQLite.',
    details: [
      'Included directly from the uploaded two-page resume.',
      'No public GitHub repository or live deployment URL is attached or assumed for this project.',
    ],
    techStack: ['Python', 'Streamlit', 'SQLite'],
    verificationNote: 'Listed in resume · No public repository or deployment link published.',
  },
  {
    id: 'employee-analytics-dashboard',
    title: 'Employee Data Analytics Dashboard',
    subtitle: 'Analytics & Visualization Dashboard (Resume Project)',
    status: 'resume-project',
    statusLabel: 'Resume Project',
    category: 'additional',
    description:
      'Employee data analytics and visualization dashboard listed in the resume, created with Python and Matplotlib.',
    details: [
      'Included directly from the uploaded two-page resume.',
      'No public GitHub repository or live deployment URL is attached or assumed for this project.',
    ],
    techStack: ['Python', 'Matplotlib'],
    verificationNote: 'Listed in resume · No public repository or deployment link published.',
  },

  // --- Prototypes & Concepts from Resume ---
  {
    id: 'ai-smart-doc-analyzer',
    title: 'AI Smart Document Analyzer',
    subtitle: 'AI-Assisted Document Analysis',
    status: 'prototype-concept',
    statusLabel: 'Prototype / Concept',
    category: 'concepts',
    description:
      'Web-application concept for AI-assisted document analysis and generating structured summaries or insights using FastAPI and Gemini API.',
    details: [
      'Listed in the resume explicitly as a prototype/concept rather than a confirmed production deployment.',
    ],
    techStack: ['FastAPI', 'HTML', 'CSS', 'JavaScript', 'Gemini API'],
    verificationNote: 'Prototype / concept from resume · Not a production deployment.',
  },
  {
    id: 'krishimitra',
    title: 'KrishiMitra',
    subtitle: 'AI Support Concept for Farmers',
    status: 'concept',
    statusLabel: 'Concept',
    category: 'concepts',
    description:
      'AI support concept for farmers encompassing crop-disease detection, market-price prediction, and voice-based advisory.',
    details: ['Project idea discussed in the resume. Not presented as a completed application.'],
    techStack: ['AI / ML', 'Computer Vision', 'Voice Advisory'],
    verificationNote: 'Project idea / concept from resume.',
  },
  {
    id: 'realitycheck-ai',
    title: 'RealityCheck-AI',
    subtitle: 'Multimodal Analysis Concept',
    status: 'concept',
    statusLabel: 'Concept',
    category: 'concepts',
    description:
      'Multimodal analysis concept spanning text, image, and audio inputs.',
    details: ['Project idea discussed in the resume. Not presented as a completed application.'],
    techStack: ['Multimodal AI', 'NLP', 'Vision', 'Audio'],
    verificationNote: 'Project idea / concept from resume.',
  },
  {
    id: 'mediflow-ai',
    title: 'MediFlow AI',
    subtitle: 'Hospital Queue & Resource Optimization Concept',
    status: 'concept',
    statusLabel: 'Concept',
    category: 'concepts',
    description:
      'Smart hospital queue management and resource-optimization concept.',
    details: ['Project idea discussed in the resume. Not presented as a completed application.'],
    techStack: ['Optimization', 'AI / Data Science'],
    verificationNote: 'Project idea / concept from resume.',
  },
  {
    id: 'aquasmart-ai',
    title: 'AquaSmart AI',
    subtitle: 'AI-Enabled Water Management Idea',
    status: 'concept',
    statusLabel: 'Concept',
    category: 'concepts',
    description:
      'AI-enabled water-management and conservation project idea listed in the resume.',
    details: ['Listed in the resume as a project idea. No public GitHub repository is linked.'],
    techStack: ['AI / Data Science', 'Optimization'],
    verificationNote: 'Project idea from resume · No public GitHub repository.',
  },
  {
    id: 'student-performance-intelligence',
    title: 'Student Performance Intelligence Platform',
    subtitle: 'Student Performance Analysis & Prediction Idea',
    status: 'concept',
    statusLabel: 'Concept',
    category: 'concepts',
    description:
      'Student-performance analysis and predictive modeling project idea listed in the resume.',
    details: ['Project idea discussed in the resume. Not presented as a completed application.'],
    techStack: ['Data Science', 'Predictive Analytics'],
    verificationNote: 'Project idea / concept from resume.',
  },
];

export const academicAreas: AcademicArea[] = [
  {
    title: 'Machine Learning Lab Practice',
    items: [
      'Data preprocessing, feature selection, and Principal Component Analysis (PCA)',
      'Data visualization and exploratory analysis',
      'Simple & multiple linear regression, logistic regression, KNN, and K-Means',
      'Model evaluation: confusion matrix, classification report, accuracy, cross-validation, and hyperparameter search',
    ],
  },
  {
    title: 'Core Coursework Exposure',
    items: [
      'Networking methodology and network security',
      'Operating systems',
      'Data warehousing and data mining',
      'Cloud computing and AI ethics',
    ],
  },
  {
    title: 'Academic Activities',
    items: [
      'CSDX 507 Decision-Making for Data Science: authored DisasterShield AI optimization prototype',
      'Public technical documentation and reproducible project repositories on GitHub',
    ],
  },
];

/**
 * Add verified certifications here as you earn them.
 * Intentionally left empty rather than inventing credentials not present in the resume.
 */
export const certifications: CertificationItem[] = [];
