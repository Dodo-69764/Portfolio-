"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { certificates, type Certificate } from "../certificates";

const links: [string, string][] = [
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
];

const layers = [
  { x: 13, name: "Input", detail: "Early curiosity" },
  { x: 37.4, name: "Hidden layer 1", detail: "Science and invention" },
  { x: 62.6, name: "Hidden layer 2", detail: "Engineering practice" },
  { x: 87, name: "Output", detail: "Applied impact" }
];

// Original layout used x 9..91 and y 24..76; pull nodes in from the edges and give labels room.
const px = (c: Certificate) => 13 + ((c.x ?? 50) - 9) * (74 / 82);
const py = (c: Certificate) => (c.y ?? 50) * 0.92 + 8;

const legend = [
  { label: "Science", color: "#1b9fc6" },
  { label: "Innovation", color: "#e8590c" },
  { label: "Leadership", color: "#8b5cf6" },
  { label: "Engineering", color: "#12233a" },
  { label: "Impact", color: "#1f9d55" }
];

export function AchievementGraph() {
  const [active, setActive] = useState<string | null>(null);
  const [pointer, setPointer] = useState<{ x: number; y: number } | null>(null);
  const [open, setOpen] = useState<Certificate | null>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const byId = new Map(certificates.map((c) => [c.id, c]));

  const close = useCallback(() => { setOpen(null); opener.current?.focus(); }, []);

  const scale = (c: Certificate) => {
    if (!pointer) return 1;
    const d = Math.hypot(pointer.x - px(c), pointer.y - py(c));
    return 1 + Math.max(0, 1 - d / 20) * 0.35;
  };

  return (
    <>
      <div className="graph-scroll">
        <div
          className="stage glass solid"
          onPointerMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            setPointer({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
          }}
          onPointerLeave={() => { setPointer(null); setActive(null); }}
        >
          <div className="grid-bg abs" />
          {layers.map((l) => (
            <div key={l.name} className="layer-lbl" style={{ left: `${l.x}%` }}><b>{l.name}</b><span>{l.detail}</span></div>
          ))}
          <svg className="links abs" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {links.map(([a, b]) => {
              const s = byId.get(a); const t = byId.get(b);
              if (!s || !t) return null;
              const on = active === a || active === b;
              return <line key={`${a}-${b}`} x1={px(s)} y1={py(s)} x2={px(t)} y2={py(t)} vectorEffect="non-scaling-stroke" className={on ? "on" : undefined} />;
            })}
          </svg>
          {certificates.map((c) => (
            <button
              key={c.id}
              type="button"
              className={`node c-${c.category}`}
              style={{ left: `${px(c)}%`, top: `${py(c)}%`, "--s": scale(c) } as React.CSSProperties}
              onPointerEnter={() => setActive(c.id)}
              onFocus={() => setActive(c.id)}
              onBlur={() => setActive(null)}
              onClick={(e) => { opener.current = e.currentTarget; setOpen(c); }}
              aria-label={`${c.title}, ${c.date}. Open certificate`}
            >
              <span className="ring" aria-hidden="true" />
              <span className="lens glass"><span className="img"><Image src={c.image} alt="" fill sizes="124px" /></span></span>
              <span className="tag glass solid"><b>{c.year}</b><span>{c.title}</span></span>
            </button>
          ))}
        </div>
      </div>
      <div className="legend">
        {legend.map((l) => <span key={l.label}><i style={{ background: l.color }} />{l.label}</span>)}
      </div>
      {open ? <CertificateDialog item={open} onClose={close} /> : null}
    </>
  );
}

function CertificateDialog({ item, onClose }: { item: Certificate; onClose: () => void }) {
  const btn = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    btn.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    document.body.classList.add("no-scroll");
    return () => { window.removeEventListener("keydown", onKey); document.body.classList.remove("no-scroll"); };
  }, [onClose]);

  return (
    <div className="dlg-back" role="presentation" onClick={onClose}>
      <div className="dlg glass" role="dialog" aria-modal="true" aria-labelledby="cert-title" onClick={(e) => e.stopPropagation()}>
        <button ref={btn} className="x" type="button" onClick={onClose} aria-label="Close">&times;</button>
        <div className="img"><Image src={item.image} alt={`${item.title} certificate`} fill sizes="(max-width: 760px) 90vw, 480px" /></div>
        <div className="copy">
          <h2 id="cert-title">{item.title}</h2>
          <p className="m">{item.issuer}, {item.date}</p>
          <p className="t">{item.summary}</p>
          <p className="t">{item.significance}</p>
          <p style={{ marginTop: 20 }}><a className="go" href={item.pdfPage}>View the original PDF page</a></p>
        </div>
      </div>
    </div>
  );
}
