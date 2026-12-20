import type { CSSProperties } from "react";

/** Real brand logos (self-hosted in /public/logos) with their official colour for a soft tint glow. */
export const BRAND: Record<string, { file: string; tint: string; title: string }> = {
  python: { file: "python.svg", tint: "#3776AB", title: "Python" },
  java: { file: "java.svg", tint: "#E76F00", title: "Java" },
  javascript: { file: "javascript.svg", tint: "#F7DF1E", title: "JavaScript" },
  csharp: { file: "csharp.svg", tint: "#68217A", title: "C#" },
  angular: { file: "angular.svg", tint: "#DD0031", title: "Angular" },
  react: { file: "react.svg", tint: "#61DAFB", title: "React" },
  nodejs: { file: "nodejs.svg", tint: "#5FA04E", title: "Node.js" },
  express: { file: "express.svg", tint: "#8a8a8a", title: "Express" },
  spring: { file: "spring.svg", tint: "#6DB33F", title: "Spring" },
  tailwindcss: { file: "tailwindcss.svg", tint: "#06B6D4", title: "Tailwind CSS" },
  git: { file: "git.svg", tint: "#F05032", title: "Git" },
  "dot-net": { file: "dot-net.svg", tint: "#512BD4", title: ".NET" },
  mysql: { file: "mysql.svg", tint: "#4479A1", title: "MySQL" },
  postgresql: { file: "postgresql.svg", tint: "#336791", title: "PostgreSQL" },
  mongodb: { file: "mongodb.svg", tint: "#47A248", title: "MongoDB" },
  pandas: { file: "pandas.svg", tint: "#150458", title: "Pandas" },
  numpy: { file: "numpy.svg", tint: "#4DABCF", title: "NumPy" },
  docker: { file: "docker.svg", tint: "#2496ED", title: "Docker" },
  github: { file: "github.svg", tint: "#8a8a8a", title: "GitHub" },
  amazonwebservices: { file: "amazonwebservices.svg", tint: "#FF9900", title: "AWS" },
  azure: { file: "azure.svg", tint: "#0078D4", title: "Azure" },
  selenium: { file: "selenium.svg", tint: "#43B02A", title: "Selenium" },
  claude: { file: "claude.svg", tint: "#D97757", title: "Claude" },
  geopandas: { file: "geopandas.svg", tint: "#139C5A", title: "GeoPandas" },
};

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.4, strokeLinecap: "round", strokeLinejoin: "round" } as const;

/** Thin line icons for concepts that have no brand logo. */
export const CONCEPT: Record<string, React.ReactNode> = {
  sql: (
    <g {...stroke}>
      <ellipse cx="12" cy="6" rx="7" ry="2.6" />
      <path d="M5 6v12c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6V6" />
      <path d="M5 12c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6" />
    </g>
  ),
  api: (
    <g {...stroke}>
      <path d="M8 7l-5 5 5 5M16 7l5 5-5 5" />
      <path d="M13.5 5l-3 14" />
    </g>
  ),
  cicd: (
    <g {...stroke}>
      <path d="M6.5 8.5a6.5 6.5 0 0 1 11.3-1.6M17.5 15.5a6.5 6.5 0 0 1-11.3 1.6" />
      <path d="M18 3.5v3.7h-3.7M6 20.5v-3.7h3.7" />
      <circle cx="12" cy="12" r="1.6" />
    </g>
  ),
  ai: (
    <g {...stroke}>
      <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" />
      <path d="M18.5 15.5l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z" />
    </g>
  ),
  agents: (
    <g {...stroke}>
      <circle cx="12" cy="5.5" r="2.5" />
      <circle cx="5.5" cy="18" r="2.5" />
      <circle cx="18.5" cy="18" r="2.5" />
      <path d="M10.8 7.7L6.7 15.8M13.2 7.7l4.1 8.1M8 18h8" />
    </g>
  ),
  prompt: (
    <g {...stroke}>
      <rect x="3" y="4.5" width="18" height="15" rx="3" />
      <path d="M7 10l3 2.5L7 15M12.5 15H17" />
    </g>
  ),
  editor: (
    <g {...stroke}>
      <path d="M5 19h4L19.5 8.5a2.1 2.1 0 0 0-3-3L6 16z" />
      <path d="M14.5 7.5l2 2M4 22h16" />
    </g>
  ),
  cube: (
    <g {...stroke}>
      <path d="M12 2.8l8 4.6v9.2l-8 4.6-8-4.6V7.4z" />
      <path d="M4 7.4l8 4.6 8-4.6M12 12v9.2" />
    </g>
  ),
  chart: (
    <g {...stroke}>
      <path d="M4 20V4M4 20h16" />
      <path d="M8 16v-4M12 16V8M16 16v-6" />
    </g>
  ),
  cap: (
    <g {...stroke}>
      <path d="M2.5 9.5L12 5l9.5 4.5L12 14z" />
      <path d="M6.5 11.5v4.3c0 1.3 2.5 2.7 5.5 2.7s5.5-1.4 5.5-2.7v-4.3M21.5 9.5v5" />
    </g>
  ),
  badge: (
    <g {...stroke}>
      <circle cx="12" cy="9" r="5.5" />
      <path d="M9 13.8L7.5 21l4.5-2.4 4.5 2.4-1.5-7.2" />
      <path d="M10 9l1.4 1.4L14.2 7.6" />
    </g>
  ),
};

export function isBrand(key: string): boolean {
  return key in BRAND;
}

export function brandTint(key: string): string {
  return BRAND[key]?.tint ?? "#a9a6a0";
}

type Props = {
  name: string;
  size?: number;
  className?: string;
  style?: CSSProperties;
  /** Hide from assistive tech when the name is already visible next to it. */
  decorative?: boolean;
};

export function TechLogo({ name, size = 20, className, style, decorative = true }: Props) {
  const brand = BRAND[name];
  if (brand) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={`/logos/${brand.file}`}
        width={size}
        height={size}
        alt={decorative ? "" : brand.title}
        aria-hidden={decorative || undefined}
        loading="lazy"
        decoding="async"
        className={className}
        style={{ width: size, height: size, objectFit: "contain", ...style }}
      />
    );
  }
  const icon = CONCEPT[name] ?? CONCEPT.api;
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      aria-hidden={decorative || undefined}
      role={decorative ? undefined : "img"}
      className={className}
      style={{ color: "var(--ink)", ...style }}
    >
      {icon}
    </svg>
  );
}
