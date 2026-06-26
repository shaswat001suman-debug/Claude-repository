export const EXHIBITOR_CATEGORIES = [
  {
    id: "battery-cells",
    label: "Battery Cell Manufacturers",
    description: "Li-ion, LFP, NMC, solid-state, cylindrical, pouch, and prismatic cell producers",
    icon: "Battery",
  },
  {
    id: "battery-packs",
    label: "Battery Pack Integrators",
    description: "EV packs, industrial packs, modular packs, and BMS-integrated solutions",
    icon: "Layers",
  },
  {
    id: "bms",
    label: "Battery Management Systems",
    description: "Hardware and software providers, monitoring and diagnostic systems",
    icon: "Cpu",
  },
  {
    id: "materials",
    label: "Battery Materials & Components",
    description: "Electrodes, separators, electrolytes, anode and cathode materials",
    icon: "FlaskConical",
  },
  {
    id: "ess",
    label: "Energy Storage Solutions",
    description: "Grid storage, microgrids, hybrid renewable storage, stationary ESS",
    icon: "Zap",
  },
  {
    id: "recycling",
    label: "Battery Recycling & Second-Life",
    description: "Recycling plants, refurbishment, second-life battery applications, material recovery",
    icon: "RefreshCw",
  },
  {
    id: "charging",
    label: "Charging & Power Electronics",
    description: "EV chargers, inverters, converters, controllers, and power management systems",
    icon: "Plug",
  },
  {
    id: "testing",
    label: "Testing & Certification Labs",
    description: "Battery testing, safety, compliance, and standardization laboratories",
    icon: "ShieldCheck",
  },
  {
    id: "thermal",
    label: "Thermal Management",
    description: "Cooling systems, thermal interface materials, and battery thermal solutions",
    icon: "Thermometer",
  },
  {
    id: "equipment",
    label: "Battery Manufacturing Equipment",
    description: "Electrode coating, cell assembly, formation, and quality control equipment",
    icon: "Settings",
  },
  {
    id: "software",
    label: "Software, AI & Diagnostics",
    description: "Battery analytics, AI-driven monitoring, predictive maintenance, and automation",
    icon: "BarChart3",
  },
  {
    id: "rd",
    label: "R&D Institutes & Universities",
    description: "Research labs, innovation centers, and technology incubation hubs",
    icon: "BookOpen",
  },
  {
    id: "startups",
    label: "Startups & Innovators",
    description: "Battery technology startups, AI for batteries, solid-state solutions, and cleantech ventures",
    icon: "Rocket",
  },
  {
    id: "consultancy",
    label: "Consultancy & Advisory Firms",
    description: "Market research, policy advisory, and financial advisory for battery projects",
    icon: "Briefcase",
  },
  {
    id: "media",
    label: "Industry Media & Associations",
    description: "Battery trade publications, industry associations, and EV advocacy organizations",
    icon: "Globe",
  },
] as const;

export const STALL_SIZES = [
  "9 sqm",
  "18 sqm",
  "27 sqm",
  "36 sqm",
  "Raw Space (Custom)",
  "Not sure yet",
] as const;

export const PRODUCT_CATEGORIES = [
  "Battery Cells",
  "Battery Packs",
  "Battery Management Systems (BMS)",
  "Battery Materials & Components",
  "Energy Storage Systems",
  "Battery Recycling & Second-Life",
  "Charging Technology",
  "Power Electronics",
  "Testing & Certification",
  "Manufacturing Equipment",
  "Thermal Management",
  "Software / AI / Diagnostics",
  "Startup / Innovation",
  "Other",
] as const;
