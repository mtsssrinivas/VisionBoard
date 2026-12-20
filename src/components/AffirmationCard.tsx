import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, Heart, RefreshCw, Sparkles, Sun } from 'lucide-react';

interface AffirmationCardProps {
  affirmations: string[];
  favorites: string[];
  onToggleFavorite: (text: string) => void;
}

export function AffirmationCard({
  affirmations,
  favorites,
  onToggleFavorite,
}: AffirmationCardProps) {
  const [index, setIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const current = affirmations[index] ?? affirmations[0];
  const isFav = favorites.includes(current);

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % affirmations.length);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(current);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable — silent fallback
    }
  };

  return (
    <section
      className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-18 lg:px-8"
      aria-labelledby="affirmation-heading"
    >
      <div
        className="relative overflow-hidden rounded-[36px] px-6 py-12 text-center shadow-dream sm:px-14 sm:py-16"
        style={{
          background:
            'linear-gradient(135deg, rgba(220,235,250,0.68) 0%, rgba(255,255,255,0.92) 48%, rgba(248,232,174,0.52) 100%)',
        }}
      >
        {/* Subtle decorative orbs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-[#B9D9F2]/35 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 -right-16 h-56 w-56 rounded-full bg-[#F8E8AE]/50 blur-3xl"
        />

        <div className="relative z-10">
          {/* Small decorative sun & sparkle */}
          <div className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-1.5 shadow-[0_6px_18px_rgba(38,55,71,0.06)] backdrop-blur-md">
            <Sun className="h-4 w-4 text-[#C9A84C]" strokeWidth={1.7} />
            <span
              id="affirmation-heading"
              className="text-[11.5px] font-medium tracking-[0.16em] uppercase text-[#263747]/80"
            >
              A Thought for Today
            </span>
            <Sparkles className="h-3.5 w-3.5 text-[#6D9FC5]" strokeWidth={1.7} />
          </div>

          {/* Quote */}
          <div className="min-h-[96px] flex items-center justify-center sm:min-h-[112px]">
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={index}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="font-display mx-auto max-w-3xl text-[24px] font-normal italic leading-[1.42] text-[#263747] sm:text-[32px] md:text-[36px]"
              >
                “{current}”
              </motion.blockquote>
            </AnimatePresence>
          </div>

          {/* Actions */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-2 rounded-full bg-[#263747] px-5 py-2.5 text-[13px] font-medium text-white shadow-[0_10px_24px_rgba(38,55,71,0.16)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#31465A] cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>Another Affirmation</span>
            </button>

            <button
              type="button"
              onClick={() => onToggleFavorite(current)}
              aria-label={isFav ? 'Remove affirmation from favorites' : 'Save affirmation'}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-[13px] font-medium shadow-[0_6px_16px_rgba(38,55,71,0.06)] backdrop-blur-md transition-all duration-300 cursor-pointer ${
                isFav
                  ? 'bg-[#F8E8AE] text-[#263747]'
                  : 'bg-white/85 text-[#263747]/80 hover:bg-white'
              }`}
            >
              <Heart
                className={`h-3.5 w-3.5 ${isFav ? 'fill-[#C9A84C] text-[#C9A84C]' : ''}`}
              />
              <span>{isFav ? 'Saved' : 'Save'}</span>
            </button>

            <button
              type="button"
              onClick={handleCopy}
              aria-label="Copy affirmation"
              className="inline-flex items-center gap-1.5 rounded-full bg-white/85 px-4 py-2.5 text-[13px] font-medium text-[#263747]/80 shadow-[0_6px_16px_rgba(38,55,71,0.06)] backdrop-blur-md transition-all duration-300 hover:bg-white cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#548B6D]" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-[#6D9FC5]" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          <p className="mt-5 text-[11.5px] text-[#8996A1]">
            Affirmation {index + 1} of {affirmations.length}
            {favorites.length > 0 && ` · ${favorites.length} saved`}
          </p>
        </div>
      </div>
    </section>
  );
}
