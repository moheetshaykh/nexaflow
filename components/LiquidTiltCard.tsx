"use client";

import { useRef, type ReactNode } from "react";

interface LiquidTiltCardProps {
  children: ReactNode;
  className?: string;
}

export function LiquidTiltCard({
  children,
  className = "",
}: LiquidTiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    if (
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const px = x / rect.width;
    const py = y / rect.height;

    const rotateY = (px - 0.5) * 8; // -4deg to +4deg
    const rotateX = (0.5 - py) * 8; // -4deg to +4deg

    cardRef.current.style.setProperty("--mx", `${x}px`);
    cardRef.current.style.setProperty("--my", `${y}px`);
    cardRef.current.style.setProperty("--tilt-x", `${rotateX.toFixed(2)}deg`);
    cardRef.current.style.setProperty("--tilt-y", `${rotateY.toFixed(2)}deg`);
    cardRef.current.style.setProperty("--sheen-opacity", "1");
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.setProperty("--tilt-x", "0deg");
    cardRef.current.style.setProperty("--tilt-y", "0deg");
    cardRef.current.style.setProperty("--sheen-opacity", "0");
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`liquid-card liquid-tilt-surface ${className}`}
    >
      {/* Pointer-following moving liquid highlight sheen */}
      <div
        aria-hidden="true"
        className="liquid-pointer-sheen pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
      />
      {/* Subtle internal water caustic texture */}
      <div
        aria-hidden="true"
        className="water-caustic-layer pointer-events-none absolute inset-0 z-0 opacity-[0.04] mix-blend-screen"
      />
      <div className="relative z-10 flex h-full flex-col justify-between">
        {children}
      </div>
    </div>
  );
}
