// One fixed colour field behind the whole site, so sections never cut it off.
export function PageAura() {
  return (
    <div className="aura page" aria-hidden="true">
      <i /><i /><i /><i /><i /><i /><i />
    </div>
  );
}

// Sections used to carry their own aura; the shared fixed one replaces them.
export function Aura() {
  return null;
}

const variants = {
  hero: (
    <>
      <path className="trace" d="M-20 560 C200 470 340 610 560 520 S900 380 1120 470 S1340 540 1460 420" />
      <path className="trace slow" d="M-20 140 C160 220 300 80 520 170 S880 300 1060 190 S1320 90 1460 160" />
      <path className="trace" d="M-20 330 H220 V250 H480 V330 H700" />
      <circle className="pulse" cx="220" cy="250" r="4" />
      <circle className="pulse o" cx="480" cy="330" r="4" />
      <circle className="pulse" cx="560" cy="520" r="4" />
      <circle className="pulse" cx="1120" cy="470" r="4" />
      <circle className="pulse o" cx="520" cy="170" r="4" />
      <circle className="pulse" cx="1060" cy="190" r="4" />
    </>
  ),
  wave: (
    <>
      <path className="trace" d="M-20 420 C240 330 420 470 700 380 S1120 260 1460 360" />
      <path className="trace slow" d="M-20 120 C260 200 480 60 760 150 S1180 260 1460 140" />
      <circle className="pulse" cx="700" cy="380" r="4" />
      <circle className="pulse o" cx="760" cy="150" r="4" />
    </>
  ),
  band: (
    <>
      <path className="trace" d="M-10 200 C200 120 380 240 560 150 S900 60 1450 140" />
      <path className="trace slow" d="M-10 60 C220 120 420 20 640 90 S960 200 1450 70" />
      <circle className="pulse o" cx="560" cy="150" r="4" />
      <circle className="pulse" cx="640" cy="90" r="4" />
    </>
  )
};

export function Traces({ variant = "wave" }: { variant?: keyof typeof variants }) {
  const box = variant === "hero" ? "0 0 1440 700" : variant === "band" ? "0 0 1440 260" : "0 0 1440 500";
  return (
    <div className="bp" aria-hidden="true">
      <svg viewBox={box} preserveAspectRatio="none">{variants[variant]}</svg>
    </div>
  );
}

export function GlassTitle({ as: Tag = "h2", text, className = "", id }: { as?: "h1" | "h2" | "h3"; text: string; className?: string; id?: string }) {
  return (
    <Tag id={id} className={`gt ${className}`.trim()} data-t={text}>
      {text}
    </Tag>
  );
}
