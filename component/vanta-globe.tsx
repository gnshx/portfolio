"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import GLOBE from "vanta/dist/vanta.globe.min";

export default function VantaGlobe() {
  const ref = useRef<HTMLDivElement>(null);
  const vantaRef = useRef<{ destroy: () => void } | null>(null);

  useEffect(() => {
    if (!ref.current) return;

    vantaRef.current = GLOBE({
      el: ref.current,
      THREE: THREE,
      mouseControls: true,
      touchControls: true,
      gyroControls: false,
      minHeight: 200.0,
      minWidth: 200.0,
      scale: 1.0,
      scaleMobile: 1.0,
      size: 0.85,
      color: 0x6366f1,
      color2: 0x06b6d4,
      backgroundColor: 0x070914,
      points: 9.0,
      maxDistance: 18.0,
      spacing: 18.0,
      showDots: true,
    }) as { destroy: () => void };

    return () => {
      if (vantaRef.current) {
        vantaRef.current.destroy();
        vantaRef.current = null;
      }
    };
  }, []);

  return (
    <div
      ref={ref}
      className="fixed inset-0 z-0"
      style={{ pointerEvents: "none" }}
    />
  );
}