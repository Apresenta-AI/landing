"use client";
import { cn } from "@/lib/utils";
import React, { useEffect, useId, useRef } from "react";

interface ShootingStar {
  id: number;
  x: number;
  y: number;
  angle: number;
  scale: number;
  speed: number;
  distance: number;
}

interface ShootingStarsProps {
  minSpeed?: number;
  maxSpeed?: number;
  minDelay?: number;
  maxDelay?: number;
  starColor?: string;
  trailColor?: string;
  starWidth?: number;
  starHeight?: number;
  className?: string;
}

const getRandomStartPoint = () => {
  const side = Math.floor(Math.random() * 4);
  const offset = Math.random() * window.innerWidth;

  switch (side) {
    case 0:
      return { x: offset, y: 0, angle: 45 };
    case 1:
      return { x: window.innerWidth, y: offset, angle: 135 };
    case 2:
      return { x: offset, y: window.innerHeight, angle: 225 };
    case 3:
      return { x: 0, y: offset, angle: 315 };
    default:
      return { x: 0, y: 0, angle: 45 };
  }
};
/*
 * Local change (Aceternity original): the star used to move with React state on every animation
 * frame (~60 renders/s forever) and its spawn timers were never cleared. It now moves by writing
 * the <rect> attributes directly, and every timer and frame is cancelled on unmount.
 */
export const ShootingStars: React.FC<ShootingStarsProps> = ({
  minSpeed = 10,
  maxSpeed = 30,
  minDelay = 1200,
  maxDelay = 4200,
  starColor = "#9E00FF",
  trailColor = "#2EB9DF",
  starWidth = 10,
  starHeight = 1,
  className,
}) => {
  const rectRef = useRef<SVGRectElement>(null);
  const gradientId = useId().replace(/:/g, "") + "-shooting";

  useEffect(() => {
    let frame = 0;
    let timer = 0;
    let star: ShootingStar | null = null;

    const draw = () => {
      const rect = rectRef.current;
      if (!rect) return;
      if (!star) {
        rect.setAttribute("visibility", "hidden");
        return;
      }
      const w = starWidth * star.scale;
      rect.setAttribute("visibility", "visible");
      rect.setAttribute("x", String(star.x));
      rect.setAttribute("y", String(star.y));
      rect.setAttribute("width", String(w));
      rect.setAttribute(
        "transform",
        `rotate(${star.angle}, ${star.x + w / 2}, ${star.y + starHeight / 2})`,
      );
    };

    const move = () => {
      if (!star) return;
      const rad = (star.angle * Math.PI) / 180;
      const x = star.x + star.speed * Math.cos(rad);
      const y = star.y + star.speed * Math.sin(rad);
      const distance = star.distance + star.speed;
      if (x < -20 || x > window.innerWidth + 20 || y < -20 || y > window.innerHeight + 20) {
        star = null;
        draw();
        return;
      }
      star = { ...star, x, y, distance, scale: 1 + distance / 100 };
      draw();
      frame = requestAnimationFrame(move);
    };

    const spawn = () => {
      const { x, y, angle } = getRandomStartPoint();
      star = {
        id: Date.now(),
        x,
        y,
        angle,
        scale: 1,
        speed: Math.random() * (maxSpeed - minSpeed) + minSpeed,
        distance: 0,
      };
      cancelAnimationFrame(frame);
      draw();
      frame = requestAnimationFrame(move);
      timer = window.setTimeout(spawn, Math.random() * (maxDelay - minDelay) + minDelay);
    };

    spawn();
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
    };
  }, [minSpeed, maxSpeed, minDelay, maxDelay, starWidth, starHeight]);

  return (
    <svg className={cn("w-full h-full absolute inset-0", className)}>
      <rect ref={rectRef} visibility="hidden" height={starHeight} fill={`url(#${gradientId})`} />
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: trailColor, stopOpacity: 0 }} />
          <stop offset="100%" style={{ stopColor: starColor, stopOpacity: 1 }} />
        </linearGradient>
      </defs>
    </svg>
  );
};
