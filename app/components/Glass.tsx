"use client";

import { useEffect } from "react";

// Edge-lensing displacement map: neutral in the middle, bends light near the edges.
const LENS_MAP = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAEACAIAAADTED8xAAADRUlEQVR4Xu3dUUrDQABF0VFm4e7btJV0TNDYDcg9hyKxf6FzeRFB37btYxvjc4zt1et2vHkb39fr4vK6P9+5fL0/31mvx++Lx/HOujhf47heF/xfl49vfbs+6PPi/NzXCVmH5HJUfp6iv2fs5WncjvO5jvR5hi8nfJ35uX+BqrmHAFUWgDQBkCYA0gRAmgBIEwBpAiBt7r8ogyoLQJoASPMIRJoASPMIRJoFIE0ApAmANAGQJgDSBECaAEib+9+dgCoLQJoFIM0CkGYBSLMApFkA0gRAmgBIEwBpAiBt+k8slFkA0gRAmkcg0iwAaRaANAGQ5hGINAtAmgBIEwBpAiBNAKS9p++ePAtAmgBI8whEmgUgzQKQJgDSBECaAEgTAGkCIE0ApAmANAGQJgDSBECaAEgTAGkCIE0ApAmANAGQJgDSBECaAEgTAGkCIE0ApAmANAGQJgDSBECaAEgTAGkCIE0ApAmANAGQJgDSBECaAEgTAGkCIE0ApAmANAGQJgDSBECaAEgTAGkCIE0ApAmANAGQJgDSBECaAEgTAGkCIE0ApAmANAGQJgDSBECaAEgTAGkCIE0ApAmANAGQJgDSBECaAEgTAGkCIE0ApAmANAGQJgDSBECaAEgTAGkCIE0ApAmANAGQJgDSBECaAEgTAGkCIE0ApAmANAGQJgDSBECaAEgTAGkCIE0ApAmANAGQJgDSBECaAEgTAGkCIE0ApAmANAGQJgDSBECaAEgTAGkCIE0ApAmANAGQJgDSBECaAEgTAGkCIE0ApAmANAGQJgDSBECaAEgTAGkCIE0ApAmANAGQJgDSBECaAEgTAGkCIE0ApAmANAGQJgDSBECaAEgTAGkCIE0ApAmANAGQJgDSBECaAEib45G+f+IsAGkCIE0ApAmAND8Ek2YBSLMApAmANI9ApFkA0gRAmgBIEwBpAiBtjnv6/omzAKQJgDSPQKRZANIsAGkCIM0jEGkWgDQBkCYA0gRAmgBIm+OWvn/iLABpFoA0C0CaBSDNApBmAUgTAGkCIE0ApAmANAGQJgDS5tjS90+cBSBNAKR5BCJNAKR5BCLNApAmANIEQJoASBMAaQIgTQCkzfGZvn/iLABpX7VxyUwZm2H/AAAAAElFTkSuQmCC";

export function GlassDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <filter id="liquid" x="0" y="0" width="1" height="1" filterUnits="objectBoundingBox" primitiveUnits="objectBoundingBox" colorInterpolationFilters="sRGB">
        <feImage href={LENS_MAP} x="0" y="0" width="1" height="1" preserveAspectRatio="none" result="map" />
        <feGaussianBlur in="SourceGraphic" stdDeviation="0.004" result="soft" />
        <feDisplacementMap in="soft" in2="map" scale="0.09" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </svg>
  );
}

// Moves the specular highlight on any glass surface to follow the pointer,
// and fades it out once the pointer leaves that surface.
export function GlassPointer() {
  useEffect(() => {
    let active: HTMLElement | null = null;
    const release = () => {
      if (active) active.style.setProperty("--glow", "0");
      active = null;
    };
    const onMove = (event: PointerEvent) => {
      const target = (event.target as HTMLElement | null)?.closest<HTMLElement>(".glass") ?? null;
      if (target !== active) release();
      if (!target) return;
      const rect = target.getBoundingClientRect();
      target.style.setProperty("--mx", `${event.clientX - rect.left}px`);
      target.style.setProperty("--my", `${event.clientY - rect.top}px`);
      target.style.setProperty("--glow", "1");
      active = target;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", release);
    window.addEventListener("blur", release);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", release);
      window.removeEventListener("blur", release);
    };
  }, []);
  return null;
}
