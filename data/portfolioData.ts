export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  category: "iiot-ai" | "fullstack" | "spatial-ui" | "core";
  description: string;
  tags: string[];
  metrics?: string;
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  type: "Apprenticeship" | "Internship" | "Leadership" | "Education";
  highlights: string[];
  skills: string[];
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export const PERSONAL_INFO = {
  name: "Manish Anuragi",
  title: "Industrial IoT (IIoT), MES & Full-Stack Web Development Engineer",
  location: "Pune, Maharashtra, India",
  email: "anuragimanish5@gmail.com",
  phone: "+91-7000970226",
  github: "https://github.com/man58ish",
  linkedin: "https://linkedin.com/in/manish-anuragi-663572236",
  status: "Available for High-Impact Engineering Roles",
  summary:
    "CSE Graduate & NATS Apprentice at Verroc Engineering Plant 3. Bridging shopfloor hardware, industrial automation, and real-time modern web platforms."
};

export const PORTFOLIO_PROJECTS: ProjectItem[] = [
  {
    id: "aegis-sensor-ai",
    title: "Aegis Sensor AI",
    tagline: "Industrial sensor intelligence & anomaly prediction",
    category: "iiot-ai",
    description:
      "Real-time sensor telemetry analytics engine that identifies operational anomalies and triggers sub-second automated breach alerts.",
    tags: ["Next.js", "AI Analytics", "WebSockets", "Tailwind CSS"],
    metrics: "Sub-second anomaly alert triggers",
    liveUrl: "https://aegis-sensor-ai-seven.vercel.app/",
    githubUrl: "https://github.com/man58ish",
    featured: true
  },
  {
    id: "nexus-spatial",
    title: "Nexus Spatial",
    tagline: "Interactive 3D spatial node visualization engine",
    category: "spatial-ui",
    description:
      "High-performance WebGL and Three.js spatial graph visualization displaying connected data nodes in dynamic 3D space.",
    tags: ["Next.js", "Three.js", "WebGL", "Framer Motion"],
    metrics: "60 FPS dynamic 3D rendering",
    liveUrl: "https://nexus-spatial-tau.vercel.app/",
    githubUrl: "https://github.com/man58ish",
    featured: true
  },
  {
    id: "aether-os",
    title: "Aether OS",
    tagline: "Browser-based virtual operating system",
    category: "spatial-ui",
    description:
      "A complete desktop environment simulation in the browser featuring interactive window management, terminal emulation, and multi-tasking.",
    tags: ["React", "TypeScript", "State Management", "Tailwind CSS"],
    metrics: "Fluid window management & multitasking",
    liveUrl: "https://aether-os-bay.vercel.app/",
    githubUrl: "https://github.com/man58ish",
    featured: true
  },
  {
    id: "iiot-plant-dashboard",
    title: "Real-Time IIoT Plant Monitoring",
    tagline: "Plant IoT gateway telemetry & downtime alerts",
    category: "iiot-ai",
    description:
      "Responsive full-stack dashboard streaming real-time sensor feeds from plant IoT gateways with visual downtime indicators.",
    tags: ["HTML5", "JavaScript", "WebSockets", "REST APIs", "MQTT"],
    metrics: "Low-latency live telemetry stream",
    liveUrl: "https://iiot-portfolio.vercel.app/",
    githubUrl: "https://github.com/man58ish",
    featured: true
  },
  {
    id: "spi-aoi-automation",
    title: "Automated SPI/AOI Inspection Tool",
    tagline: "Shopfloor Python file purging & MES synchronization",
    category: "iiot-ai",
    description:
      "Background file management automation that detects MES cycle completions and auto-purges redundant inspection files.",
    tags: ["Python", "OS Automation", "VMES Integration", "Shopfloor"],
    metrics: "100% manual file maintenance eliminated",
    githubUrl: "https://github.com/man58ish",
    featured: true
  },
  {
    id: "mes-logger",
    title: "MES Production Data Logger",
    tagline: "Automated KPI generator & digital manufacturing log",
    category: "iiot-ai",
    description:
      "Custom web-based reporting suite capturing shift production records and automating machine performance KPI generation.",
    tags: ["Angular", "REST APIs", "Node.js", "Traceability"],
    metrics: "35% faster log processing",
    githubUrl: "https://github.com/man58ish",
    featured: true
  },
  {
    id: "a11y-financial-dashboard",
    title: "A11y Financial Dashboard",
    tagline: "WCAG AA/AAA compliant accessible financial analytics",
    category: "fullstack",
    description:
      "Accessible fintech platform engineered with high-contrast data visualization, keyboard navigation, and full screen-reader compliance.",
    tags: ["JavaScript", "Chart.js", "WCAG 2.1 AA", "CSS3"],
    metrics: "100% Accessibility audit score",
    liveUrl: "https://man58ish.github.io/A11y_Financial_Dashboard/",
    githubUrl: "https://github.com/man58ish/A11y_Financial_Dashboard",
    featured: false
  },
  {
    id: "artistly",
    title: "Artistly Platform",
    tagline: "High-availability creative showcase platform",
    category: "fullstack",
    description:
      "Dynamic creative showcase platform with modular client-side routing, image optimization, and global Edge hosting.",
    tags: ["React.js", "Dynamic Routing", "Tailwind CSS", "Vercel"],
    liveUrl: "https://artistly-com-kappa.vercel.app/",
    githubUrl: "https://github.com/man58ish",
    featured: false
  },
  {
    id: "food-ordering",
    title: "Online Food Ordering System",
    tagline: "Full-stack e-commerce ordering platform",
    category: "fullstack",
    description:
      "Full-stack food ordering application with real-time cart persistence, RESTful checkout APIs, and responsive layout.",
    tags: ["React.js", "Node.js", "Express.js", "MongoDB"],
    liveUrl: "https://online-food-ordering-project.netlify.app/",
    githubUrl: "https://github.com/man58ish",
    featured: false
  },
  {
    id: "intercom-panel",
    title: "Intercom Admin Panel",
    tagline: "Modular admin dashboard with customizable widgets",
    category: "fullstack",
    description:
      "Modular management dashboard featuring customizable widget architecture, filterable datasets, and responsive layout.",
    tags: ["React.js", "Modular UI", "REST APIs", "Netlify"],
    liveUrl: "https://delicate-nasturtium-1e30c8.netlify.app/",
    githubUrl: "https://github.com/man58ish",
    featured: false
  },
  {
    id: "agency-landing",
    title: "Agency Landing Page",
    tagline: "Modern high-conversion marketing interface",
    category: "spatial-ui",
    description:
      "Modern digital agency landing page featuring smooth scrolling, responsive CSS grid systems, and glassmorphic UI elements.",
    tags: ["HTML5", "CSS3", "JavaScript", "GitHub Pages"],
    liveUrl: "https://man58ish.github.io/agency-landing-page/",
    githubUrl: "https://github.com/man58ish/agency-landing-page",
    featured: false
  },
  {
    id: "business-landing",
    title: "Modern Business Landing Page",
    tagline: "Lightweight and responsive business showcase",
    category: "spatial-ui",
    description:
      "Clean corporate web layout structured for fast load times, cross-browser compatibility, and search visibility.",
    tags: ["HTML5", "CSS3", "Responsive UI", "GitHub Pages"],
    liveUrl: "https://man58ish.github.io/Landing-page/",
    githubUrl: "https://github.com/man58ish/Landing-page",
    featured: false
  },
  {
    id: "scientific-calci",
    title: "Scientific Calculator Suite",
    tagline: "Algorithmic computation engine & parser",
    category: "core",
    description:
      "Core mathematical evaluation tool written in C++ demonstrating expression parsing, stack data structures, and algorithmic execution.",
    tags: ["C++", "Data Structures", "Algorithms", "Parser"],
    githubUrl: "https://github.com/man58ish/Scientific-calci2022",
    featured: false
  }
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "verroc",
    company: "Verroc Engineering Plant 3",
    role: "IoT & Automation Apprentice (NATS)",
    period: "March 2026 – Present",
    location: "Pune, Maharashtra",
    type: "Apprenticeship",
    highlights: [
      "Engineered automated Python background scripts for SPI and AOI inspection machines to auto-purge local files 30s post-MES cycle.",
      "Created Microsoft Power Automate workflows for BAL software flashing pipelines across production lines.",
      "Configured network bridging via Traceability PCs to synchronize inspection files and barcodes with VMES.",
      "Diagnosed PDA disconnections, WebSocket drops, and Raspberry Pi communication failures via systematic root-cause analysis."
    ],
    skills: ["Python", "VMES", "Industrial IoT", "Power Automate", "Network Bridging", "WebSockets"]
  },
  {
    id: "nullclass",
    company: "NullClass",
    role: "Web Development Intern",
    period: "Jan 2025 – Apr 2025",
    location: "Remote",
    type: "Internship",
    highlights: [
      "Developed scalable web application modules using modern JavaScript and React.",
      "Integrated frontend interfaces with RESTful APIs, ensuring high responsiveness."
    ],
    skills: ["React.js", "REST APIs", "JavaScript", "Responsive UI"]
  },
  {
    id: "learnasyougo",
    company: "LearnAsYouGo / ServOn Solution LLP",
    role: "Subject Matter Expert (SME)",
    period: "2024",
    location: "Remote",
    type: "Internship",
    highlights: [
      "Resolved 4,000+ complex technical queries in Computer Science, Data Structures, and Algorithms.",
      "Authored high-accuracy step-by-step problem solutions and technical documentation."
    ],
    skills: ["Data Structures", "Algorithms", "C++", "Technical Writing"]
  },
  {
    id: "mass-tech",
    company: "MASS Technologies",
    role: "Web Technologies Intern",
    period: "Jun 2022 – Jul 2022",
    location: "Pune, Maharashtra",
    type: "Internship",
    highlights: [
      "Completed vocational training in modern frontend engineering with Angular.",
      "Engineered reusable components and connected client modules to backend REST endpoints."
    ],
    skills: ["Angular", "TypeScript", "REST APIs", "Frontend Architecture"]
  },
  {
    id: "jec",
    company: "Jabalpur Engineering College (JEC)",
    role: "B.Tech in CSE & Campus Ambassador (ELC)",
    period: "2021 – 2025",
    location: "Jabalpur, MP",
    type: "Education",
    highlights: [
      "Graduated with B.Tech in Computer Science & Engineering.",
      "Secured Rank 1 for JEC at the regional level through student coordination and outreach campaigns."
    ],
    skills: ["Computer Science", "System Design", "Leadership", "Team Coordination"]
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "IIoT & Smart Factory",
    skills: ["MQTT", "Modbus", "OPC UA", "VMES Architecture", "Raspberry Pi", "Hardware Interfacing", "Shopfloor Digitalization"]
  },
  {
    title: "Web & Frontend",
    skills: ["Next.js", "React.js", "TypeScript", "JavaScript (ES6+)", "Angular", "Tailwind CSS", "HTML5/CSS3"]
  },
  {
    title: "Backend & Systems",
    skills: ["Node.js", "Express.js", "Python Automation", "REST APIs", "WebSockets", "MongoDB", "C/C++"]
  },
  {
    title: "Tools & DevOps",
    skills: ["Git / GitHub", "VS Code", "Vercel", "Power Automate", "Postman", "DevTools Debugging", "Linux / Windows"]
  }
];