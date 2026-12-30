import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import {
  SCREENSHOT_CATEGORIES,
  SCREENSHOTS,
  type ScreenshotCategory,
  type ScreenshotItem,
} from '../data/lamvoContent';
import { useReveal } from '../hooks/useReveal';

interface ScreenshotsGalleryProps {
  activeLightboxId: string | null;
  onOpenLightbox: (id: string) => void;
  onCloseLightbox: () => void;
}

export function ScreenshotsGallery({
  activeLightboxId,
  onOpenLightbox,
  onCloseLightbox,
}: ScreenshotsGalleryProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<ScreenshotCategory>('all');
  const { ref, visible } = useReveal();

  const filteredScreenshots =
    selectedCategory === 'all'
      ? SCREENSHOTS
      : SCREENSHOTS.filter((item) => item.category === selectedCategory);

  const activeIndex = activeLightboxId
    ? SCREENSHOTS.findIndex((s) => s.id === activeLightboxId)
    : -1;
  const activeItem: ScreenshotItem | null =
    activeIndex >= 0 ? SCREENSHOTS[activeIndex] : null;

  const goPrev = () => {
    if (activeIndex < 0) return;
    const prevIdx =
      (activeIndex - 1 + SCREENSHOTS.length) % SCREENSHOTS.length;
    onOpenLightbox(SCREENSHOTS[prevIdx].id);
  };

  const goNext = () => {
    if (activeIndex < 0) return;
    const nextIdx = (activeIndex + 1) % SCREENSHOTS.length;
    onOpenLightbox(SCREENSHOTS[nextIdx].id);
  };

  useEffect(() => {
    if (!activeLightboxId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseLightbox();
      if (e.key === 'ArrowRight') goPrev();
      if (e.key === 'ArrowLeft') goNext();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeLightboxId, activeIndex]);

  return (
    <section
      id="screenshots"
      className="relative border-t border-[#8B5CF6]/15 bg-[#130D2E]/50 py-16 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_40%_at_80%_15%,rgba(59,130,246,0.14)_0%,transparent_70%),radial-gradient(45%_35%_at_15%_85%,rgba(139,92,246,0.16)_0%,transparent_70%)]"
      />

      <div
        ref={ref}
        className={`reveal-item relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 ${
          visible ? 'is-visible' : ''
        }`}
      >
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#A5B4FC]">
              معرض واجهات التطبيق
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-white sm:text-4xl [text-wrap:balance]">
              اكتشف تصميم <span className="text-royal-gradient">Lamvo</span> من
              الداخل قبل التحميل
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#CBD5E1]">
              استعرض اللقطات الرسمية لمتجر Google Play داخل إطارات الهواتف،
              واضغط على أي شاشة لعرضها بالحجم الكامل وبأدق تفاصيلها.
            </p>
          </div>

          {/* Interactive Filter Tabs (Frosted Glass Segmented Control) */}
          <div
            role="tablist"
            aria-label="تصفية لقطات التطبيق"
            className="glass-surface flex flex-wrap items-center gap-1.5 rounded-xl p-1.5 self-start lg:self-end"
          >
            {SCREENSHOT_CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA] ${
                    isActive
                      ? 'bg-gradient-to-l from-[#8B5CF6] to-[#3B82F6] text-white shadow-md shadow-[#3B82F6]/30'
                      : 'text-[#CBD5E1] hover:bg-white/[0.06] hover:text-white'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Responsive Gallery Grid for Mobile, iPad (Portrait & Landscape), and Desktop */}
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredScreenshots.map((item) => {
            const isLandscape = item.orientation === 'landscape';
            return (
              <figure
                key={item.id}
                className={`group flex flex-col ${
                  isLandscape ? 'sm:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={() => onOpenLightbox(item.id)}
                  aria-label={`تكبير صورة: ${item.title}`}
                  className={`relative mx-auto w-full overflow-hidden transition-transform duration-300 hover:-translate-y-1.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#60A5FA] ${
                    isLandscape
                      ? 'glass-surface rounded-3xl p-2.5'
                      : 'max-w-[270px] phone-frame rounded-[2.2rem] p-2'
                  }`}
                >
                  {!isLandscape && (
                    <div
                      aria-hidden="true"
                      className="mx-auto mb-1.5 h-1 w-14 rounded-full bg-[#C4B5FD]/25"
                    />
                  )}
                  <div
                    className={`relative overflow-hidden bg-[#0B0E24] ${
                      isLandscape
                        ? 'rounded-2xl aspect-[16/9]'
                        : 'rounded-[1.7rem] aspect-[9/19]'
                    }`}
                  >
                    <img
                      src={item.src}
                      alt={item.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#090B1A]/55 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                      <span className="inline-flex items-center gap-2 rounded-xl border border-[#8B5CF6]/55 bg-[#130D2E]/90 px-4 py-2 text-xs font-bold text-[#C4B5FD]">
                        <Maximize2 className="h-3.5 w-3.5" />
                        <span>عرض بالحجم الكامل</span>
                      </span>
                    </div>
                  </div>
                </button>

                <figcaption className="mt-4 text-center sm:text-right">
                  <div className="text-xs font-semibold text-[#93C5FD]">
                    {item.categoryLabel}
                  </div>
                  <h3 className="mt-1 font-display text-base font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#CBD5E1]/90">
                    {item.description}
                  </p>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>

      {/* Full-screen Accessible Lightbox Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={onCloseLightbox}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#060816]/90 p-4 sm:p-6 backdrop-blur-lg"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="glass-surface relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl shadow-2xl"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-4 border-b border-[#8B5CF6]/20 bg-[#130D2E]/85 px-5 py-3.5">
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-xs text-[#93C5FD]">
                  <span>{activeItem.categoryLabel}</span>
                  <span aria-hidden="true" className="text-[#8B5CF6]/50">·</span>
                  <span className="tabular-nums">
                    {activeIndex + 1} / {SCREENSHOTS.length}
                  </span>
                </div>
                <h3 className="truncate font-display text-base sm:text-lg font-bold text-white">
                  {activeItem.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onCloseLightbox}
                aria-label="إغلاق العرض المكبر"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#8B5CF6]/30 bg-[#1E1641]/70 text-white transition-colors hover:border-[#60A5FA]/65 hover:text-[#93C5FD] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Image Viewport + Prev/Next Controls */}
            <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-[#090B1A]/90 p-4 sm:p-6">
              <button
                type="button"
                onClick={goPrev}
                aria-label="الصورة السابقة"
                className="absolute right-3 sm:right-5 z-10 flex h-11 w-11 items-center justify-center rounded-xl border border-[#8B5CF6]/40 bg-[#1E1641]/90 text-white transition-all hover:bg-gradient-to-br hover:from-[#8B5CF6] hover:to-[#3B82F6] hover:border-transparent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>

              <img
                src={activeItem.src}
                alt={activeItem.title}
                referrerPolicy="no-referrer"
                className="max-h-[66vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl ring-1 ring-[#8B5CF6]/30"
              />

              <button
                type="button"
                onClick={goNext}
                aria-label="الصورة التالية"
                className="absolute left-3 sm:left-5 z-10 flex h-11 w-11 items-center justify-center rounded-xl border border-[#8B5CF6]/40 bg-[#1E1641]/90 text-white transition-all hover:bg-gradient-to-br hover:from-[#8B5CF6] hover:to-[#3B82F6] hover:border-transparent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            </div>

            {/* Caption Footer */}
            <div className="border-t border-[#8B5CF6]/20 bg-[#130D2E]/85 px-5 py-4 text-sm leading-relaxed text-[#CBD5E1]">
              {activeItem.description}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
