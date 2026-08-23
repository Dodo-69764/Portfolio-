export function NeuralBackdrop() {
  return (
    <div className="neural-backdrop" aria-hidden="true">
      <svg viewBox="0 0 900 540" preserveAspectRatio="xMidYMid slice">
        <path d="M70 390 C180 270 260 420 350 280 S540 120 640 240 S770 360 860 130" />
        <path d="M20 190 C120 300 220 100 330 210 S520 420 610 300 S760 90 890 240" />
        <path d="M120 40 C210 160 300 80 390 170 S560 260 690 100 S800 70 890 40" />
        {["70,390", "180,326", "350,280", "520,178", "640,240", "760,270", "860,130", "120,270", "330,210", "610,300", "760,150", "210,118", "390,170", "690,100"].map((point) => {
          const [cx, cy] = point.split(",");
          return <circle key={point} cx={cx} cy={cy} r="5" />;
        })}
      </svg>
    </div>
  );
}
