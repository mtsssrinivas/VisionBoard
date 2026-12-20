export type VisionCategory =
  | 'Career & Success'
  | 'Wealth & Finance'
  | 'Travel & Adventures'
  | 'Dream Home'
  | 'Health & Fitness'
  | 'Relationships'
  | 'Personal Development'
  | 'Lifestyle & Experiences';

export interface VisionItem {
  id: string;
  title: string;
  subtitle: string;
  category: VisionCategory;
  imageUrl: string;
  description: string;
  quote: string;
  objectPosition?: string;
  aspectRatio?: string;
  createdAt: string;
  isDefault?: boolean;
  /** Surface tone used behind full-bleed / uncropped display in lightbox or contain mode */
  matColor?: string;
  /** Optional 'contain' hint in carousel for wide typography cards so text stays completely intact */
  carouselFit?: 'cover' | 'contain';
}

export interface CategoryMeta {
  id: VisionCategory;
  title: string;
  shortDescription: string;
  accentGradient: string;
  badgeColor: string;
}

export interface GoalItem {
  id: string;
  title: string;
  category: VisionCategory;
  targetDate: string;
  progress: number;
  completed: boolean;
  notes?: string;
}

export interface DreamscapeSettings {
  dreamerName: string;
  autoRotate: boolean;
  rotationIntervalMs: number;
  showCarouselOverlays: boolean;
}
