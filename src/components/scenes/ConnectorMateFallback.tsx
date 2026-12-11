export function ConnectorMateFallback() {
  return (
    <svg
      viewBox="0 0 400 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full max-h-[220px]"
      aria-hidden="true"
    >
      <rect
        x="12"
        y="12"
        width="376"
        height="196"
        rx="10"
        stroke="currentColor"
        strokeOpacity="0.2"
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />
      {/* Left Plug */}
      <rect
        x="68"
        y="72"
        width="96"
        height="76"
        rx="6"
        stroke="#FF6A13"
        strokeWidth="1.5"
        fill="#121923"
      />
      <line x1="164" y1="92" x2="196" y2="92" stroke="#FF6A13" strokeWidth="2" />
      <line x1="164" y1="110" x2="196" y2="110" stroke="#2DD4FF" strokeWidth="2" />
      <line x1="164" y1="128" x2="196" y2="128" stroke="#FF6A13" strokeWidth="2" />

      {/* Right Socket */}
      <rect
        x="212"
        y="68"
        width="120"
        height="84"
        rx="6"
        stroke="#2DD4FF"
        strokeWidth="1.5"
        fill="#121923"
      />
      <circle cx="232" cy="110" r="6" fill="#2DD4FF" />

      <text
        x="200"
        y="184"
        textAnchor="middle"
        fill="#2DD4FF"
        fontSize="10"
        fontFamily="monospace"
      >
        CONNECTOR MATED · READY TO COLLABORATE
      </text>
    </svg>
  );
}
