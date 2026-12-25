// Single source of content for the site.
// Every string here comes from public/resume.pdf (Master Resume). If it isn't in the résumé, it isn't here.

export type LogoKey = string;

export const PROFILE = {
  name: "Gurleen Wahla",
  firstName: "Gurleen",
  initials: "GW",
  role: "Full Stack Developer",
  email: "gurleenwahla20@gmail.com",
  // Phone is in the résumé but left off the public site on purpose. Set these to show it in Contact.
  phone: "" as string,
  phoneHref: "" as string,
  location: "St John's, NL",
  resumeSummary:
    "Computer Science graduate (B.Sc. May 2026) with demonstrated expertise in full-stack development, data visualization, and AI-integrated systems. Proven ability to design and ship features end-to-end, from system architecture to production deployment. Experience spanning enterprise (ICI Innovations: reporting, automated testing, ASP.NET MVC), healthcare operations, and multiple portfolio projects across game development, geospatial visualization, and agentic AI. Bilingual (English/French). Comfortable rapidly iterating and delivering under constraints.",
  extraLine: "Major in Computer Science, minor in French, at Memorial University of Newfoundland.",
  github: "https://github.com/gurleen20kaur",
  githubLabel: "github.com/gurleen20kaur",
  linkedin: "https://linkedin.com/in/gurleenwahla",
  linkedinLabel: "linkedin.com/in/gurleenwahla",
  resume: "/resume.pdf",
  degree: "B.Sc. Computer Science",
  school: "Memorial University of Newfoundland",
  gradYear: "2026",
  gpa: "3.6/4.0",
  languages: "English / French",
  quote: "I like owning a feature end to end, from the architecture to production, and iterating fast when the constraints are tight.",
};

export const NAV = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "journey", label: "Journey" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
] as const;

export type Family = "Languages" | "Frontend" | "Backend" | "Data" | "DevOps" | "AI";

export type Skill = {
  name: string;
  symbol: string;
  family: Family;
  logo: LogoKey;
  usedIn: string[];
};

export const FAMILIES: Family[] = ["Languages", "Frontend", "Backend", "Data", "DevOps", "AI"];

export const FAMILY_LABEL: Record<Family, string> = {
  Languages: "Languages",
  Frontend: "Frontend",
  Backend: "Backend & APIs",
  Data: "Databases & Analytics",
  DevOps: "DevOps & Tools",
  AI: "AI & ML",
};

const ICI = "ICI Innovations";

export const SKILLS: Skill[] = [
  // Programming Languages
  { name: "Python", symbol: "Py", family: "Languages", logo: "python", usedIn: ["Geospatial Bird Distribution", `${ICI} (Selenium suite)`] },
  { name: "Java", symbol: "Ja", family: "Languages", logo: "java", usedIn: [] },
  { name: "JavaScript", symbol: "Js", family: "Languages", logo: "javascript", usedIn: [] },
  { name: "SQL", symbol: "Sq", family: "Languages", logo: "sql", usedIn: [ICI] },
  { name: "C#", symbol: "Cs", family: "Languages", logo: "csharp", usedIn: [ICI] },
  // Frameworks (frontend)
  { name: "Angular", symbol: "An", family: "Frontend", logo: "angular", usedIn: ["Student Planner"] },
  { name: "React", symbol: "Re", family: "Frontend", logo: "react", usedIn: ["AI French Conversation Tutor", "French Text Editor", "Condition-Aware Meal Planning"] },
  { name: "React Native", symbol: "Rn", family: "Frontend", logo: "react", usedIn: [] },
  { name: "Tailwind CSS", symbol: "Tw", family: "Frontend", logo: "tailwindcss", usedIn: [] },
  // Backend & APIs
  { name: "Node.js", symbol: "No", family: "Backend", logo: "nodejs", usedIn: ["Student Planner", "AI French Conversation Tutor", "French Text Editor"] },
  { name: "Express", symbol: "Ex", family: "Backend", logo: "express", usedIn: ["Student Planner", "AI French Conversation Tutor"] },
  { name: "Spring Boot", symbol: "Sb", family: "Backend", logo: "spring", usedIn: [] },
  { name: "ASP.NET MVC", symbol: "As", family: "Backend", logo: "dot-net", usedIn: [ICI] },
  { name: "RESTful APIs", symbol: "Ra", family: "Backend", logo: "api", usedIn: [] },
  // Databases & Analytics
  { name: "MySQL", symbol: "My", family: "Data", logo: "mysql", usedIn: [ICI] },
  { name: "PostgreSQL", symbol: "Pg", family: "Data", logo: "postgresql", usedIn: ["Student Planner", "Condition-Aware Meal Planning"] },
  { name: "MongoDB", symbol: "Mg", family: "Data", logo: "mongodb", usedIn: [] },
  { name: "GeoPandas", symbol: "Gp", family: "Data", logo: "geopandas", usedIn: ["Geospatial Bird Distribution"] },
  { name: "Pandas", symbol: "Pd", family: "Data", logo: "pandas", usedIn: ["Geospatial Bird Distribution"] },
  { name: "NumPy", symbol: "Np", family: "Data", logo: "numpy", usedIn: [] },
  // DevOps & Tools
  { name: "Git", symbol: "Gt", family: "DevOps", logo: "git", usedIn: [ICI] },
  { name: "GitHub", symbol: "Gh", family: "DevOps", logo: "github", usedIn: [] },
  { name: "Docker", symbol: "Dk", family: "DevOps", logo: "docker", usedIn: ["French Text Editor"] },
  { name: "CI/CD pipelines", symbol: "Ci", family: "DevOps", logo: "cicd", usedIn: [] },
  { name: "AWS", symbol: "Aw", family: "DevOps", logo: "amazonwebservices", usedIn: [] },
  { name: "Azure", symbol: "Az", family: "DevOps", logo: "azure", usedIn: [`${ICI} (Azure DevOps)`] },
  { name: "Selenium", symbol: "Se", family: "DevOps", logo: "selenium", usedIn: [`${ICI} (test automation)`] },
  // AI & ML
  { name: "OpenAI API", symbol: "Oa", family: "AI", logo: "ai", usedIn: ["AI French Conversation Tutor"] },
  { name: "Claude API", symbol: "Cl", family: "AI", logo: "claude", usedIn: ["Condition-Aware Meal Planning"] },
  { name: "WatsonX Orchestrate", symbol: "Wx", family: "AI", logo: "agents", usedIn: ["HealthBridge"] },
  { name: "Agentic systems", symbol: "Ag", family: "AI", logo: "agents", usedIn: ["HealthBridge"] },
  { name: "System prompt engineering", symbol: "Pe", family: "AI", logo: "prompt", usedIn: ["Condition-Aware Meal Planning"] },
];

export type Project = {
  id: string;
  index: string;
  title: string;
  kicker: string;
  description: string;
  features: string[];
  tech: { name: string; logo: LogoKey }[];
  github?: string;
  /** Deployed site, shown running in a small browser window. */
  live?: { url: string; hint?: string };
  /** A real artefact shown instead of the illustrative mini-UI. */
  media?: { src: string; full: string; alt: string; label: string; linkLabel: string };
  ui: "planner" | "chat" | "editor" | "maze" | "map" | "meals" | "agents";
};

export const PROJECTS: Project[] = [
  {
    id: "student-planner",
    index: "01",
    title: "Student Planner",
    kicker: "Personal project · Full stack",
    description:
      "Engineered a full-stack system with an Angular frontend, a Node.js and Express backend, and PostgreSQL with query-level access control enforcement.",
    features: [
      "Weekly and monthly calendar views (angular-calendar)",
      "Assignment due dates and class times on the calendar",
      "Syllabus PDF upload that auto-fills classes and due dates",
      "Routine templates and progress visualization",
    ],
    tech: [
      { name: "Angular", logo: "angular" },
      { name: "Node.js", logo: "nodejs" },
      { name: "Express", logo: "express" },
      { name: "PostgreSQL", logo: "postgresql" },
    ],
    ui: "planner",
    live: { url: "https://student-planner.gurleenwahla.com" },
  },
  {
    id: "french-tutor",
    index: "02",
    title: "AI French Conversation Tutor",
    kicker: "Personal project · AI",
    description:
      "A full-stack AI chat app that lets language learners practise conversational French without a human tutor, with real-time grammar correction.",
    features: [
      "Real-time grammar correction",
      "Conversation history across themed scenario sessions",
      "Difficulty adapts to demonstrated proficiency",
      "Inline contextual explanations alongside corrections",
    ],
    tech: [
      { name: "React (TypeScript)", logo: "react" },
      { name: "Node.js", logo: "nodejs" },
      { name: "Express", logo: "express" },
      { name: "OpenAI API", logo: "ai" },
    ],
    ui: "chat",
  },
  {
    id: "french-editor",
    index: "03",
    title: "French Text Editor",
    kicker: "Personal project · Tooling",
    description:
      "A real-time French writing assistant built with React and Quill.js, with debounced validation and inline error highlighting.",
    features: [
      "Inline error highlighting",
      "Debounced checks only after the user pauses typing",
      "Self-hosted LanguageTool in Docker, no cloud dependency",
      "Node.js proxy between React and the grammar service",
    ],
    tech: [
      { name: "React", logo: "react" },
      { name: "Quill.js", logo: "editor" },
      { name: "Docker", logo: "docker" },
      { name: "Node.js", logo: "nodejs" },
    ],
    ui: "editor",
  },
  {
    id: "bunny-maze",
    index: "04",
    title: "Bunny Maze Escape",
    kicker: "Academic project · 3D game",
    description:
      "An interactive 3D maze game in Three.js where a player-controlled bunny navigates a procedurally generated maze to collect carrots while avoiding an AI-controlled snake.",
    features: [
      "Procedurally generated maze",
      "A* pathfinding and collision avoidance",
      "Reynolds flocking algorithms",
      "Snake state machine: wander → chase → freeze → caught",
    ],
    tech: [
      { name: "Three.js", logo: "cube" },
    ],
    ui: "maze",
    live: { url: "https://bunny-maze-escape.gurleenwahla.com", hint: "WASD to move" },
  },
  {
    id: "bird-distribution",
    index: "05",
    title: "Geospatial Bird Distribution Analysis",
    kicker: "Academic project · Data viz",
    description:
      "Processed and analyzed 308,370+ eBird observational records across 300+ species with a Python/Jupyter ETL pipeline that ingested, cleaned and aggregated the raw data.",
    features: [
      "300 DPI, 24×36 infographic selected for the Johnson Geo Centre",
      "Interactive dashboard with filterable maps of NL",
      "Folium, Plotly and GeoPandas visualizations",
      "Reproducible cell-by-cell Jupyter workflow",
    ],
    tech: [
      { name: "Python", logo: "python" },
      { name: "GeoPandas", logo: "geopandas" },
      { name: "Pandas", logo: "pandas" },
      { name: "Plotly · Folium", logo: "chart" },
    ],
    ui: "map",
    media: {
      src: "/work/puffin-infographic.webp",
      full: "/work/puffin-infographic-full.webp",
      alt: "The Secret World of the Atlantic Puffin, a 24×36 infographic of eBird observations in Newfoundland",
      label: "Final infographic",
      linkLabel: "View infographic ↗",
    },
  },
  {
    id: "meal-planner",
    index: "06",
    title: "Condition-Aware Meal Planning",
    kicker: "Personal project · Health + AI",
    description:
      "A full-stack app for people with multiple dietary conditions, built with React, Supabase/PostgreSQL and the Claude API using constraint-satisfaction prompt engineering.",
    features: [
      "Recommendations that satisfy every active constraint at once",
      "Handles combinations like diabetes + celiac + allergies",
      "Health conditions encoded as hard constraints in the system prompt",
      "Prevents non-compliant meal suggestions",
    ],
    tech: [
      { name: "React", logo: "react" },
      { name: "Supabase / PostgreSQL", logo: "postgresql" },
      { name: "Claude API", logo: "claude" },
    ],
    ui: "meals",
  },
  {
    id: "healthbridge",
    index: "07",
    title: "HealthBridge",
    kicker: "IBM SkillsBuild project · Multi-agent AI",
    description:
      "Led a 5-person cross-functional team to deliver a multi-agent AI system for healthcare symptom tracking across a 10-week sprint.",
    features: [
      "Coordinator agent HealthGuide orchestrating two subagents",
      "SymptomInsight for symptom analysis",
      "CoverageAdvisor for insurance-document interpretation",
      "Pain point found through Enterprise Design Thinking",
    ],
    tech: [
      { name: "WatsonX Orchestrate", logo: "agents" },
      { name: "Enterprise Design Thinking", logo: "prompt" },
    ],
    ui: "agents",
  },
];

export type TimelineStop = {
  year: string;
  title: string;
  place: string;
  detail: string;
  kind: "education" | "work" | "volunteer";
};

export const EDUCATION: TimelineStop[] = [
  {
    year: "May 2026",
    title: "Bachelor of Science in Computer Science",
    place: "Memorial University of Newfoundland, St John's, NL",
    detail:
      "GPA 3.6/4.0. Major in Computer Science, minor in French. Coursework: Algorithms, Data Visualization, Parallel Programming, Database Systems, AI in Computer Games.",
    kind: "education",
  },
];

export const EXPERIENCE: TimelineStop[] = [
  {
    year: "Jan 2025 – Sept 2025",
    title: "Software Engineer · Academic Work Term",
    place: "ICI Innovations Inc., St John's, NL",
    detail:
      "Built a Python/Selenium test suite that emails the manager on a full pass, shipped a dark-mode theme layer in SCSS, designed ActiveReports templates in ASP.NET MVC, and added a MySQL table to track QA results.",
    kind: "work",
  },
  {
    year: "2026",
    title: "Genralis AI",
    place: "Memorial University of Newfoundland · Volunteer",
    detail:
      "Robotics projects integrating AI algorithms with hardware. Design reviews, testing cycles, and presenting at CUCAI 2026 at the University of Toronto.",
    kind: "volunteer",
  },
  {
    year: "Volunteer",
    title: "Executive Member",
    place: "Robogals",
    detail:
      "Designed and delivered STEM outreach workshops for young women, organized technical events, and developed materials promoting diversity in STEM.",
    kind: "volunteer",
  },
];

// Chronological path for the timeline section.
export const TIMELINE: TimelineStop[] = [EXPERIENCE[0], EXPERIENCE[2], EXPERIENCE[1], EDUCATION[0]];

export const CERTIFICATIONS = [
  { title: "Make Agentic AI Work for You", issuer: "IBM SkillsBuild", year: "2026" },
  { title: "Enterprise Design Thinking Practitioner", issuer: "IBM SkillsBuild", year: "2026" },
  { title: "IBM SkillsBuild Faculty", issuer: "IBM SkillsBuild", year: "2026" },
  { title: "Data Analytics for Machine Learning", issuer: "IBM SkillsBuild", year: "2026" },
  { title: "AI-Enabled Applications for Customer Service", issuer: "IBM SkillsBuild", year: "2026" },
  { title: "Supervised Learning Methods", issuer: "IBM SkillsBuild", year: "2026" },
];

export type Achievement = {
  logo: LogoKey;
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  label: string;
  caption: string;
  detail: string;
};

export const ACHIEVEMENTS: Achievement[] = [
  {
    logo: "python",
    value: 308370,
    suffix: "+",
    label: "Records analyzed",
    caption: "eBird observations",
    detail: "Python/Jupyter ETL pipeline, Geospatial Bird Distribution Analysis",
  },
  {
    logo: "geopandas",
    value: 300,
    suffix: "+",
    label: "Species mapped",
    caption: "Across Newfoundland and Labrador",
    detail: "Filterable maps with Folium, Plotly and GeoPandas",
  },
  {
    logo: "chart",
    value: 300,
    suffix: " DPI",
    label: "Public display",
    caption: "Infographic selected for the Johnson Geo Centre",
    detail: "24×36 print layout with a custom colour palette",
  },
  {
    logo: "agents",
    value: 5,
    label: "Person team led",
    caption: "HealthBridge, IBM SkillsBuild",
    detail: "Multi-agent AI system delivered across a 10-week sprint",
  },
  {
    logo: "cap",
    value: 3.6,
    decimals: 1,
    suffix: "/4",
    label: "GPA",
    caption: "B.Sc. Computer Science, MUN",
    detail: "Major in Computer Science, minor in French",
  },
  {
    logo: "badge",
    value: 6,
    label: "Certifications",
    caption: "IBM SkillsBuild, 2026",
    detail: "Agentic AI, design thinking, ML and data analytics",
  },
];

// Milestones for "The story so far" (newest first). Supplied by Gurleen alongside the photos in public/journey.
export type JourneyPhoto = { src: string; alt: string; w: number; h: number };

export type JourneyStop = {
  id: string;
  year: string;
  title: string;
  place: string;
  detail: string;
  chips?: string[];
  caption: string;
  /** A photo, or a drawn "ticket" when there is no photo. */
  photo?: JourneyPhoto;
  extra?: JourneyPhoto;
  ticket?: { from: string; to: string; date: string };
};

export const JOURNEY: JourneyStop[] = [
  {
    id: "tcf",
    year: "2026",
    title: "TCF Canada cleared",
    place: "Test de connaissance du français",
    detail: "Official French proficiency test, with C-level results in comprehension.",
    chips: ["Listening C2", "Reading C1", "Writing B2", "Speaking B2"],
    caption: "mes résultats !",
    photo: { src: "/journey/tcf-result.webp", alt: "TCF Canada results table showing CEFR levels C2, C1, B2 and B2", w: 900, h: 708 },
  },
  {
    id: "graduation",
    year: "May 2026",
    title: "Graduated from Memorial",
    place: "Memorial University of Newfoundland",
    detail: "Bachelor of Science in Computer Science with a minor in French, GPA 3.6/4.0.",
    chips: ["B.Sc. Computer Science", "Minor in French"],
    caption: "officially a graduate!",
    photo: { src: "/journey/diploma.webp", alt: "Memorial University of Newfoundland diploma certifying Gurleen Kaur Wahla as a Bachelor of Science, 27 May 2026", w: 1000, h: 768 },
  },
  {
    id: "geo-centre",
    year: "2026",
    title: "Infographic on public display",
    place: "Johnson Geo Centre, St John's, NL",
    detail:
      "“The Secret World of the Atlantic Puffin”, my 24×36 print infographic built from eBird data for Data Visualization (COMP 4304), was selected for display at the Johnson Geo Centre.",
    caption: "my puffin poster on the wall",
    photo: { src: "/journey/johnson-geo-centre.webp", alt: "Gurleen standing beside her Atlantic Puffin infographic at the Johnson Geo Centre", w: 750, h: 1000 },
    extra: { src: "/journey/puffin-infographic.webp", alt: "The Secret World of the Atlantic Puffin infographic", w: 933, h: 1400 },
  },
  {
    id: "saint-pierre",
    year: "2025",
    title: "3-month French immersion",
    place: "Francoforum, Saint-Pierre-et-Miquelon",
    detail: "Three months living and learning in French in Saint-Pierre-et-Miquelon.",
    caption: "Saint-Pierre et Miquelon",
    photo: { src: "/journey/francoforum.webp", alt: "Gurleen and a classmate outside the Francoforum building in Saint-Pierre", w: 1000, h: 750 },
    extra: { src: "/journey/saint-pierre.webp", alt: "The Île de France restaurant on a street in Saint-Pierre", w: 1000, h: 750 },
  },
  {
    id: "canada",
    year: "Dec 2021",
    title: "Moved to Canada",
    place: "After high school",
    detail: "Finished high school and moved to Canada in December 2021.",
    caption: "a new chapter",
    ticket: { from: "Home", to: "Canada", date: "DEC 2021" },
  },
];
