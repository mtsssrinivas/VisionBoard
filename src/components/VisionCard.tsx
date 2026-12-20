import type { VisionItem } from '../types/vision';

interface VisionCardProps {
  vision: VisionItem;
  isCenter: boolean;
  showOverlay: boolean;
  onClick?: () => void;
  className?: string;
}

export function VisionCard({
  vision,
  isCenter,
  showOverlay,
  onClick,
  className = '',
}: VisionCardProps) {
  const fitClass = vision.carouselFit === 'contain' ? 'object-contain' : 'object-cover';

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`${vision.title} — ${vision.category}`}
      className={`group relative block h-full w-full overflow-hidden rounded-[26px] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D9FC5] sm:rounded-[30px] ${
        isCenter ? 'cursor-zoom-in shadow-dream-lg' : 'cursor-pointer shadow-dream'
      } ${className}`}
      style={{
        backgroundColor: vision.matColor ?? '#FFFFFF',
      }}
    >
      {/* Pure, unfiltered, un-recolored original photograph */}
      <img
        src={vision.imageUrl}
        alt={vision.title}
        draggable={false}
        className={`h-full w-full ${fitClass} transition-transform duration-700 ease-out ${
          isCenter ? 'group-hover:scale-[1.03]' : ''
        }`}
        style={{
          objectPosition: vision.objectPosition ?? 'center center',
        }}
      />

      {/* Subtle glass ring highlight for the centre card */}
      <span
        className={`pointer-events-none absolute inset-0 rounded-[26px] sm:rounded-[30px] transition-opacity duration-500 ${
          isCenter
            ? 'ring-1 ring-inset ring-white/60 opacity-100'
            : 'ring-1 ring-inset ring-white/30 opacity-80'
        }`}
      />

      {/* Delicate bottom scrim strictly for label legibility — leaves photograph untouched */}
      {showOverlay && (
        <div
          className={`pointer-events-none absolute inset-x-0 bottom-0 flex flex-col justify-end p-4 sm:p-5 transition-opacity duration-500 ${
            isCenter ? 'opacity-100' : 'opacity-0 group-hover:opacity-90'
          }`}
          style={{
            background:
              'linear-gradient(to top, rgba(24, 36, 48, 0.72) 0%, rgba(24, 36, 48, 0.36) 48%, rgba(24, 36, 48, 0) 100%)',
            minHeight: '34%',
          }}
        >
          <span className="mb-1.5 inline-flex w-fit items-center rounded-full bg-white/88 px-2.5 py-0.5 text-[10px] font-medium tracking-[0.08em] uppercase text-[#263747] backdrop-blur-md">
            {vision.category}
          </span>
          <h3 className="font-display text-[19px] font-medium leading-tight text-white sm:text-[22px]">
            {vision.title}
          </h3>
          {vision.subtitle && (
            <p className="mt-0.5 line-clamp-1 text-[12px] font-light text-white/88">
              {vision.subtitle}
            </p>
          )}
        </div>
      )}
    </button>
  );
}
