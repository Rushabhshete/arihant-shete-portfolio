// /data/content.ts
// Single source of truth for all portfolio copy and numbers.
// Rule: never invent data. Gaps use PLACEHOLDER so the UI can render a marked "add metric" state.

export const PLACEHOLDER = "[ADD METRIC]" as const;

export type Metric = {
  id: string;
  label: string;
  value: number | null;
  prefix?: string;
  suffix?: string;
  from?: number;
  display: string;
  note?: string;
};

export type Role = {
  id: string;
  chapter: number;
  chapterTitle: string;
  hook: string;
  title: string;
  company: string;
  location: string;
  start: string;
  end: string | null;
  scene: "vmc" | "assembly-line" | "factory-network";
  highlights: { text: string; metricId?: string }[];
};

export type SkillGroup = {
  id: string;
  name: string;
  icon: string;
  chapters: number[];
  skills: string[];
};

export type Award = { id: string; title: string; year?: string; detail: string };
export type Education = {
  degree: string;
  field: string;
  institution: string;
  start: number;
  end: number;
  note?: string;
};
export type Certification = {
  name: string;
  issuer: string;
  date: string;
  verifyUrl?: string;
};


export const person = {
  name: "Arihant Sanjay Shete",
  shortName: "Arihant Shete",
  designation: "Senior Manufacturing & NPD Engineer",
  tagline: "Industrial Engineering | CAPEX | Lean Six Sigma Black Belt",
  location: "Pune, Maharashtra, India",
  email: "arihantshete58@gmail.com",
  linkedin: PLACEHOLDER,
  photo: PLACEHOLDER,
  resumePdf: "/Arihant_Shete_Resume.pdf",
  storyTitle: "From the Shop Floor to the 13-Plant Network",
  summary:
    "Manufacturing and New Product Development engineer with about 6 years in manufacturing, 4.5+ of them in Tier-1 automotive (wire harness and connectors), plus an MBA in Operations Management. Focus areas: plant layout design, CAPEX planning and optimization, machine utilization, line balancing and capacity planning.",
  languages: ["English", "Hindi", "Marathi", "Kannada"],
} as const;

export const metrics = [
  { id: "capex-saved", label: "CAPEX saved via asset reuse", value: 35, prefix: "INR ", suffix: " Million", display: "INR 35 Million (3.5 crore)" },
  { id: "plants", label: "Plants in network", value: 13, display: "13" },
  { id: "machines", label: "Cutting machines", value: 319, display: "319" },
  { id: "utilization", label: "Cutting machine utilization", value: 80, from: 72, suffix: "%", display: "72% to 80%", note: "Target of 80% achieved" },
  { id: "traceability", label: "Traceability on ultrasonic line", value: 100, suffix: "%", display: "100%" },
  { id: "cycle-time-te", label: "Cycle time reduction (TE)", value: 12, suffix: "%", display: "12%" },
  { id: "blade-localization", label: "Blade localization savings (per year)", value: 1000000, prefix: "INR ", display: "INR 10,00,000 (10 lakh)" },
  { id: "coolant-savings", label: "Through-coolant savings (per year)", value: 200000, prefix: "INR ", display: "INR 2,00,000 (2 lakh)" },
  { id: "floor-area", label: "Floor area saved", value: 650, suffix: " sq m", display: "650 sq m", note: "Cost value: " + PLACEHOLDER },
  { id: "ultrasonic-cycle", label: "Ultrasonic cycle time improvement", value: null, display: PLACEHOLDER },
];

export const heroMetricIds = ["capex-saved", "plants", "machines", "traceability"] as const;


export const roles = [
  {
    id: "shree-ram",
    chapter: 1,
    chapterTitle: "Where it began",
    hook: "Precision is learned one micron at a time.",
    title: "Production Engineer",
    company: "Shree Ram Foundry & Machine Shop",
    location: "Kolhapur, India",
    start: "2021-01",
    end: "2022-04",
    scene: "vmc",
    highlights: [
      { text: "Managed shop floor operations, machine setting and manpower for high-precision VMC and HMC machining centers." },
      { text: "Selected cutting tools from engineering drawings and validated custom jigs, fixtures and production tooling for machining repeatability." },
      { text: "Analyzed CMM inspection reports and made dimensional corrections directly on CNC/VMC controls, systematically reducing component rejections." },
      { text: "Installed specialized through-coolant systems, extending tool life and cutting rejection rates.", metricId: "coolant-savings" },
    ],
  },
  {
    id: "te-connectivity",
    chapter: 2,
    chapterTitle: "Scaling the line",
    hook: "A faster line is a balanced line.",
    title: "Manufacturing Engineer",
    company: "TE Connectivity India Pvt. Ltd.",
    location: "Pune, India",
    start: "2022-04",
    end: "2025-06",
    scene: "assembly-line",
    highlights: [
      { text: "Drove Lean Manufacturing (Kaizen, 5S) across high-volume lines, improving layout efficiency and reducing cycle times by 12%.", metricId: "cycle-time-te" },
      { text: "Led new line setup and installation: machine installation, commissioning and production ramp-up; built capacity planning matrices to align output with demand forecasts." },
      { text: "Monitored equipment performance through MTTR, MTBF and OEE to track downtime and improve reliability and availability." },
      { text: "Drove low-cost localization of auto cutting machine blades, saving INR 10,00,000 per year.", metricId: "blade-localization" },
      { text: "Prepared machine RFQs and evaluated supplier quotations to support machine selection and procurement." },
      { text: "Executed time-and-motion studies and line balancing against Takt time to remove bottlenecks and maximize pieces-per-hour." },
      { text: "Implemented Poka-Yoke error-proofing and supported TS India and ISO quality audits (confirm wording: IATF 16949 / ISO/TS?) to sustain first-pass yield." },
      { text: "Partnered with the tool room and vendors on jigs, fixtures and tooling validation for new line commissioning and stability." },
      { text: "Saved 650 sq m of floor area during plant layout re-engineering (Star of the Quarter, 2023).", metricId: "floor-area" },
    ],
  },
  {
    id: "yazaki",
    chapter: 3,
    chapterTitle: "Orchestrating the network",
    hook: "Capital is best spent on what you already own.",
    title: "Senior Manufacturing / New Product Development Engineer",
    company: "Yazaki India Pvt. Ltd.",
    location: "Pune, India",
    start: "2025-06",
    end: null,
    scene: "factory-network",
    highlights: [
      { text: "Led CAPEX planning and execution for NPD/NPI projects: cost sheets, equipment and space calculations, vendor evaluation and commissioning." },
      { text: "Saved INR 35 Million by redeploying existing machines and assets to new projects instead of buying new equipment.", metricId: "capex-saved" },
      { text: "Raised cutting machine utilization from 72% to 80% (target: 80%) across 13 plants and 319 machines by shifting machines between plants based on load and shift pattern.", metricId: "utilization" },
      { text: "Kaizen on the ultrasonic machine: scan-triggered, harness-based program selection with guided LED navigation and automatic barcode generation (date and time stamp); eliminated wrong wire selection and manual search errors; 100% traceability.", metricId: "traceability" },
      { text: "Designed macro/micro plant layouts and assembly line flows for space utilization, material handling, safety and manpower allocation." },
      { text: "Performed time-and-motion studies, bottleneck elimination and line balancing against Takt time." },
      { text: "Prepared machine RFQs, evaluated technical quotations, coordinated with SCM for PR/PO release and validated external supplier tooling and machinery." },
      { text: "Authored and maintained PFD, Control Plans and PFMEAs; integrated DFM/DFA practices with engineering teams for NPI transitions." },
    ],
  },
];

export const rfqFlow = [
  "RFQ preparation",
  "Technical quote evaluation",
  "PR/PO release with SCM",
  "Supplier tooling and machine validation",
  "Installation and commissioning",
  "Production ramp-up",
] as const;


export const skillGroups = [
  {
    id: "ie-capex",
    name: "Industrial Engineering & CAPEX",
    icon: "factory",
    chapters: [2, 3],
    skills: ["Plant Macro/Micro Layout Design", "CAPEX Budgeting", "CAPEX Optimization", "Asset Reuse", "Cost Avoidance", "Procurement (RFQ, PR/PO)", "Line Balancing", "Takt Time Analysis", "Bottleneck Analysis", "Capacity Planning", "OEE", "MTTR", "MTBF", "Machine Utilization", "Low-Cost Localization", "Machine RFQ Preparation", "Time and Motion Study"],
  },
  {
    id: "lean",
    name: "Lean & Continuous Improvement",
    icon: "workflow",
    chapters: [2, 3],
    skills: ["Lean Six Sigma", "Kaizen", "5S", "Value Stream Mapping (VSM)", "Waste Elimination (Muda)", "Poka-Yoke", "Cycle Time Reduction", "Cost Reduction (COGS)", "DFM/DFA"],
  },
  {
    id: "automation",
    name: "Automation & Traceability",
    icon: "scan-barcode",
    chapters: [3],
    skills: ["Process Automation", "Barcode/Scanning Systems", "100% Traceability", "Guided LED Navigation", "Ultrasonic Welding", "Wire Harness Manufacturing"],
  },
  {
    id: "machining",
    name: "Machining & Tooling",
    icon: "cog",
    chapters: [1, 2],
    skills: ["VMC/HMC Precision Machining", "Tooling Selection and Validation", "Jigs and Fixtures Design Review", "Tool Room and Vendor Management", "CMM Metrology"],
  },
  {
    id: "quality",
    name: "Quality, Risk & EHS",
    icon: "shield-check",
    chapters: [2, 3],
    skills: ["APQP", "PFMEA", "Control Plans", "Process Flow Diagrams (PFD)", "Root Cause Analysis (RCA)", "LOTO", "ISO/TS Audit Compliance"],
  },
  {
    id: "tools",
    name: "Software & Tools",
    icon: "wrench",
    chapters: [1, 2, 3],
    skills: ["SAP HANA", "APIS FMEA", "GD&T Principles", "Advanced Excel", "MS PowerPoint", "MS Word", "Minitab"],
  },
];

export const awards = [
  { id: "star-quarter", title: "Star of the Quarter", year: "2023", detail: "Saved 650 sq m of floor area during plant layout re-engineering." },
  { id: "goldstar", title: "Goldstar Value Stream of the Year", detail: "Reduced manufacturing waste (Muda) and exceeded cross-functional KPIs." },
  { id: "plant-leadership", title: "Recognized by Plant Leadership", detail: "Developed mathematical optimization models aligning production line speeds to Takt Time." },
];

export const education = [
  { degree: "Master of Business Administration (MBA)", field: "Operations Management", institution: "DPU, Pune", start: 2023, end: 2025, note: "Completed alongside full-time work" },
  { degree: "Bachelor of Technology (B.Tech)", field: "Mechanical Engineering", institution: "Dr. Babasaheb Ambedkar Technological University (DBATU), Lonere", start: 2017, end: 2021 },
];

export const certifications = [
  { name: "Lean Six Sigma Black Belt", issuer: "T\u00dcV S\u00dcD South Asia Pvt. Ltd.", date: "2026-11-24" },
  { name: "Lean Six Sigma Green Belt", issuer: "T\u00dcV S\u00dcD South Asia Pvt. Ltd.", date: "2026-09-24" },
  { name: "Six Sigma White Belt", issuer: "Council for Six Sigma Certification", date: "2026-03-14" },
];

export const impactDashboardIds = [
  "capex-saved", "blade-localization", "coolant-savings", "floor-area",
  "cycle-time-te", "utilization", "plants", "machines", "traceability",
] as const;


export const nav = [
  { id: "hero", label: "Engineer" },
  { id: "chapter-1", label: "Where it began" },
  { id: "chapter-2", label: "Scaling the line" },
  { id: "chapter-3", label: "The network" },
  { id: "capabilities", label: "Capabilities" },
  { id: "recognition", label: "Recognition" },
  { id: "impact", label: "Impact" },
  { id: "contact", label: "Contact" },
] as const;

export const seo = {
  title: "Arihant Shete | Senior Manufacturing & NPD Engineer",
  description: "Portfolio of Arihant Sanjay Shete: CAPEX optimization, plant layout, Lean Six Sigma Black Belt, Tier-1 automotive manufacturing.",
  url: PLACEHOLDER,
} as const;

