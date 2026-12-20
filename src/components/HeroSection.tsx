import { motion } from 'framer-motion';
import { Calendar, Plus, Sparkles } from 'lucide-react';

interface HeroSectionProps {
  dreamerName: string;
  visionCount: number;
  completedGoalsCount: number;
  onAddVision: () => void;
  onExploreGallery: () => void;
}

function getInspirationalGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Morning clarity shapes the year ahead.';
  if (hour < 17) return 'Pause for a moment and see how far you are coming.';
  return 'Evening is for quiet belief in what is unfolding.';
}

export function HeroSection({
  dreamerName,
  visionCount,
  completedGoalsCount,
  onAddVision,
  onExploreGallery,
}: HeroSectionProps) {
  const todayFormatted = new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date());

  return (
    <section
      id="top"
      className="relative overflow-x-clip px-4 pb-6 pt-8 sm:px-6 sm:pb-8 sm:pt-12 lg:px-8"
    >
      {/* Subtle floating clouds & atmospheric orbs */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div
          className="animate-float-drift absolute -left-24 -top-24 h-80 w-80 rounded-full opacity-75 blur-3xl sm:h-[420px] sm:w-[420px]"
          style={{
            background:
              'radial-gradient(circle, rgba(185,217,242,0.68) 0%, rgba(220,235,250,0.28) 55%, rgba(248,249,246,0) 78%)',
          }}
        />
        <div
          className="animate-float-slow absolute -right-20 -top-12 h-72 w-72 rounded-full opacity-70 blur-3xl sm:h-[380px] sm:w-[380px]"
          style={{
            background:
              'radial-gradient(circle, rgba(248,232,174,0.58) 0%, rgba(243,239,229,0.28) 58%, rgba(248,249,246,0) 80%)',
          }}
        />
        <div
          className="absolute left-1/2 top-8 h-64 w-[760px] -translate-x-1/2 rounded-full opacity-60 blur-3xl"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(220,235,250,0.55) 0%, rgba(248,249,246,0) 75%)',
          }}
        />

        {/* Delicate sparkle dots */}
        <span className="animate-twinkle absolute left-[18%] top-16 text-[#6D9FC5]/55">
          <Sparkles className="h-3.5 w-3.5" strokeWidth={1.6} />
        </span>
        <span
          className="animate-twinkle absolute right-[16%] top-20 text-[#C9A84C]/45"
          style={{ animationDelay: '1.8s' }}
        >
          <Sparkles className="h-3 w-3" strokeWidth={1.6} />
        </span>
        <span
          className="animate-twinkle hidden absolute left-[30%] top-40 text-[#6D9FC5]/35 sm:block"
          style={{ animationDelay: '2.9s' }}
        >
          <Sparkles className="h-2.5 w-2.5" strokeWidth={1.6} />
        </span>
      </div>

      <div className="mx-auto max-w-4xl text-center">
        {/* Date & personalized indicator */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-5 inline-flex flex-wrap items-center justify-center gap-2 rounded-full bg-white/75 px-4 py-1.5 text-[12px] text-[#8996A1] shadow-[0_6px_20px_rgba(109,159,197,0.10)] backdrop-blur-md"
        >
          <Calendar className="h-3.5 w-3.5 text-[#6D9FC5]" strokeWidth={1.8} />
          <span className="tracking-wide text-[#263747]/80">{todayFormatted}</span>
          <span className="text-[#B9D9F2]">•</span>
          <span className="font-editorial text-[14px] italic text-[#6D9FC5]">
            {getInspirationalGreeting()}
          </span>
        </motion.div>

        {/* Main display heading */}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-4xl font-medium tracking-[-0.02em] text-[#263747] sm:text-5xl md:text-[58px] md:leading-[1.12]"
        >
          Hello, <span className="italic font-normal text-[#385770]">{dreamerName}</span>{' '}
          <span
            aria-hidden="true"
            className="inline-block text-[0.78em] align-middle text-[#D9B65B]"
          >
            ✨
          </span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="font-editorial mx-auto mt-3.5 max-w-2xl text-[22px] italic leading-snug text-[#263747]/85 sm:text-[26px]"
        >
          Your future is created by what you envision today.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-2 text-[13.5px] font-light tracking-[0.14em] uppercase text-[#8996A1] sm:text-[14px]"
        >
          Dream big. Visualize clearly. Make it happen.
        </motion.p>

        {/* Soft pill actions + live counters */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 flex flex-wrap items-center justify-center gap-3"
        >
          <button
            type="button"
            onClick={onAddVision}
            className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[13px] font-medium text-[#263747] shadow-[0_10px_28px_rgba(38,55,71,0.08)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#DCEBFA]/60 cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5 text-[#6D9FC5]" />
            <span>Add a Vision</span>
          </button>

          <button
            type="button"
            onClick={onExploreGallery}
            className="inline-flex items-center gap-2 rounded-full bg-[#DCEBFA]/55 px-5 py-2.5 text-[13px] font-medium text-[#263747]/90 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B9D9F2]/55 cursor-pointer"
          >
            <span>{visionCount} Visions</span>
            <span className="text-[#6D9FC5]/70">·</span>
            <span>{completedGoalsCount} Achieved</span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
