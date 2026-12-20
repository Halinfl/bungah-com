import type { CSSProperties, ReactNode } from "react";
import { C, DISPLAY, MONO, RENDER_LABEL, SANS, SERIF } from "../data/site";

export function Mono({
  children,
  color,
  size = 12,
  spacing = "0.1em",
}: {
  children: ReactNode;
  color?: string;
  size?: number;
  spacing?: string;
}) {
  return (
    <span style={{ fontFamily: MONO, fontSize: size, letterSpacing: spacing, textTransform: "uppercase", color, lineHeight: 1.5 }}>
      {children}
    </span>
  );
}

export function Pill({ children, dark, amber }: { children: ReactNode; dark?: boolean; amber?: boolean }) {
  const style: CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    minHeight: 30,
    padding: "3px 11px",
    borderRadius: 999,
    border: "1px solid " + (amber ? "rgba(224,145,50,0.55)" : dark ? C.hairDark : C.line),
    background: amber ? "rgba(224,145,50,0.12)" : dark ? "rgba(255,255,255,0.04)" : C.paper,
    color: amber ? (dark ? C.amber : C.amberInk) : dark ? C.mutedDark : C.muted,
    whiteSpace: "normal",
    maxWidth: "100%",
  };
  return (
    <span style={style}>
      <Mono size={12}>{children}</Mono>
    </span>
  );
}

export function Btn({
  children,
  onClick,
  kind = "primary",
  dark,
  href,
  download,
}: {
  children: ReactNode;
  onClick?: () => void;
  kind?: "primary" | "glass" | "amber";
  dark?: boolean;
  href?: string;
  download?: boolean | string;
}) {
  let style: CSSProperties = {
    minHeight: 50,
    padding: "13px 28px",
    borderRadius: 999,
    fontFamily: DISPLAY,
    fontSize: 15,
    fontWeight: 600,
    cursor: "pointer",
    letterSpacing: "-0.005em",
    textDecoration: "none",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
  };
  if (kind === "primary") {
    style = {
      ...style,
      border: "1px solid transparent",
      background: dark ? C.white : C.ink,
      color: dark ? C.ink : C.white,
      boxShadow: dark ? "0 10px 30px -12px rgba(255,255,255,0.35)" : "none",
    };
  } else if (kind === "amber") {
    style = { ...style, border: "1px solid transparent", background: C.amber, color: "#1A1206" };
  } else {
    style = {
      ...style,
      border: "1px solid " + (dark ? "rgba(255,255,255,0.22)" : "#CFCBC2"),
      background: dark ? "rgba(255,255,255,0.07)" : "rgba(255,255,255,0.6)",
      color: dark ? C.white : C.text,
      backdropFilter: "blur(12px)",
      WebkitBackdropFilter: "blur(12px)",
    };
  }
  if (href) {
    return (
      <a className="bg-btn" href={href} download={download} style={style}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" className="bg-btn" onClick={onClick} style={style}>
      {children}
    </button>
  );
}

export function H2({ children, dark, size }: { children: ReactNode; dark?: boolean; size?: string }) {
  return (
    <h2
      style={{
        fontFamily: DISPLAY,
        fontWeight: 700,
        letterSpacing: "-0.035em",
        fontSize: size || "clamp(30px, 4.4vw, 52px)",
        lineHeight: 1.04,
        margin: "10px 0 14px",
        color: dark ? C.white : C.text,
      }}
    >
      {children}
    </h2>
  );
}

export function Serif({ children, color }: { children: ReactNode; color?: string }) {
  return <span style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 500, color }}>{children}</span>;
}

export function Lead({ children, dark }: { children: ReactNode; dark?: boolean }) {
  return (
    <p style={{ fontFamily: SANS, fontSize: 17, lineHeight: 1.65, margin: "0 0 18px", color: dark ? C.mutedDark : C.muted, maxWidth: 720 }}>
      {children}
    </p>
  );
}

export const wrap: CSSProperties = { maxWidth: 1240, margin: "0 auto", padding: "0 20px" };

export function Render({
  src,
  alt,
  radius = 18,
  label = true,
  cad = false,
  style,
}: {
  src: string;
  alt: string;
  radius?: number;
  label?: boolean;
  cad?: boolean;
  style?: CSSProperties;
}) {
  return (
    <figure style={{ margin: 0, position: "relative", borderRadius: radius, overflow: "hidden", background: C.obsidian, ...style }}>
      <img src={src} alt={alt} style={{ width: "100%", aspectRatio: "16 / 9", objectFit: "cover", display: "block" }} />
      {label && (
        <figcaption
          className="render-caption"
          style={{
            position: "absolute",
            left: 12,
            bottom: 12,
            right: 12,
            maxWidth: "calc(100% - 24px)",
            padding: "5px 10px",
            borderRadius: 6,
            background: "rgba(5,6,8,0.72)",
            border: "1px solid rgba(255,255,255,0.14)",
            backdropFilter: "blur(8px)",
            WebkitBackdropFilter: "blur(8px)",
          }}
        >
          <Mono color="#E8EAEE" size={12} spacing="0.08em">
            {cad ? "CAD RENDER — UNBUILT PROTOTYPE · ZERO PARTS WEIGHED" : RENDER_LABEL}
          </Mono>
        </figcaption>
      )}
    </figure>
  );
}

export function Brackets({ inset = 18, size = 26, color = "rgba(224,145,50,0.75)" }: { inset?: number; size?: number; color?: string }) {
  const base: CSSProperties = { position: "absolute", width: size, height: size, pointerEvents: "none" };
  const b = "1.5px solid " + color;
  return (
    <div aria-hidden style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      <span style={{ ...base, left: inset, top: inset, borderLeft: b, borderTop: b }} />
      <span style={{ ...base, right: inset, top: inset, borderRight: b, borderTop: b }} />
      <span style={{ ...base, left: inset, bottom: inset, borderLeft: b, borderBottom: b }} />
      <span style={{ ...base, right: inset, bottom: inset, borderRight: b, borderBottom: b }} />
    </div>
  );
}

export function CadSheet() {
  return (
    <figure style={{ margin: 0, borderRadius: 20, overflow: "hidden", border: "1px solid " + C.line, background: "#EEF0F2" }}>
      <p className="table-scroll-hint" style={{ margin: 0, padding: "10px 14px 0", color: C.muted }}>
        Swipe sideways to inspect the full CAD sheet.
      </p>
      <div className="cad-scroll">
        <img
          src="/renders/m35e-cad-3view.png"
          alt='CAD 3-view sheet of the M35-E 3.5-inch frame: isometric, top with translucent top plate, and side profile with dimensions; M35-E frame.scad geometry'
          style={{ width: "100%", aspectRatio: "1920 / 1080", objectFit: "contain", display: "block", background: "#EEF0F2" }}
        />
      </div>
      <figcaption
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 10,
          padding: "14px 18px",
          background: C.obsidian,
          borderTop: "1px solid " + C.hairDark,
        }}
      >
        <Mono color={C.amber} spacing="0.08em">
          CAD RENDER — UNBUILT PROTOTYPE · ZERO PARTS WEIGHED
        </Mono>
        <span style={{ fontFamily: MONO, fontSize: 12, color: C.mutedDark }}>
          M35-E frame.scad · m35e-frame.stl · 5,956 triangles, watertight · 125.25 × 125.25 × 22.00 mm
        </span>
      </figcaption>
    </figure>
  );
}

export function MassGauge() {
  const max = 280;
  const pct = (g: number) => ((g / max) * 100).toFixed(2) + "%";
  const ticks = [0, 50, 100, 150, 200, 250];
  return (
    <div>
      <div style={{ position: "relative", paddingTop: 34 }}>
        <div style={{ position: "absolute", left: pct(250), top: 0, transform: "translateX(-50%)", whiteSpace: "nowrap" }}>
          <Mono color={C.amberInk}>250 g FAA</Mono>
        </div>
        <div style={{ position: "relative", height: 64, borderRadius: 14, background: C.paper2, overflow: "hidden", display: "flex", border: "1px solid " + C.line }}>
          <div style={{ width: pct(145.36), background: "linear-gradient(180deg, #1A1D24, #0A0B0E)", color: C.white, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: MONO, fontSize: 12, letterSpacing: "0.06em" }}>
            DRY 145.36 g
          </div>
          <div style={{ width: pct(79), background: "linear-gradient(180deg, #5A606C, #3E434D)", color: C.white, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: MONO, fontSize: 12, letterSpacing: "0.06em" }}>
            BATTERY 79.00 g
          </div>
          <div
            style={{
              position: "absolute",
              left: pct(245),
              top: 0,
              bottom: 0,
              width: "calc(" + pct(260) + " - " + pct(245) + ")",
              background: "repeating-linear-gradient(135deg, rgba(224,145,50,0.55) 0 6px, rgba(224,145,50,0.25) 6px 12px)",
              borderLeft: "2px solid " + C.amberDeep,
              borderRight: "2px solid " + C.amberDeep,
              boxSizing: "border-box",
            }}
          />
          <div style={{ position: "absolute", left: pct(250), top: 0, bottom: 0, width: 2, background: C.amberDeep, boxShadow: "0 0 0 1px rgba(255,255,255,0.6)" }} />
        </div>
        <div style={{ position: "relative", height: 22, marginTop: 4 }}>
          {ticks.map((t) => (
            <div key={t} style={{ position: "absolute", left: pct(t), top: 0, transform: t === 0 ? "none" : "translateX(-50%)" }}>
              <div style={{ width: 1, height: 6, background: "#B9B4AA", margin: t === 0 ? 0 : "0 auto" }} />
              <div style={{ fontFamily: MONO, fontSize: 12, color: C.muted, marginTop: 2 }}>{t}</div>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 12 }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 12px", borderRadius: 999, border: "1px solid " + C.line, background: C.paper }}>
            <span aria-hidden style={{ width: 10, height: 10, borderRadius: 2, background: C.ink }} />
            <Mono color={C.text}>224.36 g PLANNING AUW</Mono>
          </span>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 12px", borderRadius: 999, border: "1px solid rgba(201,138,46,0.6)", background: C.amberSoft }}>
            <span aria-hidden style={{ width: 10, height: 10, borderRadius: 2, background: C.amberDeep }} />
            <Mono color={C.amberInk}>245–260 g EXPECTED (HATCHED)</Mono>
          </span>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 12px", borderRadius: 999, border: "1px solid " + C.line, background: C.paper }}>
            <Mono color={C.text}>0/5 MEASURED</Mono>
          </span>
        </div>
      </div>
    </div>
  );
}
