import { useEffect, useRef, useState } from "react";
import { NavLink, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import { FOOTER_BUILD_LINE } from "./data/artifacts";
import { BANNER, DUAL_BANNER, LR_BANNER, C, DISPLAY, GITHUB_ISSUES, GITHUB_REPO, MONO, SANS, TABS } from "./data/site";
import { Mono, wrap } from "./components/ui";
import Overview from "./pages/Overview";
import BuildFiles from "./pages/BuildFiles";
import Specs from "./pages/Specs";
import Testers from "./pages/Testers";

export default function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const [agentOpen, setAgentOpen] = useState(false);
  const [agentFile, setAgentFile] = useState<"llms" | "manifest">("llms");
  const [agentBody, setAgentBody] = useState("Loading…");
  const agentCloseRef = useRef<HTMLButtonElement | null>(null);

  const tab = TABS.find((t) => t.path === location.pathname) || TABS[0];

  // Route-aware honesty banner + header badge: M35-LR pages (/, /chassis/LR) show the LR estimate,
  // M35-E v0.1 pages (/chassis/S, /specs, /testers) keep the v0.1 banner, /build-files names both.
  const routePath = location.pathname.replace(/\/+$/, "").toLowerCase() || "/";
  const isM35ERoute = routePath === "/chassis/s" || routePath === "/specs" || routePath === "/testers";
  const isDualRoute = routePath === "/build-files";
  const isLrRoute = !isM35ERoute && !isDualRoute; // "/", "/chassis/lr", "/overview" and the catch-all all render the M35-LR Overview
  const banner = isLrRoute ? LR_BANNER : isDualRoute ? DUAL_BANNER : BANNER;
  const badge = isLrRoute ? "M35-LR · v0.2-dev" : isDualRoute ? "M35-LR + M35-E" : "M35-E · v0.1";
  const pageTitle = routePath === "/chassis/s" ? "Bungah M35-E — Open-source 3.5-inch prototype drone kit" : tab.title;

  useEffect(() => {
    document.title = pageTitle;
    window.scrollTo(0, 0);
  }, [tab, pageTitle]);

  useEffect(() => {
    if (!agentOpen) return;
    const url = agentFile === "llms" ? "/llms.txt" : "/manifest.json";
    let cancelled = false;
    setAgentBody("Loading…");
    fetch(url)
      .then(async (res) => {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.text();
      })
      .then((text) => {
        if (!cancelled) setAgentBody(text);
      })
      .catch((err: unknown) => {
        if (!cancelled) setAgentBody(err instanceof Error ? err.message : "Could not load");
      });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAgentOpen(false);
    };
    window.addEventListener("keydown", onKey);
    const prevBody = document.body.style.overflow;
    const prevHtml = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => agentCloseRef.current?.focus(), 0);
    return () => {
      cancelled = true;
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevBody;
      document.documentElement.style.overflow = prevHtml;
    };
  }, [agentOpen, agentFile]);

  return (
    <div style={{ fontFamily: SANS, background: C.paper, color: C.text, minHeight: "100vh" }}>
      <div className="status-banner" role="note" style={{ background: C.amberDeep, color: "#1A1206", padding: "8px 16px", textAlign: "center", position: "relative", zIndex: 6 }}>
        <span style={{ fontFamily: MONO, fontSize: 12.5, fontWeight: 500, letterSpacing: "0.02em" }}>{banner}</span>
      </div>

      <header style={{ background: "rgba(5,6,8,0.92)", borderBottom: "1px solid " + C.hairDark, position: "sticky", top: 0, zIndex: 5, backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)" }}>
        <div className="site-header-inner" style={{ ...wrap, display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 12, padding: "10px 20px" }}>
          <button type="button" onClick={() => navigate("/")} style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 10, minHeight: 44, padding: 0 }}>
            <span aria-hidden style={{ width: 10, height: 10, borderRadius: 2, background: C.amber, transform: "rotate(45deg)", display: "inline-block" }} />
            <span style={{ fontFamily: DISPLAY, fontWeight: 700, fontSize: 22, letterSpacing: "-0.03em", color: C.white }}>BUNGAH</span>
            <Mono color={C.amber}>{badge}</Mono>
          </button>
          <nav className="site-nav" aria-label="Main" style={{ display: "flex", flexWrap: "wrap", gap: 4, padding: 4, borderRadius: 999, border: "1px solid " + C.hairDark, background: "rgba(255,255,255,0.03)" }}>
            {TABS.map((t) => (
              <NavLink
                key={t.id}
                to={t.path}
                end={t.path === "/"}
                className="bg-tab"
                style={({ isActive }) => ({
                  minHeight: 44,
                  padding: "8px 16px",
                  borderRadius: 999,
                  border: "none",
                  background: isActive ? C.white : "transparent",
                  color: isActive ? C.ink : C.mutedDark,
                  fontFamily: SANS,
                  fontSize: 14,
                  fontWeight: 600,
                  cursor: "pointer",
                  textDecoration: "none",
                  display: "inline-flex",
                  alignItems: "center",
                })}
              >
                {t.label}
              </NavLink>
            ))}
          </nav>
          <a
            href={GITHUB_REPO}
            target="_blank"
            rel="noopener noreferrer"
            style={{ minHeight: 44, padding: "8px 14px", borderRadius: 999, border: "1px solid " + C.hairDark, color: C.white, fontFamily: SANS, fontSize: 14, fontWeight: 600, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 6 }}
          >
            GitHub <span aria-hidden>↗</span>
          </a>
        </div>
      </header>

      <Routes>
        <Route path="/" element={<Overview />} />
        <Route path="/chassis/S" element={<Overview />} />
        <Route path="/chassis/s" element={<Overview />} />
        <Route path="/chassis/LR" element={<Overview />} />
        <Route path="/chassis/lr" element={<Overview />} />
        <Route path="/build-files" element={<BuildFiles />} />
        <Route path="/specs" element={<Specs />} />
        <Route path="/testers" element={<Testers />} />
        <Route path="*" element={<Overview />} />
      </Routes>

      <footer style={{ background: C.obsidian, color: C.mutedDark, padding: "48px 0 32px", borderTop: "1px solid " + C.hairDark }}>
        <div style={wrap}>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 20 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span aria-hidden style={{ width: 10, height: 10, borderRadius: 2, background: C.amber, transform: "rotate(45deg)", display: "inline-block" }} />
                <span style={{ fontFamily: DISPLAY, fontWeight: 700, fontSize: 20, letterSpacing: "-0.03em", color: C.white }}>BUNGAH</span>
              </div>
              <p style={{ fontSize: 13, lineHeight: 1.65, maxWidth: 480, margin: "10px 0 0" }}>
                Open-source M35-E v0.1-prototype for bungah.com. Firmware GPL-3.0 · hardware CERN-OHL-S-2.0 · docs CC-BY-SA-4.0. No warranty, no airworthiness claim. Concept renders are illustrations, not photographed units; the CAD 3-view sheet shows exact frame geometry of an unbuilt prototype.
              </p>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 4, alignItems: "flex-start" }}>
              {TABS.map((t) => (
                <NavLink key={t.id} to={t.path} style={{ minHeight: 44, padding: "8px 12px", background: "none", border: "none", color: C.mutedDark, fontFamily: SANS, fontSize: 14, textDecoration: "none", display: "inline-flex", alignItems: "center" }}>
                  {t.label}
                </NavLink>
              ))}
            </div>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 16, marginTop: 20 }}>
            <a href={GITHUB_REPO} target="_blank" rel="noopener noreferrer" style={{ minHeight: 44, display: "inline-flex", alignItems: "center", color: C.amber, fontFamily: SANS, fontSize: 14, fontWeight: 600 }}>
              Source on GitHub ↗
            </a>
            <a href={GITHUB_ISSUES} target="_blank" rel="noopener noreferrer" style={{ minHeight: 44, display: "inline-flex", alignItems: "center", color: C.amber, fontFamily: SANS, fontSize: 14, fontWeight: 600 }}>
              GitHub Issues ↗
            </a>
          </div>

          <p className="footer-build-id" style={{ margin: "20px 0 0", fontFamily: MONO, fontSize: 12.5, color: "#8B919C", letterSpacing: "0.02em" }}>
            {FOOTER_BUILD_LINE}
          </p>
          <div style={{ marginTop: 24, borderTop: "1px solid " + C.hairDark, paddingTop: 12 }}>
            <button
              type="button"
              onClick={() => setAgentOpen(!agentOpen)}
              aria-expanded={agentOpen}
              style={{ minHeight: 44, padding: "8px 0", background: "none", border: "none", color: "#8B919C", fontFamily: MONO, fontSize: 12.5, cursor: "pointer", letterSpacing: "0.04em" }}
            >
              {"For AI Agents: /llms.txt · /manifest.json " + (agentOpen ? "▴" : "▾")}
            </button>
            {agentOpen && (
              <div
                role="dialog"
                aria-modal="true"
                aria-label="AI agent endpoints"
                onClick={() => setAgentOpen(false)}
                style={{ position: "fixed", inset: 0, zIndex: 40, background: "rgba(5,6,8,0.72)", display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}
              >
                <div
                  className="bg-fade"
                  onClick={(e) => e.stopPropagation()}
                  style={{ width: "min(920px, 100%)", maxHeight: "min(80vh, 760px)", border: "1px solid " + C.hairDark, borderRadius: 16, background: C.ink, overflow: "hidden", display: "flex", flexDirection: "column" }}
                >
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8, padding: 12, borderBottom: "1px solid " + C.hairDark }}>
                    {(
                      [
                        ["llms", "/llms.txt"],
                        ["manifest", "/manifest.json"],
                      ] as ["llms" | "manifest", string][]
                    ).map((pair) => {
                      const id = pair[0];
                      const label = pair[1];
                      const active = agentFile === id;
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => setAgentFile(id)}
                          aria-pressed={active}
                          style={{
                            minHeight: 44,
                            padding: "8px 16px",
                            borderRadius: 999,
                            border: "1px solid " + (active ? C.amber : C.lineDark),
                            background: active ? "rgba(224,145,50,0.14)" : "transparent",
                            color: active ? C.amber : C.mutedDark,
                            fontFamily: MONO,
                            fontSize: 13,
                            cursor: "pointer",
                          }}
                        >
                          {label}
                        </button>
                      );
                    })}
                    <span style={{ alignSelf: "center", marginLeft: "auto" }}>
                      <Mono color="#8B919C">Live published payload</Mono>
                    </span>
                    <button ref={agentCloseRef} type="button" onClick={() => setAgentOpen(false)} style={{ minHeight: 44, padding: "8px 12px", background: "none", border: "1px solid " + C.lineDark, borderRadius: 999, color: C.mutedDark, cursor: "pointer" }}>
                      Close
                    </button>
                  </div>
                  <pre style={{ margin: 0, padding: 18, color: "#E6E8EC", fontFamily: MONO, fontSize: 12.5, lineHeight: 1.6, overflow: "auto", whiteSpace: "pre" }}>{agentBody}</pre>
                </div>
              </div>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
}
