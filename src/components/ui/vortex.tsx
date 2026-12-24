import { useEffect, useRef, type ReactNode } from "react";
import { createNoise3D } from "simplex-noise";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

type Heart = { x: number; y: number; life: number; ttl: number; speed: number; size: number; hue: number };

export function Vortex({
  children,
  className,
  particleCount = 160,
  backgroundColor = "#2a0313",
}: {
  children?: ReactNode;
  className?: string;
  particleCount?: number;
  backgroundColor?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const noise = createNoise3D();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let tick = 0;

    const spawn = (): Heart => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      life: 0,
      ttl: 100 + Math.random() * 200,
      speed: 0.4 + Math.random() * 1.4,
      size: 5 + Math.random() * 11,
      // pinks (320) through to reds (360)
      hue: 320 + Math.random() * 40,
    });

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    const hearts = Array.from({ length: particleCount }, () => ({ ...spawn(), life: Math.random() * 100 }));

    const drawHeart = (h: Heart, alpha: number) => {
      const s = h.size;
      ctx.fillStyle = `hsla(${h.hue},95%,62%,${alpha})`;
      ctx.beginPath();
      ctx.moveTo(h.x, h.y + s * 0.8);
      ctx.bezierCurveTo(h.x - s * 1.4, h.y - s * 0.2, h.x - s * 0.6, h.y - s * 1.1, h.x, h.y - s * 0.35);
      ctx.bezierCurveTo(h.x + s * 0.6, h.y - s * 1.1, h.x + s * 1.4, h.y - s * 0.2, h.x, h.y + s * 0.8);
      ctx.fill();
    };

    const draw = () => {
      tick++;
      ctx.fillStyle = backgroundColor;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      hearts.forEach((h, i) => {
        // swirl around the middle, with a little wobble
        const angle =
          Math.atan2(h.y - canvas.height / 2, h.x - canvas.width / 2) +
          Math.PI / 2 +
          noise(h.x * 0.002, h.y * 0.002, tick * 0.002) * 1.2;
        h.x += Math.cos(angle) * h.speed;
        h.y += Math.sin(angle) * h.speed;
        h.life++;
        drawHeart(h, Math.max(0, Math.sin((Math.PI * h.life) / h.ttl)));
        const out = h.x < -20 || h.x > canvas.width + 20 || h.y < -20 || h.y > canvas.height + 20;
        if (out || h.life > h.ttl) hearts[i] = spawn();
      });
      if (!reduce) frame = requestAnimationFrame(draw);
    };
    draw();

    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(frame);
    };
  }, [particleCount, backgroundColor]);

  return (
    <div className="relative min-h-svh w-full" style={{ backgroundColor }}>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fixed inset-0 z-0">
        <canvas ref={canvasRef} className="h-full w-full" />
      </motion.div>
      <div className={cn("relative z-10", className)}>{children}</div>
    </div>
  );
}
