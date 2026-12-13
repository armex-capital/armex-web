"use client";

import { useEffect, useRef } from "react";

/** Campo de estrellas muy tenue. Parpadeo lento; estático con "reducir movimiento". */
export function Starfield({ density = 0.00012, className = "" }: { density?: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = ref.current!;
    const ctx = c.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let stars: { x: number; y: number; r: number; a: number; s: number; o: number }[] = [];
    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;
    let lastDraw = -1e9;

    const seed = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = c.clientWidth;
      h = c.clientHeight;
      c.width = w * dpr;
      c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(w * h * density);
      stars = Array.from({ length: n }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() < 0.9 ? Math.random() * 0.8 + 0.3 : Math.random() * 1.2 + 0.9,
        a: Math.random() * 0.5 + 0.15,
        s: Math.random() * 0.0008 + 0.0002,
        o: Math.random() * Math.PI * 2,
      }));
    };

    const draw = (t: number) => {
      // El parpadeo es lento: 30 cuadros por segundo se ven igual y cuestan la mitad.
      if (!reduce && t - lastDraw < 32) {
        if (visible) raf = requestAnimationFrame(draw);
        return;
      }
      lastDraw = t;
      ctx.clearRect(0, 0, w, h);
      for (const st of stars) {
        const tw = reduce ? 1 : 0.65 + 0.35 * Math.sin(t * st.s + st.o);
        ctx.globalAlpha = st.a * tw;
        ctx.fillStyle = "#e8eef8";
        ctx.beginPath();
        ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (!reduce && visible) raf = requestAnimationFrame(draw);
    };

    seed();
    draw(0);
    const ro = new ResizeObserver(() => {
      seed();
      lastDraw = -1e9;
      draw(performance.now());
    });
    ro.observe(c);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible && !reduce) raf = requestAnimationFrame(draw);
    });
    io.observe(c);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [density]);

  return <canvas ref={ref} aria-hidden className={`stars pointer-events-none absolute inset-0 h-full w-full transition-opacity duration-700 ${className}`} />;
}
