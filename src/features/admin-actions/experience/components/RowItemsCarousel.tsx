"use client";

import { useState, useEffect } from "react";
import { Plus, Minus } from "lucide-react";
import type { ExperienceCarouselItem } from "../../../experience/types";

interface RowItemsCarouselProps {
  items: ExperienceCarouselItem[];
  onAdd: () => void;
  onEdit: (item: ExperienceCarouselItem) => void;
  onSlotsChange?: (slots: number) => void;
}

const STORAGE_KEY_SLOTS = "portfolio_carousel_slots";

export const RowItemsCarousel = ({
  items,
  onAdd,
  onEdit,
  onSlotsChange,
}: RowItemsCarouselProps) => {
  const [slotsCount, setSlotsCount] = useState<number>(6);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_SLOTS);
      if (saved) {
        const val = parseInt(saved, 10);
        if (!isNaN(val) && val >= 3 && val <= 10) {
          setSlotsCount(val);
        }
      }
    } catch {
      // Ignore
    }
  }, []);

  const handleUpdateSlots = (newCount: number) => {
    const clamped = Math.max(3, Math.min(10, newCount));
    setSlotsCount(clamped);
    try {
      localStorage.setItem(STORAGE_KEY_SLOTS, String(clamped));
      document.cookie = `${STORAGE_KEY_SLOTS}=${clamped}; path=/; max-age=31536000; SameSite=Lax`;
    } catch {
      // Ignore
    }
    onSlotsChange?.(clamped);
  };

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div className="flex items-center gap-3">
          <h3 className="text-lg font-semibold text-aperture-yellow">
            Items del Carousel Circular (3D)
          </h3>
          <button
            onClick={onAdd}
            className="flex h-7 w-7 items-center justify-center rounded-lg border border-aperture-blue/40 bg-aperture-blue/10 text-aperture-blue transition hover:bg-aperture-blue/20 hover:text-white"
            title="Agregar nuevo item"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Panel Slots Controller: Min 3, Max 10 */}
        <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/40 px-3 py-1.5">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-400">
            Paneles mostrados:
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleUpdateSlots(slotsCount - 1)}
              disabled={slotsCount <= 3}
              className="flex h-6 w-6 items-center justify-center rounded border border-white/10 text-zinc-300 transition hover:border-aperture-yellow hover:text-aperture-yellow disabled:opacity-30 disabled:hover:border-white/10 disabled:hover:text-zinc-300"
            >
              <Minus className="h-3 w-3" />
            </button>
            <span className="w-6 text-center font-mono text-sm font-bold text-aperture-yellow">
              {slotsCount}
            </span>
            <button
              type="button"
              onClick={() => handleUpdateSlots(slotsCount + 1)}
              disabled={slotsCount >= 10}
              className="flex h-6 w-6 items-center justify-center rounded border border-white/10 text-zinc-300 transition hover:border-aperture-yellow hover:text-aperture-yellow disabled:opacity-30 disabled:hover:border-white/10 disabled:hover:text-zinc-300"
            >
              <Plus className="h-3 w-3" />
            </button>
          </div>
          <span className="font-mono text-[10px] text-zinc-500">
            (mín. 3, máx. 10)
          </span>
        </div>
      </div>

      {items.length === 0 ? (
        <p className="font-mono text-xs text-zinc-500">
          No hay items de carousel registrados. Se mostrarán {slotsCount} paneles grises con &apos;NO IMAGE AVAILABLE&apos;.
        </p>
      ) : (
        <div className="flex gap-4 overflow-x-auto pb-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="glass-panel flex w-[260px] flex-shrink-0 gap-4 rounded-xl p-4"
            >
              {/* Image Preview */}
              <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-lg border border-aperture-gray/50 bg-aperture-dark/80">
                {item.image_path ? (
                  <img
                    src={item.image_path}
                    alt={item.title}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-[8px] font-mono uppercase tracking-[0.2em] text-zinc-600">
                    NO IMAGE AVAILABLE
                  </div>
                )}
              </div>

              {/* Info */}
              <div className="flex min-w-0 flex-1 flex-col justify-between">
                <div>
                  <p className="truncate text-sm font-semibold text-white">
                    {item.title}
                  </p>
                  <p className="truncate text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-400">
                    {item.subtitle}
                  </p>
                </div>
                <button
                  onClick={() => onEdit(item)}
                  className="mt-2 self-start rounded-md border border-aperture-blue/40 bg-aperture-blue/10 px-3 py-1 text-[9px] font-mono uppercase tracking-[0.2em] text-aperture-blue transition hover:bg-aperture-blue/20 hover:text-white"
                >
                  Editar Item
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
