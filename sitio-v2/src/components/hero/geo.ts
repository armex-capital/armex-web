/** Plazas que aparecen en el globo. Son centros de mercado, NO oficinas de Armex. */
export type City = {
  name: string;
  lon: number;
  lat: number;
  kind: "sede" | "mercado";
  /** Lado de la etiqueta respecto al punto */
  side: "left" | "right";
};

export const SEDE: City = { name: "Cuernavaca", lon: -99.23, lat: 18.92, kind: "sede", side: "left" };

export const MERCADOS: City[] = [
  { name: "Chicago", lon: -87.63, lat: 41.88, kind: "mercado", side: "left" },
  { name: "Nueva York", lon: -74.01, lat: 40.71, kind: "mercado", side: "right" },
  { name: "Londres", lon: -0.13, lat: 51.51, kind: "mercado", side: "left" },
  { name: "Zúrich", lon: 8.54, lat: 47.37, kind: "mercado", side: "right" },
  { name: "Tokio", lon: 139.69, lat: 35.68, kind: "mercado", side: "right" },
  { name: "Hong Kong", lon: 114.17, lat: 22.32, kind: "mercado", side: "left" },
  { name: "Singapur", lon: 103.82, lat: 1.35, kind: "mercado", side: "left" },
];

/** Ventana de trazado de cada arco dentro del progreso de arcos (0..1), en el orden de MERCADOS. */
export const ARC_WINDOWS: [number, number][] = [
  [0.0, 0.22],
  [0.06, 0.28],
  [0.14, 0.38],
  [0.2, 0.44],
  [0.54, 0.78],
  [0.62, 0.86],
  [0.7, 0.96],
];

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
/** Progreso local de p dentro de [a, b] */
export const seg = (p: number, a: number, b: number) => clamp01((p - a) / (b - a));
export const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

export type GlobeState = {
  cx: number;
  cy: number;
  r: number;
  lon: number; // longitud al centro de la vista
  lat: number; // latitud al centro de la vista
  cities: number; // 0..1 aparición de plazas
  arcs: number; // 0..1 trazado de arcos
};

/**
 * Coreografía del globo según el progreso del scroll (0..1).
 * 0.00–0.18 horizonte (título)
 * 0.18–0.42 se aleja y gira: aparecen las plazas
 * 0.42–0.88 arcos desde Cuernavaca: América y Europa, luego giro hacia Asia
 * 0.74–1.00 se asienta para el cierre mostrando toda la red
 */
export function globeAt(p: number, w: number, h: number): GlobeState {
  const mobile = w < 768;

  const horizonR = mobile ? w * 1.45 : Math.max(w * 0.74, h * 1.1);
  const horizon = {
    cx: w / 2,
    cy: (mobile ? h * 0.52 : h * 0.34) + horizonR,
    r: horizonR,
    lon: -96,
    lat: -22,
  };
  const fullR = mobile ? Math.min(w * 0.43, h * 0.26) : Math.min(h * 0.29, w * 0.22);
  const full = { cx: w / 2, cy: mobile ? h * 0.6 : h * 0.405, r: fullR, lon: -64, lat: 24 };
  // Primero América y Europa; después gira al oeste, sobre el Pacífico, hasta ver Asia y toda la red.
  const arcsView = { lon: -40, lat: 30 };
  const asiaView = { lon: mobile ? -204 : -192, lat: mobile ? 50 : 54 };
  const settle = { cy: mobile ? h * 0.75 : h * 0.335, r: fullR * (mobile ? 0.72 : 0.8) };

  const a = easeInOut(seg(p, 0.14, 0.42));
  const b = easeInOut(seg(p, 0.42, 0.58));
  const b2 = easeInOut(seg(p, 0.6, 0.86));
  const c = easeInOut(seg(p, 0.74, 0.92));

  const r1 = lerp(horizon.r, full.r, a);
  const cy1 = lerp(horizon.cy, full.cy, a);
  const lonB = lerp(lerp(horizon.lon, full.lon, a), arcsView.lon, b);
  const latB = lerp(lerp(horizon.lat, full.lat, a), arcsView.lat, b);
  return {
    cx: w / 2,
    r: lerp(r1, settle.r, c),
    cy: lerp(cy1, settle.cy, c),
    lon: lerp(lonB, asiaView.lon, b2),
    lat: lerp(latB, asiaView.lat, b2),
    cities: easeOut(seg(p, 0.26, 0.4)),
    arcs: seg(p, 0.44, 0.88),
  };
}
