import { AnimatePresence, motion } from 'framer-motion';
import { RotateCcw, Sparkles, X } from 'lucide-react';
import type { DreamscapeSettings } from '../types/vision';

interface SettingsDrawerProps {
  isOpen: boolean;
  settings: DreamscapeSettings;
  onClose: () => void;
  onUpdate: (next: DreamscapeSettings) => void;
  onResetBoard: () => void;
}

const INTERVAL_OPTIONS = [
  { label: '3s', value: 3000 },
  { label: '5s', value: 5000 },
  { label: '8s', value: 8000 },
];

export function SettingsDrawer({
  isOpen,
  settings,
  onClose,
  onUpdate,
  onResetBoard,
}: SettingsDrawerProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex justify-end bg-[#263747]/35 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-sm flex-col justify-between bg-[#F8F9F6] p-6 shadow-dream-lg"
          >
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-[#DCEBFA]/70">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-[#6D9FC5]" />
                  <h2 className="font-display text-xl font-medium text-[#263747]">
                    Preferences
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close settings"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#8996A1] shadow-sm hover:text-[#263747] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6 space-y-6">
                {/* Personal greeting name */}
                <div>
                  <label className="mb-1.5 block text-[12px] font-medium text-[#263747]/80">
                    Your name in greeting
                  </label>
                  <input
                    type="text"
                    value={settings.dreamerName}
                    maxLength={24}
                    onChange={(e) =>
                      onUpdate({ ...settings, dreamerName: e.target.value })
                    }
                    placeholder="Dreamer"
                    className="w-full rounded-2xl bg-white px-4 py-2.5 text-[14px] text-[#263747] shadow-[0_2px_10px_rgba(38,55,71,0.04)] outline-none ring-1 ring-[#DCEBFA] focus:ring-[#6D9FC5]"
                  />
                </div>

                {/* Auto-rotate toggle */}
                <div className="flex items-center justify-between rounded-2xl bg-white p-4 shadow-[0_2px_10px_rgba(38,55,71,0.04)]">
                  <div>
                    <p className="text-[13.5px] font-medium text-[#263747]">
                      Auto-rotate carousel
                    </p>
                    <p className="text-[11.5px] text-[#8996A1]">
                      Pauses smoothly on hover
                    </p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={settings.autoRotate}
                    onClick={() =>
                      onUpdate({ ...settings, autoRotate: !settings.autoRotate })
                    }
                    className={`relative h-6 w-11 rounded-full transition-colors cursor-pointer ${
                      settings.autoRotate ? 'bg-[#6D9FC5]' : 'bg-[#DCEBFA]'
                    }`}
                  >
                    <span
                      className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${
                        settings.autoRotate ? 'left-5.5' : 'left-0.5'
                      }`}
                    />
                  </button>
                </div>

                {/* Interval selector */}
                <div className="rounded-2xl bg-white p-4 shadow-[0_2px_10px_rgba(38,55,71,0.04)]">
                  <p className="text-[13.5px] font-medium text-[#263747]">
                    Rotation pace
                  </p>
                  <p className="mb-3 text-[11.5px] text-[#8996A1]">
                    Seconds spent on each centre photograph
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    {INTERVAL_OPTIONS.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() =>
                          onUpdate({ ...settings, rotationIntervalMs: opt.value })
                        }
                        className={`rounded-full py-1.5 text-[12.5px] font-medium transition-all cursor-pointer ${
                          settings.rotationIntervalMs === opt.value
                            ? 'bg-[#263747] text-white'
                            : 'bg-[#F8F9F6] text-[#8996A1] hover:text-[#263747]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Overlay toggle */}
                <div className="flex items-center justify-between rounded-2xl bg-white p-4 shadow-[0_2px_10px_rgba(38,55,71,0.04)]">
                  <div>
                    <p className="text-[13.5px] font-medium text-[#263747]">
                      Card title overlays
                    </p>
                    <p className="text-[11.5px] text-[#8996A1]">
                      Hide for pure edge-to-edge photos
                    </p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={settings.showCarouselOverlays}
                    onClick={() =>
                      onUpdate({
                        ...settings,
                        showCarouselOverlays: !settings.showCarouselOverlays,
                      })
                    }
                    className={`relative h-6 w-11 rounded-full transition-colors cursor-pointer ${
                      settings.showCarouselOverlays ? 'bg-[#6D9FC5]' : 'bg-[#DCEBFA]'
                    }`}
                  >
                    <span
                      className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${
                        settings.showCarouselOverlays ? 'left-5.5' : 'left-0.5'
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>

            <div className="border-t border-[#DCEBFA]/70 pt-5">
              <button
                type="button"
                onClick={onResetBoard}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-white py-2.5 text-[12.5px] font-medium text-[#8996A1] shadow-sm transition-colors hover:bg-[#FDF2F2] hover:text-[#9B4D54] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Restore Original 9 Photos &amp; Goals</span>
              </button>
              <p className="mt-3 text-center text-[11px] text-[#8996A1]">
                Saved privately in your browser’s local storage.
              </p>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
