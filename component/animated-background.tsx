"use client";

import { useMemo } from "react";

interface Shape {
  id: number;
  type: "cube" | "octahedron" | "tetrahedron" | "ring" | "dot" | "line";
  style: React.CSSProperties;
  delay: number;
}

function seededRandom(seed: number) {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

function generateShapes(): Shape[] {
  const shapes: Shape[] = [];
  let id = 0;

  for (let i = 0; i < 3; i++) {
    shapes.push({
      id: id++,
      type: "cube",
      delay: seededRandom(i + 1) * 3,
      style: {
        left: `${10 + seededRandom(i + 10) * 80}%`,
        top: `${5 + seededRandom(i + 20) * 85}%`,
        transform: `scale(${0.4 + seededRandom(i + 30) * 0.6})`,
      },
    });
  }

  for (let i = 0; i < 3; i++) {
    shapes.push({
      id: id++,
      type: "octahedron",
      delay: seededRandom(i + 50) * 4,
      style: {
        left: `${5 + seededRandom(i + 60) * 85}%`,
        top: `${10 + seededRandom(i + 70) * 80}%`,
        transform: `scale(${0.6 + seededRandom(i + 80) * 0.8})`,
      },
    });
  }

  for (let i = 0; i < 2; i++) {
    shapes.push({
      id: id++,
      type: "tetrahedron",
      delay: seededRandom(i + 100) * 5,
      style: {
        left: `${15 + seededRandom(i + 110) * 70}%`,
        top: `${10 + seededRandom(i + 120) * 75}%`,
        transform: `scale(${0.5 + seededRandom(i + 130) * 0.7})`,
      },
    });
  }

  for (let i = 0; i < 3; i++) {
    shapes.push({
      id: id++,
      type: "ring",
      delay: seededRandom(i + 150) * 4,
      style: {
        left: `${8 + seededRandom(i + 160) * 80}%`,
        top: `${5 + seededRandom(i + 170) * 85}%`,
        transform: `scale(${0.5 + seededRandom(i + 180) * 0.6})`,
      },
    });
  }

  for (let i = 0; i < 20; i++) {
    shapes.push({
      id: id++,
      type: "dot",
      delay: seededRandom(i + 200) * 6,
      style: {
        left: `${seededRandom(i + 210) * 100}%`,
        top: `${seededRandom(i + 220) * 100}%`,
      },
    });
  }

  for (let i = 0; i < 4; i++) {
    shapes.push({
      id: id++,
      type: "line",
      delay: seededRandom(i + 300) * 5,
      style: {
        left: `${seededRandom(i + 310) * 80}%`,
        top: `${seededRandom(i + 320) * 100}%`,
        width: `${80 + seededRandom(i + 330) * 200}px`,
        transform: `rotate(${seededRandom(i + 340) * 30 - 15}deg)`,
      },
    });
  }

  return shapes;
}

function Cube() {
  return (
    <div className="cube">
      <div className="cube-face" />
      <div className="cube-face" />
      <div className="cube-face" />
      <div className="cube-face" />
      <div className="cube-face" />
      <div className="cube-face" />
    </div>
  );
}

function Octahedron() {
  return (
    <div className="octahedron">
      <div className="octahedron-face" style={{ transform: "rotateX(35deg) translateZ(10px)" }} />
      <div className="octahedron-face" style={{ transform: "rotateY(90deg) rotateX(35deg) translateZ(10px)" }} />
      <div className="octahedron-face" style={{ transform: "rotateY(180deg) rotateX(35deg) translateZ(10px)" }} />
      <div className="octahedron-face" style={{ transform: "rotateY(270deg) rotateX(35deg) translateZ(10px)" }} />
    </div>
  );
}

function Tetrahedron() {
  return (
    <div className="tetrahedron">
      <div className="tetra-face" style={{ transform: "rotateX(30deg) translateZ(15px)" }} />
      <div className="tetra-face" style={{ transform: "rotateY(120deg) rotateX(30deg) translateZ(15px)" }} />
      <div className="tetra-face" style={{ transform: "rotateY(240deg) rotateX(30deg) translateZ(15px)" }} />
    </div>
  );
}

function Ring() {
  return <div className="ring" />;
}

function Dot({ variant }: { variant?: string }) {
  return <div className={`dot ${variant || ""}`} />;
}

function Line() {
  return <div className="floating-line" />;
}

function ShapeRenderer({ shape }: { shape: Shape }) {
  const content = (() => {
    switch (shape.type) {
      case "cube": return <Cube />;
      case "octahedron": return <Octahedron />;
      case "tetrahedron": return <Tetrahedron />;
      case "ring": return <Ring />;
      case "dot": {
        const variants = ["", "violet", "cyan", "pink"];
        const v = variants[Math.floor(seededRandom(shape.id + 500) * variants.length)];
        return <Dot variant={v} />;
      }
      case "line": return <Line />;
    }
  })();

  return (
    <div
      className="shape"
      style={{
        ...shape.style,
        animationDelay: `${shape.delay}s`,
      }}
    >
      {content}
    </div>
  );
}

export default function AnimatedBackground() {
  const shapes = useMemo(() => generateShapes(), []);

  return (
    <>
      <div className="mesh-gradient" />
      <div className="shapes-container">
        {shapes.map((shape) => (
          <ShapeRenderer key={shape.id} shape={shape} />
        ))}
      </div>
    </>
  );
}
