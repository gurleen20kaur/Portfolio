import { CERTIFICATIONS } from "@/lib/data";
import { MaskLine, SectionTag } from "../ui/Reveal";

export default function Certifications({ index }: { index: number }) {
  return (
    <section id="certifications" className="section certs" aria-labelledby="certs-h">
      <div className="wrap ct-grid">
        <div className="ct-left">
          <div className="ct-sticky">
            <SectionTag index={index} label="Certifications" />
            <h2 id="certs-h" className="h-section ct-h">
              <MaskLine>Always</MaskLine>
              <MaskLine i={1}>
                <span className="accent">learning.</span>
              </MaskLine>
            </h2>
            <p className="ct-count mono rv">
              {String(CERTIFICATIONS.length).padStart(2, "0")} certifications · IBM SkillsBuild · 2026
            </p>
          </div>
        </div>
        <ol className="ct-list">
          {CERTIFICATIONS.map((c, i) => (
            <li key={c.title} className="rv" style={{ ["--i" as string]: i }}>
              <div className="ct-row" tabIndex={0}>
                <span className="ct-num mono">{String(i + 1).padStart(2, "0")}</span>
                <span className="ct-title">{c.title}</span>
                <span className="ct-issuer mono">
                  {c.issuer}, {c.year}
                </span>
                <span className="ct-arrow" aria-hidden>
                  ↗
                </span>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <style>{`
        .certs{background:#fff;border-block:1px solid var(--line)}
        .ct-grid{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:clamp(24px,5vw,80px)}
        .ct-sticky{position:sticky;top:120px}
        .ct-h{margin:18px 0 18px}
        .ct-count{font-size:12px;color:var(--mute);text-transform:uppercase;letter-spacing:.05em;margin:0}
        .ct-list{list-style:none;margin:0;padding:0;border-top:1px solid var(--line)}
        .ct-list li{border-bottom:1px solid var(--line)}
        .ct-row{position:relative;display:grid;grid-template-columns:48px minmax(0,1fr) auto 28px;align-items:center;gap:16px;padding:26px 18px;overflow:hidden;isolation:isolate;border-radius:4px;transition:color .45s var(--ease)}
        .ct-row::before{content:"";position:absolute;inset:0;background:var(--ink);transform:scaleX(0);transform-origin:0 50%;transition:transform .7s var(--ease);z-index:-1}
        .ct-row:hover,.ct-row:focus-visible{color:#fff}
        .ct-row:hover::before,.ct-row:focus-visible::before{transform:scaleX(1)}
        .ct-num{font-size:12px;color:var(--mute);transition:color .45s}
        .ct-title{font-size:clamp(17px,1.6vw,22px);font-weight:600;letter-spacing:-.02em}
        .ct-issuer{font-size:11.5px;color:var(--mute);text-transform:uppercase;letter-spacing:.04em;transition:color .45s;white-space:nowrap}
        .ct-row:hover .ct-num,.ct-row:hover .ct-issuer,.ct-row:focus-visible .ct-num,.ct-row:focus-visible .ct-issuer{color:rgba(255,255,255,.65)}
        .ct-arrow{font-size:18px;opacity:0;transform:translate(-10px,10px);transition:opacity .45s var(--ease),transform .6s var(--ease)}
        .ct-row:hover .ct-arrow,.ct-row:focus-visible .ct-arrow{opacity:1;transform:none}
        @media (max-width: 880px){
          .ct-grid{grid-template-columns:1fr}
          .ct-sticky{position:static}
          .ct-row{grid-template-columns:36px minmax(0,1fr) 20px;padding:20px 10px}
          .ct-issuer{grid-column:2;grid-row:2;white-space:normal}
        }
      `}</style>
    </section>
  );
}
