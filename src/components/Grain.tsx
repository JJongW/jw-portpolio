import { useEffect, useRef } from "react";

export default function Grain() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let frame = 0;
    let rafId = 0;

    function resize() {
      canvas!.width = innerWidth;
      canvas!.height = innerHeight;
    }
    resize();
    addEventListener("resize", resize);

    function draw() {
      frame++;
      if (frame % 3 === 0) {
        const img = ctx!.createImageData(canvas!.width, canvas!.height);
        const d = img.data;
        for (let i = 0; i < d.length; i += 4) {
          d[i] = d[i + 1] = d[i + 2] = 128;
          d[i + 3] = Math.random() * 12;
        }
        ctx!.putImageData(img, 0, 0);
      }
      rafId = requestAnimationFrame(draw);
    }
    rafId = requestAnimationFrame(draw);

    return () => {
      removeEventListener("resize", resize);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return <canvas id="grain" ref={canvasRef} aria-hidden="true" />;
}
