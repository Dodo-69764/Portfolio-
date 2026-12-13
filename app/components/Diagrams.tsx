import { Fragment } from "react";

// Animated schematic diagrams. Pure SVG + SMIL, no client JS.

export function HeroDiagram() {
  return (
    <div>
      <div className="diagram glass solid">
        <div className="cap"><b>Compliance pipeline, running a sample</b><span>ISO 27001 A.8.15</span></div>
        <svg viewBox="0 0 560 290" width="100%" role="img" aria-label="Three evidence files flow through text extraction and history lookup into Gemma, which returns a Partially Compliant verdict by webhook">
          <defs>
            <marker id="hd-ar" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#12233a" /></marker>
            <path id="hd-e1" d="M130 58 C165 58 165 130 196 134" />
            <path id="hd-e2" d="M130 138 L196 138" />
            <path id="hd-e3" d="M130 218 C165 218 165 146 196 142" />
            <path id="hd-e4" d="M330 138 L392 138" />
          </defs>
          <g fill="#dfe7f0" stroke="#12233a" strokeWidth="1.5">
            <rect x="10" y="30" width="120" height="56" rx="10" />
            <rect x="10" y="110" width="120" height="56" rx="10" />
            <rect x="10" y="190" width="120" height="56" rx="10" />
            <rect x="200" y="110" width="130" height="56" rx="10" />
            <rect x="400" y="30" width="150" height="56" rx="10" fill="#fff" />
          </g>
          <rect className="proc" x="400" y="110" width="150" height="56" rx="10" fill="#12233a" />
          <g className="verdict-box">
            <rect x="390" y="190" width="166" height="84" rx="10" fill="#fff" stroke="#e8590c" strokeWidth="2" />
            <text x="404" y="216" fontSize="14" fontWeight="700" fill="#e8590c">Partially Compliant</text>
            <text x="404" y="236" fontSize="13" fill="#12233a">confidence 78%</text>
            <text x="404" y="256" fontSize="13" fill="#5a6b80">posted by webhook</text>
          </g>
          <g fontSize="13" fill="#12233a">
            <text x="24" y="63">policy.pdf</text>
            <text x="24" y="143">dashboard.png</text>
            <text x="24" y="223">settings.docx</text>
            <text x="216" y="135" fontWeight="600">Extract text</text>
            <text x="216" y="153" fill="#5a6b80">OCR if needed</text>
            <text x="414" y="55" fontWeight="600">History</text>
            <text x="414" y="73" fill="#5a6b80">2 earlier grades</text>
          </g>
          <text x="414" y="135" fontSize="13" fontWeight="600" fill="#fff">Gemma 27B</text>
          <text x="414" y="153" fontSize="13" fill="#b8c6d6">auditor role</text>
          <g className="edge live" markerEnd="url(#hd-ar)">
            <use href="#hd-e1" /><use href="#hd-e2" /><use href="#hd-e3" /><use href="#hd-e4" />
          </g>
          <path className="edge" d="M475 86 L475 106" markerEnd="url(#hd-ar)" />
          <path className="edge live" d="M475 166 L475 186" markerEnd="url(#hd-ar)" />
          <circle r="4.5" className="pk"><animateMotion dur="3s" repeatCount="indefinite"><mpath href="#hd-e1" /></animateMotion></circle>
          <circle r="4.5" className="pk"><animateMotion dur="3s" begin="0.5s" repeatCount="indefinite"><mpath href="#hd-e2" /></animateMotion></circle>
          <circle r="4.5" className="pk"><animateMotion dur="3s" begin="1s" repeatCount="indefinite"><mpath href="#hd-e3" /></animateMotion></circle>
          <circle r="4.5" fill="#1b9fc6"><animateMotion dur="2s" begin="1.5s" repeatCount="indefinite"><mpath href="#hd-e4" /></animateMotion></circle>
        </svg>
        <div className="foot"><span className="on">Extract</span><span className="on">History</span><span className="on">Grade</span><span>Callback</span></div>
      </div>
      <div className="log mono" aria-hidden="true">
        <div className="rows">
          {[0, 1].map((loop) => (
            <Fragment key={loop}>
              <div>req_7c41e9b2  <i>accepted</i>  3 files</div>
              <div>policy.pdf  pdfplumber  4,812 chars</div>
              <div>dashboard.png  <u>no text layer, OCR</u></div>
              <div>history  AC-ISO-0142  2 earlier grades</div>
              <div>gemma  role=auditor  <i>graded</i></div>
              <div>callback  <i>200 OK</i>  Partially Compliant</div>
            </Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ProjectMini({ slug }: { slug: string }) {
  switch (slug) {
    case "procure-to-pay-agents":
      return (
        <svg width="420" height="200" viewBox="0 0 420 200" aria-hidden="true">
          <defs><path id="pm-f1" d="M60 100 H120" /><path id="pm-f2" d="M170 100 H230" /><path id="pm-f3" d="M280 100 H340" /></defs>
          <g fill="#fff" stroke="#12233a" strokeWidth="1.4">
            <rect x="10" y="78" width="50" height="44" rx="8" /><rect x="120" y="78" width="50" height="44" rx="8" /><rect x="230" y="78" width="50" height="44" rx="8" />
            <rect x="340" y="78" width="70" height="44" rx="8" stroke="#e8590c" strokeWidth="2" />
          </g>
          <g stroke="#12233a" strokeWidth="1.4" className="edge live"><use href="#pm-f1" /><use href="#pm-f2" /><use href="#pm-f3" /></g>
          <g fontSize="11" fill="#12233a" textAnchor="middle"><text x="35" y="104">REQ</text><text x="145" y="104">PO</text><text x="255" y="104">GRN</text><text x="375" y="104" fill="#e8590c" fontWeight="600">PAID</text></g>
          <g fontSize="11" fill="#5a6b80" textAnchor="middle"><text x="35" y="142">request</text><text x="145" y="142">sourcing</text><text x="255" y="142">receipt</text><text x="375" y="142">payment</text></g>
          <circle r="5" className="pk"><animateMotion dur="1.4s" repeatCount="indefinite"><mpath href="#pm-f1" /></animateMotion></circle>
          <circle r="5" className="pk"><animateMotion dur="1.4s" begin="0.5s" repeatCount="indefinite"><mpath href="#pm-f2" /></animateMotion></circle>
          <circle r="5" className="pk"><animateMotion dur="1.4s" begin="1s" repeatCount="indefinite"><mpath href="#pm-f3" /></animateMotion></circle>
          <text x="210" y="40" fontSize="12" fill="#5a6b80" textAnchor="middle">three-way match: PO = receipt = invoice</text>
        </svg>
      );
    case "ai-compliance-evaluation-pipeline":
      return (
        <svg width="420" height="200" viewBox="0 0 420 200" aria-hidden="true">
          <defs><path id="pm-c1" d="M90 100 H160" /><path id="pm-c2" d="M250 100 H300" /></defs>
          <g fill="#fff" stroke="#12233a" strokeWidth="1.3">
            <rect x="20" y="50" width="70" height="26" rx="6" /><rect x="20" y="87" width="70" height="26" rx="6" /><rect x="20" y="124" width="70" height="26" rx="6" />
          </g>
          <g fontSize="10" fill="#12233a" textAnchor="middle"><text x="55" y="67">PDF</text><text x="55" y="104">image</text><text x="55" y="141">DOCX</text></g>
          <rect className="proc" x="160" y="78" width="90" height="44" rx="9" fill="#12233a" />
          <text x="205" y="104" fontSize="11" fill="#fff" textAnchor="middle">Gemma</text>
          <rect x="300" y="72" width="104" height="56" rx="9" fill="#fff" stroke="#e8590c" strokeWidth="2" />
          <text x="352" y="96" fontSize="11" fill="#e8590c" textAnchor="middle" fontWeight="600">Partially</text>
          <text x="352" y="112" fontSize="11" fill="#e8590c" textAnchor="middle" fontWeight="600">Compliant</text>
          <g className="edge live"><use href="#pm-c1" /><use href="#pm-c2" /></g>
          <circle r="5" className="pk"><animateMotion dur="1.6s" repeatCount="indefinite"><mpath href="#pm-c1" /></animateMotion></circle>
          <circle r="5" fill="#1b9fc6"><animateMotion dur="1.6s" begin="0.8s" repeatCount="indefinite"><mpath href="#pm-c2" /></animateMotion></circle>
        </svg>
      );
    case "voice-order-agent":
      return (
        <svg width="240" height="80" aria-hidden="true">
          <path d="M10 40 q10 -24 20 0 t20 0 t20 0 t20 0" fill="none" stroke="#12233a" strokeWidth="1.6" className="edge live" />
          <rect x="104" y="24" width="48" height="32" rx="7" fill="#12233a" className="proc" />
          <text x="128" y="44" fontSize="10" fill="#fff" textAnchor="middle">Qwen</text>
          <path d="M164 40 q10 -20 20 0 t20 0 t20 0" fill="none" stroke="#e8590c" strokeWidth="1.6" className="edge live" style={{ stroke: "#e8590c" }} />
        </svg>
      );
    case "market-one":
      return (
        <svg width="240" height="80" aria-hidden="true">
          <g fill="#fff" stroke="#12233a" strokeWidth="1.3"><rect x="6" y="14" width="48" height="20" rx="4" /><rect x="6" y="46" width="48" height="20" rx="4" /></g>
          <text x="30" y="28" fontSize="9" textAnchor="middle" fill="#12233a">text</text>
          <text x="30" y="60" fontSize="9" textAnchor="middle" fill="#12233a">photo</text>
          <g stroke="#12233a" className="edge live"><path d="M54 24h34M54 56h34" /></g>
          <g fill="#12233a"><rect x="96" y="14" width="130" height="10" rx="3" /><rect x="96" y="34" width="104" height="10" rx="3" opacity=".6" /><rect x="96" y="54" width="76" height="10" rx="3" opacity=".35" /></g>
          <rect x="96" y="14" width="0" height="10" rx="3" fill="#e8590c"><animate attributeName="width" values="0;130;130" dur="3s" repeatCount="indefinite" /></rect>
        </svg>
      );
    case "solar-panel-placement":
      return (
        <svg width="240" height="90" aria-hidden="true">
          <rect x="40" y="8" width="90" height="70" fill="#c9d3de" />
          <rect x="40" y="8" width="90" height="70" fill="none" stroke="#e8590c" strokeWidth="2" strokeDasharray="6 4" className="edge live" style={{ stroke: "#e8590c" }} />
          <g fill="#12233a">
            {[48, 68, 88, 108].map((x) => [16, 30].map((y) => <rect key={`${x}-${y}`} x={x} y={y} width="16" height="10" />))}
          </g>
          <rect x="150" y="24" width="64" height="54" fill="#c9d3de" stroke="#12233a" />
          <line x1="36" y1="4" x2="134" y2="4" stroke="#1b9fc6" strokeWidth="2">
            <animate attributeName="y1" values="4;82;4" dur="4s" repeatCount="indefinite" />
            <animate attributeName="y2" values="4;82;4" dur="4s" repeatCount="indefinite" />
          </line>
        </svg>
      );
    case "fineprint-contract-risk":
      return (
        <svg width="240" height="80" aria-hidden="true">
          <rect x="14" y="8" width="56" height="64" rx="4" fill="#fff" stroke="#12233a" strokeWidth="1.3" />
          <g stroke="#c9d3de" strokeWidth="3"><path d="M22 20h40M22 32h40M22 44h40M22 56h24" /></g>
          <path d="M22 32h40" stroke="#e8590c" strokeWidth="3">
            <animate attributeName="d" values="M22 20h40;M22 32h40;M22 44h40;M22 32h40" dur="4s" repeatCount="indefinite" />
          </path>
          <path d="M70 40 h44" stroke="#12233a" className="edge live" />
          <rect x="118" y="26" width="104" height="28" rx="6" fill="#12233a" />
          <text x="170" y="44" fontSize="10" fill="#fff" textAnchor="middle">high risk: 11.2</text>
        </svg>
      );
    default:
      return null;
  }
}

// Generic animated pipeline built from a case study's "how it works" stages.
export function PipelineDiagram({ stages, id }: { stages: string[]; id: string }) {
  const n = stages.length;
  const w = 1100;
  const boxW = Math.min(170, (w - 40) / n - 30);
  const gap = (w - 40 - boxW * n) / Math.max(1, n - 1);
  const xs = stages.map((_, i) => 20 + i * (boxW + gap));
  return (
    <svg viewBox={`0 0 ${w} 150`} role="img" aria-label={`Pipeline: ${stages.join(", then ")}`}>
      <defs>
        {xs.slice(0, -1).map((x, i) => <path key={i} id={`${id}-e${i}`} d={`M${x + boxW} 75 H${xs[i + 1]}`} />)}
      </defs>
      {xs.slice(0, -1).map((_, i) => (
        <use key={i} href={`#${id}-e${i}`} className="edge live" />
      ))}
      {stages.map((label, i) => (
        <g key={label}>
          <rect x={xs[i]} y="45" width={boxW} height="60" rx="12" fill={i === n - 1 ? "#fff" : i === Math.floor(n / 2) ? "#12233a" : "#dfe7f0"} stroke={i === n - 1 ? "#e8590c" : "#12233a"} strokeWidth={i === n - 1 ? 2 : 1.5} className={i === Math.floor(n / 2) ? "proc" : undefined} />
          <text x={xs[i] + boxW / 2} y="80" textAnchor="middle" fontSize="15" fontWeight="600" fill={i === Math.floor(n / 2) ? "#fff" : i === n - 1 ? "#e8590c" : "#12233a"}>{label}</text>
          <text x={xs[i] + boxW / 2} y="132" textAnchor="middle" fontSize="12" fill="#5a6b80">step {i + 1}</text>
        </g>
      ))}
      {xs.slice(0, -1).map((_, i) => (
        <circle key={i} r="5" className={i % 2 ? undefined : "pk"} fill={i % 2 ? "#1b9fc6" : undefined}>
          <animateMotion dur="1.6s" begin={`${i * 0.4}s`} repeatCount="indefinite"><mpath href={`#${id}-e${i}`} /></animateMotion>
        </circle>
      ))}
    </svg>
  );
}
