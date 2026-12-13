"use client";

import { useEffect, useRef } from "react";
import type { MotionValue } from "motion/react";
import { geoDistance, geoGraticule10, geoInterpolate, geoOrthographic, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import type { Topology } from "topojson-specification";
import type { FeatureCollection, MultiPolygon, Polygon } from "geojson";
import { ARC_WINDOWS, MERCADOS, SEDE, clamp01, globeAt, type City, type GlobeState } from "./geo";

type Land = FeatureCollection<Polygon | MultiPolygon> | null;

const GOLD_DARK = "212,193,156";
const GOLD_LIGHT = "168,128,62";
const IVORY = "245,245,242";

/** Paleta del globo por tema. En claro: tierra arena-dorada sobre océano azul. */
const PALETTES = {
  dark: {
    atm: ["rgba(140,175,220,0.30)", "rgba(110,150,200,0.10)", "rgba(80,120,180,0)"],
    ocean: ["#4d74a0", "#2c4c74", "#15294a", "#0a1626"],
    grid: "rgba(200,220,245,0.05)",
    land: ["#c9d8ea", "#93acc9", "#4f6a8e", "#22385a"],
    coast: "rgba(10,20,36,0.55)",
    shade: ["rgba(6,10,18,0)", "rgba(6,10,18,0.35)", "rgba(6,10,18,0.8)"],
    rim: ["rgba(200,225,255,0.85)", "rgba(160,195,235,0.35)", "rgba(120,160,210,0.05)"],
    gold: GOLD_DARK,
    marker: IVORY,
    dotFill: "rgba(8,13,22,0.9)",
    labelBg: "rgba(10,18,32,0.72)",
    labelLine: "rgba(255,255,255,0.10)",
    labelText: `rgba(${IVORY},0.92)`,
  },
  light: {
    atm: ["rgba(255,255,255,0.85)", "rgba(230,238,248,0.4)", "rgba(220,230,245,0)"],
    ocean: ["#9bb8d8", "#6f95bf", "#3f6696", "#26496f"],
    grid: "rgba(255,255,255,0.10)",
    land: ["#f3e6c4", "#e2c98f", "#c6a462", "#8d7243"],
    coast: "rgba(70,90,120,0.35)",
    shade: ["rgba(20,40,70,0)", "rgba(20,40,70,0.12)", "rgba(20,40,70,0.38)"],
    rim: ["rgba(255,255,255,1)", "rgba(255,255,255,0.6)", "rgba(200,215,235,0.2)"],
    gold: GOLD_LIGHT,
    marker: "14,27,46",
    dotFill: "rgba(255,255,255,0.95)",
    labelBg: "rgba(255,255,255,0.88)",
    labelLine: "rgba(14,27,46,0.12)",
    labelText: "rgba(14,27,46,0.9)",
  },
};
type Palette = (typeof PALETTES)["dark"];

/**
 * Globo en dos capas de canvas:
 *  - base: océano, tierra y luz. Solo se redibuja cuando cambia la vista.
 *  - overlay: plazas, etiquetas y arcos. Se anima cada cuadro (pulso de luz).
 */
export function GlobeCanvas({ progress }: { progress: MotionValue<number> }) {
  const baseRef = useRef<HTMLCanvasElement>(null);
  const overRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const base = baseRef.current!;
    const over = overRef.current!;
    const bctx = base.getContext("2d")!;
    const octx = over.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let land50: Land = null;
    let land110: Land = null;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    let cur = progress.get();
    let last = performance.now();
    let lastKey = "";
    let alive = true;
    let visible = true;
    let lastOver = 0;
    const fontFamily = getComputedStyle(document.body).fontFamily;

    const load = async (file: string) => {
      const res = await fetch(file);
      const topo = (await res.json()) as Topology;
      return feature(topo, topo.objects.land) as unknown as Land;
    };
    import("world-atlas/land-110m.json").then((m) => {
      const topo = m.default as unknown as Topology;
      land110 = feature(topo, topo.objects.land) as unknown as Land;
      lastKey = "";
    });
    load("/land-50m.json").then((l) => {
      land50 = l;
      lastKey = "";
    });

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = base.clientWidth;
      h = base.clientHeight;
      for (const c of [base, over]) {
        c.width = Math.round(w * dpr);
        c.height = Math.round(h * dpr);
      }
      lastKey = "";
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(base);

    const projFor = (s: GlobeState) =>
      geoOrthographic()
        .translate([s.cx, s.cy])
        .scale(s.r)
        .rotate([-s.lon, -s.lat])
        .clipAngle(90)
        .precision(0.4);

    /* ---------- capa base ---------- */
    const drawBase = (s: GlobeState, P: Palette) => {
      const ctx = bctx;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const { cx, cy, r } = s;
      const proj = projFor(s);
      const path = geoPath(proj, ctx);

      // Atmósfera
      const atm = ctx.createRadialGradient(cx, cy, r * 0.96, cx, cy, r * 1.22);
      atm.addColorStop(0, P.atm[0]);
      atm.addColorStop(0.35, P.atm[1]);
      atm.addColorStop(1, P.atm[2]);
      ctx.fillStyle = atm;
      ctx.beginPath();
      ctx.arc(cx, cy, r * 1.22, 0, Math.PI * 2);
      ctx.fill();

      // Océano: iluminado desde arriba a la izquierda (degradados concéntricos, sin artefactos)
      const lx = cx - r * 0.36;
      const ly = cy - r * 0.42;
      const ocean = ctx.createRadialGradient(lx, ly, 0, lx, ly, r * 1.9);
      ocean.addColorStop(0, P.ocean[0]);
      ocean.addColorStop(0.35, P.ocean[1]);
      ocean.addColorStop(0.75, P.ocean[2]);
      ocean.addColorStop(1, P.ocean[3]);
      ctx.fillStyle = ocean;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();

      // Retícula muy tenue
      ctx.beginPath();
      path(geoGraticule10());
      ctx.strokeStyle = P.grid;
      ctx.lineWidth = 0.6;
      ctx.stroke();

      // Tierra
      const land = r > 520 ? land50 ?? land110 : land110 ?? land50;
      if (land) {
        const g = ctx.createRadialGradient(lx, ly, 0, lx, ly, r * 1.9);
        g.addColorStop(0, P.land[0]);
        g.addColorStop(0.3, P.land[1]);
        g.addColorStop(0.7, P.land[2]);
        g.addColorStop(1, P.land[3]);
        ctx.beginPath();
        path(land);
        ctx.fillStyle = g;
        ctx.fill();
        // Costa oscura y fina, da relieve
        ctx.strokeStyle = P.coast;
        ctx.lineWidth = Math.max(0.8, r / 700);
        ctx.stroke();
      }

      // Sombra de volumen: concéntrica a la fuente de luz
      const shade = ctx.createRadialGradient(lx, ly, r * 0.6, lx, ly, r * 2.1);
      shade.addColorStop(0, P.shade[0]);
      shade.addColorStop(0.55, P.shade[1]);
      shade.addColorStop(1, P.shade[2]);
      ctx.fillStyle = shade;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();

      // Borde de luz
      const rim = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
      rim.addColorStop(0, P.rim[0]);
      rim.addColorStop(0.5, P.rim[1]);
      rim.addColorStop(1, P.rim[2]);
      ctx.strokeStyle = rim;
      ctx.lineWidth = Math.max(1.2, r / 260);
      ctx.beginPath();
      ctx.arc(cx, cy, r - ctx.lineWidth / 2, 0, Math.PI * 2);
      ctx.stroke();
    };

    /* ---------- capa de plazas y arcos ---------- */
    const visibility = (s: GlobeState, c: City) => {
      const d = geoDistance([c.lon, c.lat], [s.lon, s.lat]);
      return clamp01((Math.PI / 2 - d) / 0.25); // se desvanece cerca del borde
    };

    const drawLabel = (P: Palette, x: number, y: number, text: string, side: "left" | "right", alpha: number, gold: boolean) => {
      const ctx = octx;
      ctx.font = `600 10px ${fontFamily}`;
      const label = text.toUpperCase().split("").join(String.fromCharCode(8202));
      const tw = ctx.measureText(label).width;
      const padX = 7;
      const bw = tw + padX * 2;
      const bh = 19;
      let bx = side === "left" ? x - bw - 10 : x + 10;
      let ty = y;
      // Si no cabe a su lado, la etiqueta pasa abajo del punto (no encima de otra)
      if (bx < 8 || bx + bw > w - 8) {
        bx = Math.min(Math.max(8, x - bw / 2), w - 8 - bw);
        ty = y + 18;
      }
      const by = ty - bh / 2;
      ctx.globalAlpha = alpha;
      ctx.fillStyle = P.labelBg;
      ctx.strokeStyle = gold ? `rgba(${P.gold},0.5)` : P.labelLine;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(bx, by, bw, bh, 4);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = gold ? `rgb(${P.gold})` : P.labelText;
      ctx.textBaseline = "middle";
      ctx.fillText(label, bx + padX, ty + 0.5);
      ctx.globalAlpha = 1;
    };

    const drawOverlay = (s: GlobeState, t: number, P: Palette) => {
      const GOLD = P.gold;
      const ctx = octx;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      if (s.cities <= 0) return;
      const proj = projFor(s);
      const from: [number, number] = [SEDE.lon, SEDE.lat];

      // Arcos elevados desde la sede
      MERCADOS.forEach((city, i) => {
        const [w0, w1] = ARC_WINDOWS[i];
        const local = clamp01((s.arcs - w0) / (w1 - w0));
        if (local <= 0) return;
        const to: [number, number] = [city.lon, city.lat];
        const interp = geoInterpolate(from, to);
        const dist = geoDistance(from, to);
        const lift = 0.06 + dist * 0.11;
        const N = 72;
        const pts: { x: number; y: number; v: boolean; a: number }[] = [];
        for (let k = 0; k <= N * local; k++) {
          const u = k / N;
          const ll = interp(u);
          const d = geoDistance(ll, [s.lon, s.lat]);
          const a = clamp01((Math.PI / 2 - d) / 0.45);
          const xy = proj(ll);
          if (!xy || a <= 0) {
            pts.push({ x: 0, y: 0, v: false, a: 0 });
            continue;
          }
          const k2 = 1 + lift * Math.sin(Math.PI * u);
          pts.push({ x: s.cx + (xy[0] - s.cx) * k2, y: s.cy + (xy[1] - s.cy) * k2, v: true, a });
        }
        ctx.save();
        ctx.lineCap = "round";
        ctx.shadowColor = `rgba(${GOLD},0.8)`;
        ctx.shadowBlur = 10;
        ctx.lineWidth = 1.4;
        for (let k = 1; k < pts.length; k++) {
          const p0 = pts[k - 1];
          const p1 = pts[k];
          if (!p0.v || !p1.v) continue;
          ctx.strokeStyle = `rgba(${GOLD},${0.9 * Math.min(p0.a, p1.a)})`;
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.stroke();
        }
        ctx.restore();

        // Pulso de luz que recorre el arco ya trazado
        if (local >= 1 && !reduce) {
          const u = ((t / 2600 + i * 0.37) % 1) * N;
          const p = pts[Math.floor(u)];
          if (p?.v) {
            const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, 9);
            g.addColorStop(0, `rgba(${IVORY},0.95)`);
            g.addColorStop(1, `rgba(${GOLD},0)`);
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(p.x, p.y, 9, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      });

      // Plazas y etiquetas
      const showLabels = s.r < Math.min(w, h) * 0.9;
      [...MERCADOS, SEDE].forEach((city, i) => {
        const vis = visibility(s, city);
        const appear = clamp01((s.cities - i * 0.08) / 0.5);
        const a = vis * appear;
        if (a <= 0.01) return;
        const xy = proj([city.lon, city.lat]);
        if (!xy) return;
        const [x, y] = xy;
        const sede = city.kind === "sede";
        const col = sede ? GOLD : P.marker;
        // halo pulsante en la sede
        if (sede && !reduce) {
          const ph = (t / 2200) % 1;
          ctx.strokeStyle = `rgba(${GOLD},${0.6 * (1 - ph) * a})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(x, y, 4 + ph * 14, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.globalAlpha = a;
        ctx.fillStyle = P.dotFill;
        ctx.strokeStyle = `rgb(${col})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(x, y, sede ? 4.5 : 3.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = `rgb(${col})`;
        ctx.beginPath();
        ctx.arc(x, y, sede ? 2 : 1.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
        if (showLabels) drawLabel(P, x, y, city.name, city.side, a, sede);
      });
    };

    const frame = (now: number) => {
      if (!alive) return;
      // Fuera de pantalla no se dibuja nada; el observador reanuda el ciclo al volver.
      if (!visible) {
        raf = 0;
        return;
      }
      const dt = Math.min(64, now - last) / 1000;
      last = now;
      const target = progress.get();
      cur = reduce ? target : cur + (target - cur) * (1 - Math.exp(-dt * 9));
      if (Math.abs(target - cur) < 0.0002) cur = target;

      const s = globeAt(cur, w, h);
      const light = document.documentElement.classList.contains("light");
      const P = light ? PALETTES.light : PALETTES.dark;
      const key = `${light}|${s.cx.toFixed(1)}|${s.cy.toFixed(1)}|${s.r.toFixed(1)}|${s.lon.toFixed(2)}|${s.lat.toFixed(2)}|${!!land50}|${!!land110}`;
      const moving = key !== lastKey;
      if (moving) {
        drawBase(s, P);
        lastKey = key;
      }
      // En reposo solo quedan el pulso de la sede y los arcos: 30 cuadros por segundo bastan.
      if (moving || now - lastOver > 32) {
        drawOverlay(s, now, P);
        lastOver = now;
      }
      raf = requestAnimationFrame(frame);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && alive && !raf) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    });
    io.observe(base);
    raf = requestAnimationFrame(frame);

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [progress]);

  return (
    <div aria-hidden className="absolute inset-0">
      <canvas ref={baseRef} className="absolute inset-0 h-full w-full" />
      <canvas ref={overRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}

