import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Pencil, Trash2, X } from 'lucide-react';
import type { VisionItem } from '../types/vision';

interface VisionLightboxProps {
  vision: VisionItem | null;
  visions: VisionItem[];
  onClose: () => void;
  onNavigate: (vision: VisionItem) => void;
  onEdit: (vision: VisionItem) => void;
  onDelete: (id: string) => void;
}

export function VisionLightbox({
  vision,
  visions,
  onClose,
  onNavigate,
  onEdit,
  onDelete,
}: VisionLightboxProps) {
  const currentIndex = vision ? visions.findIndex((v) => v.id === vision.id) : -1;

  useEffect(() => {
    if (!vision) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && visions.length > 1) {
        const next = visions[(currentIndex + 1) % visions.length];
        onNavigate(next);
      }
      if (e.key === 'ArrowLeft' && visions.length > 1) {
        const prev = visions[(currentIndex - 1 + visions.length) % visions.length];
        onNavigate(prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [vision, visions, currentIndex, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {vision && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#182430]/75 p-4 backdrop-blur-md"
          onClick={onClose}
        >
          {/* Close button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close photo viewer"
            className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#263747] shadow-md transition-transform hover:scale-105 cursor-pointer"
          >
            <X className="h-4.5 w-4.5" />
          </button>

          {/* Prev / Next arrows */}
          {visions.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate(visions[(currentIndex - 1 + visions.length) % visions.length]);
                }}
                aria-label="Previous vision"
                className="hidden sm:flex absolute left-5 top-1/2 z-10 h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-[#263747] shadow-md transition-transform hover:scale-105 cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate(visions[(currentIndex + 1) % visions.length]);
                }}
                aria-label="Next vision"
                className="hidden sm:flex absolute right-5 top-1/2 z-10 h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-[#263747] shadow-md transition-transform hover:scale-105 cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}

          {/* Modal Card */}
          <motion.div
            key={vision.id}
            role="dialog"
            aria-modal="true"
            aria-label={vision.title}
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="grid max-h-[88vh] w-full max-w-4xl grid-cols-1 overflow-hidden rounded-[30px] bg-[#F8F9F6] shadow-dream-lg md:grid-cols-12"
          >
            {/* Full uncropped original photograph */}
            <div
              className="flex max-h-[54vh] items-center justify-center p-4 md:col-span-7 md:max-h-[88vh] md:p-6"
              style={{ backgroundColor: vision.matColor ?? '#F3EFE5' }}
            >
              <img
                src={vision.imageUrl}
                alt={vision.title}
                className="max-h-[48vh] w-auto max-w-full rounded-[18px] object-contain shadow-[0_14px_38px_rgba(38,55,71,0.14)] md:max-h-[78vh]"
              />
            </div>

            {/* Details panel */}
            <div className="flex flex-col justify-between overflow-y-auto p-6 md:col-span-5 md:p-8">
              <div>
                <span className="inline-flex rounded-full bg-[#DCEBFA] px-3 py-1 text-[11px] font-medium tracking-[0.08em] uppercase text-[#263747]">
                  {vision.category}
                </span>

                <h2 className="font-display mt-3 text-[28px] font-medium leading-tight text-[#263747]">
                  {vision.title}
                </h2>
                {vision.subtitle && (
                  <p className="mt-1 text-[13.5px] font-medium text-[#6D9FC5]">
                    {vision.subtitle}
                  </p>
                )}

                <p className="mt-5 text-[14px] font-light leading-relaxed text-[#263747]/80">
                  {vision.description}
                </p>

                {vision.quote && (
                  <blockquote className="font-editorial mt-6 border-l-2 border-[#B9D9F2] pl-4 text-[21px] italic leading-snug text-[#263747]/90">
                    “{vision.quote}”
                  </blockquote>
                )}
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#DCEBFA]/70 pt-5">
                <span className="text-[12px] text-[#8996A1] tabular-nums">
                  {currentIndex + 1} of {visions.length}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const v = vision;
                      onClose();
                      onEdit(v);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-[12.5px] font-medium text-[#263747] shadow-sm transition-colors hover:bg-[#DCEBFA]/50 cursor-pointer"
                  >
                    <Pencil className="h-3.5 w-3.5 text-[#6D9FC5]" />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onDelete(vision.id);
                      onClose();
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#FDF2F2] px-4 py-2 text-[12.5px] font-medium text-[#9B4D54] transition-colors hover:bg-[#FADEDE] cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
