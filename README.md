# DREAMSCAPE — Vision Board & Future Gallery

An editorial, calming, and interactive Vision Board web application designed to help you visualize your dreams, goals, ambitions, and future lifestyle.

## Highlights

- **Rotating 3D Vision Carousel**: Cinematic perspective carousel with smooth horizontal gliding, auto-rotation (pauses on hover or modal open), keyboard arrow navigation, touch swipe support, play/pause toggle, pagination indicators, and an active spotlight caption ribbon.
- **Original Photography First**: All 9 personal uploaded photographs are bundled natively under `public/visions/` at original quality with zero AI replacements, zero stock images, and zero color filters.
- **Everything I'm Becoming (8 Categories)**: Career & Success, Wealth & Finance, Travel & Adventures, Dream Home, Health & Fitness, Relationships, Personal Development, and Lifestyle & Experiences — with live photo counts and serene upload prompts for empty chapters.
- **Vision Gallery & Memories**: Natural-aspect-ratio masonry layout displaying every photograph uncropped, with category filtering, card rearranging, full-screen Lightbox viewer, editing, deleting, and image upload modal.
- **A Thought for Today**: Daily affirmations card with smooth transitions, copy-to-clipboard, and favorite saving.
- **My Goals**: Minimal goal tracker with interactive progress sliders, target dates, completion toggles, add/edit/delete modal, and overall completion metrics.
- **Personalization & Settings**: Customize your greeting name, toggle auto-rotation, choose rotation pace (3s / 5s / 8s), toggle carousel card title overlays, or restore defaults anytime.

## Tech Stack

- **React 19** + **TypeScript**
- **Vite 7**
- **Tailwind CSS v4**
- **Framer Motion**
- **Lucide React**
- **localStorage** persistence (v1)

## Data Persistence Note

DREAMSCAPE v1 stores custom uploaded visions, edited titles/quotes, goals, saved affirmations, and preferences in your browser's **`localStorage`**.

- Changes persist across page refreshes in the same browser.
- `localStorage` is **browser- and device-specific** — it does **not** sync automatically across different devices or browsers.
- Anyone opening the public URL sees the initial bundled 9 vision photographs and default goals until they customize their own browser copy.

## Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Type-check and build for production
npm run build

# Preview production build locally
npm run preview
```

## Deploying to Vercel

This repository includes a pre-configured [`vercel.json`](./vercel.json) with:

- **Framework Preset**: Vite
- **Install Command**: `npm install`
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **SPA fallback rewrites** and cache/security headers

### Quick Deploy Steps

1. Push this repository to **GitHub** (private or public).
2. Sign in at [vercel.com](https://vercel.com) and click **Add New → Project**.
3. Import your GitHub repository.
4. Confirm the detected build settings match:
   - Framework Preset: `Vite`
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. Click **Deploy** (no environment variables are required).

## Project Structure

```text
public/visions/        # Bundled original vision board photographs
src/
  components/          # Navbar, HeroSection, VisionCarousel, VisionCard,
                       # CategoryGrid, VisionGallery, AffirmationCard,
                       # GoalsSection, AddVisionModal, VisionLightbox,
                       # SettingsDrawer, Footer
  data/initialData.ts  # Seed visions, categories, goals, affirmations
  types/vision.ts      # TypeScript interfaces
  App.tsx              # State management, localStorage persistence, routing
  index.css            # Design system tokens, typography, animations
vercel.json            # Vercel production configuration
```
