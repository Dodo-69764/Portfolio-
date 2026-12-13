// Site content: profile, experience and project case studies.
// Walkthrough data is illustrative sample data that mirrors how each system works.

export type KV = { label: string; value: string };

export type Panel =
  | { kind: "request"; method: string; path: string; fields: KV[]; files?: string[] }
  | { kind: "json"; title: string; body: string }
  | { kind: "log"; lines: { tone?: "ok" | "warn" | "info"; text: string }[] }
  | { kind: "ranked"; query: string; items: { title: string; source: string; price: string; score: number }[] }
  | { kind: "transcript"; turns: { who: "agent" | "customer" | "system"; text: string; gloss?: string }[] }
  | { kind: "verdict"; grade: string; tone: "good" | "partial" | "bad"; confidence: number; points: { heading: string; items: string[] }[]; footnote?: string }
  | { kind: "stages"; items: { id: string; label: string; detail: string; state: "done" | "active" | "waiting" }[] }
  | { kind: "roof"; layer: "image" | "detect" | "segment" | "panels"; facts: KV[] }
  | { kind: "clauses"; items: { clause: string; text: string; risk: "high" | "medium" | "low"; why: string }[] };

export type Step = { title: string; caption: string; panel: Panel };
export type Scenario = { name: string; steps: Step[] };

export type Project = {
  slug: string;
  title: string;
  short: string;
  date: string;
  role: string;
  stack: string[];
  repo?: string;
  codeNote?: string;
  problem: string;
  flow: string[];
  outcome: string[];
  how: { title: string; text: string }[];
  decisions: { q: string; a: string }[];
  scenarios: Scenario[];
};

export const profile = {
  name: "Danyal Memon",
  role: "Machine Learning Engineer",
  location: "Islamabad, Pakistan",
  email: "daniyal000000007@gmail.com",
  phoneDisplay: "+92 333 3657018",
  phoneHref: "tel:+923333657018",
  whatsappHref: "https://wa.me/923333657018",
  linkedinHref: "https://linkedin.com/in/daniyal69764",
  linkedinDisplay: "linkedin.com/in/daniyal69764",
  githubHref: "https://github.com/dodo-69764",
  githubDisplay: "github.com/dodo-69764"
};

export const resumeHref = "/assets/Danyal-Memon-resume.pdf";
export const certificatesPdfHref = "/assets/Daniyal-certificates.pdf";

export const experience = [
  {
    role: "Machine Learning Engineer",
    company: "Sabhi, Identity for All",
    place: "Islamabad",
    dates: "July 2025 to present",
    summary:
      "Sabhi is an identity verification (KYC) startup. I build the ML behind it, from retrieval systems to vision models, and take each one from prototype to a service the team can call.",
    points: [
      "Built RAG pipelines with LLaMA-3, ChromaDB and LangChain, served through FastAPI and deployed with Docker on GCP Cloud Run.",
      "Built liveness detection for face verification, so the identity flow can tell a live person from a photo or screen.",
      "Worked on YOLO and SAM pipelines that find rooftops and usable solar area in aerial images, including the maths that turns segmentation masks into boxes and areas.",
      "Integrated LLaMA-3 and Gemma through Hugging Face and LangChain into internal tools, with Streamlit front ends for the team.",
      "Fine-tuned Stable Diffusion (sdxl-turbo) with LoRA for image generation tasks.",
      "Managed datasets and training scripts, and ran knowledge-sharing sessions on ML tools and practices."
    ],
    tools: ["LLaMA-3", "Gemma", "LangChain", "ChromaDB", "FastAPI", "Docker", "GCP Cloud Run", "YOLO", "SAM", "Stable Diffusion"]
  }
];

export const education = {
  school: "Iqra University, Karachi",
  degree: "BS Telecommunications, Signal Processing and Machine Learning",
  dates: "2017 to 2025",
  thesis: "Optimizing Solar Panel Placement Using Computer Vision"
};

export const stackLayers = [
  { group: "Models", items: ["LLaMA-3", "Gemma", "Qwen2.5", "YOLO", "SAM", "CLIP", "Stable Diffusion"] },
  { group: "Retrieval and agents", items: ["RAG", "ChromaDB", "Qdrant", "LangChain", "Flowise", "Tool calling"] },
  { group: "Serving", items: ["FastAPI", "Webhooks", "Async jobs", "Ollama", "faster-whisper"] },
  { group: "Shipping", items: ["Docker", "GCP Cloud Run", "AWS", "Git", "Claude Code"] }
];

export const skills = [
  { group: "Languages", items: ["Python"] },
  { group: "LLMs and agents", items: ["RAG", "Tool calling", "LangChain", "Hugging Face", "Ollama", "Flowise", "Prompt design"] },
  { group: "Serving", items: ["FastAPI", "Webhooks", "Async jobs", "Docker", "GCP Cloud Run", "AWS"] },
  { group: "Retrieval", items: ["ChromaDB", "Qdrant", "TF-IDF", "CLIP embeddings"] },
  { group: "Vision and speech", items: ["YOLO", "SAM", "OpenCV", "PyTorch", "faster-whisper", "Kokoro TTS"] },
  { group: "Daily tools", items: ["Git", "Claude Code", "Linux"] }
];

export const earlierWork = [
  { title: "PQNK farming assistant", text: "A RAG chatbot for farmers built on SentenceTransformer embeddings, Qdrant and DeepSeek R1, with a Streamlit front end that suggests follow-up questions." },
  { title: "Liveness detection", text: "A face anti-spoofing model on EfficientNet, trained on a custom dataset for identity verification." },
  { title: "CNIC detection", text: "A YOLOv8 detector for Pakistani ID cards, with preprocessing for low light and worn cards." },
  { title: "Visual authenticity checks", text: "YOLOv8 and EfficientNet working together to spot counterfeit products under uneven lighting." }
];

export const projects: Project[] = [
  {
    slug: "ai-compliance-evaluation-pipeline",
    title: "AI Compliance Evaluation Pipeline",
    short: "Reads audit evidence, grades it against a control and posts the verdict back by webhook.",
    date: "January 2026 to present",
    role: "Sole developer, design to deployment",
    stack: ["FastAPI", "Gemma 27B", "pdfplumber", "PyMuPDF", "OCR", "SQLAlchemy", "Docker"],
    codeNote: "Private repository. Code walkthrough available on request.",
    flow: ["Accept job", "Extract text", "Load history", "Grade", "Webhook"],
    outcome: ["Accepts any mix of PDF, DOCX, Excel and image evidence in one request.", "Answers instantly, then delivers the result by webhook with retries and backoff.", "Grades with a role that fits the evidence type, in English and Arabic."],
    problem:
      "Compliance teams review evidence by hand: a policy PDF, a dashboard screenshot, a config export, all checked against one control at a time. It is slow, and two reviewers rarely grade the same evidence the same way. The goal was a service a compliance platform could call with the evidence and get back a consistent grade, the gaps and what to fix, in English and Arabic.",
    how: [
      { title: "Accept the job", text: "POST /evaluate takes the control, framework, reviewer comment and any mix of PDF, DOCX, Excel and image files. It answers straight away with a request ID and keeps working in a background task." },
      { title: "Extract the text", text: "Native text comes out first with pdfplumber and the document parsers. Pages with too little text, like scans, are rendered with PyMuPDF and sent to OCR." },
      { title: "Bring in history", text: "Earlier evaluations for the same assessment are loaded from the database, so the model knows what was flagged last time." },
      { title: "Grade with the right lens", text: "The prompt changes with the evidence type. Implementation evidence gets an auditor looking for proof of operation, design evidence gets a scrutineer checking scope and approvals, architecture gets a coverage analyst." },
      { title: "Call back", text: "The grade, confidence, gaps, recommendations and Arabic translation are saved and posted to the client's callback URL, with retries and exponential backoff. Failures are posted too, so nothing waits forever." }
    ],
    decisions: [
      { q: "Why return immediately instead of waiting for the result?", a: "OCR and the LLM call can take well over a minute on a big evidence pack. Holding the HTTP request open that long breaks behind proxies and load balancers, so the API acknowledges the job and delivers the result by webhook." },
      { q: "Why try native text before OCR?", a: "Most PDFs already contain text. OCR is slower and less accurate, so it only runs on pages where extraction comes back too thin to grade." },
      { q: "How do you stop the model inventing a grade?", a: "Low temperature, a strict JSON schema validated with Pydantic, and three fixed tiers. If the output does not parse, the call is retried rather than guessed." }
    ],
    scenarios: [
      {
        name: "Logging control, ISO 27001",
        steps: [
          {
            title: "Evidence is submitted",
            caption: "A compliance platform sends one control and three pieces of evidence in a multipart request.",
            panel: {
              kind: "request",
              method: "POST",
              path: "/evaluate",
              fields: [
                { label: "assessment_id", value: "AC-ISO-0142" },
                { label: "framework", value: "ISO 27001:2022" },
                { label: "definition", value: "A.8.15 Logging. Event logs are produced, stored, protected and analysed." },
                { label: "evidence_type", value: "Implementation" },
                { label: "comment", value: "Previous review: no proof of log retention." }
              ],
              files: ["logging-policy.pdf", "siem-dashboard.png", "retention-settings.docx"]
            }
          },
          {
            title: "The job is accepted",
            caption: "The client gets an answer in milliseconds and is free to move on. The real work happens in the background.",
            panel: { kind: "json", title: "202 response", body: `{\n  "status": "ok",\n  "request_id": "req_7c41e9b2"\n}` }
          },
          {
            title: "Text is extracted",
            caption: "Each file goes to the right parser. The screenshot has no text layer, so it falls back to OCR.",
            panel: {
              kind: "log",
              lines: [
                { tone: "info", text: "req_7c41e9b2  logging-policy.pdf  pdfplumber  6 pages  4,812 chars" },
                { tone: "info", text: "req_7c41e9b2  retention-settings.docx  docx parser  1,036 chars" },
                { tone: "warn", text: "req_7c41e9b2  siem-dashboard.png  no text layer, sending to OCR" },
                { tone: "ok", text: "req_7c41e9b2  siem-dashboard.png  OCR  412 chars" },
                { tone: "ok", text: "req_7c41e9b2  extraction complete  3/3 files" }
              ]
            }
          },
          {
            title: "History is loaded",
            caption: "The service checks what happened the last time this assessment was graded.",
            panel: {
              kind: "log",
              lines: [
                { tone: "info", text: "history  AC-ISO-0142  2 earlier evaluations" },
                { tone: "info", text: "last grade  Non-Compliant  gap: retention period not evidenced" },
                { tone: "ok", text: "context summary attached to prompt" }
              ]
            }
          },
          {
            title: "Gemma grades the evidence",
            caption: "Implementation evidence, so the model acts as an auditor looking for proof that the control actually runs.",
            panel: {
              kind: "json",
              title: "Prompt role",
              body: `role: conformance auditor\nlook for: timestamps, system output, configs,\n          tickets, approvals\npolicy text alone counts as design, not proof\nif the earlier comment is resolved, say so\nreturn: grade, confidence, gaps,\n        recommendations, arabic_output`
            }
          },
          {
            title: "The verdict is posted back",
            caption: "The result is saved and delivered to the client's webhook with the same request ID.",
            panel: {
              kind: "verdict",
              grade: "Partially Compliant",
              tone: "partial",
              confidence: 78,
              points: [
                { heading: "Gaps", items: ["Log retention is now set to 365 days, but there is no evidence logs are protected from tampering.", "The SIEM screenshot shows collection, not review. No record of anyone analysing alerts."] },
                { heading: "Recommendations", items: ["Attach the log integrity or write-once storage setting.", "Add a sample alert review ticket from the last 30 days."] }
              ],
              footnote: "Arabic version included in the same payload: ممتثل جزئياً"
            }
          }
        ]
      }
    ]
  },
  {
    slug: "procure-to-pay-agents",
    title: "Procure-to-Pay Agentic Pipeline",
    short: "Seven agents take a purchase from a one-line request to a scheduled payment and a cycle report.",
    date: "May 2026",
    role: "Sole developer",
    stack: ["Python", "FastAPI", "Gemma", "Flowise", "Tesseract", "pdf parsing"],
    codeNote: "Private repository. Code walkthrough available on request.",
    flow: ["Request", "Source", "Approve", "Receive", "Match", "Pay"],
    outcome: ["Seven agents, each with typed inputs and outputs, exposed as FastAPI endpoints.", "The LLM only reads unstructured text. Money decisions are deterministic rules.", "A full run goes from a one-line request to a scheduled payment and a cycle report."],
    problem:
      "In most finance teams a purchase passes through requisition, sourcing, approval, receiving, invoice matching and payment, with someone copying details between each step. The idea was to give every stage its own agent, keep the hand-offs structured, and leave humans only the decisions that need them.",
    how: [
      { title: "Requisition", text: "Gemma reads a plain-language request and turns it into a structured requisition with item, quantity, cost centre and estimated value." },
      { title: "Sourcing", text: "Picks the best supplier for the item category and builds a quote into a purchase order." },
      { title: "Approval", text: "Routes the order to the right approval level by amount and drafts the approval email." },
      { title: "Receipt", text: "Records the delivery against the purchase order as a goods receipt note." },
      { title: "Invoice", text: "Reads the supplier invoice, OCR included, and runs a three-way match against the PO and the receipt." },
      { title: "Payment and analytics", text: "Schedules payment from the invoice terms, then reports the cycle time and where the time went." }
    ],
    decisions: [
      { q: "Why one agent per stage instead of one big agent?", a: "Each stage has its own rules and its own failure modes. Small agents with typed inputs and outputs are easier to test, and a failure at invoice matching does not throw away the requisition and PO." },
      { q: "Where does the LLM actually help?", a: "Reading unstructured text: the original request and the invoice. Approval thresholds, matching and payment dates are deterministic rules, because those should never be a guess." },
      { q: "How do the agents connect?", a: "Each agent is a FastAPI endpoint. Flowise orchestrates them as tools and keeps shared state for the requisition, PO, receipt, invoice, approval, payment and report." }
    ],
    scenarios: [
      {
        name: "500 reams of paper",
        steps: [
          { title: "A request comes in", caption: "Someone types what they need, the way they would in an email.", panel: { kind: "request", method: "POST", path: "/requisition", fields: [{ label: "user_text", value: "We need 500 reams of A4 paper for the Karachi operations team, cost center CC-042" }] } },
          { title: "Requisition created", caption: "Gemma pulls out the structured fields.", panel: { kind: "json", title: "REQ-2026-0600", body: `{\n  "item": "A4 paper, 80gsm",\n  "quantity": 500,\n  "unit": "ream",\n  "cost_center": "CC-042",\n  "location": "Karachi",\n  "category": "office_supplies",\n  "estimated_total": 625000,\n  "status": "APPROVED"\n}` } },
          { title: "Supplier chosen", caption: "Sourcing compares suppliers for the category and issues a purchase order.", panel: { kind: "stages", items: [
            { id: "REQ-2026-0600", label: "Requisition", detail: "500 reams, CC-042", state: "done" },
            { id: "PO-2026-0418", label: "Purchase order", detail: "Supplier: Paperline Traders, PKR 610,000", state: "active" },
            { id: "", label: "Approval", detail: "Waiting", state: "waiting" },
            { id: "", label: "Receipt", detail: "Waiting", state: "waiting" },
            { id: "", label: "Invoice", detail: "Waiting", state: "waiting" },
            { id: "", label: "Payment", detail: "Waiting", state: "waiting" }
          ] } },
          { title: "Approval routed", caption: "The amount decides who signs off. The email is drafted for them.", panel: { kind: "json", title: "Approval rule", body: `amount: PKR 610,000\nlevel: Finance Manager (500k to 1M)\n\nSubject: Approval needed, PO-2026-0418\nPlease approve 500 reams of A4 paper for\nKarachi operations, cost center CC-042.` } },
          { title: "Goods received and invoice matched", caption: "The receipt and the invoice are checked against the PO line by line.", panel: { kind: "log", lines: [
            { tone: "ok", text: "GRN-2026-0311  500 / 500 reams received" },
            { tone: "info", text: "INV-PL-88213  read from PDF" },
            { tone: "ok", text: "quantity  PO 500  GRN 500  INV 500" },
            { tone: "ok", text: "unit price  PO 1,220  INV 1,220" },
            { tone: "ok", text: "three-way match  MATCHED" }
          ] } },
          { title: "Paid and reported", caption: "Payment is scheduled on the invoice terms and the whole cycle is summarised.", panel: { kind: "stages", items: [
            { id: "REQ-2026-0600", label: "Requisition", detail: "Done", state: "done" },
            { id: "PO-2026-0418", label: "Purchase order", detail: "Done", state: "done" },
            { id: "Finance Manager", label: "Approval", detail: "Approved", state: "done" },
            { id: "GRN-2026-0311", label: "Receipt", detail: "Full delivery", state: "done" },
            { id: "INV-PL-88213", label: "Invoice", detail: "Matched", state: "done" },
            { id: "PAY-2026-0207", label: "Payment", detail: "Net 30, scheduled", state: "done" }
          ] } }
        ]
      }
    ]
  },
  {
    slug: "market-one",
    title: "Market One Product Search",
    short: "Search Pakistani shops with a sentence or a photo and get one ranked list back.",
    date: "June 2025",
    role: "Sole developer",
    stack: ["LLaMA-3-8B", "CLIP", "BLIP", "EasyOCR", "TF-IDF", "Selenium", "FastAPI"],
    repo: "https://github.com/Dodo-69764/Market_One",
    flow: ["Query", "Understand", "Collect", "Rank", "Serve"],
    outcome: ["One search across Daraz and other Pakistani shops.", "Works from a typed sentence or a product photo.", "Text ranked with TF-IDF, photos ranked by CLIP similarity."],
    problem:
      "Comparing a product across Daraz and smaller shops means typing the same search into every site, and the names never match exactly. Searching from a photo is harder still. Market One takes a messy query or a picture and returns one ranked list across sources.",
    how: [
      { title: "Understand the query", text: "LLaMA-3-8B rewrites a messy query into JSON: the core product, keywords and category. For a photo, BLIP writes a caption and EasyOCR reads any printed text, and that becomes the query." },
      { title: "Collect listings", text: "A headless Selenium scraper reads Daraz, and Serper search finds the same product on other shops." },
      { title: "Rank", text: "Text searches are ranked with TF-IDF against the product titles. Photo searches are ranked by CLIP embedding similarity between your photo and each listing image." },
      { title: "Serve", text: "Two FastAPI routes, /search-text and /search-image, return the ranked list with price, source and link." }
    ],
    decisions: [
      { q: "Why TF-IDF and not embeddings for text?", a: "Product titles are short and full of model numbers. Exact term overlap matters more than meaning here, and TF-IDF is fast and needs no GPU." },
      { q: "Why caption the photo before searching?", a: "Shops can only be searched with words. BLIP and OCR turn the photo into a query, then CLIP checks the results visually against the original photo." }
    ],
    scenarios: [
      {
        name: "Text search",
        steps: [
          { title: "A messy query", caption: "Typed the way people actually type.", panel: { kind: "request", method: "POST", path: "/search-text", fields: [{ label: "query", value: "iphone 14 128 gb blue pta approved cheap" }] } },
          { title: "LLaMA-3 cleans it up", caption: "The query becomes structured search terms.", panel: { kind: "json", title: "query_llm output", body: `{\n  "core_term": "iPhone 14 128GB",\n  "keywords": ["blue", "PTA approved"],\n  "category": "mobile phones"\n}` } },
          { title: "Listings are collected", caption: "Daraz through the scraper, other shops through search.", panel: { kind: "log", lines: [
            { tone: "info", text: "daraz  query: iPhone 14 128GB blue  5 listings" },
            { tone: "info", text: "serper  query: iPhone 14 128GB PTA approved price Pakistan  7 listings" },
            { tone: "warn", text: "dropped 3 accessories (case, cable, protector)" },
            { tone: "ok", text: "9 candidate listings" }
          ] } },
          { title: "Ranked by TF-IDF", caption: "Closest title match first.", panel: { kind: "ranked", query: "iPhone 14 128GB blue PTA approved", items: [
            { title: "Apple iPhone 14 128GB Blue, PTA Approved", source: "Shop A", price: "Rs 214,999", score: 0.91 },
            { title: "iPhone 14 (128 GB) Blue PTA", source: "Daraz", price: "Rs 219,500", score: 0.86 },
            { title: "Apple iPhone 14 128GB Midnight, PTA Approved", source: "Shop B", price: "Rs 212,000", score: 0.71 },
            { title: "iPhone 14 Plus 128GB Blue", source: "Daraz", price: "Rs 241,000", score: 0.58 }
          ] } }
        ]
      },
      {
        name: "Photo search",
        steps: [
          { title: "A photo is uploaded", caption: "A picture of a pair of running shoes.", panel: { kind: "request", method: "POST", path: "/search-image", fields: [{ label: "file", value: "shoes.jpg" }], files: ["shoes.jpg"] } },
          { title: "The photo becomes words", caption: "BLIP captions it, OCR reads the printed logo text.", panel: { kind: "json", title: "vision output", body: `{\n  "caption": "a pair of grey running shoes",\n  "ocr_text": "ULTRA BOOST",\n  "focus_query": "grey Ultraboost running shoes"\n}` } },
          { title: "Ranked by CLIP", caption: "Each listing image is compared with the photo using cosine similarity.", panel: { kind: "ranked", query: "your photo", items: [
            { title: "Ultraboost Light running shoes, grey", source: "Daraz", price: "Rs 38,500", score: 0.89 },
            { title: "Ultraboost 22, grey and white", source: "Shop C", price: "Rs 41,000", score: 0.84 },
            { title: "Running shoes, grey mesh", source: "Daraz", price: "Rs 6,200", score: 0.63 }
          ] } }
        ]
      }
    ]
  },
  {
    slug: "voice-order-agent",
    title: "Urdu Voice Agent for Order Confirmation",
    short: "Phones online shoppers, confirms their cash-on-delivery order in Urdu, and logs the result.",
    date: "May 2026",
    role: "Sole developer",
    stack: ["Silero VAD", "faster-whisper", "Qwen2.5-7B", "Ollama", "Kokoro TTS", "FastAPI", "SQLite"],
    codeNote: "Private project. Code walkthrough available on request.",
    flow: ["Listen", "Transcribe", "Decide", "Speak", "Record"],
    outcome: ["Handles full confirmation calls in Urdu.", "Runs entirely on one 8 GB GPU, with no per-minute cloud cost.", "Every call is logged with its outcome and transcript."],
    problem:
      "Pakistani online shops lose money on fake or forgotten cash-on-delivery orders, so call-centre staff phone every customer before dispatch. The calls are short and repetitive. The aim was an agent that makes those calls in Urdu, entirely on local hardware, with no per-minute cloud bills and no customer audio leaving the machine.",
    how: [
      { title: "Detect speech", text: "Silero VAD listens in 30 ms chunks and decides when the customer has finished speaking." },
      { title: "Transcribe", text: "faster-whisper large-v3-turbo transcribes the turn with the language fixed to Urdu." },
      { title: "Decide", text: "Qwen2.5-7B, 4-bit quantised on Ollama, classifies the reply as confirm, cancel, change or unclear and writes the next line." },
      { title: "Speak", text: "Kokoro TTS turns the reply into audio and plays it back." },
      { title: "Record", text: "The outcome is written to the orders file and the full transcript is stored in SQLite for the dashboard." }
    ],
    decisions: [
      { q: "Why run everything locally?", a: "Cost and privacy. A shop making hundreds of calls a day cannot pay per minute for cloud speech, and customer audio should stay on their own machine." },
      { q: "How does it fit on an 8 GB GPU?", a: "VAD runs on the CPU, the LLM is 4-bit quantised at about 4 GB, Kokoro needs about half a gigabyte, and Whisper takes the rest. Each model was tested on its own before joining the loop." }
    ],
    scenarios: [
      {
        name: "A confirmed order",
        steps: [
          { title: "The order is loaded", caption: "One cash-on-delivery order waiting for confirmation.", panel: { kind: "json", title: "Order 10482", body: `{\n  "customer": "Ayesha K.",\n  "items": "2 x cotton kurta",\n  "total": "Rs 3,450",\n  "payment": "cash on delivery",\n  "city": "Lahore"\n}` } },
          { title: "The agent opens the call", caption: "Greets the customer and reads back the order.", panel: { kind: "transcript", turns: [
            { who: "agent", text: "Assalam-o-alaikum. Main aap ke online order ke baare mein call kar rahi hoon. Aap ne do kurtay order kiye hain, total 3,450 rupay. Kya main yeh order confirm kar doon?", gloss: "Hello. I am calling about your online order. You ordered two kurtas, total Rs 3,450. Shall I confirm it?" }
          ] } },
          { title: "The customer answers", caption: "VAD hears the end of the turn, Whisper transcribes it.", panel: { kind: "log", lines: [
            { tone: "info", text: "vad  speech start 0.42s  end 2.91s" },
            { tone: "info", text: "whisper  lang=ur  \"Ji haan, confirm kar dein. Kab tak aa jaye ga?\"" },
            { tone: "ok", text: "turn ready for the model" }
          ] } },
          { title: "The model decides", caption: "A confirmation with a follow-up question about delivery.", panel: { kind: "json", title: "qwen2.5 output", body: `{\n  "intent": "confirm",\n  "follow_up": "delivery time",\n  "reply": "Shukriya. Aap ka order confirm ho gaya hai\n            aur do se teen din mein pohanch jaye ga."\n}` } },
          { title: "The call closes", caption: "The reply is spoken and the order is marked confirmed.", panel: { kind: "transcript", turns: [
            { who: "customer", text: "Ji haan, confirm kar dein. Kab tak aa jaye ga?", gloss: "Yes, please confirm. When will it arrive?" },
            { who: "agent", text: "Shukriya. Aap ka order confirm ho gaya hai aur do se teen din mein pohanch jaye ga. Allah Hafiz.", gloss: "Thank you. Your order is confirmed and will arrive in two to three days. Goodbye." },
            { who: "system", text: "Order 10482 marked CONFIRMED. Transcript saved." }
          ] } }
        ]
      }
    ]
  },
  {
    slug: "solar-panel-placement",
    title: "Solar Panel Placement from Satellite Images",
    short: "Finds rooftops, measures usable area and estimates how much energy panels would produce.",
    date: "December 2024",
    role: "Lead developer. Won first place among 50+ teams and became my BS thesis",
    stack: ["YOLOv7", "SAM", "OpenCV", "Landsat API", "Python"],
    flow: ["Find roofs", "Outline", "Measure", "Fit panels", "Estimate"],
    outcome: ["First place among 50+ teams in an inter-university AI challenge.", "Became my BS thesis.", "Yield estimates within 5% of physical testing."],
    problem:
      "Before anyone climbs a roof, a solar installer wants to know how many panels fit and what they would produce. Doing that from satellite imagery means finding each roof, measuring the part you can actually use and combining it with how much sun the area gets.",
    how: [
      { title: "Find rooftops", text: "YOLO draws a box around every roof in the satellite tile." },
      { title: "Outline them", text: "Each box is passed to SAM as a prompt, which returns an exact mask of the roof." },
      { title: "Measure", text: "Pixels become square metres using the image's ground sample distance. Edges and obstructions are set back to leave the usable area." },
      { title: "Fit panels", text: "Panel grid layouts are tested across the usable area to fit the most panels." },
      { title: "Estimate yield", text: "Panel capacity is combined with solar radiation data for the location to estimate yearly energy. Estimates came within 5% of physical testing." }
    ],
    decisions: [
      { q: "Why YOLO and SAM together?", a: "YOLO is fast at finding roofs but only gives boxes. SAM gives precise outlines but needs a prompt. Using the YOLO box as SAM's prompt gets both speed and accurate area." },
      { q: "How is area calculated?", a: "Mask pixel count multiplied by the ground sample distance squared. At 0.3 m per pixel, every pixel is 0.09 square metres." }
    ],
    scenarios: [
      {
        name: "One residential block",
        steps: [
          { title: "Satellite tile", caption: "A top-down image of a residential block.", panel: { kind: "roof", layer: "image", facts: [{ label: "Resolution", value: "0.3 m per pixel" }, { label: "Tile", value: "640 x 640 px" }] } },
          { title: "YOLO finds the roofs", caption: "Each roof gets a bounding box and a confidence.", panel: { kind: "roof", layer: "detect", facts: [{ label: "Roofs found", value: "3" }, { label: "Confidence", value: "0.94, 0.91, 0.88" }] } },
          { title: "SAM outlines them", caption: "The boxes become exact roof masks.", panel: { kind: "roof", layer: "segment", facts: [{ label: "Main roof mask", value: "2,950 px" }, { label: "Area", value: "2,950 x 0.09 = 265 m²" }, { label: "Usable after setbacks", value: "190 m²" }] } },
          { title: "Panels are placed", caption: "The best grid layout for the usable area, with a yield estimate.", panel: { kind: "roof", layer: "panels", facts: [{ label: "Panels", value: "64 x 550 W" }, { label: "System size", value: "35.2 kW" }, { label: "Sun hours", value: "5.5 per day" }, { label: "Estimated yield", value: "about 56,500 kWh a year" }] } }
        ]
      }
    ]
  },
  {
    slug: "fineprint-contract-risk",
    title: "FinePrint Contract Risk Analyzer",
    short: "Reads a contract locally and flags the clauses worth a second look, with the reason.",
    date: "March 2025",
    role: "Sole developer",
    stack: ["RAG", "Qdrant", "Ollama", "Semantic chunking", "Python"],
    codeNote: "Code walkthrough available on request.",
    flow: ["Chunk", "Index", "Retrieve", "Explain"],
    outcome: ["Runs fully offline on a local model.", "Keeps every clause whole with semantic chunking.", "Explains each flagged clause in plain language."],
    problem:
      "Most people sign contracts without reading the risky parts, and legal review is expensive. FinePrint gives a first pass that points to the clauses that matter, running fully on a local model so the contract never leaves the machine.",
    how: [
      { title: "Chunk by meaning", text: "The contract is split where the topic changes rather than every few hundred words, so a clause is never cut in half." },
      { title: "Index", text: "Chunks are embedded and stored in Qdrant." },
      { title: "Ask risk questions", text: "A set of risk queries, like automatic renewal or unlimited liability, retrieves the most relevant clauses." },
      { title: "Explain", text: "A local LLM on Ollama rates each retrieved clause and explains the risk in plain language." }
    ],
    decisions: [
      { q: "Why semantic chunking?", a: "Fixed-size chunks split clauses mid-sentence, and the model then misreads them. Splitting on meaning keeps each clause whole." },
      { q: "Why local?", a: "Contracts are confidential. Running on Ollama means no text is sent to a third party." }
    ],
    scenarios: [
      {
        name: "Software services agreement",
        steps: [
          { title: "Contract uploaded", caption: "A 14-page services agreement.", panel: { kind: "request", method: "UPLOAD", path: "contract", fields: [{ label: "pages", value: "14" }, { label: "chunks after semantic split", value: "61" }], files: ["services-agreement.pdf"] } },
          { title: "Risk queries retrieve clauses", caption: "Each question pulls its closest clauses from Qdrant.", panel: { kind: "log", lines: [
            { tone: "info", text: "query  automatic renewal  top match  clause 11.2  0.83" },
            { tone: "info", text: "query  limitation of liability  top match  clause 9.1  0.79" },
            { tone: "info", text: "query  termination rights  top match  clause 12.4  0.76" },
            { tone: "info", text: "query  payment terms  top match  clause 5.3  0.71" }
          ] } },
          { title: "Clauses are flagged", caption: "The local model explains why each one matters.", panel: { kind: "clauses", items: [
            { clause: "11.2", text: "This Agreement renews automatically for successive 12-month terms unless cancelled 90 days before expiry.", risk: "high", why: "A 90-day notice window is easy to miss and locks you in for another full year." },
            { clause: "12.4", text: "The Provider may terminate this Agreement at any time for convenience.", risk: "medium", why: "Only the provider can walk away. You get no matching right." },
            { clause: "9.1", text: "The Provider's total liability shall not exceed fees paid in the preceding one month.", risk: "medium", why: "One month of fees is a very low cap if a failure causes real damage." }
          ] } }
        ]
      }
    ]
  }
];
