"use client";

import { useEffect, useRef } from "react";

export default function ScientificBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId = 0;

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const startTime = performance.now();

    function draw(time: number) {
      if (!canvas || !ctx) return;

      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      const pixelWidth = Math.round(width * dpr);
      const pixelHeight = Math.round(height * dpr);

      if (
        canvas.width !== pixelWidth ||
        canvas.height !== pixelHeight
      ) {
        canvas.width = pixelWidth;
        canvas.height = pixelHeight;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      // Very slow animation: 90-second cycle
      const t = motionPreference.matches
        ? 0
        : ((time - startTime) / 90000) * Math.PI * 2;

      const columns = 70;
      const rows = 32;

      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < columns; i++) {
          const u = i / (columns - 1);
          const v = j / (rows - 1);

          const x = u * width;

          const y =
            height * 0.38 +
            v * height * 0.75 +
            Math.sin(u * 9 + v * 4 - t) *
              height * 0.17 +
            Math.cos(u * 5 - v * 3 + t) *
              height * 0.10;

          const radius = 0.65 + v * 0.85;

          const opacity =
            (0.035 + 0.36 * u * u) *
            (0.45 + 0.55 * v);

          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(54, 105, 159, ${opacity})`;
          ctx.fill();
        }
      }

      if (!motionPreference.matches) {
        animationId = requestAnimationFrame(draw);
      }
    }

    function restart() {
      cancelAnimationFrame(animationId);
      animationId = requestAnimationFrame(draw);
    }

    restart();

    window.addEventListener("resize", restart);
    motionPreference.addEventListener("change", restart);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", restart);
      motionPreference.removeEventListener("change", restart);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
