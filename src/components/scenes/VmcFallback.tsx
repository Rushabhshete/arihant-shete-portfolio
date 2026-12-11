export function VmcFallback() {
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

      {/* VMC Spindle Head */}
      <rect
        x="185"
        y="46"
        width="74"
        height="68"
        rx="6"
        stroke="#2DD4FF"
        strokeWidth="1.5"
        fill="#121923"
        fillOpacity="0.7"
      />
      <rect
        x="210"
        y="114"
        width="24"
        height="32"
        rx="2"
        stroke="#94A3B8"
        strokeWidth="1.5"
      />
      {/* Cutting Tool */}
      <path
        d="M217 146 L227 146 L224 190 L220 190 Z"
        stroke="#FF6A13"
        strokeWidth="1.5"
        fill="#FF6A13"
        fillOpacity="0.2"
      />

      {/* Toolpath dashed arc */}
      <path
        d="M150 190 H300"
        stroke="#FF6A13"
        strokeWidth="1.5"
        strokeDasharray="5 4"
      />

      {/* CMM Probe */}
      <path
        d="M326 60 V158"
        stroke="#2DD4FF"
        strokeWidth="1.5"
      />
      <circle
        cx="326"
        cy="166"
        r="6"
        stroke="#2DD4FF"
        strokeWidth="1.5"
        fill="#2DD4FF"
        fillOpacity="0.25"
      />
      <circle
        cx="326"
        cy="192"
        r="12"
        stroke="#2DD4FF"
        strokeOpacity="0.4"
        strokeWidth="1.5"
        strokeDasharray="3 3"
      />

      {/* Machined Workpiece */}
      <rect
        x="130"
        y="192"
        width="220"
        height="56"
        rx="4"
        stroke="#94A3B8"
        strokeWidth="1.5"
        fill="#121923"
        fillOpacity="0.8"
      />
      <rect
        x="164"
        y="192"
        width="104"
        height="18"
        stroke="#FF6A13"
        strokeWidth="1.5"
      />

      {/* VMC Worktable */}
      <rect
        x="90"
        y="248"
        width="300"
        height="34"
        rx="4"
        stroke="#2A3A4F"
        strokeWidth="1.5"
        fill="#0B0F14"
      />

      {/* Labels */}
      <text
        x="120"
        y="42"
        fill="#FF6A13"
        fontSize="10"
        fontFamily="monospace"
      >
        VMC SPINDLE + TOOLPATH
      </text>
      <text
        x="326"
        y="48"
        textAnchor="middle"
        fill="#2DD4FF"
        fontSize="10"
        fontFamily="monospace"
      >
        CMM PROBE
      </text>
    </svg>
  );
}
