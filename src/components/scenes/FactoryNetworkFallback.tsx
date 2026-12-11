export function FactoryNetworkFallback() {
  const nodes = [
    [110, 110],
    [180, 75],
    [260, 70],
    [340, 100],
    [380, 165],
    [340, 235],
    [255, 260],
    [175, 250],
    [100, 215],
    [75, 160],
    [175, 155],
    [245, 165],
    [300, 155],
  ];

  return (
    <svg
      viewBox="0 0 480 360"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full max-h-[360px]"
      aria-hidden="true"
    >
      <rect
        x="16"
        y="16"
        width="448"
        height="328"
        rx="12"
        stroke="currentColor"
        strokeOpacity="0.2"
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />

      {/* Network Arcs */}
      {nodes.slice(0, 10).map(([x, y], i) => {
        const [tx, ty] = nodes[10 + (i % 3)];
        return (
          <path
            key={i}
            d={`M${x} ${y} Q240 120 ${tx} ${ty}`}
            stroke="#2DD4FF"
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />
        );
      })}

      {/* 13 Plant Nodes */}
      {nodes.map(([x, y], i) => (
        <g key={i}>
          <circle
            cx={x}
            cy={y}
            r={i >= 10 ? 9 : 6}
            fill="#121923"
            stroke={i >= 10 ? "#FF6A13" : "#2DD4FF"}
            strokeWidth="1.5"
          />
          <circle
            cx={x}
            cy={y}
            r="2.5"
            fill={i >= 10 ? "#FF6A13" : "#2DD4FF"}
          />
        </g>
      ))}

      <text
        x="240"
        y="314"
        textAnchor="middle"
        fill="#2DD4FF"
        fontSize="10"
        fontFamily="monospace"
      >
        13 PLANTS · 319 MACHINES · UTILIZATION 72% → 80%
      </text>
    </svg>
  );
}
