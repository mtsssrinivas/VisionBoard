import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Briefcase,
  Compass,
  Heart,
  Home,
  Leaf,
  Plus,
  Sparkles,
  Sun,
  Wallet,
} from 'lucide-react';
import type { CategoryMeta, VisionCategory, VisionItem } from '../types/vision';

interface CategoryGridProps {
  categories: CategoryMeta[];
  visions: VisionItem[];
  activeCategory: VisionCategory | 'All';
  onSelectCategory: (category: VisionCategory | 'All') => void;
  onAddVisionForCategory: (category: VisionCategory) => void;
}

const CATEGORY_ICONS: Record<VisionCategory, typeof Briefcase> = {
  'Career & Success': Briefcase,
  'Wealth & Finance': Wallet,
  'Travel & Adventures': Compass,
  'Dream Home': Home,
  'Health & Fitness': Leaf,
  Relationships: Heart,
  'Personal Development': Sparkles,
  'Lifestyle & Experiences': Sun,
};

export function CategoryGrid({
  categories,
  visions,
  activeCategory,
  onSelectCategory,
  onAddVisionForCategory,
}: CategoryGridProps) {
  return (
    <section
      id="explore"
      className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
      aria-labelledby="categories-heading"
    >
      <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-editorial text-[19px] italic text-[#6D9FC5]">
            Explore by chapter
          </p>
          <h2
            id="categories-heading"
            className="font-display mt-1 text-3xl font-medium tracking-[-0.015em] text-[#263747] sm:text-4xl"
          >
            Everything I’m Becoming
          </h2>
          <p className="mt-2 max-w-xl text-[14.5px] font-light text-[#8996A1]">
            Eight intentional pillars organizing your uploaded photographs and the future
            chapters you are inviting into your life.
          </p>
        </div>

        {activeCategory !== 'All' && (
          <button
            type="button"
            onClick={() => onSelectCategory('All')}
            className="rounded-full bg-[#DCEBFA]/70 px-4 py-2 text-[12.5px] font-medium text-[#263747] transition-colors hover:bg-[#B9D9F2]/70 cursor-pointer"
          >
            Show All Chapters
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((cat, idx) => {
          const categoryVisions = visions.filter((v) => v.category === cat.id);
          const count = categoryVisions.length;
          const cover = categoryVisions[0];
          const isSelected = activeCategory === cat.id;
          const Icon = CATEGORY_ICONS[cat.id];

          return (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.65,
                delay: idx * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`group relative flex flex-col overflow-hidden rounded-[26px] bg-white transition-all duration-500 ${
                isSelected
                  ? 'ring-2 ring-[#6D9FC5] shadow-dream-lg -translate-y-1'
                  : 'shadow-dream hover:-translate-y-1 hover:shadow-dream-lg'
              }`}
            >
              {/* Cover visual: Real user photograph when available; serene pastel canvas otherwise (zero stock images) */}
              <div
                onClick={() => {
                  if (count > 0) {
                    onSelectCategory(isSelected ? 'All' : cat.id);
                  } else {
                    onAddVisionForCategory(cat.id);
                  }
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    if (count > 0) onSelectCategory(isSelected ? 'All' : cat.id);
                    else onAddVisionForCategory(cat.id);
                  }
                }}
                className="relative aspect-[4/3] w-full overflow-hidden cursor-pointer focus:outline-none"
                style={{ backgroundColor: cover?.matColor ?? '#F3EFE5' }}
              >
                {cover ? (
                  <img
                    src={cover.imageUrl}
                    alt={`${cat.title} cover`}
                    loading="lazy"
                    className={`h-full w-full ${
                      cover.carouselFit === 'contain' ? 'object-contain' : 'object-cover'
                    } transition-transform duration-700 ease-out group-hover:scale-[1.06]`}
                    style={{ objectPosition: cover.objectPosition ?? 'center center' }}
                  />
                ) : (
                  <div
                    className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br ${cat.accentGradient} p-5 text-center`}
                  >
                    <span className="mb-2.5 flex h-11 w-11 items-center justify-center rounded-full bg-white/80 text-[#6D9FC5] shadow-[0_6px_18px_rgba(109,159,197,0.16)] transition-transform duration-500 group-hover:scale-110">
                      <Plus className="h-5 w-5" strokeWidth={1.7} />
                    </span>
                    <span className="font-editorial text-[17px] italic text-[#263747]/80">
                      Add your photo
                    </span>
                    <span className="mt-0.5 text-[11px] font-light text-[#8996A1]">
                      No stock images used
                    </span>
                  </div>
                )}

                {/* Count badge */}
                <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/88 px-2.5 py-1 text-[11px] font-medium text-[#263747] shadow-[0_4px_12px_rgba(38,55,71,0.08)] backdrop-blur-md">
                  <Icon className="h-3 w-3 text-[#6D9FC5]" strokeWidth={1.8} />
                  <span>
                    {count} {count === 1 ? 'photo' : 'photos'}
                  </span>
                </span>
              </div>

              {/* Card editorial copy */}
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display text-[19px] font-medium leading-snug text-[#263747]">
                      {cat.title}
                    </h3>
                    <button
                      type="button"
                      onClick={() =>
                        count > 0
                          ? onSelectCategory(isSelected ? 'All' : cat.id)
                          : onAddVisionForCategory(cat.id)
                      }
                      aria-label={
                        count > 0
                          ? `Filter gallery by ${cat.title}`
                          : `Add vision to ${cat.title}`
                      }
                      className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F8F9F6] text-[#8996A1] transition-colors duration-300 group-hover:bg-[#DCEBFA] group-hover:text-[#263747] cursor-pointer"
                    >
                      {count > 0 ? (
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      ) : (
                        <Plus className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>
                  <p className="mt-1.5 text-[13px] font-light leading-relaxed text-[#8996A1]">
                    {cat.shortDescription}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between pt-1">
                  <button
                    type="button"
                    onClick={() =>
                      count > 0
                        ? onSelectCategory(isSelected ? 'All' : cat.id)
                        : onAddVisionForCategory(cat.id)
                    }
                    className="text-[12px] font-medium text-[#6D9FC5] transition-colors hover:text-[#263747] cursor-pointer"
                  >
                    {count > 0
                      ? isSelected
                        ? 'Showing in gallery'
                        : 'View in gallery'
                      : 'Upload first vision'}
                  </button>
                  <button
                    type="button"
                    onClick={() => onAddVisionForCategory(cat.id)}
                    className="text-[11.5px] text-[#8996A1] transition-colors hover:text-[#263747] cursor-pointer"
                  >
                    + Add
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
