"use client";

import Image from "next/image";
import { useState, useEffect } from "react";

const shirts = [
  "/jackets/img 1.jpeg",
  "/jackets/img 2.jpeg",
  "/jackets/img 3.jpeg",
  "/jackets/img 4.png",
  "/jackets/img 5.jpeg",
  "/jackets/img 6.png",
  "/jackets/img 7.jpeg",
  "/jackets/img 8.png",
];
const N = shirts.length;

function mod(n, m) {
  return ((n % m) + m) % m;
}

const SLOT_CONFIG = {
  0: { x: 0,   scale: 1,    rotate: 0, blur: 0,   opacity: 1,    z: 10 },
  1: { x: 280, scale: 0.74, rotate: 3, blur: 1.5, opacity: 0.65, z: 5  },
  2: { x: 500, scale: 0.54, rotate: 5, blur: 4,   opacity: 0.35, z: 2  },
};

function getSlotStyle(slot) {
  const abs = Math.abs(slot);
  if (abs > 2) return null;
  const cfg = SLOT_CONFIG[abs];
  const sign = slot < 0 ? -1 : 1;
  return {
    transform: `translateX(-50%) translateX(${sign * cfg.x}px) scale(${cfg.scale}) rotate(${sign * cfg.rotate}deg)`,
    filter: `blur(${cfg.blur}px)`,
    opacity: cfg.opacity,
    zIndex: cfg.z,
  };
}

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const id = setInterval(() => {
      setCurrent((prev) => mod(prev + 1, N));
    }, 2600);
    return () => clearInterval(id);
  }, [mounted]);

  if (!mounted) return <div style={{ height: "380px" }} />;

  return (
    <div
      className="relative z-10 w-full max-w-7xl mx-auto mb-14"
      style={{ height: "380px" }}
    >
      {shirts.map((src, i) => {
        let slot = i - current;
        if (slot > N / 2)  slot -= N;
        if (slot < -N / 2) slot += N;

        const style = getSlotStyle(slot);
        if (!style) return null;

        return (
          <div
            key={i}
            className="absolute bottom-0 select-none"
            style={{
              left: "50%",
              width: "260px",
              transformOrigin: "bottom center",
              pointerEvents: slot === 0 ? "auto" : "none",
              transition:
                "transform 0.7s cubic-bezier(0.4, 0, 0.2, 1), " +
                "filter 0.7s cubic-bezier(0.4, 0, 0.2, 1), " +
                "opacity 0.7s cubic-bezier(0.4, 0, 0.2, 1)",
              ...style,
            }}
          >
            <Image
              src={src}
              alt={`Item ${i + 1}`}
              width={260}
              height={350}
              style={{ width: "100%", height: "auto" }}
              className={`object-contain ${slot === 0 ? "drop-shadow-2xl shirt-center" : ""}`}
              priority={slot === 0}
            />
          </div>
        );
      })}
    </div>
  );
}
