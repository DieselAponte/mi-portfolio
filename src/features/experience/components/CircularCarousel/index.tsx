"use client";

import { useEffect, useRef, useState, useMemo, useCallback } from "react";
import type { ExperienceCarouselItem } from "../../types";
import { useLanguage } from "../../../i18n";
import { experienceLocaleEs } from "../../locales/es";
import { experienceLocaleEn } from "../../locales/en";
import { ImageOff } from "lucide-react";

interface CircularCarouselProps {
  items: ExperienceCarouselItem[];
  slotsCount?: number;
}

export const CircularCarousel = ({
  items,
  slotsCount = 6,
}: CircularCarouselProps) => {
  const { t } = useLanguage();
  const expT = t({ es: experienceLocaleEs, en: experienceLocaleEn });

  // Clamp total slots between 3 and 10
  const clampedSlots = Math.max(3, Math.min(10, Math.round(slotsCount)));

  // Generate slots array of exact length clampedSlots
  const displaySlots = useMemo(() => {
    const slots: Array<ExperienceCarouselItem | null> = [];
    for (let i = 0; i < clampedSlots; i++) {
      slots.push(items[i] || null);
    }
    return slots;
  }, [items, clampedSlots]);

  // Cylinder 3D math:
  // Card dimensions: width ~190px, height ~270px
  // Radius R: as slots increase, radius expands to fit cylinder
  const cardWidth = 190;
  const radius = useMemo(() => {
    // R = width / (2 * tan(PI / N))
    const angleStep = (2 * Math.PI) / clampedSlots;
    const computedR = Math.round(cardWidth / (2 * Math.sin(angleStep / 2)));
    return Math.max(160, Math.min(360, computedR + 25));
  }, [clampedSlots]);

  // Animation & Interaction state
  const [rotation, setRotation] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const startRotationRef = useRef(0);
  const velocityRef = useRef(0);
  const lastXRef = useRef(0);
  const lastTimeRef = useRef(0);
  const animFrameRef = useRef<number | null>(null);

  // Auto-rotation loop
  useEffect(() => {
    let lastTick = performance.now();

    const loop = (time: number) => {
      const delta = (time - lastTick) / 1000;
      lastTick = time;

      if (!isHovered && !isDraggingRef.current) {
        // Continuous auto-rotation: 12 degrees per second
        setRotation((prev) => (prev + 12 * delta) % 360);
      } else if (!isDraggingRef.current && Math.abs(velocityRef.current) > 0.1) {
        // Inertia damping
        setRotation((prev) => (prev + velocityRef.current * delta) % 360);
        velocityRef.current *= 0.95;
      }

      animFrameRef.current = requestAnimationFrame(loop);
    };

    animFrameRef.current = requestAnimationFrame(loop);
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [isHovered]);

  // Pointer drag handlers
  const handlePointerDown = (e: React.PointerEvent) => {
    isDraggingRef.current = true;
    startXRef.current = e.clientX;
    lastXRef.current = e.clientX;
    startRotationRef.current = rotation;
    lastTimeRef.current = performance.now();
    velocityRef.current = 0;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    const currentX = e.clientX;
    const currentTime = performance.now();
    const deltaX = currentX - startXRef.current;
    const dt = (currentTime - lastTimeRef.current) / 1000;

    // Sensibility: 0.35 degrees per pixel
    const newRot = startRotationRef.current - deltaX * 0.35;
    setRotation(newRot);

    if (dt > 0) {
      const stepDelta = currentX - lastXRef.current;
      velocityRef.current = -(stepDelta / dt) * 0.2;
    }

    lastXRef.current = currentX;
    lastTimeRef.current = currentTime;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    try {
      (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      // Ignore
    }
  };

  return (
    <div
      className="relative flex h-[360px] w-full select-none items-center justify-center overflow-hidden rounded-2xl border border-aperture-yellow/20 bg-[#10100b]/80 p-4 shadow-[0_24px_60px_rgba(0,0,0,0.55)] backdrop-blur-sm sm:h-[400px]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        isDraggingRef.current = false;
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      style={{
        cursor: isDraggingRef.current ? "grabbing" : "grab",
        perspective: "1100px",
      }}
    >
      {/* Background ambient Aperture grid lines */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.1] bg-[linear-gradient(to_bottom,transparent_0%,transparent_50%,black_51%,transparent_52%)] bg-[length:100%_4px]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(242,201,76,0.15),transparent_70%)]" />

      {/* 3D Rotating Cylinder */}
      <div
        className="relative flex items-center justify-center"
        style={{
          width: `${cardWidth}px`,
          height: "280px",
          transformStyle: "preserve-3d",
          transform: `rotateY(${-rotation}deg)`,
          transition: isDraggingRef.current ? "none" : "transform 0.05s linear",
        }}
      >
        {displaySlots.map((item, index) => {
          const angle = (360 / clampedSlots) * index;
          const hasImage = item && Boolean(item.image_path);

          return (
            <div
              key={`slot-${index}-${item?.id ?? "empty"}`}
              className="absolute left-0 top-0 h-[280px] w-[190px] overflow-hidden rounded-xl border border-white/10 bg-black shadow-[0_12px_32px_rgba(0,0,0,0.7)] backface-visible"
              style={{
                transform: `rotateY(${angle}deg) translateZ(${radius}px)`,
                backfaceVisibility: "visible",
              }}
            >
              {hasImage ? (
                <>
                  <img
                    src={item.image_path}
                    alt={item.title || "Carousel item"}
                    className="h-full w-full object-cover opacity-85 transition-opacity hover:opacity-100"
                    draggable={false}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 space-y-1">
                    <p className="text-[9px] font-mono uppercase tracking-[0.3em] text-aperture-yellow">
                      Log {String(index + 1).padStart(2, "0")}
                    </p>
                    <p className="truncate text-xs font-bold text-white">
                      {item.title}
                    </p>
                    {item.subtitle && (
                      <p className="truncate text-[9px] font-mono uppercase tracking-[0.2em] text-zinc-400">
                        {item.subtitle}
                      </p>
                    )}
                  </div>
                </>
              ) : (
                /* Fallback Gray Panel with "NO IMAGE AVAILABLE" */
                <div className="flex h-full w-full flex-col items-center justify-center border-2 border-dashed border-zinc-700/60 bg-[#161618] p-4 text-center">
                  <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-zinc-700 bg-zinc-800/80 text-zinc-500">
                    <ImageOff className="h-5 w-5" />
                  </div>
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-zinc-400">
                    {expT.hero.noImageAvailable}
                  </p>
                  <p className="mt-2 font-mono text-[8px] uppercase tracking-[0.3em] text-zinc-600">
                    Slot {String(index + 1).padStart(2, "0")}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

