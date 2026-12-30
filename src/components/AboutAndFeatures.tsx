import {
  Building2,
  Crown,
  Gem,
  Gift,
  Maximize2,
  Mic,
  PhoneCall,
  ShieldCheck,
  Video,
} from 'lucide-react';
import { ASSETS } from '../config';
import { CORE_FEATURES, type FeatureItem } from '../data/lamvoContent';
import { useReveal } from '../hooks/useReveal';

interface AboutAndFeaturesProps {
  onOpenScreenshot: (screenshotId: string) => void;
}

function FeatureIcon({ name }: { name: FeatureItem['iconName'] }) {
  const cls = 'h-5 w-5 text-[#93C5FD]';
  switch (name) {
    case 'mic':
      return <Mic className={cls} />;
    case 'video':
      return <Video className={cls} />;
    case 'phone':
      return <PhoneCall className={cls} />;
    case 'gift':
      return <Gift className={cls} />;
    case 'building':
      return <Building2 className={cls} />;
    case 'crown':
      return <Crown className={cls} />;
    case 'gem':
      return <Gem className={cls} />;
    case 'shield':
      return <ShieldCheck className={cls} />;
  }
}

export function AboutAndFeatures({ onOpenScreenshot }: AboutAndFeaturesProps) {
  const aboutReveal = useReveal();
  const featuresReveal = useReveal();

  return (
    <>
      {/* Section 3: About Lamvo */}
      <section
        id="about"
        className="border-t border-[#8B5CF6]/15 py-16 sm:py-24"
      >
        <div
          ref={aboutReveal.ref}
          className={`reveal-item mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 ${
            aboutReveal.visible ? 'is-visible' : ''
          }`}
        >
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Editorial Narrative */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <p className="text-sm font-semibold text-[#A5B4FC]">
                  عن Lamvo
                </p>
                <h2 className="mt-3 font-display text-3xl font-extrabold leading-snug text-white sm:text-4xl [text-wrap:balance]">
                  مساحة اجتماعية تجمع الأصدقاء والمبدعين{' '}
                  <span className="text-royal-gradient">بروح ملكية عصرية</span>
                </h2>
                <p className="mt-5 text-base leading-relaxed text-[#CBD5E1]">
                  وُلد تطبيق Lamvo ليعيد تعريف التواصل الصوتي والمرئي العربي
                  والعالمي؛ هنا تجتمع الغرف الصوتية المتكاملة، والبثوث المباشرة
                  الغنية بالتفاعل، والمكالمات المدفوعة الخاصة بجودة فائقة
                  وخصوصية تامة، في بيئة محترمة تمنح كل موهبة فرصتها الحقيقية
                  للتألق وتحقيق الدخل.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-5 border-t border-[#8B5CF6]/20 pt-6 sm:grid-cols-3 lg:grid-cols-1">
                <div>
                  <h3 className="font-display text-base font-bold text-white">
                    مجتمع عربي وعالمي مترابط
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#CBD5E1]/90">
                    تعرّف على أصدقاء جدد من مختلف الثقافات وتبادل الحديث في غرف
                    متنوعة الاهتمامات.
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-white">
                    بيئة آمنة وموثوقة للجميع
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#CBD5E1]/90">
                    أنظمة حماية وإشراف فوري تضمن تجربة ممتعة خالية من الإزعاج
                    وتحترم خصوصية كل عضو.
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-white">
                    مسار حقيقي لصناع المحتوى
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#CBD5E1]/90">
                    أدوات احترافية للمضيفين والوكالات تساعدك على بناء جمهورك
                    وتحقيق عوائد ومكافآت متنامية.
                  </p>
                </div>
              </div>
            </div>

            {/* Official Wide Promotional Artwork */}
            <div className="flex flex-col lg:col-span-7">
              <button
                type="button"
                onClick={() => onOpenScreenshot('promo-banner')}
                aria-label="عرض اللوحة الرسمية لتطبيق Lamvo بالحجم الكامل"
                className="glass-surface-interactive group relative flex-1 overflow-hidden rounded-3xl text-right focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#60A5FA]"
              >
                <img
                  src={ASSETS.promoBanner}
                  alt="لوحة Lamvo Live الترويجية الرسمية: بث مباشر وغرف صوتية وتواصل بلا حدود"
                  referrerPolicy="no-referrer"
                  className="h-full min-h-[260px] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090B1A]/92 via-[#130D2E]/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                  <div>
                    <p className="font-display text-lg font-bold text-white sm:text-xl">
                      تجربة متكاملة في تطبيق واحد
                    </p>
                    <p className="mt-1 text-xs sm:text-sm text-[#CBD5E1]">
                      البث المباشر · الغرف الصوتية · المكالمات المدفوعة · الهدايا الأسطورية
                    </p>
                  </div>
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#8B5CF6]/45 bg-[#1E1641]/80 text-[#C4B5FD] transition-all group-hover:bg-gradient-to-br group-hover:from-[#8B5CF6] group-hover:to-[#3B82F6] group-hover:text-white group-hover:border-transparent">
                    <Maximize2 className="h-4 w-4" />
                  </span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Core Features — Asymmetric Bento Grid with Frosted Glassmorphism */}
      <section
        id="features"
        className="relative border-t border-[#8B5CF6]/15 bg-[#130D2E]/45 py-16 sm:py-24"
      >
        {/* Subtle ambient radial glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_40%_at_20%_15%,rgba(59,130,246,0.12)_0%,transparent_70%),radial-gradient(45%_40%_at_85%_80%,rgba(139,92,246,0.14)_0%,transparent_70%)]"
        />

        <div
          ref={featuresReveal.ref}
          className={`reveal-item relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 ${
            featuresReveal.visible ? 'is-visible' : ''
          }`}
        >
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#A5B4FC]">
              المميزات الرئيسية
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-white sm:text-4xl [text-wrap:balance]">
              كل ما تحتاجه للبث المباشر والغرف الصوتية{' '}
              <span className="text-royal-gradient">والمكالمات المدفوعة</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#CBD5E1]">
              صُممت كل ميزة في Lamvo لتمنحك سرعة التفاعل، خصوصية المكالمات
              المدفوعة، فخامة العرض، وحرية بناء مجتمعك الخاص دون تعقيد.
            </p>
          </div>

          {/* Asymmetric Bento Grid: 3 core pillars (2 cols each), 2 marquee ecosystem cards (3 cols each), 3 supporting cards (2 cols each) */}
          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
            {CORE_FEATURES.map((feature, idx) => {
              const spanClass =
                idx === 3 || idx === 4 ? 'lg:col-span-3' : 'lg:col-span-2';

              return (
                <article
                  key={feature.id}
                  className={`glass-surface-interactive group relative flex flex-col justify-between rounded-2xl p-6 sm:p-7 hover:-translate-y-1 ${spanClass}`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#8B5CF6]/35 bg-gradient-to-br from-[#8B5CF6]/25 to-[#3B82F6]/20">
                        <FeatureIcon name={feature.iconName} />
                      </div>
                      <span className="text-xs font-medium text-[#94A3B8] tabular-nums">
                        {feature.number} · {feature.subtitle}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-xl font-bold text-white transition-colors group-hover:text-[#C4B5FD]">
                      {feature.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#CBD5E1]">
                      {feature.description}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-[#8B5CF6]/18 pt-4 text-xs font-medium text-[#93C5FD]">
                    {feature.highlights.map((item, i) => (
                      <span key={item} className="inline-flex items-center gap-2">
                        {i > 0 && (
                          <span aria-hidden="true" className="text-[#8B5CF6]/55">
                            ·
                          </span>
                        )}
                        <span>{item}</span>
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
