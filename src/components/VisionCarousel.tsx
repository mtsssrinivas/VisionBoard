import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Pause,
  Pencil,
  Play,
  Plus,
} from 'lucide-react';
import type { VisionItem } from '../types/vision';
import { VisionCard } from './VisionCard';

interface VisionCarouselProps {
  visions: VisionItem[];
  autoRotate: boolean;
  rotationIntervalMs: number;
  showOverlays: boolean;
  isModalOpen: boolean;
  onToggleAutoRotate: () => void;
  onSelectVision: (vision: VisionItem) => void;
  onEditVision: (vision: VisionItem) => void;
  onAddVision: () => void;
}

type ViewportTier = 'mobile' | 'tablet' | 'desktop';

function useViewportTier(): ViewportTier {
  const [tier, setTier] = useState<ViewportTier>(() => {
    if (typeof window === 'undefined') return 'desktop';
    if (window.innerWidth >= 1024) return 'desktop';
    if (window.innerWidth >= 640) return 'tablet';
    return 'mobile';
  });

  useEffect(() => {
    const update = () => {
      if (window.innerWidth >= 1024) setTier('desktop');
      else if (window.innerWidth >= 640) setTier('tablet');
      else setTier('mobile');
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  return tier;
}

function getCircularOffset(index: number, activeIndex: number, length: number): number {
  if (length <= 0) return 0;
  let diff = index - activeIndex;
  const half = Math.floor(length / 2);
  if (diff > half) diff -= length;
  if (diff < -half) diff += length;
  // Tie-break even length smoothly
  if (length % 2 === 0 && diff === -half) {
    diff = half;
  }
  return diff;
}

const EASE_CINEMATIC: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function VisionCarousel({
  visions,
  autoRotate,
  rotationIntervalMs,
  showOverlays,
  isModalOpen,
  onToggleAutoRotate,
  onSelectVision,
  onEditVision,
  onAddVision,
}: VisionCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const pointerStartX = useRef<number | null>(null);
  const tier = useViewportTier();

  const total = visions.length;
  const safeIndex = total > 0 ? activeIndex % total : 0;
  const activeVision = total > 0 ? visions[safeIndex] : null;

  useEffect(() => {
    if (activeIndex >= total && total > 0) {
      setActiveIndex(0);
    }
  }, [activeIndex, total]);

  const goNext = useCallback(() => {
    if (total <= 1) return;
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    if (total <= 1) return;
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  // Auto-rotation paused while hovering or when a modal/drawer is open
  useEffect(() => {
    if (!autoRotate || isHovered || isModalOpen || total <= 1) return;
    const timer = window.setInterval(goNext, rotationIntervalMs);
    return () => window.clearInterval(timer);
  }, [autoRotate, isHovered, isModalOpen, rotationIntervalMs, total, goNext]);

  // Keyboard arrow navigation (when focus isn't inside an input/textarea or modal)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (isModalOpen) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === 'ArrowRight') {
        goNext();
      } else if (e.key === 'ArrowLeft') {
        goPrev();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goNext, goPrev, isModalOpen]);

  // Pointer / Touch swipe handlers
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    pointerStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerStartX.current === null) return;
    const delta = e.clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (Math.abs(delta) > 48) {
      if (delta < 0) goNext();
      else goPrev();
    }
  };

  const handlePointerCancel = () => {
    pointerStartX.current = null;
  };

  // Responsive card dimensions & 3D orbit spacing
  const config = {
    desktop: {
      cardW: 324,
      cardH: 432,
      step1: 278,
      step2: 486,
      step3: 640,
      stageH: 488,
      maxVisible: 2,
    },
    tablet: {
      cardW: 286,
      cardH: 382,
      step1: 235,
      step2: 390,
      step3: 500,
      stageH: 432,
      maxVisible: 1,
    },
    mobile: {
      cardW: 248,
      cardH: 332,
      step1: 186,
      step2: 310,
      step3: 390,
      stageH: 374,
      maxVisible: 1,
    },
  }[tier];

  if (total === 0) {
    return (
      <section id="my-vision" className="mx-auto max-w-4xl px-4 py-16 text-center">
        <div className="glass-surface rounded-[32px] p-12 shadow-dream">
          <h2 className="font-display text-2xl text-[#263747]">Your gallery awaits</h2>
          <p className="mt-2 text-sm text-[#8996A1]">
            Add your first photograph to begin your rotating vision board.
          </p>
          <button
            type="button"
            onClick={onAddVision}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#263747] px-5 py-2.5 text-sm font-medium text-white cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>Add Vision</span>
          </button>
        </div>
      </section>
    );
  }

  return (
    <section
      id="my-vision"
      className="relative overflow-x-clip pb-16 pt-4 sm:pb-20 sm:pt-6"
      aria-label="Rotating Vision Board Carousel"
    >
      {/* Subtle atmospheric pedestal glow behind the central card */}
      <div className="pointer-events-none absolute inset-x-0 top-12 -z-10 flex justify-center">
        <div
          className="h-[420px] w-[640px] max-w-[92vw] rounded-full opacity-75 blur-3xl"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(185,217,242,0.52) 0%, rgba(248,232,174,0.28) 45%, rgba(248,249,246,0) 74%)',
          }}
        />
      </div>

      {/* Stage */}
      <div
        className="relative mx-auto max-w-[1380px] select-none px-4"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* 3D Perspective Orbit */}
        <div
          className="relative mx-auto flex items-center justify-center touch-pan-y"
          style={{
            height: config.stageH,
            perspective: tier === 'desktop' ? '1500px' : '1100px',
            transformStyle: 'preserve-3d',
          }}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerCancel}
        >
          {visions.map((vision, index) => {
            const offset = getCircularOffset(index, safeIndex, total);
            const absOffset = Math.abs(offset);
            const sign = offset < 0 ? -1 : 1;

            let x = 0;
            let z = 90;
            let rotateY = 0;
            let scale = 1;
            let opacity = 1;
            let zIndex = 50;

            if (absOffset === 0) {
              x = 0;
              z = 100;
              rotateY = 0;
              scale = 1;
              opacity = 1;
              zIndex = 50;
            } else if (absOffset === 1) {
              x = sign * config.step1;
              z = 10;
              rotateY = -sign * (tier === 'mobile' ? 14 : 18);
              scale = tier === 'mobile' ? 0.78 : 0.82;
              opacity = tier === 'mobile' ? 0.56 : 0.9;
              zIndex = 35;
            } else if (absOffset === 2 && tier === 'desktop') {
              x = sign * config.step2;
              z = -90;
              rotateY = -sign * 27;
              scale = 0.66;
              opacity = 0.64;
              zIndex = 20;
            } else if (absOffset === 2) {
              x = sign * config.step2;
              z = -120;
              rotateY = -sign * 28;
              scale = 0.6;
              opacity = 0;
              zIndex = 10;
            } else {
              x = sign * config.step3;
              z = -210;
              rotateY = -sign * 34;
              scale = 0.5;
              opacity = 0;
              zIndex = 5;
            }

            const isVisible = absOffset <= config.maxVisible;
            const isCenter = offset === 0;

            return (
              <motion.div
                key={vision.id}
                initial={false}
                animate={{
                  x,
                  z,
                  rotateY,
                  scale,
                  opacity,
                }}
                transition={{
                  duration: 0.82,
                  ease: EASE_CINEMATIC,
                }}
                style={{
                  position: 'absolute',
                  width: config.cardW,
                  height: config.cardH,
                  zIndex,
                  pointerEvents: isVisible ? 'auto' : 'none',
                  transformStyle: 'preserve-3d',
                  willChange: 'transform, opacity',
                }}
              >
                <VisionCard
                  vision={vision}
                  isCenter={isCenter}
                  showOverlay={showOverlays}
                  onClick={() => {
                    if (isCenter) {
                      onSelectVision(vision);
                    } else {
                      setActiveIndex(index);
                    }
                  }}
                />
              </motion.div>
            );
          })}

          {/* Prev / Next floating glass arrows */}
          {total > 1 && (
            <>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous vision"
                className="absolute left-1 top-1/2 z-[60] flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 text-[#263747] shadow-[0_10px_28px_rgba(38,55,71,0.12)] backdrop-blur-md transition-all duration-300 hover:scale-105 hover:bg-white sm:left-4 lg:left-8 lg:h-12 lg:w-12 cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" strokeWidth={1.8} />
              </button>

              <button
                type="button"
                onClick={goNext}
                aria-label="Next vision"
                className="absolute right-1 top-1/2 z-[60] flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 text-[#263747] shadow-[0_10px_28px_rgba(38,55,71,0.12)] backdrop-blur-md transition-all duration-300 hover:scale-105 hover:bg-white sm:right-4 lg:right-8 lg:h-12 lg:w-12 cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" strokeWidth={1.8} />
              </button>
            </>
          )}
        </div>

        {/* Pagination pills + Auto-rotate control */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onToggleAutoRotate}
            aria-label={autoRotate ? 'Pause auto rotation' : 'Resume auto rotation'}
            className="inline-flex h-8 items-center gap-1.5 rounded-full bg-white/75 px-3 text-[11.5px] font-medium text-[#263747]/80 shadow-[0_4px_14px_rgba(38,55,71,0.06)] backdrop-blur-md transition-colors hover:bg-white cursor-pointer"
          >
            {autoRotate && !isHovered ? (
              <Pause className="h-3 w-3 text-[#6D9FC5]" />
            ) : (
              <Play className="h-3 w-3 text-[#6D9FC5]" />
            )}
            <span>{autoRotate ? (isHovered ? 'Paused' : 'Auto') : 'Paused'}</span>
          </button>

          <div
            className="flex items-center gap-1.5 rounded-full bg-white/60 px-3 py-2 backdrop-blur-md shadow-[0_4px_14px_rgba(38,55,71,0.05)]"
            role="tablist"
            aria-label="Vision slides"
          >
            {visions.map((vision, idx) => {
              const isActive = idx === safeIndex;
              return (
                <button
                  key={vision.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`View ${vision.title}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`relative h-1.5 overflow-hidden rounded-full transition-all duration-500 cursor-pointer ${
                    isActive
                      ? 'w-7 bg-[#DCEBFA]'
                      : 'w-1.5 bg-[#8996A1]/35 hover:bg-[#6D9FC5]/60'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      key={`${safeIndex}-${autoRotate}-${isHovered}-${isModalOpen}`}
                      className="absolute inset-y-0 left-0 rounded-full bg-[#6D9FC5]"
                      initial={{ width: autoRotate && !isHovered && !isModalOpen ? '0%' : '100%' }}
                      animate={{ width: '100%' }}
                      transition={
                        autoRotate && !isHovered && !isModalOpen
                          ? { duration: rotationIntervalMs / 1000, ease: 'linear' }
                          : { duration: 0.25 }
                      }
                    />
                  )}
                </button>
              );
            })}
          </div>

          <span className="text-[12px] tabular-nums text-[#8996A1]">
            {String(safeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
        </div>

        {/* Active Vision Editorial Spotlight Ribbon */}
        {activeVision && (
          <div className="mx-auto mt-7 max-w-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeVision.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.42, ease: EASE_CINEMATIC }}
                className="glass-surface rounded-[28px] px-6 py-5 text-center shadow-[0_14px_40px_rgba(38,55,71,0.06)] sm:px-8"
              >
                <span className="inline-flex rounded-full bg-[#DCEBFA]/70 px-3 py-0.5 text-[11px] font-medium tracking-[0.1em] uppercase text-[#263747]/80">
                  {activeVision.category}
                </span>

                <h2 className="font-display mt-2.5 text-[24px] font-medium text-[#263747] sm:text-[28px]">
                  {activeVision.title}
                </h2>

                {activeVision.quote && (
                  <p className="font-editorial mx-auto mt-1.5 max-w-xl text-[19px] italic leading-snug text-[#263747]/80 sm:text-[21px]">
                    “{activeVision.quote}”
                  </p>
                )}

                <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => onSelectVision(activeVision)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#263747] px-4 py-1.5 text-[12px] font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#334A5E] cursor-pointer"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                    <span>View Full Photo</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onEditVision(activeVision)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/85 px-4 py-1.5 text-[12px] font-medium text-[#263747]/85 shadow-[0_4px_12px_rgba(38,55,71,0.06)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-white cursor-pointer"
                  >
                    <Pencil className="h-3 w-3 text-[#6D9FC5]" />
                    <span>Edit</span>
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  );
}
