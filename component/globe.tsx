"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import land from "./land.json";

const rad = Math.PI / 180;
type Point = [number, number, number];

// One bit per degree of longitude, starting at 180° W, from Natural Earth.
function earthPoints() {
  const layers: Point[][] = Array.from({ length: 6 }, () => []);
  land.forEach((row, index) => {
    const mask = atob(row);
    const lat = (index - 89) * rad;
    for (let i = 0; i < 360; i++) {
      const solid = mask.charCodeAt(i >> 3) & (1 << (i % 8));
      const noise = ((i * 31 + index * 101) ** 2 % 997) / 997;
      const grid = (index - 89) % 10 === 0 || i % 15 === 0;
      if (!solid && !grid && (index % 2 || i % 2)) continue;
      const layer = solid ? 2 + Math.floor(noise * 4) : grid ? 1 : 0;
      const lon = (i - 180 - 78 + (solid ? noise * 0.45 : 0)) * rad;
      const y = lat + (solid ? (noise - 0.5) * 0.009 : 0);
      layers[layer].push([
        Math.sin(lon) * Math.cos(y),
        Math.sin(y),
        Math.cos(lon) * Math.cos(y),
      ]);
    }
  });
  return layers;
}

function wireframe() {
  return Array.from({ length: 66 }, (_, j) => {
    const a = (j * Math.PI) / 66;
    return Array.from({ length: 181 }, (_, i): Point => {
      const t = i * 2 * rad;
      const angle =
        a + 1.4 * Math.cos(t) + 0.58 * Math.sin(2 * a + 2 * Math.cos(t));
      return [
        Math.sin(t) * Math.cos(angle),
        -Math.cos(t),
        Math.sin(t) * Math.sin(angle),
      ];
    });
  });
}

function createRenderer(ctx: CanvasRenderingContext2D) {
  const points = earthPoints(),
    lines = wireframe();
  const shade = ctx.createRadialGradient(0, 0, 0, 0, 0, 240);
  shade.addColorStop(0, "#0c211d");
  shade.addColorStop(0.75, "#091716");
  shade.addColorStop(0.97, "#123b33");
  shade.addColorStop(1, "#4a9b85");
  const highlight = ctx.createRadialGradient(-120, -160, 0, -120, -160, 340);
  highlight.addColorStop(0, "#81ffcf40");
  highlight.addColorStop(1, "#12292200");
  return (seconds: number, dark: boolean) => {
    ctx.clearRect(-300, -300, 600, 600);
    const angle = (seconds * Math.PI) / 24;
    const sin = Math.sin(angle),
      cos = Math.cos(angle);
    const tilt = (dark ? 20 : 27) * rad;
    const up = Math.cos(tilt),
      depth = Math.sin(tilt);
    ctx.beginPath();
    ctx.arc(0, 0, 240, 0, 2 * Math.PI);
    if (dark) {
      ctx.fillStyle = shade;
      ctx.fill();
      ctx.fillStyle = highlight;
      ctx.fill();
      points.forEach((group, k) => {
        const size = [1, 1.2, 1.6, 2, 2.3, 2.7][k];
        ctx.fillStyle = "#a4ffdc";
        ctx.globalAlpha = [0.22, 0.46, 0.42, 0.58, 0.78, 1][k];
        for (const [x, y, z] of group) {
          const rotatedZ = z * cos - x * sin;
          if (y * depth + rotatedZ * up <= 0) continue;
          const px = 239 * (x * cos + z * sin),
            py = 239 * (rotatedZ * depth - y * up);
          ctx.fillRect(px - size / 2, py - size / 2, size, size);
        }
      });
      ctx.globalAlpha = 1;
    } else {
      ctx.strokeStyle = "#30231bbb";
      ctx.lineWidth = 0.7;
      ctx.stroke();
      for (const line of lines) {
        ctx.beginPath();
        for (const [x, y, z] of line) {
          ctx.lineTo(
            240 * (x * cos + z * sin),
            240 * ((z * cos - x * sin) * depth - y * up),
          );
        }
        ctx.stroke();
      }
    }
  };
}

export default function Globe() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const light = matchMedia("(prefers-color-scheme: light)");
    let draw: ReturnType<typeof createRenderer> | undefined;
    let frame = 0,
      previous = 0,
      elapsed = 0,
      visible = false,
      dark = true;
    function tick(now: number) {
      if (now - previous >= 1000 / 30) {
        if (previous) elapsed += Math.min(now - previous, 100);
        previous = now;
        draw?.(elapsed / 1000, dark);
      }
      frame = requestAnimationFrame(tick);
    }
    const refresh = () => {
      cancelAnimationFrame(frame);
      previous = 0;
      const root = canvas.parentElement!;
      dark = getComputedStyle(document.documentElement).colorScheme === "dark";
      const active = visible && !document.hidden && !reduce.matches;
      root.classList.toggle(
        "running",
        active && !root.hasAttribute("data-paused"),
      );
      if (!active) return;
      const size = Math.min(
        1200,
        Math.round(canvas.clientWidth * devicePixelRatio),
      );
      if (!size) return;
      if (canvas.width !== size || !draw) {
        canvas.width = canvas.height = size;
        ctx.setTransform(size / 600, 0, 0, size / 600, size / 2, size / 2);
        draw = createRenderer(ctx);
      }
      draw(elapsed / 1000, dark);
      root.classList.add("ready");
      if (!root.hasAttribute("data-paused"))
        frame = requestAnimationFrame(tick);
    };
    const view = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      refresh();
    });
    view.observe(canvas);
    const resize = new ResizeObserver(refresh);
    resize.observe(canvas);
    const theme = new MutationObserver(refresh);
    theme.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    theme.observe(canvas.parentElement!, {
      attributes: true,
      attributeFilter: ["data-paused"],
    });
    for (const query of [reduce, light])
      query.addEventListener("change", refresh);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      cancelAnimationFrame(frame);
      view.disconnect();
      resize.disconnect();
      theme.disconnect();
      for (const query of [reduce, light])
        query.removeEventListener("change", refresh);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);
  return (
    <div className="globe" data-paused={paused ? "" : undefined}>
      <canvas ref={ref} aria-hidden="true" />
      <div className="orbit" aria-hidden="true">
        <i />
        <i />
      </div>
      <button
        className="spin"
        aria-label={paused ? "Resume globe rotation" : "Pause globe rotation"}
        onClick={() => setPaused(!paused)}
      >
        {paused ? <Play /> : <Pause />}
      </button>
    </div>
  );
}
