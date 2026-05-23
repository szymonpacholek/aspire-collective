"use client";

import { useEffect, useRef } from "react";

interface NoiseProps {
  patternSize?: number;
  patternScaleX?: number;
  patternScaleY?: number;
  patternRefreshInterval?: number;
  patternAlpha?: number;
}

export default function Noise({
  patternSize = 250,
  patternScaleX = 1,
  patternScaleY = 1,
  patternRefreshInterval = 2,
  patternAlpha = 15,
}: NoiseProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let frame = 0;

    const patternCanvas = document.createElement("canvas");
    patternCanvas.width = patternSize;
    patternCanvas.height = patternSize;
    const patternCtx = patternCanvas.getContext("2d");
    if (!patternCtx) return;
    const patternData = patternCtx.createImageData(patternSize, patternSize);
    const patternPixelData = patternData.data;

    const drawNoise = () => {
      for (let i = 0; i < patternPixelData.length; i += 4) {
        const value = Math.random() * 255;
        patternPixelData[i] = value;
        patternPixelData[i + 1] = value;
        patternPixelData[i + 2] = value;
        patternPixelData[i + 3] = patternAlpha;
      }
      patternCtx.putImageData(patternData, 0, 0);

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = ctx.createPattern(patternCanvas, "repeat") || "rgba(255,255,255,0)";
      
      ctx.save();
      // Randomly shift pattern for organic animated feel
      ctx.translate(Math.random() * patternSize, Math.random() * patternSize);
      ctx.scale(patternScaleX, patternScaleY);
      
      ctx.fillRect(-patternSize, -patternSize, canvas.width * 2 + patternSize * 2, canvas.height * 2 + patternSize * 2);
      ctx.restore();
    };

    const resize = () => {
      // Ensure canvas spans the full dimension of its wrapper
      const parent = canvas.parentElement;
      if (parent) {
        canvas.width = parent.clientWidth;
        canvas.height = parent.clientHeight;
      } else {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      }
      drawNoise();
    };

    window.addEventListener("resize", resize);
    resize(); // initial size

    const loop = () => {
      if (frame % patternRefreshInterval === 0) {
        drawNoise();
      }
      frame++;
      animationFrameId = requestAnimationFrame(loop);
    };

    loop();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [patternSize, patternScaleX, patternScaleY, patternRefreshInterval, patternAlpha]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 w-full h-full"
      style={{ zIndex: 35 }}
    />
  );
}
