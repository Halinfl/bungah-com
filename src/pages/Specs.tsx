import { useState, type ChangeEvent, type CSSProperties } from "react";
import { GH_ISSUES, GH_OPEN_ISSUES } from "../data/artifacts";
import { BOM, C, DISPLAY, GITHUB_ISSUES, ISSUES, MONO, ROADMAP, SANS } from "../data/site";
import { Brackets, CadSheet, H2, Lead, MassGauge, Mono, Pill, wrap } from "../components/ui";

export default function Specs() {
  const [bomTag, setBomTag] = useState<"ALL" | "CAD" | "ESTIMATE" | "SOURCED">("ALL");
  const [bomQuery, setBomQuery] = useState("");
  const [showZero, setShowZero] = useState(false);
  const [openIssue, setOpenIssue] = useState<string | null>("01");

  const shownBom = BOM.filter(
    (b) => (showZero || b.qty > 0) && (bomTag === "ALL" || b.tag === bomTag) && (b.id + " " + b.part).toLowerCase().includes(bomQuery.toLowerCase()),
  );

  const chip = (label: string, active: boolean, onClick: () => void, mono?: boolean) => (
    <button
      key={label}
      type="button"
      className="bg-pill"
      onClick={onClick}
      aria-pressed={active}
      style={{
        minHeight: 44,
        padding: "8px 18px",
        borderRadius: 999,
        border: "1px solid " + (active ? C.ink : "#CFCBC2"),
        background: active ? C.ink : C.white,
        color: active ? C.white : C.text,
        fontFamily: mono ? MONO : SANS,
        fontSize: mono ? 12.5 : 14,
        fontWeight: 600,
        cursor: "pointer",
        letterSpacing: mono ? "0.06em" : undefined,
      }}
    >
      {label}
    </button>
  );

  const inputStyle: CSSProperties = {
    minHeight: 44,
    padding: "8px 18px",
    borderRadius: 999,
    border: "1px solid #CFCBC2",
    fontFamily: SANS,
    fontSize: 14,
    flex: "1 1 200px",
    minWidth: 0,
    background: C.white,
    color: C.text,
  };

  return (
    <main>
      <section style={{ position: "relative", background: C.obsidian, color: C.white, padding: "72px 0 56px", overflow: "hidden" }}>
        <Brackets inset={14} size={22} />
        <div aria-hidden style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)", backgroundSize: "32px 32px" }} />
        <div style={{ ...wrap, position: "relative" }}>
          <Mono color={C.amber}>Planning figures · nothing weighed</Mono>
          <h1 style={{ fontFamily: DISPLAY, fontWeight: 700, letterSpacing: "-0.035em", fontSize: "clamp(40px, 6vw, 68px)", lineHeight: 1, margin: "14px 0 16px" }}>Specs & known issues</h1>
          <Lead dark>Every number here is a planning figure from CAD, a vendor sheet, or an estimate. None has been measured on a scale, and the aircraft has never flown.</Lead>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            <Pill dark amber>
              0/5 MEASURED
            </Pill>
            <Pill dark amber>
              NEVER FLOWN
            </Pill>
            <Pill dark>7 OPEN ISSUES</Pill>
            <Pill dark>{GH_OPEN_ISSUES + " OPEN ON GITHUB"}</Pill>
          </div>
        </div>
      </section>

      <section style={{ background: C.paper, padding: "64px 0" }}>
        <div style={wrap}>
          <Mono color={C.amberInk}>Mass budget</Mono>
          <H2>Planning weight vs. what to expect</H2>
          <div style={{ border: "1px solid " + C.line, borderRadius: 20, background: C.white, padding: "28px 24px 20px" }}>
            <MassGauge />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 12, marginTop: 16 }}>
            {[
              ["145.36 g", "Planning dry mass", false],
              ["79.00 g", "Battery (datasheet upper band)", false],
              ["224.36 g", "Planning ready-to-fly weight", false],
              ["245–260 g", "Expected real builds", true],
            ].map((x) => (
              <div key={String(x[1])} className="bg-card" style={{ background: C.white, border: "1px solid " + C.line, borderRadius: 16, padding: 18 }}>
                <div style={{ fontFamily: DISPLAY, fontSize: 30, fontWeight: 700, letterSpacing: "-0.03em", color: x[2] ? C.amberInk : C.text }}>{x[0]}</div>
                <div style={{ marginTop: 4 }}>
                  <Mono color={C.muted}>{x[1]}</Mono>
                </div>
              </div>
            ))}
          </div>
          <p style={{ fontSize: 14, lineHeight: 1.6, color: C.muted, marginTop: 16 }}>
            Production weight check: ≤ 233.00 g. Measured so far: 0/5 mandatory components. Any build at or over 250.00 g needs FAA registration and Remote ID.
          </p>
        </div>
      </section>

      <section style={{ background: C.paper, padding: "0 0 64px" }}>
        <div style={wrap}>
          <Mono color={C.amberInk}>02-airframe/cad/frame.scad · M35-E</Mono>
          <H2>The frame, as designed</H2>
          <CadSheet />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 12, marginTop: 16 }}>
            {[
              ["156.00 mm", "Diagonal wheelbase"],
              ["125.25 × 125.25 × 22.00 mm", "Bounding box"],
              ["5,956", "STL triangles · watertight"],
              ["38.00 g", "Frame, CAD planning · unweighed"],
            ].map((x) => (
              <div key={x[1]} className="bg-card" style={{ background: C.white, border: "1px solid " + C.line, borderRadius: 16, padding: 18 }}>
                <div style={{ fontFamily: DISPLAY, fontSize: x[0].length > 12 ? 20 : 30, fontWeight: 700, letterSpacing: "-0.03em" }}>{x[0]}</div>
                <div style={{ marginTop: 4 }}>
                  <Mono color={C.muted}>{x[1]}</Mono>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: C.obsidian, color: C.white, padding: "80px 0" }}>
        <div style={wrap}>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: 16 }}>
            <div>
              <Mono color={C.amber}>ROADMAP.md · PLANNING / TARGETS ONLY</Mono>
              <H2 dark>Honest engineering roadmap</H2>
            </div>
            <Pill dark amber>
              POST-v0.1 FIGURES: TARGETS / UNVERIFIED
            </Pill>
          </div>
          <Lead dark>
            Why v0.1-prototype flies 4–5 min practical today, what each revision changes, and what it actually takes to reach DJI Mini-class standards (&lt; 249 g, 30+ min target, stabilized 4K digital video, solid position hold) without closed-cloud lock-in. Nothing beyond v0.1-prototype is built, weighed or flown.
          </Lead>
          <div style={{ position: "relative", height: 4, borderRadius: 999, background: "linear-gradient(90deg, " + C.amber + " 0%, " + C.amber + " 22%, rgba(224,145,50,0.25) 30%, rgba(255,255,255,0.10) 100%)", margin: "8px 0 22px" }} />
          <ol style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 14 }}>
            {ROADMAP.map((s, i) => (
              <li
                key={s.id}
                className="bg-card"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  border: "1px solid " + (s.current ? "rgba(224,145,50,0.75)" : C.hairDark),
                  borderRadius: 20,
                  padding: 22,
                  background: s.current ? "linear-gradient(180deg, rgba(224,145,50,0.12), " + C.ink2 + " 45%)" : C.ink2,
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                  <Mono color={s.current ? C.amber : C.mutedDark}>{"0" + (i + 1) + " · " + s.when}</Mono>
                  {s.current ? <Mono color={C.amber}>CURRENT</Mono> : <Mono color={C.mutedDark}>NOT BUILT</Mono>}
                </div>
                <div style={{ fontFamily: DISPLAY, fontSize: 30, fontWeight: 700, letterSpacing: "-0.03em", margin: "12px 0 2px" }}>{s.id}</div>
                <div style={{ fontSize: 15, fontWeight: 600 }}>{s.name}</div>
                <div style={{ marginTop: 4 }}>
                  <Mono color={C.mutedDark}>{s.sub}</Mono>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, margin: "18px 0 14px", paddingTop: 14, borderTop: "1px solid " + C.hairDark }}>
                  <div>
                    <div style={{ fontFamily: DISPLAY, fontSize: 22, fontWeight: 700, letterSpacing: "-0.02em" }}>{s.flight}</div>
                    <Mono color={C.mutedDark}>{s.current ? "Range only · never flown" : "Flight · target"}</Mono>
                  </div>
                  <div>
                    <div style={{ fontFamily: DISPLAY, fontSize: 22, fontWeight: 700, letterSpacing: "-0.02em" }}>{s.auw}</div>
                    <Mono color={C.mutedDark}>{s.current ? "Unmeasured" : "Weight · target"}</Mono>
                  </div>
                </div>
                {!s.current && (
                  <div style={{ marginBottom: 12 }}>
                    <Pill dark amber>
                      TARGETS / UNVERIFIED
                    </Pill>
                  </div>
                )}
                {s.current && (
                  <div style={{ marginBottom: 12 }}>
                    <Pill dark amber>
                      PROTOTYPE · 0/5 MEASURED
                    </Pill>
                  </div>
                )}
                <ul style={{ margin: "0 0 16px", paddingLeft: 18, fontSize: 13.5, lineHeight: 1.6, color: C.mutedDark }}>
                  {s.changes.map((c) => (
                    <li key={c} style={{ marginBottom: 4 }}>
                      {c}
                    </li>
                  ))}
                </ul>
                <div style={{ marginTop: "auto", padding: "12px 14px", borderRadius: 12, border: "1px dashed " + (s.current ? "rgba(224,145,50,0.6)" : "rgba(255,255,255,0.18)"), background: "rgba(255,255,255,0.02)" }}>
                  <Mono color={s.current ? C.amber : C.mutedDark}>Exit gate</Mono>
                  <ul style={{ margin: "6px 0 0", paddingLeft: 16, fontSize: 13, lineHeight: 1.6, color: "#D3D7DE" }}>
                    {s.gate.map((g) => (
                      <li key={g}>{g}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
          <p style={{ fontSize: 13.5, lineHeight: 1.65, color: C.mutedDark, marginTop: 16 }}>
            All post-v0.1 figures are <strong style={{ color: C.amber }}>TARGETS / UNVERIFIED</strong>: engineering goals, not measured specifications or promised ship dates. No target may be presented as a spec before the preceding stage's physical exit gate is closed. What stays non-negotiable at v1.0: open firmware, user-owned hardware, offline-first operation, and field repairability without closed-cloud telemetry or bricking.
          </p>
        </div>
      </section>

      <section style={{ background: C.paper2, padding: "64px 0" }}>
        <div style={wrap}>
          <Mono color={C.amberInk}>03-power/bom.csv</Mono>
          <H2>Bill of materials</H2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center", marginBottom: 16 }}>
            {(["ALL", "CAD", "ESTIMATE", "SOURCED"] as ("ALL" | "CAD" | "ESTIMATE" | "SOURCED")[]).map((t) => chip(t, bomTag === t, () => setBomTag(t), true))}
            <input aria-label="Search parts" placeholder="Search parts…" value={bomQuery} onChange={(e: ChangeEvent<HTMLInputElement>) => setBomQuery(e.target.value)} style={inputStyle} />
            <button
              type="button"
              className="bg-pill"
              onClick={() => setShowZero(!showZero)}
              aria-pressed={showZero}
              style={{
                minHeight: 44,
                padding: "8px 18px",
                borderRadius: 999,
                border: "1px solid " + (showZero ? C.amberDeep : "#CFCBC2"),
                background: C.white,
                color: C.text,
                fontFamily: SANS,
                fontSize: 14,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              {showZero ? "Hide" : "Show"} qty-0 rows
            </button>
          </div>
          <p className="table-scroll-hint" style={{ color: C.muted }}>Swipe sideways to see mass, tag, and price columns.</p>
          <div style={{ overflowX: "auto", border: "1px solid " + C.line, borderRadius: 18, background: C.white }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14, minWidth: 720 }}>
              <thead>
                <tr style={{ textAlign: "left", background: C.paper }}>
                  {["ID", "Part", "Qty", "Mass (g)", "Mass tag", "Measured", "Qty-1 price"].map((h, i) => (
                    <th key={h} style={{ padding: "14px 14px", borderBottom: "1px solid " + C.line, textAlign: i === 2 || i === 3 || i === 6 ? "right" : "left" }}>
                      <Mono color={C.muted}>{h}</Mono>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {shownBom.map((b) => (
                  <tr key={b.id} style={{ opacity: b.qty === 0 ? 0.55 : 1 }}>
                    <td style={{ padding: "12px 14px", borderBottom: "1px solid " + C.line, fontFamily: MONO, fontSize: 13 }}>{b.id}</td>
                    <td style={{ padding: "12px 14px", borderBottom: "1px solid " + C.line }}>{b.part}</td>
                    <td style={{ padding: "12px 14px", borderBottom: "1px solid " + C.line, textAlign: "right" }}>{b.qty}</td>
                    <td style={{ padding: "12px 14px", borderBottom: "1px solid " + C.line, textAlign: "right", fontVariantNumeric: "tabular-nums", fontFamily: MONO, fontSize: 13 }}>{b.mass.toFixed(2)}</td>
                    <td style={{ padding: "12px 14px", borderBottom: "1px solid " + C.line }}>
                      <Pill>{b.tag}</Pill>
                    </td>
                    <td style={{ padding: "12px 14px", borderBottom: "1px solid " + C.line }}>
                      <Pill amber>NO</Pill>
                    </td>
                    <td style={{ padding: "12px 14px", borderBottom: "1px solid " + C.line, textAlign: "right", fontVariantNumeric: "tabular-nums" }}>{"$" + b.usd.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={{ fontSize: 13, color: C.muted, marginTop: 10 }}>
            {shownBom.length} rows shown. Purchasable parts total $518.91 bought one at a time. Tags: CAD = modeled, ESTIMATE = estimated, SOURCED = vendor figure.{" "}
            <a href="/files/03-power/bom.csv" download>
              Download bom.csv
            </a>
          </p>
        </div>
      </section>

      <section style={{ background: C.obsidian, color: C.white, padding: "72px 0" }}>
        <div style={wrap}>
          <Mono color={C.amber}>KNOWN-ISSUES.md · 7 open</Mono>
          <H2 dark>Known issues</H2>
          <Lead dark>All seven are active and unresolved. Do not treat this aircraft as production-ready.</Lead>
          <p style={{ margin: "-8px 0 20px" }}>
            <a href={GITHUB_ISSUES} target="_blank" rel="noopener noreferrer" style={{ color: C.amber, fontWeight: 600, fontSize: 15 }}>
              Track &amp; report bugs on GitHub ↗
            </a>
          </p>
          <div className="gh-issues" style={{ margin: "0 0 20px", border: "1px solid " + C.hairDark, borderRadius: 16, padding: "14px 18px" }}>
            <Mono color={C.amber}>GitHub issues · generated at build from Halinfl/bungah-m35e</Mono>
            <ul style={{ listStyle: "none", padding: 0, margin: "10px 0 0", display: "flex", flexDirection: "column", gap: 6 }}>
              {GH_ISSUES.map((i) => (
                <li key={i.number} style={{ fontSize: 14 }}>
                  <a href={"https://github.com/Halinfl/bungah-m35e/issues/" + i.number} target="_blank" rel="noopener noreferrer" style={{ color: C.amber, fontWeight: 600 }}>
                    {"#" + i.number}
                  </a>{" "}
                  {i.title}{" "}
                  <span style={{ fontFamily: MONO, fontSize: 12, color: C.mutedDark }}>{"[" + i.labels.join(", ") + "] · " + i.state.toLowerCase()}</span>
                </li>
              ))}
            </ul>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {ISSUES.map((it) => {
              const open = openIssue === it.n;
              return (
                <div
                  key={it.n}
                  style={{
                    border: "1px solid " + (open ? "rgba(224,145,50,0.7)" : C.hairDark),
                    borderRadius: 16,
                    background: open ? "linear-gradient(90deg, rgba(224,145,50,0.08), " + C.ink2 + " 40%)" : C.ink2,
                    overflow: "hidden",
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIssue(open ? null : it.n)}
                    aria-expanded={open}
                    style={{ width: "100%", minHeight: 64, display: "flex", alignItems: "center", gap: 16, padding: "12px 20px", background: "none", border: "none", color: C.white, cursor: "pointer", textAlign: "left" }}
                  >
                    <span style={{ fontFamily: DISPLAY, color: C.amber, fontSize: 22, fontWeight: 700, letterSpacing: "-0.02em", width: 34 }}>{it.n}</span>
                    <span style={{ flex: 1, fontSize: 16, fontWeight: 600, fontFamily: DISPLAY }}>{it.title}</span>
                    <span style={{ fontFamily: MONO, fontSize: 12, color: C.amber, border: "1px solid rgba(224,145,50,0.5)", borderRadius: 999, padding: "3px 10px", letterSpacing: "0.08em" }}>OPEN</span>
                    <span aria-hidden style={{ width: 20, textAlign: "center", color: C.mutedDark, fontSize: 20 }}>
                      {open ? "−" : "+"}
                    </span>
                  </button>
                  {open && (
                    <p className="bg-fade" style={{ margin: 0, padding: "0 20px 20px 70px", fontSize: 15, lineHeight: 1.7, color: C.mutedDark }}>
                      {it.body}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section style={{ background: C.paper, padding: "72px 0" }}>
        <div style={wrap}>
          <Mono color={C.amberInk}>Indicative economics</Mono>
          <H2>Indicative pricing</H2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 14 }}>
            {[
              // DECISION-PENDING-PARTNER: Option B — M35-E entry kit $549 · BNF $658 (BNF kept at $658), indicative, not for public sale, never final. Entry kit, thin margin by design (~17.7% at 12% RMA/250u); not the margin SKU. See 08-business/pricing-memo.md.
              { k: "Kit", p: "$549", d: "M35-E entry kit: parts and printed frame, for builders who assemble it themselves." },
              { k: "BNF", p: "$658", d: "M35-E bind-and-fly: built and bench-tested, ready to bind, once production is reached." },
            ].map((x) => (
              <div key={x.k} className="bg-card" style={{ position: "relative", border: "1px solid " + C.line, borderRadius: 20, padding: 28, background: C.white, overflow: "hidden" }}>
                <span aria-hidden style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 4, background: C.amberDeep }} />
                <Mono color={C.muted}>{x.k}</Mono>
                <div style={{ fontFamily: DISPLAY, fontSize: 60, fontWeight: 700, letterSpacing: "-0.04em", margin: "6px 0 8px", lineHeight: 1 }}>{x.p}</div>
                <p style={{ fontSize: 14, color: C.muted, margin: "0 0 16px", lineHeight: 1.55 }}>{x.d}</p>
                <Pill amber>INDICATIVE — NOT FOR PUBLIC SALE</Pill>
              </div>
            ))}
          </div>
          <p style={{ fontSize: 14, color: C.muted, marginTop: 14 }}>Not final; subject to partner approval and closing the bill of materials after weighing. There is no checkout, cart or pre-order.</p>
          <p className="legal-price-footnote" style={{ fontSize: 13.5, color: C.muted, marginTop: 8 }}>
            ≥250 g: FAA registration + Remote ID · flights for money: Part 107 · see{" "}
            <a href="/files/legal.md" style={{ color: C.amberInk, textDecoration: "underline" }}>
              legal.md
            </a>
            .
          </p>
        </div>
      </section>

      <section style={{ background: C.paper2, padding: "72px 0 88px" }}>
        <div style={wrap}>
          <Mono color={C.amberInk}>legal.md · safety.md</Mono>
          <H2>Safety & legal</H2>
          <div style={{ border: "1px solid rgba(201,138,46,0.6)", background: C.amberSoft, borderRadius: 16, padding: 20, marginBottom: 18 }}>
            <div style={{ fontFamily: DISPLAY, fontWeight: 700, fontSize: 17 }}>NO AIRWORTHINESS CLAIM. NO WARRANTY.</div>
            <p style={{ margin: "6px 0 0", fontSize: 15, lineHeight: 1.6 }}>
              This aircraft is an experimental, unflown open-source prototype. It carries no FAA type certificate, no airworthiness claim, and no express or implied warranty. You are the operator of record and fly solely at your own risk.
            </p>
          </div>
          <p className="table-scroll-hint" style={{ color: C.muted }}>Swipe sideways to see registration, Remote ID, and credential columns.</p>
          <div style={{ overflowX: "auto", border: "1px solid " + C.line, borderRadius: 18, background: C.white }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14, minWidth: 680 }}>
              <thead>
                <tr style={{ textAlign: "left", background: C.paper }}>
                  {["Category", "Weight", "FAA registration", "Remote ID", "Pilot credential"].map((h) => (
                    <th key={h} style={{ padding: "14px 14px", borderBottom: "1px solid " + C.line }}>
                      <Mono color={C.muted}>{h}</Mono>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ["Recreational (14 CFR 44809)", "Strictly under 250 g", "Not required", "Not required", "FAA TRUST"],
                  ["Recreational (14 CFR 44809)", "250 g or over", "Required", "Required: broadcast module or FRIA", "FAA TRUST"],
                  ["Any flight for compensation (Part 107)", "Any weight", "Required", "Required", "Part 107 Remote Pilot Certificate"],
                ].map((r) => (
                  <tr key={r[0] + r[1]}>
                    {r.map((cell, i) => (
                      <td key={i} style={{ padding: "13px 14px", borderBottom: "1px solid " + C.line, fontWeight: i === 0 ? 600 : 400 }}>
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 14, marginTop: 18 }}>
            <div className="bg-card" style={{ background: C.white, border: "1px solid " + C.line, borderRadius: 16, padding: 20 }}>
              <Mono color={C.muted}>Remote ID</Mono>
              <p style={{ fontSize: 14, lineHeight: 1.65, margin: "8px 0 0" }}>
                Dronetag BS, part number DRONETAG-BS, FAA Declaration of Compliance RID000000257. Weigh the finished aircraft on a 0.01 g scale before Flight 1; real builds are expected at 245–260 g.
              </p>
            </div>
            <div className="bg-card" style={{ background: C.white, border: "1px solid " + C.line, borderRadius: 16, padding: 20 }}>
              <Mono color={C.muted}>Core safety rules</Mono>
              <ul style={{ fontSize: 14, lineHeight: 1.75, margin: "8px 0 0", paddingLeft: 18 }}>
                <li>Props removed for every bench step; first power-up through a 1 A smoke-stopper.</li>
                <li>Motor screws must clear stator windings by at least 1.0 mm.</li>
                <li>First hover outdoors over flat, open ground, at least 30 m from people.</li>
                <li>Limits: motor bells 60 °C, battery 45 °C.</li>
                <li>Land on visible jello, over-temperature, hover oscillation, or a second failsafe.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
