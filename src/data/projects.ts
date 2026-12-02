export type CategoryId = "web" | "automation" | "mobile";

export interface Category {
  id: CategoryId;
  label: string;
  short: string;
}

export interface Project {
  slug: string;
  title: string;
  category: CategoryId;
  summary: string;
  overview: string;
  role: string;
  technologies: string[];
  features: string[];
  images: [string, ...string[]];
  /** When the project started, as "YYYY-MM" or just "YYYY". */
  started?: string;
  liveUrl?: string;
  codeUrl?: string;
}

/** "2026-11" → "Nov 2026" ("November 2026" with month: "long"); "2018" → "2018". */
export function formatStarted(started: string, month: "short" | "long" = "short") {
  const [year, mon] = started.split("-").map(Number);
  if (!mon) return String(year);
  return new Date(year!, mon - 1).toLocaleDateString("en-US", { month, year: "numeric" });
}

export interface SkillGroup {
  group: string;
  items: string[];
}

export const CATEGORIES: readonly Category[] = [
  { id: "web", label: "Web", short: "Web" },
  { id: "automation", label: "Industrial automation", short: "Automation" },
  { id: "mobile", label: "Mobile apps", short: "Mobile" },
];

const img = (name: string) => `/projects/${name}.webp`;

export const projects: readonly Project[] = [
  {
    slug: "bioprocess-designer",
    title: "Bioprocess Designer",
    category: "web",
    started: "2026-11",
    summary: "Process flow diagrams, mass balances and costing for fermentation processes.",
    overview:
      "A web app for designing bioprocesses. You drag raw materials, unit operations and product streams onto a flowsheet, and the solver closes the mass balance, including recycle loops. Fermentation can be modeled by titer, specific yield or mass stoichiometry. From the flowsheet it sizes equipment, lays out utilities, schedules multi-batch campaigns to find the bottleneck, and adds up raw materials, utilities, labor, disposal and packaging into a cost per kilogram. You can save a base case, try process changes as separate cases and compare them side by side.",
    role: "I designed and built this app on my own.",
    technologies: ["TypeScript", "React", "Next.js", "React Flow", "Zustand", "Convex", "Clerk", "Docker", "MCP"],
    features: [
      "Drag-and-drop process flow diagrams",
      "Mass balance solver with recycle loops",
      "Fermentation by titer, yield or stoichiometry",
      "Equipment sizing in design and rating modes",
      "Utility systems: water, steam, air, cooling and CIP",
      "Equipment occupancy and campaign scheduling",
      "Cost of goods per kilogram",
      "Side-by-side what-if cases",
      "Custom blocks with your own equations",
      "Edits proposed by an AI assistant, reviewed before they apply",
    ],
    liveUrl: "https://bioprocess.chemecalculations.com",
    images: [
      img("bioprocess-flowsheet"),
      img("bioprocess-fermentation"),
      img("bioprocess-equipment"),
      img("bioprocess-utilities"),
      img("bioprocess-schedule"),
      img("bioprocess-costs"),
      img("bioprocess-cases"),
      img("bioprocess-custom-block"),
    ],
  },
  {
    slug: "cheme-calculations",
    title: "ChemE Calculations",
    category: "web",
    started: "2022-10",
    summary: "Calculators for chemical, process and plant engineers.",
    overview:
      "A collection of more than 20 calculators for the problems process engineers solve every week: pressure drop, friction factors and valve sizing, tank volumes with dished or conical heads, agitation scale-up, off-gas respiration, Monod growth kinetics and sterilization log reduction. Inputs and results work in the units you choose, calculators show their governing equations, and charts and diagrams update as you type. It grew out of my earlier Engineering Toolbox.",
    role: "I designed, built and host this site on my own.",
    technologies: ["TypeScript", "React", "Next.js", "Tailwind CSS", "Chart.js", "Three.js", "LaTeX"],
    features: [
      "Fluid flow: pressure drop, Reynolds number, friction factor and valve sizing",
      "Vessel volumes with dished, conical or flat heads",
      "Agitation scale-up and impeller tip speed",
      "OUR, CER and RQ from off-gas analysis",
      "Fed-batch growth simulation",
      "4–20 mA scaling and unit conversion",
      "Selectable units on inputs and results",
      "Calculator search",
      "Shareable links to any calculation",
    ],
    codeUrl: "https://github.com/mama4294/ChemECalcs",
    liveUrl: "https://chemecalculations.com",
    images: [
      img("chemecalcs-home"),
      img("chemecalcs-pressure-drop"),
      img("chemecalcs-tank"),
      img("chemecalcs-scaleup"),
      img("chemecalcs-biokinetics"),
    ],
  },
  {
    slug: "batch-scheduler",
    title: "Batch Scheduler",
    category: "web",
    started: "2022-02",
    summary: "A tool for visualizing complex batch processes.",
    overview:
      "Loosely based on ISA-88 batch control terminology. You add equipment on the equipment screen, then describe each procedural step as an operation and attach the resources it needs. The operations build a Gantt chart for each piece of equipment. Multiple batches combine into a campaign, the resource screen totals what the campaign needs, and a summary screen shows the bottleneck and equipment occupancy.",
    role: "I designed and built this tool on my own.",
    technologies: ["JavaScript", "React", "Next.js", "Netlify"],
    features: [
      "Equipment occupancy chart",
      "Gantt chart per piece of equipment",
      "Resource estimates",
      "Bottleneck calculation",
      "Multi-batch campaigns",
      "Save and open project files",
    ],
    codeUrl: "https://github.com/mama4294/process-app",
    liveUrl: "https://gorgeous-gelato-72b322.netlify.app",
    images: [
      img("processvis-equipment"),
      img("processvis-editequip"),
      img("processvis-editresource"),
      img("processvis-resources"),
      img("processvis-summary"),
      img("processvis-open"),
      img("processvis-confirmation"),
    ],
  },
  {
    slug: "engineering-toolbox",
    title: "Engineering Toolbox",
    category: "web",
    started: "2018-02",
    summary: "Calculators for everyday process engineering problems.",
    overview:
      "I moved the engineering calculations I used most from Excel into an online toolbox covering fluid dynamics, heat transfer and other common problems. I wrote it in plain HTML, CSS and JavaScript to sharpen my grasp of the fundamentals, with a small amount of jQuery to share the navigation bar across pages.",
    role: "I built and hosted this site on my own.",
    technologies: ["HTML", "CSS", "JavaScript", "jQuery"],
    features: [
      "Ten process engineering calculators",
      "Switchable unit systems",
      "Input validation",
      "Error handling",
      "Recursive solvers",
    ],
    codeUrl: "https://github.com/mama4294/Engineering-Toolbox",
    liveUrl: "https://lambent-chebakia-e828e4.netlify.app/",
    images: [
      img("toolbox-5"),
      img("toolbox-6"),
      img("toolbox-2"),
      img("toolbox-3"),
      img("toolbox-4"),
    ],
  },
  {
    slug: "fermenter-cleaning",
    title: "Automated Fermenter Cleaning",
    category: "automation",
    started: "2019",
    summary: "Clean-in-place sequences for 12 bioreactors in a GMP facility.",
    overview:
      "I automated cleaning for 12 bioreactors in a GMP fermentation plant, using structured text, function blocks and sequential function charts on an ABB AC 700F DCS. Once an operator selects a bioreactor, the program runs pre-rinse, caustic detergent, acid descaling and post-rinse cycles. It pulses individual valve seats so every surface gets cleaned, and an air push between cycles cuts waste. It replaced manual cleaning, made cleaning more efficient, and freed control room operators for more important work.",
    role: "I wrote the program and commissioned it with operators on the plant floor.",
    technologies: [
      "ABB AC 700F DCS",
      "ABB Freelance",
      "Function blocks",
      "Structured text",
      "Sequential function charts",
      "PID loops",
    ],
    features: [
      "Automatic cleaning of 12 bioreactors",
      "Pre-rinse, caustic, acid and post-rinse cycles",
      "Operator input validation",
      "Error handling",
      "Alarming",
      "Emergency stop",
    ],
    images: [img("cip-1"), img("cip-2")],
  },
  {
    slug: "centrifuge-integration",
    title: "Centrifuge Integration",
    category: "automation",
    started: "2019",
    summary: "Bringing a production centrifuge under control of the plant DCS.",
    overview:
      "A disc stack centrifuge continuously separates a feed slurry into liquid and solid streams. This $400k machine could only be run from the plant floor, so I integrated it with the plant's control system to let operators run it from the control room.",
    role: "I mapped every tag into the control system, designed the operator screens, and commissioned it with engineers and operators.",
    technologies: [
      "ABB AC 700F DCS",
      "ABB Freelance",
      "Function blocks",
      "PID loops",
      "High-performance HMI design",
      "Modbus",
    ],
    features: [
      "Modes: standby, process, CIP and shutdown",
      "Setpoints for feed rate, discharge time and back pressure",
      "Small or large discharge",
      "Flow path selection",
      "Turbidity monitoring",
      "Filter differential pressure monitoring",
      "Process trends",
      "Alarming and emergency stop",
    ],
    images: [
      img("centrifuge-1"),
      img("centrifuge-2"),
      img("centrifuge-3"),
      img("centrifuge-4"),
    ],
  },
  {
    slug: "continuous-sterilizer",
    title: "Continuous Sterilizer",
    category: "automation",
    started: "2019",
    summary: "Control for a UHT sterilizer, including resterilization without shutdown.",
    overview:
      "A UHT sterilizer heats a continuous stream of slurry to an ultra-high temperature to kill microorganisms, then cools it through heat exchangers. A single failure could cost thousands of dollars in contaminated batches, so the plant needed it to be very reliable. I automated the machine with a team of control engineers, then later added resterilization without shutdown, a fully automatic mode and operator usability improvements.",
    role: "I built the first version with a team during plant startup, then added features on my own over several years.",
    technologies: [
      "ABB AC 700F DCS",
      "ABB Freelance",
      "Function blocks",
      "Sequential function charts",
      "PID loops",
      "High-performance HMI design",
      "4–20 mA signals",
    ],
    features: [
      "Heating, sterilizing, cooling and filling stages",
      "Automatic divert on failure",
      "Resterilization without shutdown",
      "Temperature and pressure monitoring",
      "Gentle ramp-down to stop",
      "Process trends",
      "Alarming and emergency stop",
    ],
    images: [img("uht-1"), img("uht-2"), img("uht-3")],
  },
  {
    slug: "behavioral-based-safety",
    title: "Behavioral Based Safety",
    category: "mobile",
    started: "2020",
    summary: "Recording and analyzing plant safety observations.",
    overview:
      "Behavioral based safety programs steer plant workers toward safer habits through observation. I built a Power Apps app to log observations and potential risks, and a Power BI dashboard that reports the results back to the team. Observations from the app feed into operator bonuses.",
    role: "I built and deployed this app on my own.",
    technologies: ["Power Apps", "SharePoint", "Power BI"],
    features: [
      "Microsoft sign-in",
      "Observation logging",
      "Inputs that adapt to the selected risk",
      "Profile pictures",
      "Friendly dates",
      "History, search and sort",
    ],
    images: [img("bbs-1"), img("bbs-4"), img("bbs-3"), img("bbs-2"), img("bbs-5")],
  },
  {
    slug: "maintenance-checks",
    title: "Maintenance Checks",
    category: "mobile",
    started: "2020",
    summary: "Daily plant inspections for a maintenance team.",
    overview:
      "The maintenance team at a food and beverage plant walked the floor every morning looking for problems. This app gave them a simple way to log and track what they found.",
    role: "I built and deployed this app on my own.",
    technologies: ["Power Apps", "SharePoint", "Power BI"],
    features: [
      "Microsoft sign-in",
      "Issue logging",
      "Guidance on likely causes",
      "Profile pictures",
      "Friendly dates",
      "History, search and sort",
    ],
    images: [
      img("maint-check-1"),
      img("maint-check-2"),
      img("maint-check-3"),
      img("maint-check-4"),
    ],
  },
  {
    slug: "inventory-management",
    title: "Inventory Management",
    category: "mobile",
    started: "2020",
    summary: "Spare parts tracking for a manufacturing plant.",
    overview:
      "Critical spare parts kept running out because the plant had no way to track them. I built this app to manage inventory, including where each part lives and the failure history of the equipment it serves.",
    role: "I built and deployed this app on my own.",
    technologies: ["Power Apps", "SharePoint", "Power BI"],
    features: [
      "Check parts in and out",
      "New parts with generated part numbers",
      "Sort by number, equipment, location, make, vendor or category",
      "Critical part flags",
      "Low stock warnings",
      "Equipment history",
      "Purchase order requests",
    ],
    images: [
      img("inventory-2"),
      img("inventory-1"),
      img("inventory-3"),
      img("inventory-4"),
      img("inventory-5"),
      img("inventory-6"),
      img("inventory-7"),
      img("inventory-8"),
      img("inventory-9"),
      img("inventory-10"),
      img("inventory-11"),
    ],
  },
  {
    slug: "factory-commissioning",
    title: "Factory Commissioning",
    category: "mobile",
    started: "2018",
    summary: "Tracking equipment qualification during a plant startup.",
    overview:
      "During construction of a new plant, every piece of equipment has to be qualified: installed correctly, operating correctly and doing the right job. This app tracked that progress, and a Power BI dashboard reported it to plant management.",
    role: "I built and deployed this app on my own.",
    technologies: ["Power Apps", "SharePoint", "Power BI"],
    features: [
      "Microsoft sign-in",
      "Sort by equipment, P&ID or system",
      "Interlock tracking",
      "Punch list",
    ],
    images: [
      img("commissioning-2"),
      img("commissioning-1"),
      img("commissioning-3"),
      img("commissioning-4"),
      img("commissioning-5"),
    ],
  },
];

export const skills: readonly SkillGroup[] = [
  {
    group: "Process engineering",
    items: [
      "Process design",
      "Scale-up and tech transfer",
      "Precision and biomass fermentation",
      "Aseptic processing and UHT sterilization",
      "Centrifugation and filtration",
      "Evaporation and spray drying",
      "Mass balances and costing",
      "Commissioning and startup",
    ],
  },
  {
    group: "Industrial automation",
    items: [
      "PLC programming",
      "ABB Freelance DCS",
      "Structured text",
      "Ladder logic",
      "Function block diagrams",
      "Sequential function charts",
      "High-performance HMI design",
      "Modbus and 4–20 mA",
    ],
  },
  {
    group: "Software",
    items: [
      "TypeScript",
      "React",
      "Next.js",
      "HTML",
      "CSS",
      "Tailwind CSS",
      "Java",
      "Git and GitHub",
    ],
  },
  {
    group: "Operations",
    items: [
      "Plant operations",
      "Contract manufacturing (CDMO)",
      "GMP manufacturing",
      "Maintenance and supply chain",
      "Power Apps",
      "SharePoint",
      "Power BI",
    ],
  },
];

export const links = {
  github: "https://github.com/mama4294",
  linkedin: "https://www.linkedin.com/in/matthew-malone-303/",
} as const;
