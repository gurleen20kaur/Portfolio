import type { Project } from "@/lib/data";

/** Grayscale, pure-CSS/SVG hints of what each project does. Clearly labelled "Illustrative UI" by the caller. */
export function MiniUI({ kind }: { kind: Project["ui"] }) {
  return (
    <div className="mu">
      {kind === "planner" && <Planner />}
      {kind === "chat" && <Chat />}
      {kind === "editor" && <Editor />}
      {kind === "maze" && <Maze />}
      {kind === "map" && <MapViz />}
      {kind === "meals" && <Meals />}
      {kind === "agents" && <Agents />}
      <style>{`
        .mu{position:absolute;inset:0;padding:46px 22px 22px;display:flex;flex-direction:column;font-size:12px;color:var(--ink)}
        .mu-win{flex:1;background:#fff;border-radius:14px;box-shadow:var(--shadow-hair),0 20px 40px -30px rgba(0,0,0,.35);display:flex;flex-direction:column;overflow:hidden}
        .mu-bar{display:flex;gap:5px;padding:10px 12px;border-bottom:1px solid var(--line);align-items:center}
        .mu-bar i{width:7px;height:7px;border-radius:99px;background:#d9d6d0}
        .mu-bar b{margin-left:8px;font-weight:600;font-size:11px;font-family:var(--font-mono);color:var(--mute)}
        .mu-pad{padding:12px;flex:1;display:flex;flex-direction:column;gap:8px;min-height:0}
      `}</style>
    </div>
  );
}

function Win({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mu-win">
      <div className="mu-bar">
        <i />
        <i />
        <i />
        <b>{title}</b>
      </div>
      <div className="mu-pad">{children}</div>
    </div>
  );
}

function Planner() {
  const blocks: Record<number, string> = { 2: "#0d0d0d", 8: "#bdbab4", 10: "#0d0d0d", 16: "#77756f", 19: "#bdbab4", 23: "#0d0d0d", 26: "#77756f", 31: "#bdbab4" };
  return (
    <Win title="planner / month">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <strong style={{ fontSize: 14 }}>Week · Month</strong>
        <span className="chip" style={{ height: 24, fontSize: 11 }}>
          ⇪ syllabus.pdf
        </span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 4, flex: 1 }}>
        {Array.from({ length: 35 }).map((_, i) => (
          <div key={i} style={{ borderRadius: 6, background: "var(--paper)", padding: 4, position: "relative", minHeight: 22 }}>
            <span style={{ fontSize: 8, color: "var(--faint)" }}>{(i % 31) + 1}</span>
            {blocks[i] && <span style={{ position: "absolute", left: 4, right: 4, bottom: 4, height: 5, borderRadius: 3, background: blocks[i] }} />}
          </div>
        ))}
      </div>
      <div style={{ height: 6, borderRadius: 3, background: "var(--soft)", overflow: "hidden" }}>
        <div style={{ width: "62%", height: "100%", background: "var(--ink)" }} />
      </div>
    </Win>
  );
}

function Chat() {
  const bubble = (me: boolean): React.CSSProperties => ({
    alignSelf: me ? "flex-end" : "flex-start",
    maxWidth: "80%",
    padding: "8px 11px",
    borderRadius: 12,
    background: me ? "var(--ink)" : "var(--paper)",
    color: me ? "#fff" : "var(--ink)",
    lineHeight: 1.4,
  });
  return (
    <Win title="tutor / café scenario">
      <div style={bubble(false)}>Bonjour ! Qu&apos;est-ce que vous désirez ?</div>
      <div style={bubble(true)}>Je veux un café, s&apos;il vous plaît.</div>
      <div style={{ ...bubble(false), background: "#fff", boxShadow: "inset 0 0 0 1px var(--line)" }}>
        <span style={{ textDecoration: "line-through", color: "var(--mute)" }}>Je veux</span> <strong>Je voudrais</strong>
        <div style={{ fontSize: 10.5, color: "var(--mute)", marginTop: 4 }}>Conditional sounds more polite when ordering.</div>
      </div>
      <div style={{ marginTop: "auto", display: "flex", gap: 6 }}>
        <div style={{ flex: 1, height: 30, borderRadius: 99, background: "var(--paper)" }} />
        <div style={{ width: 30, height: 30, borderRadius: 99, background: "var(--ink)" }} />
      </div>
    </Win>
  );
}

function Editor() {
  const sq: React.CSSProperties = { textDecoration: "underline wavy #77756f", textUnderlineOffset: 3 };
  return (
    <Win title="editor / brouillon.txt">
      <div style={{ display: "flex", gap: 6 }}>
        {["B", "I", "U", "¶"].map((t) => (
          <span key={t} style={{ width: 22, height: 22, borderRadius: 6, background: "var(--paper)", display: "grid", placeItems: "center", fontWeight: 600, fontSize: 11 }}>
            {t}
          </span>
        ))}
      </div>
      <p style={{ margin: 0, fontSize: 13, lineHeight: 1.7 }}>
        Hier, je <span style={sq}>suis allé</span> au marché avec <span style={sq}>mes amie</span>. Nous avons acheté des fruits et
        nous <span style={sq}>avons parlé</span> pendant une heure.
      </p>
      <div style={{ marginTop: "auto", borderRadius: 10, padding: 10, background: "var(--paper)" }}>
        <div className="mono" style={{ fontSize: 10, color: "var(--mute)" }}>
          checking after pause · 600 ms
        </div>
        <div style={{ marginTop: 4 }}>
          <strong>mes amie</strong> → mes amies
        </div>
      </div>
    </Win>
  );
}

function Maze() {
  const walls = [
    "M10 10h180v180H10z",
    "M40 10v60h40M120 10v40h40v40M10 100h50v50M90 70v80h40M160 120v40h-60M60 190v-20M150 190v-30h40",
  ];
  return (
    <Win title="bunny-maze / level 1">
      <svg viewBox="0 0 200 200" style={{ flex: 1, width: "100%", minHeight: 0 }}>
        {walls.map((d) => (
          <path key={d} d={d} fill="none" stroke="#0d0d0d" strokeWidth="3" strokeLinecap="round" />
        ))}
        <path d="M25 175 Q 60 140 75 120 T 110 90" fill="none" stroke="#a9a6a0" strokeWidth="5" strokeLinecap="round" strokeDasharray="1 8" />
        <circle cx="110" cy="90" r="6" fill="#3a3a3a" />
        <circle cx="25" cy="175" r="7" fill="#fff" stroke="#0d0d0d" strokeWidth="2" />
        {[
          [170, 30],
          [60, 40],
          [175, 100],
        ].map(([x, y]) => (
          <path key={`${x}${y}`} d={`M${x} ${y}l5 12h-10z`} fill="#77756f" />
        ))}
      </svg>
      <div className="mono" style={{ display: "flex", gap: 6, fontSize: 10, color: "var(--mute)" }}>
        {["wander", "chase", "freeze", "caught"].map((s, i) => (
          <span key={s} style={{ padding: "3px 7px", borderRadius: 99, background: i === 1 ? "var(--ink)" : "var(--paper)", color: i === 1 ? "#fff" : undefined }}>
            {s}
          </span>
        ))}
      </div>
    </Win>
  );
}

function MapViz() {
  const dots = [
    [62, 60], [80, 70], [70, 92], [96, 88], [110, 110], [88, 120], [120, 70], [134, 94], [140, 130], [100, 140], [76, 132], [150, 104], [58, 104],
  ];
  return (
    <Win title="ebird / species distribution">
      <div style={{ display: "flex", gap: 6 }}>
        <span className="chip" style={{ height: 24, fontSize: 11 }}>Species ▾</span>
        <span className="chip" style={{ height: 24, fontSize: 11 }}>Season ▾</span>
      </div>
      <svg viewBox="0 0 200 180" style={{ flex: 1, width: "100%", minHeight: 0 }}>
        <path
          d="M52 40c20-14 60-20 80-8s30 30 34 52-6 42-24 60-46 24-70 18-40-24-44-50 4-58 24-72z"
          fill="#ebe8e2"
          stroke="#bdbab4"
        />
        {dots.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={3 + (i % 4) * 2} fill="#0d0d0d" opacity={0.15 + (i % 5) * 0.15} />
        ))}
      </svg>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 3, height: 34 }}>
        {[30, 55, 40, 80, 65, 90, 50, 35, 70, 45].map((h, i) => (
          <span key={i} style={{ flex: 1, height: `${h}%`, borderRadius: 3, background: i === 5 ? "var(--ink)" : "#cfccc6" }} />
        ))}
      </div>
    </Win>
  );
}

function Meals() {
  return (
    <Win title="meal-plan / today">
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        {["diabetes", "celiac", "nut allergy"].map((c) => (
          <span key={c} className="chip" style={{ height: 24, fontSize: 11, background: "var(--ink)", color: "#fff", boxShadow: "none" }}>
            ✓ {c}
          </span>
        ))}
      </div>
      {["Breakfast", "Lunch", "Dinner"].map((m, i) => (
        <div key={m} style={{ display: "flex", gap: 10, alignItems: "center", padding: 8, borderRadius: 10, background: "var(--paper)" }}>
          <span style={{ width: 34, height: 34, borderRadius: 9, background: ["#cfccc6", "#a9a6a0", "#77756f"][i] }} />
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 600 }}>{m}</div>
            <div style={{ height: 5, width: `${70 - i * 12}%`, borderRadius: 3, background: "#d9d6d0", marginTop: 5 }} />
          </div>
          <span className="mono" style={{ fontSize: 10, color: "var(--mute)" }}>3/3 ✓</span>
        </div>
      ))}
    </Win>
  );
}

function Agents() {
  const node = (x: number, y: number, label: string, dark = false) => (
    <g>
      <rect x={x - 54} y={y - 16} width="108" height="32" rx="16" fill={dark ? "#0d0d0d" : "#fff"} stroke="#0d0d0d" strokeWidth="1.2" />
      <text x={x} y={y + 4} textAnchor="middle" fontSize="10.5" fontWeight="600" fill={dark ? "#fff" : "#0d0d0d"} fontFamily="var(--font-mono)">
        {label}
      </text>
    </g>
  );
  return (
    <Win title="watsonx / orchestrate">
      <svg viewBox="0 0 240 200" style={{ flex: 1, width: "100%", minHeight: 0 }}>
        <path d="M120 58v30M120 88H62v40M120 88h58v40" fill="none" stroke="#a9a6a0" strokeWidth="1.4" strokeDasharray="3 4" />
        <circle cx="120" cy="20" r="10" fill="none" stroke="#0d0d0d" strokeWidth="1.2" />
        <path d="M120 30v12" stroke="#0d0d0d" strokeWidth="1.2" />
        {node(120, 58, "HealthGuide", true)}
        {node(62, 142, "SymptomInsight")}
        {node(178, 142, "CoverageAdvisor")}
      </svg>
      <div style={{ padding: "7px 10px", borderRadius: 10, background: "var(--paper)", lineHeight: 1.4 }}>
        One conversation · symptoms + coverage guidance
      </div>
    </Win>
  );
}
