import { useState } from "react";
import { C, DISPLAY, MONO, RENDER_LABEL, SANS, SERIF, T1, T2, T3 } from "../data/site";
import { Brackets, H2, Lead, Mono, Serif, wrap } from "../components/ui";

export default function Testers() {
  const [t1, setT1] = useState<boolean[]>([false, false, false, false, false]);
  const t1Count = t1.filter(Boolean).length;

  return (
    <main>
      <section style={{ position: "relative", background: C.obsidian, color: C.white, padding: "72px 0 28px", overflow: "hidden" }}>
        <div aria-hidden style={{ position: "absolute", inset: 0, opacity: 0.5 }}>
          <img src="/renders/repair-kit.png" alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
        </div>
        <div aria-hidden style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, rgba(5,6,8,0.98) 0%, rgba(5,6,8,0.86) 45%, rgba(5,6,8,0.35) 100%)" }} />
        <Brackets inset={14} size={22} />
        <div style={{ ...wrap, position: "relative" }}>
          <Mono color={C.amber}>Private tester group · 4–6 builders</Mono>
          <h1 style={{ fontFamily: DISPLAY, fontWeight: 700, letterSpacing: "-0.035em", fontSize: "clamp(40px, 6vw, 68px)", lineHeight: 1, margin: "14px 0 16px" }}>
            Help us find out <Serif color={C.amber}>what breaks.</Serif>
          </h1>
          <Lead dark>
            v0.1-prototype is frozen for a small group of experienced builders who will weigh every part, log three flights on the frozen commit, and report numbers, not impressions. This aircraft has never flown.
          </Lead>
        </div>
        <div style={{ ...wrap, position: "relative", marginTop: 22 }}>
          <div
            className="page-caption"
            style={{
              display: "inline-block",
              maxWidth: "100%",
              padding: "6px 10px",
              borderRadius: 6,
              background: "rgba(5,6,8,0.78)",
              border: "1px solid rgba(255,255,255,0.16)",
            }}
          >
            <Mono color="#E8EAEE" spacing="0.08em">
              {RENDER_LABEL}
            </Mono>
          </div>
        </div>
      </section>

      <section style={{ background: C.paper, padding: "64px 0" }}>
        <div style={wrap}>
          <Mono color={C.amberInk}>T1 · selection criteria</Mono>
          <H2>Self-check: all five required</H2>
          <Lead>Only reply to join if all five apply to you. Tap each one that is true for you.</Lead>
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
            <div style={{ flex: 1, height: 8, borderRadius: 999, background: "#E4E1DA", overflow: "hidden" }} role="progressbar" aria-valuemin={0} aria-valuemax={5} aria-valuenow={t1Count} aria-label="T1 criteria checked">
              <div style={{ width: (t1Count / 5) * 100 + "%", height: "100%", background: C.amberDeep, transition: "width .3s ease" }} />
            </div>
            <Mono color={C.muted}>{t1Count} / 5</Mono>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {T1.map((c, i) => {
              const on = t1[i];
              return (
                <button
                  key={c}
                  type="button"
                  role="checkbox"
                  aria-checked={on}
                  className="bg-card"
                  onClick={() => setT1(t1.map((v, j) => (j === i ? !v : v)))}
                  style={{
                    minHeight: 60,
                    display: "flex",
                    alignItems: "center",
                    gap: 16,
                    padding: "10px 18px",
                    borderRadius: 16,
                    border: "1px solid " + (on ? C.amberDeep : C.line),
                    background: on ? C.amberSoft : C.white,
                    cursor: "pointer",
                    textAlign: "left",
                    fontFamily: SANS,
                  }}
                >
                  <span
                    aria-hidden
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: 8,
                      border: "2px solid " + (on ? C.amberDeep : "#C4C0B7"),
                      background: on ? C.amberDeep : C.white,
                      color: "#1A1206",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: 800,
                      flexShrink: 0,
                    }}
                  >
                    {on ? "✓" : ""}
                  </span>
                  <span style={{ fontSize: 15, color: C.text }}>
                    <span style={{ fontFamily: MONO, color: C.muted, marginRight: 12 }}>0{i + 1}</span>
                    {c}
                  </span>
                </button>
              );
            })}
          </div>
          <div
            aria-live="polite"
            style={{
              marginTop: 16,
              padding: 18,
              borderRadius: 16,
              background: t1Count === 5 ? C.ink : C.paper2,
              color: t1Count === 5 ? C.white : C.text,
              fontSize: 15,
              border: "1px solid " + (t1Count === 5 ? C.ink : C.line),
            }}
          >
            <strong>{t1Count} of 5 checked.</strong>{" "}
            {t1Count === 5 ? "You meet all five criteria. Read the acceptance terms below, then reply on the invite thread." : "If any one is missing, please self-select out of this round."}
          </div>
        </div>
      </section>

      <section style={{ background: C.paper2, padding: "64px 0" }}>
        <div style={wrap}>
          <Mono color={C.amberInk}>T2 · required acceptance terms (verbatim)</Mono>
          <H2>What you accept before files are sent</H2>
          <blockquote
            style={{
              margin: 0,
              padding: "28px 30px",
              background: C.white,
              borderLeft: "4px solid " + C.amberDeep,
              borderRadius: 14,
              fontFamily: SERIF,
              fontStyle: "italic",
              fontSize: 19,
              lineHeight: 1.7,
              boxShadow: "0 18px 40px -30px rgba(0,0,0,0.35)",
            }}
          >
            {T2}
          </blockquote>
        </div>
      </section>

      <section style={{ background: C.paper, padding: "64px 0" }}>
        <div style={wrap}>
          <Mono color={C.amberInk}>T3 · spares pack</Mono>
          <H2>Spares ship with the files</H2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 14 }}>
            <div style={{ border: "1px solid " + C.line, borderRadius: 18, padding: 22, background: C.white }}>
              {T3.map((s, i) => (
                <div
                  key={s.item}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 12,
                    padding: "13px 0",
                    borderBottom: i < T3.length - 1 ? "1px solid " + C.line : "none",
                    fontSize: 15,
                  }}
                >
                  <span style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <span style={{ fontFamily: MONO, fontSize: 12, color: C.amberInk }}>0{i + 1}</span>
                    {s.item}
                  </span>
                  <span style={{ fontFamily: MONO, fontSize: 13, color: C.muted }}>{s.qty}</span>
                </div>
              ))}
              <p style={{ fontSize: 13, color: C.muted, margin: "12px 0 0" }}>Funded by the test budget; zero cost to testers.</p>
            </div>
            <div style={{ display: "grid", gap: 12, alignContent: "start" }}>
              <div className="bg-card" style={{ background: C.white, border: "1px solid " + C.line, borderRadius: 18, padding: 22 }}>
                <div style={{ fontFamily: DISPLAY, fontSize: 36, fontWeight: 700, letterSpacing: "-0.03em" }}>
                  $18.99 <span style={{ fontSize: 16, fontWeight: 500, color: C.muted }}>parts</span>
                </div>
                <div style={{ fontFamily: DISPLAY, fontSize: 36, fontWeight: 700, letterSpacing: "-0.03em" }}>
                  $30.99 <span style={{ fontSize: 16, fontWeight: 500, color: C.muted }}>shipped</span>
                </div>
                <Mono color={C.muted}>Cost per tester, paid by the test budget</Mono>
              </div>
              <div style={{ background: C.obsidian, color: C.white, borderRadius: 18, padding: 22, border: "1px solid " + C.hairDark }}>
                <Mono color={C.amber}>T7 · support window</Mono>
                <div style={{ fontFamily: DISPLAY, fontSize: 26, fontWeight: 700, marginTop: 6 }}>24 h weekdays</div>
                <div style={{ fontSize: 14, color: C.mutedDark, marginTop: 4 }}>Monday–Friday EST, on the tester email thread.</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section style={{ background: C.obsidian, color: C.white, padding: "72px 0 88px" }}>
        <div style={wrap}>
          <Mono color={C.amber}>How to apply</Mono>
          <H2 dark>Four steps, all on one email thread</H2>
          <ol style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 12 }}>
            {[
              ["Reply to the invite", "Reply on the invite email thread only if all five T1 criteria apply to you."],
              ["Accept the terms", "Reply 'accepted' on the same thread to agree to the T2 terms above."],
              ["Receive files + spares", "After 'accepted' lands, the frozen v0.1-prototype bundle and the T3 spares pack are sent."],
              ["Weigh, fly, report", "Weigh every part on a 0.01 g scale, fly within the stop rules, and submit BUILD-REPORT.md within 24 h."],
            ].map((s, i) => (
              <li key={s[0]} className="bg-card" style={{ position: "relative", border: "1px solid " + C.hairDark, borderRadius: 16, padding: 20, background: C.ink2 }}>
                <div style={{ fontFamily: DISPLAY, fontSize: 44, fontWeight: 700, letterSpacing: "-0.04em", color: "rgba(224,145,50,0.85)", lineHeight: 1 }}>0{i + 1}</div>
                <div style={{ fontSize: 17, fontWeight: 600, margin: "14px 0 6px", fontFamily: DISPLAY }}>{s[0]}</div>
                <div style={{ fontSize: 14, lineHeight: 1.6, color: C.mutedDark }}>{s[1]}</div>
              </li>
            ))}
          </ol>
          <p style={{ fontSize: 14, color: C.mutedDark, marginTop: 16 }}>Applications are by email invitation. Keep every reply on the original thread.</p>
        </div>
      </section>
    </main>
  );
}
