// A drawn top-down residential block used by the solar walkthrough.
// Layers build up: image, YOLO boxes, SAM masks, then a panel grid.

type Layer = "image" | "detect" | "segment" | "panels";

const order: Layer[] = ["image", "detect", "segment", "panels"];

const roofs = [
  { id: "a", poly: "70,70 300,70 300,150 250,150 250,250 70,250", box: [62, 62, 246, 196], conf: "0.94" },
  { id: "b", poly: "360,90 560,90 560,230 360,230", box: [352, 82, 216, 156], conf: "0.91" },
  { id: "c", poly: "120,330 300,330 300,470 120,470", box: [112, 322, 196, 156], conf: "0.88" }
];

function panelGrid() {
  const cells: { x: number; y: number }[] = [];
  // Usable area of roof A, set back from the edges.
  for (let row = 0; row < 4; row += 1) {
    for (let col = 0; col < 10; col += 1) cells.push({ x: 84 + col * 20.5, y: 84 + row * 14 });
  }
  for (let row = 0; row < 6; row += 1) {
    for (let col = 0; col < 4; col += 1) cells.push({ x: 84 + col * 20.5, y: 146 + row * 15.5 });
  }
  return cells;
}

export function RoofView({ layer }: { layer: Layer }) {
  const level = order.indexOf(layer);
  const cells = panelGrid();

  return (
    <svg viewBox="0 0 640 540" role="img" aria-label={`Satellite tile, ${layer} stage`}>
      <defs>
        <pattern id="grass" width="12" height="12" patternUnits="userSpaceOnUse">
          <rect width="12" height="12" fill="#2f3a2a" />
          <circle cx="3" cy="4" r="1.3" fill="#3b4934" />
          <circle cx="9" cy="9" r="1.1" fill="#36422f" />
        </pattern>
        <linearGradient id="roofTone" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8a8580" />
          <stop offset="1" stopColor="#6c6863" />
        </linearGradient>
        <linearGradient id="panelTone" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2f5bff" />
          <stop offset="1" stopColor="#8b5cf6" />
        </linearGradient>
      </defs>
      <rect width="640" height="540" fill="url(#grass)" />
      <rect x="0" y="282" width="640" height="26" fill="#4a4a48" />
      <rect x="326" y="0" width="18" height="540" fill="#4a4a48" />
      <rect x="380" y="330" width="200" height="140" rx="6" fill="#3f5f73" opacity="0.9" />
      <circle cx="600" cy="60" r="26" fill="#243022" />
      <circle cx="40" cy="300" r="20" fill="#243022" />
      {roofs.map((roof) => (
        <g key={roof.id}>
          <polygon points={roof.poly} fill="url(#roofTone)" />
          <polygon points={roof.poly} fill="none" stroke="#5a5651" strokeWidth="2" />
        </g>
      ))}
      <rect x="196" y="190" width="30" height="30" fill="#5a5651" />

      {level >= 1 && roofs.map((roof) => (
        <g key={`box-${roof.id}`}>
          <rect x={roof.box[0]} y={roof.box[1]} width={roof.box[2]} height={roof.box[3]} fill="none" stroke="#ffd60a" strokeWidth="3" />
          <rect x={roof.box[0]} y={roof.box[1] - 22} width="92" height="22" fill="#ffd60a" />
          <text x={roof.box[0] + 7} y={roof.box[1] - 6} fontSize="14" fontFamily="ui-monospace, Menlo, monospace" fill="#000">roof {roof.conf}</text>
        </g>
      ))}

      {level >= 2 && roofs.map((roof) => (
        <polygon key={`mask-${roof.id}`} points={roof.poly} fill="rgba(48, 209, 88, 0.35)" stroke="#30d158" strokeWidth="3" />
      ))}

      {level >= 3 && (
        <g>
          {cells.map((cell, index) => (
            <rect key={index} x={cell.x} y={cell.y} width="18.5" height="12" rx="1.5" fill="url(#panelTone)" stroke="rgba(255,255,255,0.55)" strokeWidth="0.8" />
          ))}
        </g>
      )}
    </svg>
  );
}
