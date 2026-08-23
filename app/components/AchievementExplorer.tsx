"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { certificates, certificatesPdfHref, graphLinks, type Certificate } from "../data";

const categoryClass: Record<Certificate["category"], string> = {
  Science: "tone-science",
  Innovation: "tone-innovation",
  Leadership: "tone-leadership",
  Engineering: "tone-engineering",
  Impact: "tone-impact"
};

const layers = [
  { x: 9, name: "Input layer", detail: "Early curiosity" },
  { x: 36, name: "Hidden layer 01", detail: "Science + invention" },
  { x: 64, name: "Hidden layer 02", detail: "Engineering practice" },
  { x: 91, name: "Output layer", detail: "Applied impact" }
];

export function AchievementExplorer() {
  const [selected, setSelected] = useState<Certificate | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const [pointer, setPointer] = useState<{ x: number; y: number } | null>(null);
  const certificateById = useMemo(() => new Map(certificates.map((certificate) => [certificate.id, certificate])), []);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.classList.add("modal-open");
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.classList.remove("modal-open");
    };
  }, [selected]);

  const proximityScale = (certificate: Certificate) => {
    if (!pointer) return 1;
    const distance = Math.hypot(pointer.x - certificate.x, pointer.y - certificate.y);
    return 1 + Math.max(0, 1 - distance / 21) * 0.5;
  };

  return (
    <>
      <section className="neural-achievement-page" aria-labelledby="graph-title">
        <div className="network-heading">
          <div>
            <p className="eyebrow">Achievement neural network</p>
            <h1 id="graph-title">Training every node toward becoming a better engineer.</h1>
          </div>
          <div className="network-intro">
            <p>Each layer adds signal: curiosity, scientific thinking, engineering practice, and measurable impact.</p>
            <span>Move near a node to activate it. Select one to inspect the evidence.</span>
          </div>
        </div>

        <div className="deep-network-scroll">
          <div
            className="deep-network-stage"
            onPointerMove={(event) => {
              const rect = event.currentTarget.getBoundingClientRect();
              setPointer({
                x: ((event.clientX - rect.left) / rect.width) * 100,
                y: ((event.clientY - rect.top) / rect.height) * 100
              });
            }}
            onPointerLeave={() => {
              setPointer(null);
              setHovered(null);
            }}
          >
            <div
              className="network-cursor-glow"
              style={{
                "--pointer-x": `${pointer?.x ?? 50}%`,
                "--pointer-y": `${pointer?.y ?? 50}%`
              } as React.CSSProperties}
            />

            {layers.map((layer) => (
              <div className="network-layer-label" key={layer.name} style={{ "--layer-x": `${layer.x}%` } as React.CSSProperties}>
                <strong>{layer.name}</strong>
                <span>{layer.detail}</span>
              </div>
            ))}

            <svg className="deep-network-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              {graphLinks.map(([from, to]) => {
                const start = certificateById.get(from);
                const end = certificateById.get(to);
                if (!start || !end) return null;
                const active = hovered === from || hovered === to;
                return (
                  <line
                    key={`${from}-${to}`}
                    x1={start.x}
                    y1={start.y}
                    x2={end.x}
                    y2={end.y}
                    className={`deep-network-line${active ? " is-active" : ""}`}
                  />
                );
              })}
            </svg>

            {certificates.map((certificate) => (
              <button
                className={`neural-certificate-node ${categoryClass[certificate.category]}`}
                key={certificate.id}
                onClick={() => setSelected(certificate)}
                onPointerEnter={() => setHovered(certificate.id)}
                onFocus={() => setHovered(certificate.id)}
                onBlur={() => setHovered(null)}
                style={{
                  "--x": `${certificate.x}%`,
                  "--y": `${certificate.y}%`,
                  "--node-scale": proximityScale(certificate)
                } as React.CSSProperties}
                type="button"
                aria-label={`Open ${certificate.title}, ${certificate.date}`}
              >
                <span className="neuron-signal" />
                <span className="neuron-image">
                  <Image alt="" src={certificate.image} fill sizes="132px" />
                </span>
                <span className="neuron-copy">
                  <strong>{certificate.year}</strong>
                  <span>{certificate.title}</span>
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="network-footer-row">
          <span>Swipe horizontally to explore the network on smaller screens.</span>
          <a href={certificatesPdfHref}>Open complete source archive →</a>
        </div>
      </section>

      {selected ? <CertificateDialog certificate={selected} onClose={() => setSelected(null)} /> : null}
    </>
  );
}

function CertificateDialog({ certificate, onClose }: { certificate: Certificate; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => closeRef.current?.focus(), []);

  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <section className="certificate-modal" role="dialog" aria-modal="true" aria-labelledby="certificate-modal-title" onClick={(event) => event.stopPropagation()}>
        <button ref={closeRef} className="close-button" type="button" onClick={onClose} aria-label="Close certificate dialog">Close</button>
        <div className="modal-image-panel">
          <Image alt={`${certificate.title} source document`} src={certificate.image} fill sizes="(max-width: 900px) 90vw, 48vw" className="modal-image" />
        </div>
        <div className="modal-copy">
          <span className={`category-pill ${categoryClass[certificate.category]}`}>{certificate.category}</span>
          <p className="modal-year">{certificate.date}</p>
          <h3 id="certificate-modal-title">{certificate.title}</h3>
          <p className="issuer">{certificate.issuer}</p>
          <p>{certificate.summary}</p>
          <p>{certificate.significance}</p>
          <a className="pdf-link" href={certificate.pdfPage}>View original PDF page</a>
        </div>
      </section>
    </div>
  );
}
