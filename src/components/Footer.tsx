import { CloudSun } from 'lucide-react';

interface FooterProps {
  visionCount: number;
  goalCount: number;
  onNavigate: (sectionId: string) => void;
}

export function Footer({ visionCount, goalCount, onNavigate }: FooterProps) {
  return (
    <footer className="mt-10 border-t border-[#DCEBFA]/70 bg-gradient-to-b from-transparent to-[#DCEBFA]/28">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 py-12 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
        <div>
          <button
            type="button"
            onClick={() => onNavigate('top')}
            className="inline-flex items-center gap-2 cursor-pointer"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-sm">
              <CloudSun className="h-4 w-4 text-[#6D9FC5]" strokeWidth={1.7} />
            </span>
            <span className="font-display text-[15px] font-semibold tracking-[0.22em] text-[#263747]">
              DREAMSCAPE
            </span>
          </button>
          <p className="font-editorial mt-2 text-[17px] italic text-[#8996A1]">
            Dream big. Visualize clearly. Make it happen.
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center justify-center gap-5 text-[12.5px] text-[#8996A1]"
        >
          <button
            type="button"
            onClick={() => onNavigate('my-vision')}
            className="transition-colors hover:text-[#263747] cursor-pointer"
          >
            My Vision
          </button>
          <button
            type="button"
            onClick={() => onNavigate('explore')}
            className="transition-colors hover:text-[#263747] cursor-pointer"
          >
            Explore
          </button>
          <button
            type="button"
            onClick={() => onNavigate('memories')}
            className="transition-colors hover:text-[#263747] cursor-pointer"
          >
            Memories
          </button>
          <button
            type="button"
            onClick={() => onNavigate('my-goals')}
            className="transition-colors hover:text-[#263747] cursor-pointer"
          >
            My Goals
          </button>
        </nav>

        <p className="text-[12px] text-[#8996A1]">
          {visionCount} personal visions · {goalCount} goals
        </p>
      </div>
    </footer>
  );
}
