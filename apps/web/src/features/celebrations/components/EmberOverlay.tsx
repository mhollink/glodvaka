import { useTheme } from "@mui/material/styles";
import { useEffect, useRef } from "react";
import type { CelebrationIntensity } from "../celebration-intensity";
import { CELEBRATION_PRESETS } from "../celebration-presets";

const PARTICLE_COLORS = [
  "#FFAD40",
  "#FFD085",
  "#F47A35",
  "#C87925",
  "#FFE7AA",
] as const;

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

    const { count, duration, glow, radialFraction, shockwave } =
      CELEBRATION_PRESETS[intensity];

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

    const particles = Array.from({ length: count }, (_, index) => ({
      radial: index < count * radialFraction,
      angle: Math.random() * Math.PI * 2,
      origin: Math.random(),
      speed: 100 + Math.random() * 240,
      drift: (Math.random() - 0.5) * 85,
      radius: 0.7 + Math.random() * 2.5,
      phase: Math.random() * Math.PI * 2,
      delay: Math.random() * (intensity === "legendary" ? 1.2 : 0.23),
      lifetime: Math.min(3.8, duration * (0.55 + Math.random() * 0.35)),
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

      if (glow > 0 && width > 0 && height > 0) {
        const gradient = context.createRadialGradient(
          width / 2,
          height * 0.45,
          0,
          width / 2,
          height * 0.45,
          Math.max(width, height) * 0.65,
        );
        const strength = glow * Math.exp(-((elapsed - 0.85) ** 2) / 0.6);
        gradient.addColorStop(0, `rgba(255, 173, 64, ${strength})`);
        gradient.addColorStop(1, "rgba(255, 173, 64, 0)");
        context.fillStyle = gradient;
        context.fillRect(0, 0, width, height);
      }
      if (shockwave && elapsed >= 0.65 && elapsed < 2.5) {
        const progress = (elapsed - 0.65) / 1.85;
        context.beginPath();
        context.arc(
          width / 2,
          height * 0.45,
          24 + progress * Math.max(width, height) * 0.65,
          0,
          Math.PI * 2,
        );
        context.strokeStyle = `rgba(255, 208, 133, ${0.65 * (1 - progress)})`;
        context.lineWidth = 2;
        context.stroke();
      }
      for (const particle of particles) {
        const age = elapsed - particle.delay - (particle.radial ? 0.65 : 0);

        if (age < 0 || age >= particle.lifetime) {
          continue;
        }

        const progress = age / particle.lifetime;

        const distance = particle.speed * age * 0.6;
        const x = particle.radial
          ? width / 2 + Math.cos(particle.angle) * distance
          : width * (0.05 + particle.origin * 0.9) +
            particle.drift * age +
            Math.sin(age * 3 + particle.phase) * 12;
        const y = particle.radial
          ? height * 0.45 + Math.sin(particle.angle) * distance - age * 18
          : height + 8 - particle.speed * age;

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
