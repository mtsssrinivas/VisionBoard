import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  GripHorizontal,
  Maximize2,
  Pencil,
  Plus,
  Trash2,
} from 'lucide-react';
import type { CategoryMeta, VisionCategory, VisionItem } from '../types/vision';

interface VisionGalleryProps {
  visions: VisionItem[];
  categories: CategoryMeta[];
  activeCategory: VisionCategory | 'All';
  onChangeCategory: (category: VisionCategory | 'All') => void;
  onSelectVision: (vision: VisionItem) => void;
  onEditVision: (vision: VisionItem) => void;
  onDeleteVision: (id: string) => void;
  onReorderVision: (fromIndex: number, toIndex: number) => void;
  onOpenAddModal: (defaultCategory?: VisionCategory) => void;
}

export function VisionGallery({
  visions,
  categories,
  activeCategory,
  onChangeCategory,
  onSelectVision,
  onEditVision,
  onDeleteVision,
  onReorderVision,
  onOpenAddModal,
}: VisionGalleryProps) {
  const [reorderMode, setReorderMode] = useState(false);

  const filteredVisions =
    activeCategory === 'All'
      ? visions
      : visions.filter((v) => v.category === activeCategory);

  const canReorder = activeCategory === 'All' && reorderMode;

  return (
    <section
      id="memories"
      className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-18 lg:px-8"
      aria-labelledby="gallery-heading"
    >
      {/* Header */}
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-editorial text-[19px] italic text-[#6D9FC5]">
            Your original collection · uncropped &amp; true to quality
          </p>
          <h2
            id="gallery-heading"
            className="font-display mt-1 text-3xl font-medium tracking-[-0.015em] text-[#263747] sm:text-4xl"
          >
            Vision Gallery &amp; Memories
          </h2>
          <p className="mt-2 max-w-xl text-[14.5px] font-light text-[#8996A1]">
            Every uploaded photograph displayed in its natural proportions. Click any card
            to open it full screen, edit its quote, or reorder your board.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {activeCategory === 'All' && visions.length > 1 && (
            <button
              type="button"
              onClick={() => setReorderMode((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[12.5px] font-medium transition-all duration-300 cursor-pointer ${
                reorderMode
                  ? 'bg-[#F8E8AE] text-[#263747] shadow-sm'
                  : 'bg-white text-[#263747]/80 shadow-[0_6px_18px_rgba(38,55,71,0.06)] hover:bg-[#DCEBFA]/50'
              }`}
            >
              <GripHorizontal className="h-3.5 w-3.5" />
              <span>{reorderMode ? 'Done Reordering' : 'Rearrange'}</span>
            </button>
          )}
          <button
            type="button"
            onClick={() =>
              onOpenAddModal(activeCategory === 'All' ? undefined : activeCategory)
            }
            className="inline-flex items-center gap-1.5 rounded-full bg-[#263747] px-4 py-2 text-[12.5px] font-medium text-white shadow-[0_8px_20px_rgba(38,55,71,0.14)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#31465A] cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Vision</span>
          </button>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="mt-7 flex items-center gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <button
          type="button"
          onClick={() => onChangeCategory('All')}
          className={`shrink-0 rounded-full px-4 py-1.5 text-[12.5px] font-medium transition-all duration-300 cursor-pointer ${
            activeCategory === 'All'
              ? 'bg-[#263747] text-white shadow-[0_6px_16px_rgba(38,55,71,0.14)]'
              : 'bg-white/80 text-[#8996A1] hover:bg-[#DCEBFA]/60 hover:text-[#263747]'
          }`}
        >
          All ({visions.length})
        </button>

        {categories.map((cat) => {
          const count = visions.filter((v) => v.category === cat.id).length;
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                onChangeCategory(cat.id);
                setReorderMode(false);
              }}
              className={`shrink-0 rounded-full px-4 py-1.5 text-[12.5px] font-medium transition-all duration-300 cursor-pointer ${
                isActive
                  ? 'bg-[#6D9FC5] text-white shadow-[0_6px_16px_rgba(109,159,197,0.28)]'
                  : 'bg-white/80 text-[#8996A1] hover:bg-[#DCEBFA]/60 hover:text-[#263747]'
              }`}
            >
              {cat.title} {count > 0 ? `(${count})` : ''}
            </button>
          );
        })}
      </div>

      {/* Natural-aspect-ratio Masonry Columns */}
      {filteredVisions.length > 0 ? (
        <div className="mt-8 columns-1 gap-6 sm:columns-2 lg:columns-3">
          {filteredVisions.map((vision) => {
            const globalIndex = visions.findIndex((v) => v.id === vision.id);

            return (
              <motion.article
                key={vision.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="group mb-6 break-inside-avoid overflow-hidden rounded-[26px] bg-white shadow-dream transition-all duration-500 hover:-translate-y-1 hover:shadow-dream-lg"
              >
                {/* Full-quality, uncropped natural aspect ratio photograph */}
                <div
                  className="relative w-full overflow-hidden cursor-zoom-in"
                  style={{ backgroundColor: vision.matColor ?? '#F3EFE5' }}
                  onClick={() => onSelectVision(vision)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectVision(vision);
                    }
                  }}
                >
                  <img
                    src={vision.imageUrl}
                    alt={vision.title}
                    loading="lazy"
                    className="block h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />

                  {/* Subtle hover actions */}
                  <div className="absolute right-3 top-3 flex items-center gap-1.5 opacity-95 transition-opacity duration-300 sm:opacity-0 sm:group-hover:opacity-100">
                    <button
                      type="button"
                      aria-label={`View ${vision.title}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectVision(vision);
                      }}
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#263747] shadow-sm backdrop-blur-md transition-transform hover:scale-105 cursor-pointer"
                    >
                      <Maximize2 className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      aria-label={`Edit ${vision.title}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        onEditVision(vision);
                      }}
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#263747] shadow-sm backdrop-blur-md transition-transform hover:scale-105 cursor-pointer"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      aria-label={`Delete ${vision.title}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteVision(vision.id);
                      }}
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#9B4D54] shadow-sm backdrop-blur-md transition-transform hover:scale-105 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                {/* Editorial metadata */}
                <div className="p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex rounded-full bg-[#DCEBFA]/70 px-2.5 py-0.5 text-[10.5px] font-medium tracking-[0.06em] uppercase text-[#263747]/80">
                      {vision.category}
                    </span>

                    {canReorder && (
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          disabled={globalIndex <= 0}
                          onClick={() => onReorderVision(globalIndex, globalIndex - 1)}
                          aria-label="Move earlier"
                          className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F8F9F6] text-[#263747] transition-colors hover:bg-[#DCEBFA] disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
                        >
                          <ArrowLeft className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          disabled={globalIndex >= visions.length - 1}
                          onClick={() => onReorderVision(globalIndex, globalIndex + 1)}
                          aria-label="Move later"
                          className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F8F9F6] text-[#263747] transition-colors hover:bg-[#DCEBFA] disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
                        >
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    )}
                  </div>

                  <h3 className="font-display mt-2.5 text-[20px] font-medium leading-snug text-[#263747]">
                    {vision.title}
                  </h3>

                  <p className="mt-1.5 text-[13px] font-light leading-relaxed text-[#8996A1]">
                    {vision.description}
                  </p>

                  {vision.quote && (
                    <p className="font-editorial mt-3 border-l-2 border-[#B9D9F2] pl-3 text-[16px] italic leading-snug text-[#263747]/80">
                      “{vision.quote}”
                    </p>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      ) : (
        <div className="mt-8 rounded-[30px] bg-gradient-to-br from-[#DCEBFA]/40 via-white to-[#F3EFE5]/60 p-12 text-center shadow-dream">
          <p className="font-editorial text-[24px] italic text-[#263747]">
            No photographs in {activeCategory} yet
          </p>
          <p className="mx-auto mt-2 max-w-md text-[13.5px] font-light text-[#8996A1]">
            Keep your board deeply personal — upload a photograph that captures this
            chapter whenever you are ready.
          </p>
          <button
            type="button"
            onClick={() =>
              onOpenAddModal(activeCategory === 'All' ? undefined : activeCategory)
            }
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#263747] px-5 py-2.5 text-[13px] font-medium text-white transition-all hover:-translate-y-0.5 hover:bg-[#31465A] cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>Upload to {activeCategory}</span>
          </button>
        </div>
      )}
    </section>
  );
}
