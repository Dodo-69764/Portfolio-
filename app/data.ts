export type Certificate = {
  id: string;
  title: string;
  issuer: string;
  date: string;
  year: string;
  category: "Science" | "Innovation" | "Leadership" | "Engineering" | "Impact";
  summary: string;
  significance: string;
  image: string;
  pdfPage: string;
  x: number;
  y: number;
  size?: "small" | "medium" | "large";
};

export type Project = {
  slug: string;
  title: string;
  date: string;
  stack: string[];
  summary: string;
  bullets: string[];
  metric?: string;
};

export const profile = {
  name: "Danyal Memon",
  role: "Machine Learning Engineer",
  location: "Naval Anchorage, Islamabad",
  email: "daniyal000000007@gmail.com",
  phoneDisplay: "+92 333 3657018",
  phoneHref: "tel:+923333657018",
  whatsappHref: "https://wa.me/923333657018",
  linkedinHref: "https://linkedin.com/in/daniyal69764",
  githubHref: "https://github.com/dodo-69764",
  summary:
    "Machine Learning Engineer specializing in Computer Vision, Generative AI, and NLP. I build production ML pipelines, fine-tune models, and turn complex algorithms into scalable products."
};

export const resumeHref = "/assets/Danyal-Ahmed-resume.pdf";
export const certificatesPdfHref = "/assets/Daniyal-certificates.pdf";

export const skillGroups = [
  { label: "Machine Learning", items: ["Computer Vision", "LLMs", "RAG", "Generative AI", "Segmentation", "Object Detection"] },
  { label: "Frameworks", items: ["PyTorch", "TensorFlow", "Hugging Face", "LangChain", "FastAPI", "OpenCV", "Streamlit"] },
  { label: "Platforms & tools", items: ["Docker", "AWS", "GCP", "Ollama", "Qdrant", "ChromaDB", "n8n", "Next.js"] }
];

export const experiences = [
  {
    role: "Machine Learning Engineer",
    company: "Sabhi - Identity for All",
    location: "Islamabad",
    dates: "April 2024 - Present",
    bullets: [
      "Built production ML pipelines using LLaMA-3, Gemma, Hugging Face APIs, and LangChain.",
      "Integrated RAG with ChromaDB, delivered FastAPI services, and deployed containerized workloads to GCP Cloud Run.",
      "Fine-tuned SDXL Turbo for photorealistic generation and enhanced YOLOv7 solar-panel detection pipelines.",
      "Managed datasets, training workflows, AWS Lambda MLOps tasks, and internal ML knowledge-sharing sessions."
    ]
  },
  {
    role: "Content Writer",
    company: "Skyscrapers",
    location: "Islamabad",
    dates: "2021 - 2024",
    bullets: [
      "Produced SEO-focused technical content, launch assets, presentations, and customer documentation.",
      "Collaborated across product, design, and marketing while mentoring junior writers.",
      "Used A/B testing and analytics to improve content performance and customer onboarding."
    ]
  }
];

export const projects: Project[] = [
  {
    slug: "ai-compliance-evaluation-pipeline",
    title: "AI Compliance Evaluation Pipeline",
    date: "January 2026 - Present",
    stack: ["FastAPI", "Gemini", "OCR", "Docker"],
    summary: "A webhook-driven backend that evaluates multi-format compliance evidence against control definitions.",
    bullets: [
      "Designed the complete asynchronous evaluation workflow, persistence layer, and secured callback delivery.",
      "Built extraction for PDF, DOCX, Excel, images, and scanned evidence with OCR fallback.",
      "Engineered structured Gemini grading with confidence scores, gaps, recommendations, and bilingual output.",
      "Added correlation IDs, retries, API security, Docker deployment, and production-focused observability."
    ]
  },
  {
    slug: "market-one",
    title: "Market One Multimodal Aggregator",
    date: "June 2025",
    stack: ["LLaMA-3", "CLIP", "FastAPI", "TF-IDF"],
    summary: "A multimodal product matching and ranking engine spanning multiple e-commerce sources.",
    bullets: [
      "Combined semantic, visual, and lexical signals through hybrid embeddings.",
      "Implemented optimized vector indexing and real-time product ingestion.",
      "Built the system end-to-end as a full-stack AI product."
    ],
    metric: "92% cross-platform matching accuracy"
  },
  {
    slug: "fineprint-risk-analyzer",
    title: "FinePrint Risk Analyzer",
    date: "March 2025",
    stack: ["RAG", "Legal NLP", "Qdrant", "Ollama"],
    summary: "A semantic contract analysis system that identifies potentially risky legal clauses.",
    bullets: [
      "Designed semantic chunking and retrieval for long-form legal documents.",
      "Built local-model analysis with Qdrant-backed evidence retrieval."
    ],
    metric: "Detected 85% of risky clauses missed in manual review"
  },
  {
    slug: "pqnk-farming-chatbot",
    title: "PQNK Farming Chatbot",
    date: "July 2025",
    stack: ["LangChain", "DeepSeek R1", "Ollama", "Streamlit"],
    summary: "A modular agricultural RAG assistant with semantic retrieval and guided follow-up questions.",
    bullets: [
      "Used SentenceTransformer embeddings and Qdrant for retrieval.",
      "Added automatic vector updates, cloud compatibility, and YouTube integration."
    ]
  },
  {
    slug: "solar-panel-optimization",
    title: "Solar Panel Optimization",
    date: "December 2024",
    stack: ["YOLOv11", "SAM", "Landsat API"],
    summary: "A computer-vision system for recommending solar-panel placement from roof geometry and radiation data.",
    bullets: [
      "Combined roof segmentation with solar-radiation mapping.",
      "Won first place in an inter-university AI challenge among more than 50 teams."
    ],
    metric: "Predicted energy yield within 5% of physical testing"
  },
  {
    slug: "visual-authenticity-system",
    title: "Visual Authenticity System",
    date: "August 2024",
    stack: ["YOLOv8", "EfficientNet"],
    summary: "A low-latency visual system for counterfeit detection under variable lighting.",
    bullets: [
      "Used detection, classification, and augmentation to improve robustness.",
      "Optimized the inference pipeline for production responsiveness."
    ],
    metric: "93% accuracy and 60% lower latency"
  },
  {
    slug: "liveness-detection",
    title: "Liveness Detection",
    date: "June 2024",
    stack: ["EfficientNet B7", "Biometrics", "Anomaly Detection"],
    summary: "A spoof-resistant facial verification pipeline designed around subtle liveness signals.",
    bullets: [
      "Trained with 15,000 custom samples.",
      "Introduced a micro-expression method to reduce false positives."
    ]
  },
  {
    slug: "pakistani-cnic-detection",
    title: "Pakistani CNIC Detection",
    date: "April 2024",
    stack: ["YOLOv8", "Edge Deployment"],
    summary: "A mobile-ready identity-card detector robust to worn cards and poor lighting.",
    bullets: [
      "Trained on more than 30,000 samples.",
      "Designed preprocessing for low-light and damaged-card conditions."
    ]
  }
];

export const certificates: Certificate[] = [
  {
    id: "independence-day-2009",
    title: "Independence Day Model Competition",
    issuer: "District Government, Khairpur",
    date: "14 August 2009",
    year: "2009",
    category: "Science",
    summary: "First-position commendation in a model competition held during Pakistan Independence Day celebrations.",
    significance: "The earliest documented milestone in the collection, reflecting an early interest in building and presenting ideas.",
    image: "/certificates/certificate-4.jpg",
    pdfPage: `${certificatesPdfHref}#page=4`,
    x: 9,
    y: 36,
    size: "small"
  },
  {
    id: "sindh-science-fair-2013",
    title: "Best Physics Team Project",
    issuer: "Sindh Science Fair / Pakistan Science Foundation",
    date: "19-21 November 2013",
    year: "2013",
    category: "Science",
    summary: "Best of Category Team Project award in Physics at Sindh Science Fair 2013-2014.",
    significance: "This award established the hands-on physics and electronics foundation that later developed into PHOMET.",
    image: "/certificates/certificate-8.jpg",
    pdfPage: `${certificatesPdfHref}#page=8`,
    x: 9,
    y: 64,
    size: "medium"
  },
  {
    id: "intel-national-science-fair-2014",
    title: "Intel National Science Fair",
    issuer: "Intel Education / Pakistan Science Foundation",
    date: "26-29 January 2014",
    year: "2014",
    category: "Innovation",
    summary: "National Science Fair participation representing PakTurk International Schools and Colleges, Khairpur.",
    significance: "The project advanced from regional recognition to a national-stage science and engineering event.",
    image: "/certificates/certificate-2.jpg",
    pdfPage: `${certificatesPdfHref}#page=2`,
    x: 36,
    y: 24,
    size: "large"
  },
  {
    id: "helmet-phone-nie",
    title: "Helmet Phone / PHOMET",
    issuer: "National Institute of Electronics",
    date: "26-29 January 2014",
    year: "2014",
    category: "Innovation",
    summary: "Recognition for the originality, circuit complexity, and practical application of the Helmet Phone project.",
    significance: "PHOMET combined a solar-rechargeable helmet, Bluetooth communication, and emergency-contact sensors into a safety-focused prototype.",
    image: "/certificates/certificate-7.jpg",
    pdfPage: `${certificatesPdfHref}#page=7`,
    x: 36,
    y: 50,
    size: "medium"
  },
  {
    id: "phomet-press",
    title: "PHOMET National Recognition",
    issuer: "PakTurk International Schools and Colleges",
    date: "12 February 2014",
    year: "2014",
    category: "Innovation",
    summary: "Published coverage of PHOMET receiving Best Physics Project and a National Institute of Electronics special award.",
    significance: "The archived article documents both the project story and its two distinctions at the national olympiad.",
    image: "/certificates/certificate-3.jpg",
    pdfPage: `${certificatesPdfHref}#page=3`,
    x: 36,
    y: 76,
    size: "medium"
  },
  {
    id: "science-festival-2016",
    title: "Science Festival Organizer",
    issuer: "Khwarizmi Science Society / Sukkur IBA",
    date: "30 August 2016",
    year: "2016",
    category: "Leadership",
    summary: "Certificate of appreciation for organizing a science festival with Khwarizmi Science Society at Sukkur IBA.",
    significance: "A transition from participating in technical events to helping organize a public science-learning experience.",
    image: "/certificates/certificate-1.jpg",
    pdfPage: `${certificatesPdfHref}#page=1`,
    x: 64,
    y: 36,
    size: "medium"
  },
  {
    id: "electrobuilt-2018",
    title: "Electrobuilt VI",
    issuer: "Iqra University",
    date: "13 December 2018",
    year: "2018",
    category: "Engineering",
    summary: "Participation in the Electrobuilt VI project competition at Iqra University's EDC Campus, Karachi.",
    significance: "Continued project-building experience at university level, connecting electronics work to formal engineering education.",
    image: "/certificates/certificate-5.jpg",
    pdfPage: `${certificatesPdfHref}#page=5`,
    x: 64,
    y: 64,
    size: "large"
  },
  {
    id: "impact-skills-2024",
    title: "QS ImpACT Skills Challenge Award",
    issuer: "QS ImpACT Awards",
    date: "2024",
    year: "2024",
    category: "Impact",
    summary: "Achievement award for SDG Metropolis and its commitment to sustainability, leadership, and community impact.",
    significance: "The resume records Danyal's contribution as the ML developer for the sustainability-focused mobile game.",
    image: "/certificates/certificate-6.jpg",
    pdfPage: `${certificatesPdfHref}#page=6`,
    x: 91,
    y: 36,
    size: "medium"
  },
  {
    id: "industry-4-smart-manufacturing-2024",
    title: "Industry 4.0 & Smart Manufacturing",
    issuer: "NED University / GetInnovative4Impact",
    date: "15 May 2024",
    year: "2024",
    category: "Engineering",
    summary: "Project competition participation in Industry 4.0 and Smart Manufacturing at NED University, Karachi.",
    significance: "This recent credential connects the engineering background with automation and modern manufacturing systems.",
    image: "/certificates/certificate-9.jpg",
    pdfPage: `${certificatesPdfHref}#page=9`,
    x: 91,
    y: 64,
    size: "large"
  }
];

export const graphLinks = [
  ["independence-day-2009", "intel-national-science-fair-2014"],
  ["independence-day-2009", "helmet-phone-nie"],
  ["independence-day-2009", "phomet-press"],
  ["sindh-science-fair-2013", "intel-national-science-fair-2014"],
  ["sindh-science-fair-2013", "helmet-phone-nie"],
  ["sindh-science-fair-2013", "phomet-press"],
  ["intel-national-science-fair-2014", "science-festival-2016"],
  ["intel-national-science-fair-2014", "electrobuilt-2018"],
  ["helmet-phone-nie", "science-festival-2016"],
  ["helmet-phone-nie", "electrobuilt-2018"],
  ["phomet-press", "science-festival-2016"],
  ["phomet-press", "electrobuilt-2018"],
  ["science-festival-2016", "impact-skills-2024"],
  ["science-festival-2016", "industry-4-smart-manufacturing-2024"],
  ["electrobuilt-2018", "impact-skills-2024"],
  ["electrobuilt-2018", "industry-4-smart-manufacturing-2024"]
] as const;
