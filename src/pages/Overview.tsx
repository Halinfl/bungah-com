import { type ReactNode, useState } from "react";
import { useNavigate } from "react-router-dom";
import { BINARY, C, DISPLAY, GITHUB_ISSUES, GITHUB_REPO, MONO, RENDER_LABEL, ROADMAP, SCENARIOS, SPARES } from "../data/site";
import { Brackets, Btn, H2, Lead, Mono, Pill, Render, Serif, wrap } from "../components/ui";

export default function Overview() {
  const navigate = useNavigate();
  const [scenario, setScenario] = useState("repair");
  const sc = SCENARIOS.find((s) => s.id === scenario) || SCENARIOS[0];

  return (
    <main>
      <section className="hero-section" style={{ position: "relative", background: C.obsidian, color: C.white, overflow: "hidden", minHeight: 640 }}>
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
                href="/files/BUILD-GUIDE.md"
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
                  href="/files/02-airframe/cad/m35e-frame.stl"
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
                <span className="hero-stl-sha" style={{ fontFamily: MONO, fontSize: 11.5, color: C.mutedDark, whiteSpace: "nowrap" }} title="sha256 9792596ac578013f600ac73a752c8cfe0a6124c492caa27408ef0d1da396e4d6">
                  sha256 9792596a…e4d6 · 5,956 tris · watertight
                </span>
              </div>
              <a
                href="/files/KNOWN-ISSUES.md"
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
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14, minWidth: 680 }}>
              <thead>
                <tr style={{ textAlign: "left" }}>
                  {["", "DJI Mini 5 Pro (reference)", "Bungah M35-E v0.1", "Status"].map((h, i) => (
                    <th key={i} style={{ padding: "16px 18px", borderBottom: "1px solid " + C.hairDark }}>
                      <Mono color={C.mutedDark}>{h}</Mono>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {([
                  ["Flight weight", "249.9 g ±4 (DJI spec)", "224.36 g planning; expect 245–260 g", "Unmeasured"],
                  ["Practical endurance", "~34–36 min (marketing)", "4–5 min practical", "Range only; never flown"],
                  ["Position hold", "Vision + GNSS + LiDAR", "GPS-only outdoor, 1.5–2.5 m drift; no indoor hold", "Known issue"],
                  ["Video link", "Proprietary O4 HD digital", "Analog 5.8 GHz, single linear antenna", "Known issue"],
                  ["Repairability", "Factory depot / glued shell", "Open hardware, screwdriver-repairable", "Differentiator"],
                  ["Remote ID", "Built-in", "Dronetag BS (RID000000257)", "Required if ≥ 250 g or Part 107"],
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
                        DJI USA store, $759 base
                      </a>
                      )
                    </>,
                    "$868 assembled / $658 kit",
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
                          fontWeight: i === 0 || i === 2 ? 600 : 400,
                          color: i === 3 ? C.amber : i === 1 ? C.mutedDark : C.white,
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
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 28, alignItems: "center" }}>
              <div>
                <Mono color={C.amber}>ROADMAP.md · PLANNING / TARGETS ONLY</Mono>
                <H2 dark size="clamp(28px, 3.6vw, 42px)">
                  From 4–5 min today to DJI Mini-class, in four stages
                </H2>
                <Lead dark>A candid plan for why v0.1 flies 4–5 min practical and what each revision changes. Every figure after v0.1 is a target, not a promised spec or ship date.</Lead>
                <Btn dark kind="glass" onClick={() => navigate("/specs")}>
                  See the roadmap & exit gates
                </Btn>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(110px, 1fr))", gap: 10 }}>
                {ROADMAP.map((s) => (
                  <div key={s.id} style={{ borderTop: "2px solid " + (s.current ? C.amber : "rgba(255,255,255,0.16)"), paddingTop: 12 }}>
                    <Mono color={s.current ? C.amber : C.mutedDark}>{s.id}</Mono>
                    <div style={{ fontFamily: DISPLAY, fontSize: 24, fontWeight: 700, letterSpacing: "-0.02em", margin: "8px 0 4px" }}>{s.current ? "4–5 min" : s.flight}</div>
                    <Mono color={s.current ? C.mutedDark : C.amber}>{s.current ? "PRACTICAL · NOW" : "TARGETS / UNVERIFIED"}</Mono>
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
