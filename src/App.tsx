import { useEffect, useState } from 'react';
import {
  AFFIRMATIONS,
  DEFAULT_SETTINGS,
  INITIAL_GOALS,
  INITIAL_VISIONS,
  STORAGE_KEYS,
  VISION_CATEGORIES,
} from './data/initialData';
import type {
  DreamscapeSettings,
  GoalItem,
  VisionCategory,
  VisionItem,
} from './types/vision';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { VisionCarousel } from './components/VisionCarousel';
import { CategoryGrid } from './components/CategoryGrid';
import { VisionGallery } from './components/VisionGallery';
import { AffirmationCard } from './components/AffirmationCard';
import { GoalsSection } from './components/GoalsSection';
import { AddVisionModal } from './components/AddVisionModal';
import { VisionLightbox } from './components/VisionLightbox';
import { SettingsDrawer } from './components/SettingsDrawer';
import { Footer } from './components/Footer';

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as T;
    return parsed;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [visions, setVisions] = useState<VisionItem[]>(() =>
    loadFromStorage<VisionItem[]>(STORAGE_KEYS.visions, INITIAL_VISIONS)
  );
  const [goals, setGoals] = useState<GoalItem[]>(() =>
    loadFromStorage<GoalItem[]>(STORAGE_KEYS.goals, INITIAL_GOALS)
  );
  const [settings, setSettings] = useState<DreamscapeSettings>(() =>
    loadFromStorage<DreamscapeSettings>(STORAGE_KEYS.settings, DEFAULT_SETTINGS)
  );
  const [favoriteAffirmations, setFavoriteAffirmations] = useState<string[]>(() =>
    loadFromStorage<string[]>(STORAGE_KEYS.favoriteAffirmations, [])
  );

  const [activeSection, setActiveSection] = useState<string>('my-vision');
  const [activeCategory, setActiveCategory] = useState<VisionCategory | 'All'>('All');

  // Modals & Drawers
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [editingVision, setEditingVision] = useState<VisionItem | null>(null);
  const [defaultModalCategory, setDefaultModalCategory] = useState<
    VisionCategory | undefined
  >(undefined);
  const [lightboxVision, setLightboxVision] = useState<VisionItem | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);

  // Subtle toast notification
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2600);
  };

  // Persist to localStorage safely
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.visions, JSON.stringify(visions));
    } catch {
      showToast('Storage almost full — try a smaller photograph.');
    }
  }, [visions]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.goals, JSON.stringify(goals));
    } catch {
      // Ignore quota issue for small objects
    }
  }, [goals]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings));
    } catch {
      // Ignore
    }
  }, [settings]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.favoriteAffirmations,
        JSON.stringify(favoriteAffirmations)
      );
    } catch {
      // Ignore
    }
  }, [favoriteAffirmations]);

  // Smooth scroll Spy
  useEffect(() => {
    const ids = ['my-vision', 'explore', 'memories', 'my-goals'];
    const handleScroll = () => {
      const scrollY = window.scrollY + 220;
      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i]);
        if (el && el.offsetTop <= scrollY) {
          setActiveSection(ids[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = (sectionId: string) => {
    if (sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setActiveSection('my-vision');
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(sectionId);
    }
  };

  const openAddModal = (category?: VisionCategory) => {
    setEditingVision(null);
    setDefaultModalCategory(category);
    setAddModalOpen(true);
  };

  const openEditModal = (vision: VisionItem) => {
    setEditingVision(vision);
    setDefaultModalCategory(vision.category);
    setAddModalOpen(true);
  };

  const handleSaveVision = (
    payload: Omit<VisionItem, 'id' | 'createdAt'>,
    existingId?: string
  ) => {
    if (existingId) {
      setVisions((prev) =>
        prev.map((item) => (item.id === existingId ? { ...item, ...payload } : item))
      );
      showToast('Vision updated ✨');
    } else {
      const newVision: VisionItem = {
        ...payload,
        id: `vision-${Date.now()}`,
        createdAt: new Date().toISOString(),
        isDefault: false,
      };
      setVisions((prev) => [newVision, ...prev]);
      showToast('Added to your vision board ✨');
    }
  };

  const handleDeleteVision = (id: string) => {
    setVisions((prev) => prev.filter((item) => item.id !== id));
    showToast('Vision removed');
  };

  const handleReorderVision = (fromIndex: number, toIndex: number) => {
    if (toIndex < 0 || toIndex >= visions.length) return;
    setVisions((prev) => {
      const next = [...prev];
      const [moved] = next.splice(fromIndex, 1);
      next.splice(toIndex, 0, moved);
      return next;
    });
  };

  const handleSelectCategoryFromGrid = (cat: VisionCategory | 'All') => {
    setActiveCategory(cat);
    const el = document.getElementById('memories');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection('memories');
    }
  };

  const handleAddGoal = (goal: Omit<GoalItem, 'id'>) => {
    setGoals((prev) => [{ ...goal, id: `goal-${Date.now()}` }, ...prev]);
    showToast('Goal added ✨');
  };

  const handleUpdateGoal = (updated: GoalItem) => {
    setGoals((prev) => prev.map((g) => (g.id === updated.id ? updated : g)));
  };

  const handleDeleteGoal = (id: string) => {
    setGoals((prev) => prev.filter((g) => g.id !== id));
    showToast('Goal removed');
  };

  const handleToggleFavoriteAffirmation = (text: string) => {
    setFavoriteAffirmations((prev) =>
      prev.includes(text) ? prev.filter((t) => t !== text) : [...prev, text]
    );
  };

  const handleResetBoard = () => {
    setVisions(INITIAL_VISIONS);
    setGoals(INITIAL_GOALS);
    setSettings(DEFAULT_SETTINGS);
    setActiveCategory('All');
    setSettingsOpen(false);
    showToast('Restored all 9 original photographs');
  };

  const completedGoalsCount = goals.filter((g) => g.completed || g.progress >= 100).length;
  const anyModalOpen = addModalOpen || Boolean(lightboxVision) || settingsOpen;

  return (
    <div className="min-h-screen bg-[#F8F9F6] text-[#263747]">
      <Navbar
        activeSection={activeSection}
        dreamerName={settings.dreamerName || 'Dreamer'}
        onNavigate={handleNavigate}
        onOpenAddModal={() => openAddModal()}
        onOpenSettings={() => setSettingsOpen(true)}
      />

      <main>
        <HeroSection
          dreamerName={settings.dreamerName || 'Dreamer'}
          visionCount={visions.length}
          completedGoalsCount={completedGoalsCount}
          onAddVision={() => openAddModal()}
          onExploreGallery={() => handleNavigate('memories')}
        />

        {/* Centrepiece 3D Rotating Carousel */}
        <VisionCarousel
          visions={visions}
          autoRotate={settings.autoRotate}
          rotationIntervalMs={settings.rotationIntervalMs}
          showOverlays={settings.showCarouselOverlays}
          isModalOpen={anyModalOpen}
          onToggleAutoRotate={() =>
            setSettings((prev) => ({ ...prev, autoRotate: !prev.autoRotate }))
          }
          onSelectVision={(v) => setLightboxVision(v)}
          onEditVision={openEditModal}
          onAddVision={() => openAddModal()}
        />

        {/* Soft divider */}
        <div className="mx-auto max-w-5xl px-8">
          <div className="h-px bg-gradient-to-r from-transparent via-[#DCEBFA] to-transparent" />
        </div>

        {/* Categories: Everything I'm Becoming */}
        <CategoryGrid
          categories={VISION_CATEGORIES}
          visions={visions}
          activeCategory={activeCategory}
          onSelectCategory={handleSelectCategoryFromGrid}
          onAddVisionForCategory={(cat) => openAddModal(cat)}
        />

        {/* Daily Affirmations */}
        <AffirmationCard
          affirmations={AFFIRMATIONS}
          favorites={favoriteAffirmations}
          onToggleFavorite={handleToggleFavoriteAffirmation}
        />

        {/* Uncropped Natural Aspect Ratio Gallery / Memories */}
        <VisionGallery
          visions={visions}
          categories={VISION_CATEGORIES}
          activeCategory={activeCategory}
          onChangeCategory={setActiveCategory}
          onSelectVision={(v) => setLightboxVision(v)}
          onEditVision={openEditModal}
          onDeleteVision={handleDeleteVision}
          onReorderVision={handleReorderVision}
          onOpenAddModal={openAddModal}
        />

        {/* Soft divider */}
        <div className="mx-auto max-w-5xl px-8">
          <div className="h-px bg-gradient-to-r from-transparent via-[#F3EFE5] to-transparent" />
        </div>

        {/* My Goals */}
        <GoalsSection
          goals={goals}
          categories={VISION_CATEGORIES}
          onAddGoal={handleAddGoal}
          onUpdateGoal={handleUpdateGoal}
          onDeleteGoal={handleDeleteGoal}
        />
      </main>

      <Footer
        visionCount={visions.length}
        goalCount={goals.length}
        onNavigate={handleNavigate}
      />

      {/* Interactive Modals & Drawers */}
      <AddVisionModal
        isOpen={addModalOpen}
        categories={VISION_CATEGORIES}
        editingVision={editingVision}
        defaultCategory={defaultModalCategory}
        onClose={() => setAddModalOpen(false)}
        onSave={handleSaveVision}
      />

      <VisionLightbox
        vision={lightboxVision}
        visions={visions}
        onClose={() => setLightboxVision(null)}
        onNavigate={(v) => setLightboxVision(v)}
        onEdit={openEditModal}
        onDelete={handleDeleteVision}
      />

      <SettingsDrawer
        isOpen={settingsOpen}
        settings={settings}
        onClose={() => setSettingsOpen(false)}
        onUpdate={setSettings}
        onResetBoard={handleResetBoard}
      />

      {/* Minimal Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 z-[70] -translate-x-1/2 rounded-full bg-[#263747] px-5 py-2.5 text-[13px] font-medium text-white shadow-[0_14px_34px_rgba(38,55,71,0.22)]"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
