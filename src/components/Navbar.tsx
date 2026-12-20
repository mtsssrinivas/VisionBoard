import { useState, useEffect } from 'react';
import { CloudSun, Menu, Plus, Settings, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

interface NavbarProps {
  activeSection: string;
  dreamerName: string;
  onNavigate: (sectionId: string) => void;
  onOpenAddModal: () => void;
  onOpenSettings: () => void;
}

const NAV_ITEMS = [
  { id: 'my-vision', label: 'My Vision' },
  { id: 'explore', label: 'Explore' },
  { id: 'my-goals', label: 'My Goals' },
  { id: 'memories', label: 'Memories' },
];

export function Navbar({
  activeSection,
  dreamerName,
  onNavigate,
  onOpenAddModal,
  onOpenSettings,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const initial = (dreamerName.trim()[0] || 'D').toUpperCase();

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-500 ${
        scrolled
          ? 'bg-[#F8F9F6]/82 backdrop-blur-xl shadow-[0_6px_30px_rgba(38,55,71,0.06)]'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Minimal logo */}
        <button
          type="button"
          onClick={() => onNavigate('top')}
          className="group flex items-center gap-2.5 text-left focus:outline-none cursor-pointer"
          aria-label="DREAMSCAPE home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#DCEBFA] via-[#FFFFFF] to-[#F8E8AE]/75 shadow-[0_4px_14px_rgba(109,159,197,0.22)] transition-transform duration-500 group-hover:scale-105">
            <CloudSun className="h-4.5 w-4.5 text-[#6D9FC5]" strokeWidth={1.8} />
          </span>
          <span className="font-display text-[17px] font-semibold tracking-[0.22em] text-[#263747]">
            DREAMSCAPE
          </span>
        </button>

        {/* Centre: Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 rounded-full bg-white/60 p-1.5 backdrop-blur-md shadow-[0_4px_20px_rgba(38,55,71,0.04)] md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`relative rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors duration-300 cursor-pointer ${
                  isActive ? 'text-[#263747]' : 'text-[#8996A1] hover:text-[#263747]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#DCEBFA] to-[#F3EFE5]/80 shadow-[0_2px_10px_rgba(109,159,197,0.16)]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right: Actions + Avatar + Settings */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onOpenAddModal}
            className="hidden items-center gap-1.5 rounded-full bg-[#263747] px-3.5 py-2 text-[12.5px] font-medium text-white shadow-[0_8px_22px_rgba(38,55,71,0.16)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#31465A] sm:inline-flex cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Vision</span>
          </button>

          <button
            type="button"
            onClick={onOpenSettings}
            title="Dreamer profile & preferences"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#B9D9F2] via-[#DCEBFA] to-[#F8E8AE] text-[13px] font-semibold text-[#263747] shadow-[0_4px_14px_rgba(109,159,197,0.2)] transition-transform duration-300 hover:scale-105 cursor-pointer"
          >
            {initial}
          </button>

          <button
            type="button"
            onClick={onOpenSettings}
            aria-label="Open settings"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/70 text-[#263747]/75 shadow-[0_4px_14px_rgba(38,55,71,0.05)] backdrop-blur-md transition-all duration-300 hover:bg-white hover:text-[#263747] cursor-pointer"
          >
            <Settings className="h-4 w-4" strokeWidth={1.7} />
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/70 text-[#263747] shadow-[0_4px_14px_rgba(38,55,71,0.05)] md:hidden cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="border-b border-[#DCEBFA]/70 bg-[#F8F9F6]/95 px-4 pb-5 pt-2 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1.5">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onNavigate(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`rounded-2xl px-4 py-2.5 text-left text-[14px] font-medium transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#DCEBFA]/70 text-[#263747]'
                        : 'text-[#8996A1] hover:bg-white/70 hover:text-[#263747]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAddModal();
                }}
                className="mt-2 flex items-center justify-center gap-2 rounded-2xl bg-[#263747] px-4 py-3 text-[13.5px] font-medium text-white shadow-sm cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                <span>Add a New Vision</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
