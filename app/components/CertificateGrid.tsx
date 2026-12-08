"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { certificates, type Certificate } from "../certificates";

export function CertificateGrid() {
  const [open, setOpen] = useState<Certificate | null>(null);
  const opener = useRef<HTMLButtonElement | null>(null);

  const years = Array.from(new Set(certificates.map((item) => item.year))).sort((a, b) => Number(b) - Number(a));

  return (
    <>
      {years.map((year) => (
        <section className="cert-year" key={year} aria-labelledby={`year-${year}`}>
          <h2 id={`year-${year}`}>{year}</h2>
          <div className="cert-items">
            {certificates.filter((item) => item.year === year).map((item) => (
              <button
                key={item.id}
                className="cert"
                type="button"
                onClick={(event) => {
                  opener.current = event.currentTarget;
                  setOpen(item);
                }}
              >
                <div className="thumb">
                  <Image src={item.image} alt="" fill sizes="(max-width: 700px) 90vw, 300px" />
                </div>
                <h3>{item.title}</h3>
                <p>{item.issuer}</p>
              </button>
            ))}
          </div>
        </section>
      ))}
      {open ? <CertificateDialog item={open} onClose={() => { setOpen(null); opener.current?.focus(); }} /> : null}
    </>
  );
}

function CertificateDialog({ item, onClose }: { item: Certificate; onClose: () => void }) {
  const close = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    close.current?.focus();
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    document.body.classList.add("no-scroll");
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.classList.remove("no-scroll");
    };
  }, [onClose]);

  return (
    <div className="dialog-backdrop" onClick={onClose} role="presentation">
      <div className="dialog" role="dialog" aria-modal="true" aria-labelledby="cert-title" onClick={(event) => event.stopPropagation()}>
        <button ref={close} className="close" type="button" onClick={onClose} aria-label="Close">&times;</button>
        <div className="img">
          <Image src={item.image} alt={`${item.title} certificate`} fill sizes="(max-width: 760px) 90vw, 560px" />
        </div>
        <div className="copy">
          <h2 id="cert-title">{item.title}</h2>
          <p className="meta">{item.issuer}, {item.date}</p>
          <p className="txt">{item.summary}</p>
          <p className="txt">{item.significance}</p>
          <p style={{ marginTop: 20 }}><a className="more" href={item.pdfPage}>View the original PDF page</a></p>
        </div>
      </div>
    </div>
  );
}
