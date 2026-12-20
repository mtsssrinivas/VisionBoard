import { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ImagePlus, Sparkles, X } from 'lucide-react';
import type { CategoryMeta, VisionCategory, VisionItem } from '../types/vision';

interface AddVisionModalProps {
  isOpen: boolean;
  categories: CategoryMeta[];
  editingVision: VisionItem | null;
  defaultCategory?: VisionCategory;
  onClose: () => void;
  onSave: (vision: Omit<VisionItem, 'id' | 'createdAt'>, existingId?: string) => void;
}

export function AddVisionModal({
  isOpen,
  categories,
  editingVision,
  defaultCategory,
  onClose,
  onSave,
}: AddVisionModalProps) {
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [category, setCategory] = useState<VisionCategory>('Career & Success');
  const [description, setDescription] = useState('');
  const [quote, setQuote] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [carouselFit, setCarouselFit] = useState<'cover' | 'contain'>('cover');
  const [error, setError] = useState('');
  const [dragging, setDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    if (editingVision) {
      setTitle(editingVision.title);
      setSubtitle(editingVision.subtitle);
      setCategory(editingVision.category);
      setDescription(editingVision.description);
      setQuote(editingVision.quote);
      setImageUrl(editingVision.imageUrl);
      setCarouselFit(editingVision.carouselFit ?? 'cover');
    } else {
      setTitle('');
      setSubtitle('');
      setCategory(defaultCategory ?? 'Career & Success');
      setDescription('');
      setQuote('');
      setImageUrl('');
      setCarouselFit('cover');
    }
    setError('');
  }, [isOpen, editingVision, defaultCategory]);

  const readImageFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      setError('Please select a valid image file (JPG, PNG, or WebP).');
      return;
    }
    if (file.size > 6 * 1024 * 1024) {
      setError('Image is larger than 6 MB. Please choose a smaller photograph.');
      return;
    }
    setError('');
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        // Compress oversized uploads gently for safe localStorage persistence while preserving crisp clarity
        const img = new Image();
        img.onload = () => {
          const maxDim = 1400;
          if (img.width <= maxDim && img.height <= maxDim && file.size < 900 * 1024) {
            setImageUrl(reader.result as string);
            return;
          }
          const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
          const canvas = document.createElement('canvas');
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            setImageUrl(reader.result as string);
            return;
          }
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          setImageUrl(canvas.toDataURL('image/jpeg', 0.86));
        };
        img.src = reader.result;
      }
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) readImageFile(file);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) readImageFile(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!imageUrl) {
      setError('Please upload a photograph for this vision.');
      return;
    }
    if (!title.trim()) {
      setError('Please enter a short title for this vision.');
      return;
    }

    onSave(
      {
        title: title.trim(),
        subtitle: subtitle.trim() || category,
        category,
        description:
          description.trim() ||
          'A personal photograph added to my Dreamscape gallery.',
        quote: quote.trim(),
        imageUrl,
        carouselFit,
        matColor: editingVision?.matColor ?? '#F3EFE5',
        objectPosition: editingVision?.objectPosition ?? 'center center',
        isDefault: editingVision?.isDefault ?? false,
      },
      editingVision?.id
    );
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#263747]/40 p-4 backdrop-blur-sm overflow-y-auto"
          onClick={onClose}
        >
          <motion.form
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onSubmit={handleSubmit}
            onClick={(e) => e.stopPropagation()}
            className="my-auto w-full max-w-2xl rounded-[32px] bg-[#F8F9F6] p-6 shadow-dream-lg sm:p-8 max-h-[92vh] overflow-y-auto"
          >
            {/* Header */}
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-1.5 text-[12px] font-medium tracking-[0.12em] uppercase text-[#6D9FC5]">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>{editingVision ? 'Update vision' : 'New chapter'}</span>
                </div>
                <h2 className="font-display mt-1 text-2xl font-medium text-[#263747] sm:text-3xl">
                  {editingVision ? 'Edit Vision Card' : 'Add to Your Vision Board'}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#8996A1] shadow-sm transition-colors hover:text-[#263747] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-5">
              {/* Upload area */}
              <div className="md:col-span-2">
                <label className="mb-1.5 block text-[12px] font-medium text-[#263747]/80">
                  Photograph
                </label>
                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragging(true);
                  }}
                  onDragLeave={() => setDragging(false)}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      fileInputRef.current?.click();
                    }
                  }}
                  className={`relative flex aspect-[3/4] w-full flex-col items-center justify-center overflow-hidden rounded-[22px] border border-dashed transition-all duration-300 cursor-pointer ${
                    dragging
                      ? 'border-[#6D9FC5] bg-[#DCEBFA]/60'
                      : 'border-[#B9D9F2] bg-white hover:bg-[#DCEBFA]/25'
                  }`}
                >
                  {imageUrl ? (
                    <>
                      <img
                        src={imageUrl}
                        alt="Vision preview"
                        className={`h-full w-full ${
                          carouselFit === 'contain' ? 'object-contain bg-[#F3EFE5]' : 'object-cover'
                        }`}
                      />
                      <span className="absolute bottom-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-medium text-[#263747] shadow-sm backdrop-blur-md">
                        Change photo
                      </span>
                    </>
                  ) : (
                    <div className="px-4 text-center">
                      <span className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#DCEBFA]/60 text-[#6D9FC5]">
                        <ImagePlus className="h-5 w-5" strokeWidth={1.7} />
                      </span>
                      <p className="text-[13px] font-medium text-[#263747]">
                        Drop a photo here
                      </p>
                      <p className="mt-1 text-[11.5px] font-light text-[#8996A1]">
                        or click to browse JPG, PNG, WebP
                      </p>
                    </div>
                  )}
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </div>

                {/* Fit mode toggle for carousel */}
                <div className="mt-3 flex items-center justify-between rounded-2xl bg-white px-3 py-2 text-[11.5px] shadow-[0_2px_10px_rgba(38,55,71,0.04)]">
                  <span className="text-[#8996A1]">Carousel fit</span>
                  <div className="flex items-center gap-1">
                    {(['cover', 'contain'] as const).map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setCarouselFit(mode)}
                        className={`rounded-full px-2.5 py-0.5 capitalize transition-colors cursor-pointer ${
                          carouselFit === mode
                            ? 'bg-[#DCEBFA] font-medium text-[#263747]'
                            : 'text-[#8996A1] hover:text-[#263747]'
                        }`}
                      >
                        {mode}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Fields */}
              <div className="space-y-4 md:col-span-3">
                <div>
                  <label className="mb-1.5 block text-[12px] font-medium text-[#263747]/80">
                    Vision title
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g., Dream Coastal Morning"
                    className="w-full rounded-2xl bg-white px-4 py-2.5 text-[14px] text-[#263747] shadow-[0_2px_10px_rgba(38,55,71,0.04)] outline-none ring-1 ring-[#DCEBFA] focus:ring-[#6D9FC5]"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-[12px] font-medium text-[#263747]/80">
                    Short subtitle
                  </label>
                  <input
                    type="text"
                    value={subtitle}
                    onChange={(e) => setSubtitle(e.target.value)}
                    placeholder="e.g., Peace, sunlight & ocean breeze"
                    className="w-full rounded-2xl bg-white px-4 py-2.5 text-[14px] text-[#263747] shadow-[0_2px_10px_rgba(38,55,71,0.04)] outline-none ring-1 ring-[#DCEBFA] focus:ring-[#6D9FC5]"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-[12px] font-medium text-[#263747]/80">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as VisionCategory)}
                    className="w-full rounded-2xl bg-white px-4 py-2.5 text-[14px] text-[#263747] shadow-[0_2px_10px_rgba(38,55,71,0.04)] outline-none ring-1 ring-[#DCEBFA] focus:ring-[#6D9FC5]"
                  >
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-[12px] font-medium text-[#263747]/80">
                    Description
                  </label>
                  <textarea
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe how this vision feels when it comes to life..."
                    className="w-full resize-none rounded-2xl bg-white px-4 py-2.5 text-[14px] text-[#263747] shadow-[0_2px_10px_rgba(38,55,71,0.04)] outline-none ring-1 ring-[#DCEBFA] focus:ring-[#6D9FC5]"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-[12px] font-medium text-[#263747]/80">
                    Inspirational quote
                  </label>
                  <input
                    type="text"
                    value={quote}
                    onChange={(e) => setQuote(e.target.value)}
                    placeholder="A short reminder that brings this vision to life..."
                    className="w-full rounded-2xl bg-white px-4 py-2.5 text-[14px] text-[#263747] shadow-[0_2px_10px_rgba(38,55,71,0.04)] outline-none ring-1 ring-[#DCEBFA] focus:ring-[#6D9FC5]"
                  />
                </div>
              </div>
            </div>

            {error && (
              <p className="mt-4 rounded-2xl bg-[#FDF2F2] px-4 py-2.5 text-[13px] text-[#9B4D54]">
                {error}
              </p>
            )}

            <div className="mt-7 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="rounded-full bg-white px-5 py-2.5 text-[13px] font-medium text-[#8996A1] shadow-sm transition-colors hover:text-[#263747] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-full bg-[#263747] px-6 py-2.5 text-[13px] font-medium text-white shadow-[0_10px_24px_rgba(38,55,71,0.16)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#31465A] cursor-pointer"
              >
                {editingVision ? 'Save Changes' : 'Save to Vision Board'}
              </button>
            </div>
          </motion.form>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
