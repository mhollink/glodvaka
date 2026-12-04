import { useTheme } from "@mui/material/styles";
import { useEffect, useRef } from "react";
import type { CelebrationIntensity } from "../celebration-intensity";

const PARTICLE_COLORS = [
  "#FFAD40",
  "#FFD085",
  "#F47A35",
  "#C87925",
  "#FFE7AA",
] as const;

const PRESETS = {
  normal: { count: 100, duration: 1.6 },
  notable: { count: 120, duration: 2 },
  major: { count: 200, duration: 2.5 },
  epic: { count: 300, duration: 3 },
  legendary: { count: 560, duration: 8 },
} satisfies Record<CelebrationIntensity, { count: number; duration: number }>;

interface Props {
  readonly id: number;
  readonly intensity: CelebrationIntensity;
  readonly onComplete: (id: number) => void;
}

export function EmberOverlay({ id, intensity, onComplete }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const theme = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");

    if (!canvas || !context) {
      onComplete(id);
      return;
    }

    const { count, duration } = PRESETS[intensity];

    let width = 0;
    let height = 0;
    let frame = 0;

    function resize() {
      if (!canvas || !context) return;

      width = canvas.clientWidth;
      height = canvas.clientHeight;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resize();

    const particles = Array.from({ length: count }, () => ({
      origin: Math.random(),
      speed: 100 + Math.random() * 240,
      drift: (Math.random() - 0.5) * 85,
      radius: 0.7 + Math.random() * 2.5,
      phase: Math.random() * Math.PI * 2,
      delay: Math.random() * 0.23,
      lifetime: duration * (0.55 + Math.random() * 0.35),
      color:
        PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)] ??
        "#FFAD40",
    }));

    const startedAt = performance.now();

    function draw(now: number) {
      if (!context) return;

      const elapsed = (now - startedAt) / 1000;

      context.clearRect(0, 0, width, height);

      if (elapsed >= duration) {
        onComplete(id);
        return;
      }

      for (const particle of particles) {
        const age = elapsed - particle.delay;

        if (age < 0 || age >= particle.lifetime) {
          continue;
        }

        const progress = age / particle.lifetime;

        const x =
          width * (0.05 + particle.origin * 0.9) +
          particle.drift * age +
          Math.sin(age * 3 + particle.phase) * 12;

        const y = height + 8 - particle.speed * age;

        const opacity =
          Math.sin(progress * Math.PI) *
          (0.7 + 0.3 * Math.sin(age * 12 + particle.phase) ** 2);

        context.globalAlpha = opacity;
        context.fillStyle = particle.color;
        context.shadowColor = particle.color;
        context.shadowBlur = particle.radius * 4;

        context.beginPath();

        context.arc(
          x,
          y,
          particle.radius * (1 - progress * 0.55),
          0,
          Math.PI * 2,
        );

        context.fill();
      }

      context.globalAlpha = 1;
      context.shadowBlur = 0;

      frame = requestAnimationFrame(draw);
    }

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    function onMotionPreferenceChanged() {
      if (motionPreference.matches) {
        onComplete(id);
      }
    }

    if (motionPreference.matches) {
      onComplete(id);
      return;
    }

    frame = requestAnimationFrame(draw);

    window.addEventListener("resize", resize);

    motionPreference.addEventListener("change", onMotionPreferenceChanged);

    return () => {
      cancelAnimationFrame(frame);

      window.removeEventListener("resize", resize);

      motionPreference.removeEventListener("change", onMotionPreferenceChanged);
    };
  }, [id, intensity, onComplete]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: theme.zIndex.tooltip + 1,
      }}
    />
  );
}
