import { type ReactNode, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { HERO_STL_LINE, STL } from "../data/artifacts";
import { BINARY, C, DISPLAY, GITHUB_ISSUES, GITHUB_REPO, MONO, RENDER_LABEL, SCENARIOS, SPARES } from "../data/site";
import { Brackets, Btn, H2, Lead, Mono, Pill, Render, Serif, wrap } from "../components/ui";
// Content-hashed by Vite at build (-> /assets/lr-hero-<hash>.png); canonical copies stay in public/renders/ for direct download.
import lrHeroDesktop from "../../public/renders/lr-hero.png";
import lrHeroMobile from "../../public/renders/lr-hero-mobile.png";

export default function Overview() {
  const navigate = useNavigate();
  const location = useLocation();
  // /chassis/S (and /chassis/s) keeps the original M35-E 3.5-inch prototype hero.
  const isChassisS = /^\/chassis\/s\/?$/i.test(location.pathname);
  const [scenario, setScenario] = useState("repair");
  const sc = SCENARIOS.find((s) => s.id === scenario) || SCENARIOS[0];

  return (
    <main>
      {isChassisS ? (
        <section className="hero-section hero-m35e" style={{ position: "relative", background: C.obsidian, color: C.white, overflow: "hidden", minHeight: 640 }}>
          <div className="hero-media" style={{ position: "absolute", inset: 0 }}>
            <img
              src="/renders/hero-drone.png"
              alt="Concept render: compact dark 3D-printed quadrotor with an amber accent stripe, rim-lit on a black studio background"
              style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "72% 48%", display: "block" }}
            />
            <div className="hero-shade-desktop" aria-hidden style={{ position: "absolute", inset: 0, background: "radial-gradient(60% 70% at 72% 48%, rgba(5,6,8,0) 0%, rgba(5,6,8,0.35) 55%, rgba(5,6,8,0.92) 100%)" }} />
            <div className="hero-shade-desktop" aria-hidden style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, rgba(5,6,8,0.97) 0%, rgba(5,6,8,0.86) 38%, rgba(5,6,8,0.25) 70%, rgba(5,6,8,0.55) 100%)" }} />
            <div aria-hidden style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(5,6,8,0.2) 0%, rgba(5,6,8,0) 40%, rgba(5,6,8,0.95) 100%)" }} />
            <div className="hero-caption" style={{ position: "absolute", right: 20, bottom: 18, left: "auto", padding: "5px 10px", borderRadius: 6, background: "rgba(5,6,8,0.72)", border: "1px solid rgba(255,255,255,0.14)" }}>
              <Mono color="#E8EAEE" spacing="0.08em">
                {RENDER_LABEL}
              </Mono>
            </div>
          </div>
          <Brackets inset={16} />
          <div className="hero-copy" style={{ ...wrap, position: "relative", padding: "84px 20px 96px" }}>
            <div style={{ maxWidth: 660 }}>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "6px 12px", borderRadius: 999, border: "1px solid rgba(224,145,50,0.45)", background: "rgba(224,145,50,0.10)" }}>
                <span aria-hidden style={{ width: 6, height: 6, borderRadius: 999, background: C.amber }} />
                <Mono color={C.amber}>Open-source drone kit · 3.5-inch · INAV</Mono>
              </div>
              <h1 style={{ fontFamily: DISPLAY, fontWeight: 700, letterSpacing: "-0.035em", fontSize: "clamp(44px, 6.6vw, 76px)", lineHeight: 0.98, margin: "22px 0 22px" }}>
                Own the sky.
                <br />
                <span style={{ color: C.amber }}>Fix what breaks.</span>
              </h1>
              <p style={{ fontSize: 18, lineHeight: 1.65, color: "#D3D7DE", maxWidth: 540, margin: "0 0 12px" }}>
                Bungah is named for a honeybadger who doesn't care if something breaks, because he has the tools to fix it and get back in the air.
              </p>
              <p style={{ fontSize: 16, lineHeight: 1.65, color: C.mutedDark, maxWidth: 540, margin: "0 0 30px" }}>
                The M35-E is an open-source quadrotor: a frame you print yourself, off-the-shelf parts, and files anyone can read, change and repair.
              </p>
              <div className="hero-cta-primary" style={{ display: "flex", flexWrap: "wrap", gap: 12, marginBottom: 18 }}>
                <a
                  href="/BUILD-GUIDE.md"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    minHeight: 48,
                    padding: "0 22px",
                    borderRadius: 999,
                    background: C.amber,
                    color: "#1A1206",
                    fontWeight: 600,
                    fontSize: 15,
                    textDecoration: "none",
                  }}
                >
                  Build guide
                </a>
                <div className="hero-cta-stl" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                  <a
                    href="/02-airframe/cad/m35e-frame.stl"
                    download
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      minHeight: 48,
                      padding: "0 22px",
                      borderRadius: 999,
                      border: "1px solid rgba(255,255,255,0.22)",
                      background: "rgba(255,255,255,0.06)",
                      color: C.white,
                      fontWeight: 600,
                      fontSize: 15,
                      textDecoration: "none",
                    }}
                  >
                    Download STL
                  </a>
                  <span className="hero-stl-sha" style={{ fontFamily: MONO, fontSize: 11.5, color: C.mutedDark, whiteSpace: "nowrap" }} title={"sha256 " + STL.sha256}>
                    {HERO_STL_LINE}
                  </span>
                </div>
                <a
                  href="/KNOWN-ISSUES.md"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    minHeight: 48,
                    padding: "0 22px",
                    borderRadius: 999,
                    border: "1px solid rgba(255,255,255,0.22)",
                    background: "rgba(255,255,255,0.06)",
                    color: C.white,
                    fontWeight: 600,
                    fontSize: 15,
                    textDecoration: "none",
                  }}
                >
                  Known issues
                </a>
              </div>
              <p className="hero-cta-secondary" style={{ display: "flex", flexWrap: "wrap", gap: 16, margin: "0 0 24px", fontSize: 14 }}>
                <a href={GITHUB_REPO} target="_blank" rel="noopener noreferrer" style={{ color: C.amber, fontWeight: 600 }}>
                  GitHub repo ↗
                </a>
                <a href={GITHUB_ISSUES} target="_blank" rel="noopener noreferrer" style={{ color: C.amber, fontWeight: 600 }}>
                  GitHub issues ↗
                </a>
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {['3.5" PAHT-CF / PET-CF', "INAV · GPL-3.0", "CERN-OHL-S-2.0", "DOCS · CC-BY-SA-4.0"].map((p) => (
                  <span
                    key={p}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      minHeight: 34,
                      padding: "4px 13px",
                      borderRadius: 999,
                      border: "1px solid rgba(255,255,255,0.16)",
                      background: "rgba(255,255,255,0.06)",
                      backdropFilter: "blur(12px)",
                      WebkitBackdropFilter: "blur(12px)",
                    }}
                  >
                    <Mono color="#E8EAEE">{p}</Mono>
                  </span>
                ))}
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    minHeight: 34,
                    padding: "4px 13px",
                    borderRadius: 999,
                    border: "1px solid rgba(224,145,50,0.6)",
                    background: "rgba(224,145,50,0.14)",
                    backdropFilter: "blur(12px)",
                    WebkitBackdropFilter: "blur(12px)",
                  }}
                >
                  <Mono color={C.amber}>0/5 MEASURED · NEVER FLOWN</Mono>
                </span>
              </div>
              <p style={{ margin: "10px 0 0", fontSize: 13, fontFamily: MONO, color: C.mutedDark }}>
                the five: battery · AIO · frame · VTX · TPU
              </p>
            </div>
          </div>
        </section>
      ) : (
        <section className="hero-section lr-hero" aria-label="M35-LR 5-inch cell-spine, CAD concept" style={{ position: "relative", background: "radial-gradient(70% 90% at 75% 45%, #1B1E25 0%, #0E1014 55%, #07080A 100%)", color: C.white, overflow: "hidden" }}>
          <Brackets inset={16} />
          <div className="lr-hero-grid" style={{ ...wrap, position: "relative", display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1.08fr)", gap: 28, alignItems: "center", padding: "64px 20px 64px" }}>
            <div className="lr-hero-copy" style={{ maxWidth: 600 }}>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "6px 12px", borderRadius: 999, border: "1px solid rgba(224,145,50,0.45)", background: "rgba(224,145,50,0.10)" }}>
                <span aria-hidden style={{ width: 6, height: 6, borderRadius: 999, background: C.amber }} />
                <Mono color={C.amber}>M35-LR · 5.0-INCH CELL-SPINE · CAD CONCEPT · UNBUILT · ZERO PARTS WEIGHED</Mono>
              </div>
              <h1 style={{ fontFamily: DISPLAY, fontWeight: 700, letterSpacing: "-0.035em", fontSize: "clamp(42px, 5.6vw, 68px)", lineHeight: 0.98, margin: "22px 0 20px" }}>
                Own the sky.
                <br />
                <span style={{ color: C.amber }}>Fix what breaks.</span>
              </h1>
              <p style={{ fontSize: 18, lineHeight: 1.6, color: "#D3D7DE", margin: "0 0 12px" }}>
                Meet the <strong style={{ color: C.white }}>M35-LR</strong>, a 5-inch open-source cell-spine chassis: three 18650 cells form the fuselage, held by amber collars, with nothing on top.
              </p>
              <p style={{ fontSize: 15.5, lineHeight: 1.6, color: C.mutedDark, margin: "0 0 20px" }}>
                It is a CAD concept only: unbuilt, never flown, zero parts weighed. The current 3.5-inch M35-E prototype stays live at{" "}
                <a href="/chassis/S" style={{ color: C.amber, fontWeight: 600 }}>chassis/S</a>.
              </p>
              <ul className="lr-hero-facts" style={{ listStyle: "none", padding: 0, margin: "0 0 14px", display: "flex", flexDirection: "column", gap: 6 }}>
              {[
                ["236 g", "AUW TARGET · CAD ESTIMATE"],
                ["24–28 min", "OUTDOOR EST. · 33 min CALM-AIR CRUISE (UNBUILT)"],
                ["$749", "TARGET BUILD · INDICATIVE, NOT FOR PUBLIC SALE"],
              ].map(([v, k]) => (
                <li key={k} style={{ display: "flex", alignItems: "baseline", gap: 12, border: "1px solid #272930", borderRadius: 10, padding: "8px 14px", background: "rgba(20,21,25,0.7)" }}>
                  <span style={{ fontFamily: DISPLAY, fontSize: 22, fontWeight: 700, letterSpacing: "-0.02em", minWidth: 72 }}>{v}</span>
                  <span style={{ fontFamily: MONO, fontSize: 11.5, letterSpacing: "0.06em", lineHeight: 1.45, color: C.amber }}>{k}</span>
                </li>
              ))}
            </ul>
              <p style={{ fontSize: 13, lineHeight: 1.55, color: C.mutedDark, margin: "0 0 8px" }}>
                24–28 is the outdoor estimate at 236 g; 33 is the calm-air cruise ceiling. Neither is a flight result. $749 is an indicative target build, not for public sale. Every M35-LR mass is a CAD estimate.
              </p>
              <p style={{ fontSize: 13, lineHeight: 1.55, color: C.mutedDark, margin: "0 0 22px" }}>
                The 236 g CAD estimate is under the 250 g FAA threshold. Under 250 g, recreational flight falls under 14 CFR 44809 (TRUST required); at or over 250 g, FAA registration and Remote ID apply. Any flight for pay is Part 107 at any weight.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginBottom: 14 }}>
                <a href="/build-files#m35-lr" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", minHeight: 48, padding: "0 22px", borderRadius: 999, background: C.amber, color: "#1A1206", fontWeight: 600, fontSize: 15, textDecoration: "none" }}>M35-LR spec card &amp; CAD</a>
                <a href="/02-airframe/cad/m35-lr-5.0.stl" download style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", minHeight: 48, padding: "0 22px", borderRadius: 999, border: "1px solid rgba(255,255,255,0.22)", background: "rgba(255,255,255,0.06)", color: C.white, fontWeight: 600, fontSize: 15, textDecoration: "none" }}>Download M35-LR STL</a>
                <a href="/chassis/S" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", minHeight: 48, padding: "0 22px", borderRadius: 999, border: "1px solid rgba(255,255,255,0.22)", background: "rgba(255,255,255,0.06)", color: C.white, fontWeight: 600, fontSize: 15, textDecoration: "none" }}>M35-E prototype (chassis/S)</a>
              </div>
              <p style={{ display: "flex", flexWrap: "wrap", gap: 16, margin: 0, fontSize: 14 }}>
                <a href={GITHUB_REPO} target="_blank" rel="noopener noreferrer" style={{ color: C.amber, fontWeight: 600 }}>GitHub repo ↗</a>
                <a href={GITHUB_ISSUES} target="_blank" rel="noopener noreferrer" style={{ color: C.amber, fontWeight: 600 }}>GitHub issues ↗</a>
              </p>
            </div>
            <figure className="lr-hero-figure" style={{ margin: 0, position: "relative" }}>
              {/* Dark Studio Hero: opaque 1280x720 16:9 render. Show the full frame (no crop) and feather the
                  studio edges with a mask so the image background blends into the hero backdrop. */}
              {/* 16:9 on desktop/tablet; 900x1100 portrait crop at <=640px (see .lr-hero-frame in index.css). */}
              <div className="lr-hero-frame" style={{ position: "relative", width: "100%" }}>
                <picture className="lr-hero-picture">
                <source media="(max-width: 640px)" srcSet={lrHeroMobile} width={900} height={1100} />
                <img
                  className="lr-hero-img"
                  src={lrHeroDesktop}
                  alt="Concept render, unbuilt: M35-LR 5-inch cell-spine quadrotor in a dark studio, three-quarter front view, showing the exposed 3x18650 cell spine, amber collars and 5-inch props"
                  width={1280}
                  height={720}
                  style={{ display: "block", width: "100%", height: "100%", objectFit: "contain", objectPosition: "center" }}
                />
                </picture>
              </div>
              <figcaption style={{ marginTop: 10, textAlign: "right" }}>
                <Mono color="#C9CDD6" spacing="0.08em">M35-LR · CONCEPT RENDER · UNBUILT</Mono>
              </figcaption>
            </figure>
          </div>
        </section>
      )}

      <section aria-label="Chassis lineup" style={{ background: "#0E0E10", color: C.white, borderBottom: "1px solid " + C.hairDark, padding: "48px 0" }}>
        <div style={wrap}>
          <div style={{ marginBottom: 22 }}>
            <Mono color={C.amber}>CHASSIS LINEUP</Mono>
            <h2 style={{ fontFamily: DISPLAY, fontSize: "clamp(24px, 3vw, 32px)", letterSpacing: "-0.02em", margin: "8px 0 6px", color: C.white }}>Two chassis, two stages</h2>
            <p style={{ margin: 0, color: "#B8BDC9", fontSize: 15, maxWidth: 720, lineHeight: 1.6 }}>
              The M35-E is the current 3.5-inch prototype. The M35-LR is a newer 5-inch cell-spine design that exists only as CAD: unbuilt, unflown, nothing weighed.
            </p>
            <p style={{ margin: "6px 0 0", color: C.white, fontSize: 15, maxWidth: 720, lineHeight: 1.6, fontWeight: 600 }}>
              M35-E is the build-it-yourself entry; M35-LR is the fleet target.
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: 20 }}>
            <div style={{ border: "1px solid " + C.hairDark, borderRadius: 12, padding: 24, background: "#111216", display: "flex", flexDirection: "column" }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center", justifyContent: "space-between" }}>
                <Mono color={C.mutedDark}>M35-E · 3.5-INCH FDM · CHASSIS/S</Mono>
                <Mono color={C.amber}>CURRENT PROTOTYPE</Mono>
              </div>
              <div style={{ height: 150, margin: "14px 0 6px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <img src="/renders/hero-drone.png" alt="Concept render of the M35-E 3.5-inch prototype quadrotor on a dark studio background" style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain", display: "block", mixBlendMode: "lighten" }} />
              </div>
              <h3 style={{ fontFamily: DISPLAY, fontSize: 26, margin: "10px 0 8px", color: C.white }}>245–260 g · 4–5 min</h3>
              <p style={{ margin: "0 0 18px", color: C.mutedDark, fontSize: 15, lineHeight: 1.6 }}>Expected mass and practical endurance, range only; never flown. The original 3.5-inch FDM-printed INAV prototype stays live at /chassis/S as the baseline.</p>
              {/* DECISION-PENDING-PARTNER: Option B — M35-E entry kit $549 · BNF $658 (BNF kept at $658), indicative, not for public sale, never final. Entry kit, thin margin by design (~17.7% at 12% RMA/250u); not the margin SKU. See 08-business/pricing-memo.md. */}
              <p style={{ margin: "-8px 0 18px", color: C.white, fontSize: 14.5, lineHeight: 1.6 }}><strong>Entry kit: kit $549 · BNF $658</strong> <span style={{ color: C.mutedDark }}>· indicative, not for public sale</span></p>
              <div style={{ marginTop: "auto" }}>
                <a href="/chassis/S" style={{ color: C.white, border: "1px solid rgba(255,255,255,0.22)", padding: "10px 16px", borderRadius: 999, fontSize: 13, fontWeight: 600, textDecoration: "none", display: "inline-block" }}>Open chassis/S (M35-E)</a>
              </div>
            </div>
            <div style={{ border: "1px solid rgba(232,163,61,0.45)", borderRadius: 12, padding: 24, background: "#141519", display: "flex", flexDirection: "column" }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center", justifyContent: "space-between" }}>
                <Mono color="#E8A33D">M35-LR · 5.0-INCH CELL-SPINE</Mono>
                <Mono color="#E8A33D">CAD CONCEPT · UNBUILT · ZERO PARTS WEIGHED</Mono>
              </div>
              <div className="lr-lineup-thumb" style={{ margin: "14px 0 6px", aspectRatio: "16 / 9", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <img className="lr-hero-img" src="/renders/lr-hero.png" alt="Concept render, unbuilt: M35-LR 5-inch cell-spine quadrotor in a dark studio, three-quarter front view, with exposed 3x18650 cells and amber collars" style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain", display: "block" }} />
              </div>
              <h3 style={{ fontFamily: DISPLAY, fontSize: 26, margin: "10px 0 8px", color: C.white }}>236 g AUW target (CAD estimate) · 24–28 min outdoor (est) · 33 min calm-air cruise target (unbuilt)</h3>
              <p style={{ margin: "0 0 6px", color: "#B8BDC9", fontSize: 15, lineHeight: 1.6 }}>3×18650, cell spine: visible cylinders, 39.4 mm waist, amber collars, inverted 25.5 AIO, nothing on top.</p>
              <p style={{ margin: "0 0 18px", color: C.mutedDark, fontSize: 13.5, lineHeight: 1.6 }}>Every M35-LR mass is a CAD estimate; the 236 g target is under the 250 g FAA threshold (14 CFR 44809 under 250 g; registration and Remote ID at or over 250 g; Part 107 for any flight for pay). 24–28 min is the outdoor estimate; the 33 min figure is an unbuilt calm-air cruise target, not a flight result. $749 target build (volume target) · indicative, not for public sale.</p>
              <p style={{ margin: "-10px 0 6px", color: "#B8BDC9", fontFamily: MONO, fontSize: 12.5, lineHeight: 1.6 }}>1404 3600 KV · 5×2 bi-blade · 3S 18650 (3000 mAh) · 25 A AIO · 236 g target</p>
              <p style={{ margin: "0 0 18px", color: C.mutedDark, fontSize: 12.5, lineHeight: 1.6 }}>1404 3600 KV + 5×2 at 3S is the bench gate: ≥ 7.5 g/W at 60 g/motor before any build.</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: "auto" }}>
                <a href="/build-files#m35-lr" style={{ color: "#1A1206", background: "#E8A33D", padding: "10px 16px", borderRadius: 999, fontSize: 13, fontWeight: 600, textDecoration: "none" }}>View spec card &amp; CAD</a>
                <a href="/02-airframe/cad/m35-lr-5.0.stl" download style={{ color: C.white, border: "1px solid rgba(255,255,255,0.22)", padding: "10px 16px", borderRadius: 999, fontSize: 13, fontWeight: 600, textDecoration: "none" }}>Download M35-LR STL</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section style={{ background: C.obsidian, color: C.white, padding: "28px 0 80px", borderTop: "1px solid " + C.hairDark }}>
        <div style={wrap}>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: 16, marginBottom: 24 }}>
            <div>
              <Mono color={C.amber}>Built like a honeybadger</Mono>
              <H2 dark size="clamp(28px, 3.6vw, 42px)">
                Three ways it gets back in the air
              </H2>
            </div>
            <div className="scenario-tabs" role="tablist" aria-label="Built like a honeybadger" style={{ display: "flex", flexWrap: "wrap", gap: 6, padding: 5, borderRadius: 999, border: "1px solid " + C.hairDark, background: "rgba(255,255,255,0.03)" }}>
              {SCENARIOS.map((s) => {
                const active = s.id === scenario;
                return (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className="bg-pill"
                    onClick={() => setScenario(s.id)}
                    style={{
                      minHeight: 44,
                      padding: "8px 18px",
                      borderRadius: 999,
                      border: "none",
                      background: active ? C.amber : "transparent",
                      color: active ? "#1A1206" : C.mutedDark,
                      fontFamily: MONO,
                      fontSize: 12.5,
                      letterSpacing: "0.06em",
                      textTransform: "uppercase",
                      cursor: "pointer",
                      fontWeight: 500,
                    }}
                  >
                    {s.pill}
                  </button>
                );
              })}
            </div>
          </div>
          <div
            key={sc.id}
            className="bg-fade"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: 28,
              alignItems: "center",
              border: "1px solid " + C.hairDark,
              borderRadius: 24,
              padding: 18,
              background: "linear-gradient(180deg, rgba(255,255,255,0.035), rgba(255,255,255,0.01))",
            }}
          >
            <Render src={sc.img} alt={sc.alt} />
            <div style={{ padding: "8px 14px 14px" }}>
              <Mono color={C.amber}>{sc.pill}</Mono>
              <h3 style={{ fontFamily: DISPLAY, fontWeight: 700, letterSpacing: "-0.03em", fontSize: "clamp(26px, 3vw, 38px)", lineHeight: 1.08, margin: "10px 0 12px" }}>{sc.title}</h3>
              <p style={{ fontSize: 16, lineHeight: 1.65, color: C.mutedDark, margin: "0 0 22px" }}>{sc.text}</p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))", gap: 10 }}>
                {sc.metrics.map((m) => (
                  <div key={m.k} style={{ borderTop: "1px solid rgba(224,145,50,0.5)", paddingTop: 10 }}>
                    <div style={{ fontFamily: DISPLAY, fontSize: m.v.length > 9 ? 18 : 28, fontWeight: 700, letterSpacing: "-0.02em", wordBreak: "break-word" }}>{m.v}</div>
                    <div style={{ marginTop: 4 }}>
                      <Mono color={C.mutedDark}>{m.k}</Mono>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section style={{ background: C.paper, padding: "72px 0" }}>
        <div style={wrap}>
          <div style={{ position: "relative", overflow: "hidden", borderRadius: 28, background: C.night, color: C.white, border: "1px solid " + C.hairDark, padding: "clamp(32px, 6vw, 72px) clamp(22px, 5vw, 72px)" }}>
            <pre
              className="binary-backdrop"
              aria-hidden="true"
              role="presentation"
              style={{
                position: "absolute",
                inset: 0,
                margin: 0,
                padding: 16,
                fontFamily: MONO,
                fontSize: 13,
                lineHeight: 1.5,
                color: "rgba(224,145,50,0.16)",
                whiteSpace: "pre",
                overflow: "hidden",
                maskImage: "linear-gradient(100deg, transparent 0%, rgba(0,0,0,0.25) 40%, black 100%)",
                WebkitMaskImage: "linear-gradient(100deg, transparent 0%, rgba(0,0,0,0.25) 40%, black 100%)",
                pointerEvents: "none",
              }}
            >
              {BINARY}
            </pre>
            <div style={{ position: "relative", maxWidth: 820 }}>
              <Mono color={C.amber}>The Bungah promise</Mono>
              <p style={{ fontFamily: DISPLAY, fontWeight: 700, letterSpacing: "-0.035em", fontSize: "clamp(32px, 5vw, 60px)", lineHeight: 1.05, margin: "16px 0 18px" }}>
                No glued shells. No factory depot. <Serif color={C.amber}>No rented sky.</Serif>
              </p>
              <p style={{ fontSize: 18, lineHeight: 1.7, color: "#D3D7DE", margin: "0 0 22px", maxWidth: 640 }}>
                <Serif>Hardware you can open, firmware you can read, and files that stay yours.</Serif> Open GPL-3.0 firmware you flash yourself. A frame released under CERN-OHL-S-2.0, so modified frames stay open. Documentation under CC-BY-SA-4.0.
              </p>
              <div className="manifesto-pills" style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                <Pill dark amber>
                  OPEN GPL-3.0 FIRMWARE YOU FLASH YOURSELF
                </Pill>
                <Pill dark>SCREWDRIVER-REPAIRABLE · 1.5/2.0 MM HEX</Pill>
                <Pill dark>RECIPROCAL OPEN HARDWARE</Pill>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section style={{ background: C.paper, padding: "0 0 80px" }}>
        <div style={wrap}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 32, alignItems: "center", marginBottom: 36 }}>
            <div>
              <Mono color={C.amberInk}>Honeybadger repairability</Mono>
              <H2>Break it. Print it. Fly again.</H2>
              <Lead>Spare parts are screwdriver-repairable. For mechanical damage the policy is to ship spare parts rather than take the aircraft back.</Lead>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                <Pill>1.5 / 2.0 MM HEX</Pill>
                <Pill>ZERO PROPRIETARY ADHESIVES</Pill>
                <Pill>NO SEALED SHELLS</Pill>
              </div>
            </div>
            <Render src="/renders/repair-kit.png" alt="Concept render: overhead flat-lay of spare drone arms, propellers, TPU bumpers, a hex driver and M2 screws" />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 14 }}>
            {SPARES.map((s) => (
              <div key={s.item} className="bg-card" style={{ border: "1px solid " + C.line, borderRadius: 18, padding: 22, background: C.white }}>
                <Mono color={C.muted}>{s.ref}</Mono>
                <div style={{ fontFamily: DISPLAY, fontSize: 40, fontWeight: 700, letterSpacing: "-0.035em", margin: "10px 0 4px" }}>{s.price}</div>
                <div style={{ fontSize: 15, fontWeight: 600, lineHeight: 1.4 }}>{s.item}</div>
                <div style={{ marginTop: 12 }}>
                  <Mono color={C.muted}>{s.tool}</Mono>
                </div>
              </div>
            ))}
          </div>
          <p style={{ fontSize: 13, color: C.muted, margin: "16px 0 0" }}>Spare prices are indicative / estimate. Not for public sale.</p>
        </div>
      </section>

      <section style={{ background: C.obsidian, color: C.white, padding: "80px 0" }}>
        <div style={wrap}>
          <Mono color={C.amber}>Honest comparison</Mono>
          <H2 dark>Where v0.1 stands against sealed-shell drones</H2>
          <Lead dark>Open and repairable is the trade. On flight time, sensing and video, v0.1 is far behind, and none of it has been measured or flown yet.</Lead>
          <p className="table-scroll-hint" style={{ color: C.mutedDark }}>Swipe sideways to see every comparison column.</p>
          <div style={{ overflowX: "auto", border: "1px solid " + C.hairDark, borderRadius: 18, background: C.ink2 }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14, minWidth: 900 }}>
              <thead>
                <tr style={{ textAlign: "left" }}>
                  {["", "DJI Mini 5 Pro", "M35-E v0.1", "M35-LR v0.2 (CAD)", "Status"].map((h, i) => (
                    <th key={i} style={{ padding: "16px 18px", borderBottom: "1px solid " + C.hairDark }}>
                      <Mono color={C.mutedDark}>{h}</Mono>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {([
                  ["Flight weight", "249.9 g ±4 (DJI spec)", "224.36 g planning; expect 245–260 g", "236 g CAD est", "Unmeasured · LR: CAD CONCEPT · UNBUILT"],
                  ["Practical endurance", "~34–36 min (marketing)", "4–5 min practical", "24–28 min outdoor est · 33 min calm-air (unbuilt)", "Range only; never flown"],
                  ["Position hold", "Vision + GNSS + LiDAR", "GPS-only outdoor, 1.5–2.5 m drift; no indoor hold", "GPS-only", "Known issue"],
                  ["Video link", "Proprietary O4 HD digital", "Analog 5.8 GHz, single linear antenna", "Analog", "Known issue"],
                  ["Repairability", "Factory depot / glued shell", "Open hardware, screwdriver-repairable", "Open hardware, screwdriver-repairable", "Differentiator"],
                  ["Remote ID", "Built-in", "Dronetag BS (RID000000257)", "External module if ≥ 250 g or Part 107 (not selected)", "Required if ≥ 250 g or Part 107"],
                  [
                    "Price",
                    <>
                      ~$760–770 (
                      <a
                        href="https://www.djiusa.com/products/dji-mini-5-pro"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: C.amber, textDecoration: "underline" }}
                      >
                        Focus Global Digital Limited, authorized DJI reseller (djiusa.com), $759 base, checked 2026-12-21
                      </a>
                      )
                    </>,
                    "$549 kit / $658 BNF · indicative, not for public sale",
                    "$749 target · indicative, not for public sale",
                    "Indicative — not for public sale",
                  ],
                ] as ReactNode[][]).map((r) => (
                  <tr key={String(r[0])}>
                    {r.map((c, i) => (
                      <td
                        key={i}
                        style={{
                          padding: "15px 18px",
                          borderBottom: "1px solid " + C.hairDark,
                          fontWeight: i === 0 || i === 2 || i === 3 ? 600 : 400,
                          color: i === 4 ? C.amber : i === 1 ? C.mutedDark : C.white,
                          verticalAlign: "top",
                        }}
                      >
                        {c}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="legal-price-footnote" style={{ fontSize: 13.5, color: C.mutedDark, margin: "14px 0 0" }}>
            ≥250 g: FAA registration + Remote ID · flights for money: Part 107 · see{" "}
            <a href="/files/legal.md" style={{ color: C.amber, textDecoration: "underline" }}>
              legal.md
            </a>
            .
          </p>
        </div>
      </section>

      <section style={{ background: C.paper, padding: "80px 0" }}>
        <div style={wrap}>
          <div style={{ position: "relative", overflow: "hidden", borderRadius: 28, background: C.night, color: C.white, border: "1px solid " + C.hairDark, padding: "clamp(28px, 4.5vw, 52px)" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 28 }}>
              <div>
                <Mono color={C.amber}>ROADMAP.md · PLANNING / TARGETS ONLY</Mono>
                <H2 dark size="clamp(28px, 3.6vw, 42px)">
                  Two chassis, one spine — where v0.1 stands and what v0.2 changes
                </H2>
                <Lead dark>A candid plan for why v0.1 flies 4–5 min practical and what each revision changes. Every figure after v0.1 is a target, not a promised spec or ship date.</Lead>
                <Btn dark kind="glass" onClick={() => navigate("/specs")}>
                  See the roadmap & exit gates
                </Btn>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 18 }}>
                {[
                  { id: "v0.1", name: "M35-E", flight: "4–5 min practical", label: "NOW", current: true },
                  { id: "v0.2", name: "M35-LR", flight: "24–28 min outdoor (est) · 33 min calm-air", label: "CAD CONCEPT · UNBUILT", current: false },
                  { id: "v0.3", name: "LR + 2-axis / 4K module", flight: "TARGET 26–30 min", label: "TARGETS / UNVERIFIED", current: false },
                  { id: "v1.0", name: "folding arms · integrated PCB", flight: "TARGET 30+ min", label: "TARGETS / UNVERIFIED", current: false },
                ].map((s) => (
                  <div key={s.id} style={{ borderTop: "2px solid " + (s.current ? C.amber : "rgba(255,255,255,0.16)"), paddingTop: 12 }}>
                    <Mono color={s.current ? C.amber : C.mutedDark}>{s.id}</Mono>
                    <div style={{ fontSize: 14, fontWeight: 600, margin: "6px 0 2px", color: C.white }}>{s.name}</div>
                    <div style={{ fontFamily: DISPLAY, fontSize: 20, fontWeight: 700, letterSpacing: "-0.02em", margin: "4px 0 6px", lineHeight: 1.2 }}>{s.flight}</div>
                    <Mono color={s.current ? C.mutedDark : C.amber}>{s.label}</Mono>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
