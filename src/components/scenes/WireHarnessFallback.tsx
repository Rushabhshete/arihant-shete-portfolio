export function WireHarnessFallback() {
  return (
    <svg
      viewBox="0 0 480 360"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full max-h-[360px]"
      aria-hidden="true"
    >
      {/* Blueprint frame */}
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

      {/* Left multi-pin connector housing */}
      <rect
        x="48"
        y="124"
        width="68"
        height="112"
        rx="6"
        stroke="#2DD4FF"
        strokeWidth="1.5"
        fill="#121923"
        fillOpacity="0.6"
      />
      <rect x="60" y="142" width="16" height="10" rx="2" stroke="#FF6A13" strokeWidth="1.5" />
      <rect x="60" y="164" width="16" height="10" rx="2" stroke="#2DD4FF" strokeWidth="1.5" />
      <rect x="60" y="186" width="16" height="10" rx="2" stroke="#2DD4FF" strokeWidth="1.5" />
      <rect x="60" y="208" width="16" height="10" rx="2" stroke="#FF6A13" strokeWidth="1.5" />

      {/* Right connector housing */}
      <rect
        x="364"
        y="136"
        width="68"
        height="88"
        rx="6"
        stroke="#FF6A13"
        strokeWidth="1.5"
        fill="#121923"
        fillOpacity="0.6"
      />
      <circle cx="384" cy="160" r="5" stroke="#FF6A13" strokeWidth="1.5" />
      <circle cx="384" cy="180" r="5" stroke="#2DD4FF" strokeWidth="1.5" />
      <circle cx="384" cy="200" r="5" stroke="#FF6A13" strokeWidth="1.5" />

      {/* Cable splines */}
      <path
        d="M116 147 C185 147, 210 160, 240 175 C270 190, 300 160, 364 160"
        stroke="#FF6A13"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M116 169 C175 169, 200 178, 240 178 C280 178, 310 180, 364 180"
        stroke="#2DD4FF"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M116 191 C175 191, 205 182, 240 182 C275 182, 310 180, 364 180"
        stroke="#94A3B8"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M116 213 C185 213, 210 186, 240 186 C270 186, 300 200, 364 200"
        stroke="#FF6A13"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Harness bundle sleeve */}
      <rect
        x="212"
        y="168"
        width="56"
        height="24"
        rx="4"
        fill="#0B0F14"
        stroke="#2A3A4F"
        strokeWidth="1.5"
      />

      {/* Glowing barcode scan line */}
      <line
        x1="240"
        y1="72"
        x2="240"
        y2="288"
        stroke="#2DD4FF"
        strokeWidth="1.5"
        strokeDasharray="6 3"
      />
      <text
        x="240"
        y="56"
        textAnchor="middle"
        fill="#2DD4FF"
        fontSize="10"
        fontFamily="monospace"
      >
        TRACEABILITY SCAN · 100%
      </text>
    </svg>
  );
}
