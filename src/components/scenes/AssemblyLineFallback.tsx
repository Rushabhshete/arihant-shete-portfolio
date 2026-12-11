export function AssemblyLineFallback() {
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

      {/* Conveyor Belt */}
      <rect
        x="48"
        y="214"
        width="384"
        height="26"
        rx="13"
        stroke="#2DD4FF"
        strokeWidth="1.5"
        fill="#121923"
      />

      {/* 5 Workstations */}
      {[72, 146, 220, 294, 368].map((x, i) => {
        const balanced = i !== 2;
        return (
          <g key={x}>
            <rect
              x={x}
              y="124"
              width="42"
              height="68"
              rx="4"
              stroke={balanced ? "#22C55E" : "#FF6A13"}
              strokeWidth="1.5"
              fill="#121923"
            />
            <circle
              cx={x + 21}
              cy="142"
              r="5"
              fill={balanced ? "#22C55E" : "#FF6A13"}
            />
            {/* Parts on conveyor */}
            <rect
              x={x + 11}
              y="198"
              width="20"
              height="14"
              rx="2"
              stroke="#EAF0F6"
              strokeWidth="1.5"
              fill="#0B0F14"
            />
          </g>
        );
      })}

      {/* Takt flow arrow */}
      <path
        d="M64 268 H406"
        stroke="#FF6A13"
        strokeWidth="1.5"
        strokeDasharray="6 4"
      />
      <text
        x="240"
        y="292"
        textAnchor="middle"
        fill="#2DD4FF"
        fontSize="10"
        fontFamily="monospace"
      >
        LINE BALANCING TO TAKT TIME · -12% CYCLE TIME
      </text>
    </svg>
  );
}
