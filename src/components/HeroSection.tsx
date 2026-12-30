import { ChevronLeft, Maximize2 } from 'lucide-react';
import { ASSETS } from '../config';
import { GooglePlayButton } from './GooglePlayButton';

interface HeroSectionProps {
  onDownloadPlaceholder: () => void;
  onOpenScreenshot: (screenshotId: string) => void;
}

export function HeroSection({
  onDownloadPlaceholder,
  onOpenScreenshot,
}: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-royal-glow pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      {/* Subtle luminous indigo-violet dot grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(139,92,246,0.16)_1px,transparent_1px)] [background-size:32px_32px] [mask-image:radial-gradient(ellipse_70%_55%_at_50%_20%,#000_25%,transparent_100%)]"
      />

      <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Text & Primary Conversion Column (RTL Right Side) */}
          <div className="lg:col-span-6 text-center lg:text-right">
            {/* Quiet unboxed kicker metadata */}
            <div className="mb-5 flex flex-wrap items-center justify-center gap-2 text-sm font-semibold text-[#A5B4FC] lg:justify-start">
              <span>بث مباشر HD</span>
              <span aria-hidden="true" className="text-[#8B5CF6]/55">·</span>
              <span>غرف صوتية تفاعلية</span>
              <span aria-hidden="true" className="text-[#8B5CF6]/55">·</span>
              <span>مكالمات مدفوعة خاصة</span>
            </div>

            <h1
              className="font-display font-black tracking-tight text-white [text-wrap:balance]"
              style={{
                fontSize: 'clamp(2.25rem, 4.3vw, 3.75rem)',
                lineHeight: 1.18,
              }}
            >
              عالم <span className="text-royal-gradient">Lamvo</span> للبث
              المباشر والغرف الصوتية والمكالمات المدفوعة
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#CBD5E1] sm:text-lg lg:mx-0">
              استمتع بتجربة متكاملة تجمع البث المباشر الفوري، وغرف الدردشة
              الصوتية بنقاء استوديو، والمكالمات المدفوعة الخاصة (صوت وفيديو) مع
              المضيفين والمبدعين، إلى جانب الهدايا ثلاثية الأبعاد ونظام الوكالات.
            </p>

            {/* Primary CTA + quiet secondary navigation anchor */}
            <div className="mt-9 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start">
              <GooglePlayButton
                size="lg"
                sublabel="متوفر لنظام Android عبر"
                label="Google Play"
                onPlaceholderClick={onDownloadPlaceholder}
                className="w-full sm:w-auto"
              />
              <a
                href="#screenshots"
                className="inline-flex min-h-[48px] items-center justify-center gap-1.5 px-4 py-2.5 text-sm sm:text-base font-semibold text-[#CBD5E1] transition-colors hover:text-[#93C5FD] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA] rounded-xl"
              >
                <span>شاهد واجهات التطبيق</span>
                <ChevronLeft className="h-4 w-4" />
              </a>
            </div>

            {/* Clean unboxed trust metadata below CTA */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-[#8B5CF6]/20 pt-6 text-xs sm:text-sm text-[#94A3B8] lg:justify-start">
              <span>تحميل مجاني</span>
              <span aria-hidden="true" className="text-[#8B5CF6]/45">/</span>
              <span>دعم كامل للغة العربية</span>
              <span aria-hidden="true" className="text-[#8B5CF6]/45">/</span>
              <span>استهلاك خفيف للبيانات</span>
            </div>
          </div>

          {/* Dominant Visual Focal Carrier: Dragon Emblem + Official Live App Frames */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto flex max-w-[540px] items-center justify-center pt-4 pb-6 sm:py-6">
              {/* Soft royal purple & electric blue ambient aura behind phones */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 rounded-full bg-gradient-to-tr from-[#8B5CF6]/30 via-[#6366F1]/22 to-[#3B82F6]/28 blur-3xl"
              />

              {/* Secondary angled phone on side (Desktop & Tablet) */}
              <button
                type="button"
                onClick={() => onOpenScreenshot('live-stream')}
                aria-label="تكبير لقطة البث المباشر"
                className="group relative hidden sm:block -ml-10 translate-y-6 -rotate-6 w-[200px] md:w-[220px] phone-frame rounded-[2rem] p-2 transition-transform duration-300 hover:-rotate-3 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#60A5FA]"
              >
                <div className="relative overflow-hidden rounded-[1.55rem] bg-[#0B0E24] aspect-[9/19]">
                  <img
                    src={ASSETS.liveStream}
                    alt="واجهة البث المباشر في تطبيق Lamvo مع هدية الأسد الذهبي"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
              </button>

              {/* Main Flagship Phone Mockup (Voice Chat Room) */}
              <button
                type="button"
                onClick={() => onOpenScreenshot('voice-room')}
                aria-label="تكبير لقطة غرفة الدردشة الصوتية سهرة لايف"
                className="group relative z-10 w-[250px] sm:w-[270px] md:w-[290px] phone-frame rounded-[2.35rem] p-2.5 transition-transform duration-300 hover:-translate-y-1.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#60A5FA]"
              >
                {/* Minimal speaker notch */}
                <div
                  aria-hidden="true"
                  className="mx-auto mb-1.5 h-1.5 w-16 rounded-full bg-[#C4B5FD]/25"
                />
                <div className="relative overflow-hidden rounded-[1.85rem] bg-[#0B0E24] aspect-[9/19]">
                  <img
                    src={ASSETS.voiceRoom}
                    alt="غرفة الدردشة الصوتية سهرة لايف في تطبيق Lamvo"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  {/* Subtle expand affordance on hover */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-center bg-gradient-to-t from-[#090B1A]/90 via-[#130D2E]/45 to-transparent py-4 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#93C5FD]">
                      <Maximize2 className="h-3.5 w-3.5" />
                      <span>اضغط للتكبير</span>
                    </span>
                  </div>
                </div>
              </button>

              {/* Official Dragon Crest Showcase anchored cleanly in Frosted Glass */}
              <div className="glass-surface absolute -bottom-2 right-2 sm:right-0 z-20 flex items-center gap-3 rounded-2xl p-2.5 pr-2.5 pl-4 shadow-2xl shadow-[#090B1A]/75">
                <img
                  src={ASSETS.dragonLogo}
                  alt="أيقونة التنين الكريستالي شعار Lamvo"
                  referrerPolicy="no-referrer"
                  className="h-14 w-14 sm:h-16 sm:w-16 rounded-xl object-cover ring-1 ring-[#8B5CF6]/55"
                />
                <div className="text-right">
                  <div className="font-display text-base sm:text-lg font-extrabold text-royal-gradient leading-tight">
                    Lamvo Live
                  </div>
                  <div className="mt-0.5 text-xs text-[#CBD5E1]">
                    هوية التنين الملكي
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
