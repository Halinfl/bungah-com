import { useEffect, useState, type ChangeEvent, type CSSProperties } from "react";
import { C, DISPLAY, FILES, MONO, RENDER_LABEL, SANS, STL_PREVIEW, ZIP_URL, fileUrl, GITHUB_REPO, GITHUB_ISSUES, type FileKind } from "../data/site";
import { Brackets, Btn, CadSheet, H2, Lead, Mono, Pill, wrap } from "../components/ui";
import { GH_ISSUES, HEX, HEX_FACTS_LINE, STL_FACTS_LINE } from "../data/artifacts";

export default function BuildFiles() {
  const [fileKind, setFileKind] = useState<"All" | FileKind>("All");
  const [fileQuery, setFileQuery] = useState("");
  const [openFile, setOpenFile] = useState<string | null>("02-airframe/cad/frame.scad");
  const [preview, setPreview] = useState("Loading file…");
  const [previewError, setPreviewError] = useState<string | null>(null);

  const shownFiles = FILES.filter(
    (f) => (fileKind === "All" || f.kind === fileKind) && (f.path + " " + f.desc + " " + f.license).toLowerCase().includes(fileQuery.toLowerCase()),
  );

  useEffect(() => {
    if (!openFile) return;
    let cancelled = false;
    setPreviewError(null);
    if (openFile.endsWith(".stl")) {
      setPreview(STL_PREVIEW);
      return;
    }
    setPreview("Loading file…");
    fetch(fileUrl(openFile))
      .then(async (res) => {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.text();
      })
      .then((text) => {
        if (!cancelled) setPreview(text);
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setPreview("");
          setPreviewError(err instanceof Error ? err.message : "Could not load file");
        }
      });
    return () => {
      cancelled = true;
    };
  }, [openFile]);

  const chip = (label: string, active: boolean, onClick: () => void) => (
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
        fontFamily: SANS,
        fontSize: 14,
        fontWeight: 600,
        cursor: "pointer",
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
      <section style={{ position: "relative", background: C.obsidian, color: C.white, padding: "72px 0 28px", overflow: "hidden" }}>
        <div aria-hidden style={{ position: "absolute", inset: 0, opacity: 0.55 }}>
          <img src="/renders/macro-stack.png" alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
        </div>
        <div aria-hidden style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, rgba(5,6,8,0.98) 0%, rgba(5,6,8,0.85) 45%, rgba(5,6,8,0.35) 100%)" }} />
        <Brackets inset={14} size={22} />
        <div style={{ ...wrap, position: "relative" }}>
          <Mono color={C.amber}>Open files · frozen v0.1-prototype</Mono>
          <h1 style={{ fontFamily: DISPLAY, fontWeight: 700, letterSpacing: "-0.035em", fontSize: "clamp(40px, 6vw, 68px)", lineHeight: 1, margin: "14px 0 16px" }}>Build files</h1>
          <Lead dark>Every hardware, firmware and documentation file for the prototype, with its license. The design is frozen for the tester group. Download any file below, or the complete v0.1-prototype zip.</Lead>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 22 }}>
            <Pill dark>FIRMWARE · GPL-3.0</Pill>
            <Pill dark>HARDWARE · CERN-OHL-S-2.0</Pill>
            <Pill dark>DOCS · CC-BY-SA-4.0</Pill>
          </div>
          <nav className="build-files-entry-links" aria-label="Start here" style={{ display: "flex", flexWrap: "wrap", gap: 18, margin: "0 0 18px", fontSize: 15 }}>
            <a href="/BUILD-GUIDE.md" style={{ color: C.amber, fontWeight: 600 }}>
              Build guide
            </a>
            <a href="/KNOWN-ISSUES.md" style={{ color: C.amber, fontWeight: 600 }}>
              Known issues
            </a>
            <a href="https://github.com/Halinfl/bungah-m35e/issues" target="_blank" rel="noopener noreferrer" style={{ color: C.amber, fontWeight: 600 }}>
              issues on GitHub ↗
            </a>
          </nav>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" }}>
            <Btn dark kind="amber" href={ZIP_URL} download="bungah-m35e-v0.1-prototype.zip">
              Download All v0.1 Files (.zip)
            </Btn>
            <a href={GITHUB_REPO} target="_blank" rel="noopener noreferrer" style={{ minHeight: 50, padding: "13px 24px", borderRadius: 999, border: "1px solid rgba(255,255,255,0.22)", color: C.white, fontFamily: DISPLAY, fontSize: 15, fontWeight: 600, textDecoration: "none", display: "inline-flex", alignItems: "center" }}>
              View on GitHub ↗
            </a>
            <a href={GITHUB_ISSUES} target="_blank" rel="noopener noreferrer" style={{ minHeight: 50, padding: "13px 24px", borderRadius: 999, border: "1px solid rgba(255,255,255,0.22)", color: C.white, fontFamily: DISPLAY, fontSize: 15, fontWeight: 600, textDecoration: "none", display: "inline-flex", alignItems: "center" }}>
              GitHub Issues ↗
            </a>
          </div>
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

      <section id="m35-lr" aria-label="M35-LR cell-spine, unbuilt CAD concept" style={{ background: "#0E0E10", color: C.white, padding: "44px 0", borderBottom: "1px solid " + C.hairDark, scrollMarginTop: 80 }}>
        <div style={wrap}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center", justifyContent: "space-between" }}>
            <Mono color="#E8A33D">M35-LR · 5.0-INCH CELL-SPINE · SEPARATE FROM THE v0.1-PROTOTYPE FILES BELOW</Mono>
            <Mono color="#E8A33D">CAD CONCEPT · UNBUILT · ZERO PARTS WEIGHED</Mono>
          </div>
          <h2 style={{ fontFamily: DISPLAY, fontSize: "clamp(24px, 3vw, 32px)", letterSpacing: "-0.02em", margin: "10px 0 8px", color: C.white }}>M35-LR cell-spine chassis files</h2>
          <p style={{ margin: "0 0 18px", color: "#B8BDC9", fontSize: 15, lineHeight: 1.6, maxWidth: 780 }}>
            236 g AUW target (CAD estimate) · 24–28 min outdoor (est) · 33 min calm-air cruise target (unbuilt, not flight-tested) · 3×18650 cell-spine pack · $749 target build, indicative, not for public sale. Every mass is a CAD estimate; see lr-mass.md. The 236 g target is under the 250 g FAA threshold: under 250 g, recreational flight falls under 14 CFR 44809; at or over 250 g, FAA registration and Remote ID apply; any flight for pay is Part 107.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))", gap: 10, marginBottom: 20 }}>
            {[
              ["/02-airframe/cad/m35-lr-5.0.stl", "m35-lr-5.0.stl", "Frame STL · 8,656 tris · watertight", true],
              ["/files/02-airframe/cad/m35-lr.scad", "m35-lr.scad", "Parametric OpenSCAD · 4.5 / 5.0 / 5.5", true],
              ["/files/02-airframe/cad/m35-lr-tpu.scad", "m35-lr-tpu.scad", "TPU parts, OpenSCAD", true],
              ["/files/02-airframe/lr-mass.md", "lr-mass.md", "Mass, CG and endurance notes", false],
            ].map(([href, name, desc, dl]) => (
              <a key={name as string} href={href as string} download={dl ? true : undefined} style={{ display: "block", padding: "12px 14px", borderRadius: 10, border: "1px solid #272930", background: "#141519", textDecoration: "none" }}>
                <span style={{ display: "block", color: "#E8A33D", fontFamily: MONO, fontSize: 13, fontWeight: 600 }}>{name as string} {dl ? "↓" : "↗"}</span>
                <span style={{ display: "block", color: "#9AA0AC", fontSize: 12.5, marginTop: 4 }}>{desc as string}</span>
              </a>
            ))}
          </div>
          <p style={{ margin: "-8px 0 18px", color: "#9AA0AC", fontSize: 12.5, lineHeight: 1.6 }}>Source: the M35-LR CAD, mass sheet and renders are published in <a href="https://github.com/Halinfl/bungah-m35e/tree/e67d8f5" target="_blank" rel="noreferrer" style={{ color: "#E8A33D" }}>Halinfl/bungah-m35e at e67d8f5</a> (v0.2-dev), byte-identical to the files served here; <a href="/build.json" style={{ color: "#E8A33D" }}>build.json</a> names that commit as <code>lr_artifact_source</code>. The M35-E files at chassis/S stay pinned to 77b1031 (tag v0.1.1-prototype).</p>
          <img
            src="/renders/lr-spec-card.svg"
            alt="M35-LR cell-spine spec card: 236 g AUW target, 24–28 min outdoor est · 33 min cruise target (unbuilt), 3x18650 cell-spine pack, $749 target build, engineering callouts and plan view."
            width={1200}
            height={630}
            style={{ width: "100%", height: "auto", borderRadius: 12, display: "block", border: "1px solid #272930" }}
          />
          <p style={{ margin: "14px 0 4px", color: "#D3D7DE", fontFamily: MONO, fontSize: 13, lineHeight: 1.6 }}>Propulsion: 1404 3600 KV · 5×2 bi-blade · 3S 18650 (3000 mAh) · 25 A AIO · 236 g target</p>
          <p style={{ margin: "0 0 10px", color: "#9AA0AC", fontSize: 12.5, lineHeight: 1.6 }}>1404 3600 KV + 5×2 at 3S is the bench gate: ≥ 7.5 g/W at 60 g/motor before any build.</p>
          <p style={{ margin: "10px 0 18px", color: "#9AA0AC", fontSize: 12.5 }}>Spec card text is small on phones. <a href="/renders/lr-spec-card.svg" target="_blank" rel="noreferrer" style={{ color: "#E8A33D" }}>Open the spec card full size ↗</a></p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))", gap: 12 }}>
            {[
              ["/renders/lr-side-ortho.png", "Side elevation", "CAD render: M35-LR side elevation with callouts for the amber collars, inverted AIO and camera beak"],
              ["/renders/lr-top.png", "Top plan", "CAD render: M35-LR top plan showing the narrow waist, three 18650 cells and 5-inch props"],
              ["/renders/lr-tail-detail.png", "Tail detail", "CAD render: M35-LR tail close-up of the twin rear 18650 cell ends, tail bumper and rear collar"],
              ["/renders/lr-exploded.png", "Exploded view", "CAD render: M35-LR exploded view separating cells, collars, arms, AIO, camera, motors and props"],
            ].map(([src, label, alt]) => (
              <a key={src as string} href={src as string} target="_blank" rel="noreferrer" style={{ display: "block", borderRadius: 10, overflow: "hidden", border: "1px solid #272930", background: "#0B0B0D", textDecoration: "none" }}>
                <img src={src as string} alt={alt as string} loading="lazy" width={2000} height={1400} style={{ width: "100%", height: "auto", display: "block" }} />
                <span style={{ display: "block", padding: "8px 12px", color: "#D3D7DE", fontFamily: MONO, fontSize: 12 }}>{label as string} · CAD RENDER · UNBUILT ↗</span>
              </a>
            ))}
          </div>
        </div>
      </section>
      <section style={{ background: C.paper, padding: "36px 0 80px" }}>
        <div style={wrap}>
          <div style={{ marginBottom: 40 }}>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: 12, marginBottom: 16 }}>
              <div>
                <Mono color={C.amberInk}>True geometry reference</Mono>
                <H2 size="clamp(26px, 3.2vw, 38px)">Frame CAD, three views</H2>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                <Pill>02-airframe/cad/m35e-frame.stl</Pill>
                <Pill amber>CERN-OHL-S-2.0</Pill>
              </div>
            </div>
            <CadSheet />
            <p style={{ fontSize: 14, lineHeight: 1.6, color: C.muted, margin: "12px 0 0" }}>
              Rendered straight from the exported STL, so this is the frame you would print. It is CAD geometry, not a photographed part: the frame has never been printed or weighed.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 16 }}>
              <Btn href={fileUrl("02-airframe/cad/m35e-frame.stl")} download>
                Download m35e-frame.stl
              </Btn>
              <Btn kind="glass" href={fileUrl("02-airframe/cad/frame.scad")} download>
                Download frame.scad
              </Btn>
            </div>
            <p className="stl-facts" style={{ fontFamily: MONO, fontSize: 13, color: C.muted, margin: "12px 0 0" }}>
              <a href="/02-airframe/cad/m35e-frame.stl" download style={{ color: "inherit" }}>
                {STL_FACTS_LINE}
              </a>
            </p>
            <div className="hex-facts" style={{ marginTop: 22, padding: "16px 18px", border: "1px solid " + C.line, borderRadius: 16, background: C.white }}>
              <Mono color={C.amberInk}>Firmware · INAV release hex</Mono>
              <div style={{ marginTop: 10 }}>
                <Btn href={HEX.download_url} download={HEX.filename}>
                  {"Download " + HEX.filename}
                </Btn>
              </div>
              <p style={{ fontFamily: MONO, fontSize: 13, color: C.muted, margin: "12px 0 0" }}>{HEX_FACTS_LINE}</p>
              <p style={{ fontSize: 14, color: C.text, margin: "6px 0 0" }}>default path = flash this; build from source only if you modify.</p>
            </div>
            <div className="gh-issues" style={{ marginTop: 22 }}>
              <Mono color={C.amberInk}>GitHub issues · generated at build from Halinfl/bungah-m35e</Mono>
              <ul style={{ listStyle: "none", padding: 0, margin: "10px 0 0", display: "flex", flexDirection: "column", gap: 6 }}>
                {GH_ISSUES.map((i) => (
                  <li key={i.number} style={{ fontSize: 14, color: C.text }}>
                    <a href={"https://github.com/Halinfl/bungah-m35e/issues/" + i.number} target="_blank" rel="noopener noreferrer" style={{ color: C.amberInk, fontWeight: 600 }}>
                      {"#" + i.number}
                    </a>{" "}
                    {i.title}{" "}
                    <span style={{ fontFamily: MONO, fontSize: 12, color: C.muted }}>{"[" + i.labels.join(", ") + "] · " + i.state.toLowerCase()}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center", marginBottom: 18 }}>
            {(["All", "Hardware", "Firmware", "Docs", "Issues", "Licenses"] as ("All" | FileKind)[]).map((k) => chip(k, fileKind === k, () => setFileKind(k)))}
            <input aria-label="Search build files" placeholder="Search files…" value={fileQuery} onChange={(e: ChangeEvent<HTMLInputElement>) => setFileQuery(e.target.value)} style={inputStyle} />
          </div>
          <div style={{ marginBottom: 12 }}>
            <Mono color={C.muted}>
              {shownFiles.length} of {FILES.length} files
            </Mono>
            {shownFiles.length === 0 && (
              <p style={{ margin: "8px 0 0", color: C.muted, fontSize: 14 }}>No files match that search. Clear the search or choose All.</p>
            )}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {shownFiles.map((f) => {
              const open = openFile === f.path;
              return (
                <div key={f.path} style={{ border: "1px solid " + (open ? C.amberDeep : C.line), borderRadius: 16, overflow: "hidden", background: C.white, boxShadow: open ? "0 18px 40px -26px rgba(0,0,0,0.4)" : "none" }}>
                  <button
                    type="button"
                    onClick={() => setOpenFile(open ? null : f.path)}
                    aria-expanded={open}
                    style={{
                      width: "100%",
                      minHeight: 66,
                      display: "flex",
                      flexWrap: "wrap",
                      alignItems: "center",
                      gap: 12,
                      padding: "12px 20px",
                      background: open ? C.amberSoft : C.white,
                      border: "none",
                      cursor: "pointer",
                      textAlign: "left",
                    }}
                  >
                    <span aria-hidden style={{ width: 8, height: 8, borderRadius: 2, background: open ? C.amberDeep : "#CFCBC2", transform: "rotate(45deg)", flexShrink: 0 }} />
                    <span style={{ fontFamily: MONO, fontSize: 14, color: C.text, flex: "1 1 240px", wordBreak: "break-all" }}>{f.path}</span>
                    <Pill>{f.kind}</Pill>
                    <Pill amber>{f.license}</Pill>
                    <span aria-hidden style={{ fontSize: 20, color: C.muted, width: 22, textAlign: "center" }}>
                      {open ? "−" : "+"}
                    </span>
                  </button>
                  {open && (
                    <div className="bg-fade" style={{ padding: "4px 20px 20px", background: C.white }}>
                      <p style={{ fontSize: 15, lineHeight: 1.6, color: C.muted, margin: "10px 0 12px" }}>{f.desc}</p>
                      <pre
                        style={{
                          margin: 0,
                          background: C.obsidian,
                          color: "#E6E8EC",
                          padding: 18,
                          borderRadius: 12,
                          border: "1px solid " + C.lineDark,
                          fontFamily: MONO,
                          fontSize: 12.5,
                          lineHeight: 1.65,
                          overflowX: "auto",
                          maxHeight: 420,
                          overflowY: "auto",
                          whiteSpace: "pre",
                        }}
                      >
                        {previewError ? "Preview unavailable: " + previewError : preview}
                      </pre>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center", marginTop: 12 }}>
                        <Btn href={fileUrl(f.path)} download>
                          Download {f.path.split("/").pop()}
                        </Btn>
                        <Mono color={C.muted}>Live file · {fileUrl(f.path)}</Mono>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
