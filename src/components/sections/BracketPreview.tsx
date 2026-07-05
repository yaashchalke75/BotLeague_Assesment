// Hardcoded coordinates for a 4 -> 2 -> 1 tournament bracket.
// Built as a single SVG so the connector lines terminate exactly at each
// box's edge — flexbox + separately-drawn lines can't guarantee that.
const boxW = 96;
const boxH = 26;
const col1X = 8;
const col2X = 190;
const col3X = 372;
const col1Y = [8, 50, 92, 134];
const col2Y = [29, 113]; // vertical midpoint between each pair from col1
const col3Y = [71]; // midpoint between the two col2 boxes

const viewW = col3X + boxW + 8;
const viewH = col1Y[3] + boxH + 8;

function connector(sourceYs: number[], sourceX: number, targetX: number) {
  const midX = (sourceX + targetX) / 2;
  const [yTop, yBottom] = sourceYs;
  const midY = (yTop + yBottom) / 2;
  return (
    <g stroke="currentColor" strokeWidth="2" fill="none" className="text-brand">
      <path d={`M ${sourceX} ${yTop} H ${midX}`} />
      <path d={`M ${sourceX} ${yBottom} H ${midX}`} />
      <path d={`M ${midX} ${yTop} V ${yBottom}`} />
      <path d={`M ${midX} ${midY} H ${targetX}`} />
    </g>
  );
}

export default function BracketPreview() {
  const col1Mid = col1Y.map((y) => y + boxH / 2);
  const col2Mid = col2Y.map((y) => y + boxH / 2);

  return (
    <svg
      viewBox={`0 0 ${viewW} ${viewH}`}
      className="h-auto w-full py-2 text-line"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Connectors, drawn first so boxes sit on top */}
      {connector([col1Mid[0], col1Mid[1]], col1X + boxW, col2X)}
      {connector([col1Mid[2], col1Mid[3]], col1X + boxW, col2X)}
      {connector([col2Mid[0], col2Mid[1]], col2X + boxW, col3X)}

      {/* Round of 4 boxes */}
      {col1Y.map((y, i) => (
        <rect
          key={`c1-${i}`}
          x={col1X}
          y={y}
          width={boxW}
          height={boxH}
          rx={3}
          className="fill-surface-alt stroke-line"
          strokeWidth="1"
        />
      ))}

      {/* Semifinal boxes */}
      {col2Y.map((y, i) => (
        <rect
          key={`c2-${i}`}
          x={col2X}
          y={y}
          width={boxW}
          height={boxH}
          rx={3}
          className="fill-surface-alt stroke-line"
          strokeWidth="1"
        />
      ))}

      {/* Final box */}
      {col3Y.map((y, i) => (
        <rect
          key={`c3-${i}`}
          x={col3X}
          y={y}
          width={boxW}
          height={boxH}
          rx={3}
          className="fill-brand/20 stroke-brand"
          strokeWidth="1"
        />
      ))}
    </svg>
  );
}
