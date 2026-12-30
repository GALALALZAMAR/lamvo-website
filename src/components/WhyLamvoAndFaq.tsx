import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { ASSETS } from '../config';
import { FAQ_ITEMS, WHY_METRICS, WHY_PILLARS } from '../data/lamvoContent';
import { useReveal } from '../hooks/useReveal';
import { GooglePlayButton } from './GooglePlayButton';

interface WhyLamvoAndFaqProps {
  onDownloadPlaceholder: () => void;
}

export function WhyLamvoAndFaq({ onDownloadPlaceholder }: WhyLamvoAndFaqProps) {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);
  const whyReveal = useReveal();
  const faqReveal = useReveal();
  const ctaReveal = useReveal();

  const toggleFaq = (id: string) => {
    setOpenFaqId((current) => (current === id ? '' : id));
  };

  return (
    <>
      {/* Section 6: Why Choose Lamvo? */}
      <section
        id="why-lamvo"
        className="border-t border-[#8B5CF6]/15 py-16 sm:py-24"
      >
        <div
          ref={whyReveal.ref}
          className={`reveal-item mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 ${
            whyReveal.visible ? 'is-visible' : ''
          }`}
        >
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#A5B4FC]">
              لماذا تختار Lamvo؟
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-white sm:text-4xl [text-wrap:balance]">
              أداء خفيف وسلس يصنع{' '}
              <span className="text-royal-gradient">فرقاً حقيقياً</span> في كل
              سهرة وبث
            </h2>
          </div>

          {/* 4-column structured frosted glass proof strip */}
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="glass-surface flex flex-col justify-between rounded-2xl p-6"
              >
                <div className="font-display text-3xl font-black text-royal-gradient tabular-nums">
                  {metric.value}
                </div>
                <div className="mt-3">
                  <div className="font-display text-base font-bold text-white">
                    {metric.label}
                  </div>
                  <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#CBD5E1]/90">
                    {metric.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* 3 Editorial Strength Pillars */}
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {WHY_PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="border-t border-[#8B5CF6]/25 pt-6"
              >
                <span className="text-xs font-bold text-[#93C5FD] tabular-nums">
                  {pillar.number}
                </span>
                <h3 className="mt-2 font-display text-xl font-bold text-white">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#CBD5E1]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7: Interactive FAQ Accordion */}
      <section
        id="faq"
        className="border-t border-[#8B5CF6]/15 bg-[#130D2E]/45 py-16 sm:py-24"
      >
        <div
          ref={faqReveal.ref}
          className={`reveal-item mx-auto max-w-[920px] px-4 sm:px-6 lg:px-8 ${
            faqReveal.visible ? 'is-visible' : ''
          }`}
        >
          <div className="text-center">
            <p className="text-sm font-semibold text-[#A5B4FC]">
              الأسئلة الشائعة
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-white sm:text-4xl [text-wrap:balance]">
              إجابات واضحة حول كل ما يهمك في{' '}
              <span className="text-royal-gradient">Lamvo</span>
            </h2>
          </div>

          <div className="glass-surface mt-10 divide-y divide-[#8B5CF6]/18 overflow-hidden rounded-2xl">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`${item.id}-panel`}
                    onClick={() => toggleFaq(item.id)}
                    className="flex min-h-[64px] w-full items-center justify-between gap-4 px-5 py-5 text-right transition-colors hover:bg-[#8B5CF6]/10 sm:px-7 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#60A5FA]"
                  >
                    <span className="font-display text-base sm:text-lg font-bold text-white">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#93C5FD] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#C4B5FD]' : ''
                      }`}
                    />
                  </button>

                  <div
                    id={`${item.id}-panel`}
                    role="region"
                    className={`grid transition-[grid-template-rows,opacity] duration-200 ${
                      isOpen
                        ? 'grid-rows-[1fr] opacity-100'
                        : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-6 text-sm sm:text-base leading-relaxed text-[#CBD5E1] sm:px-7">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 8: Final CTA Banner with Dragon Emblem */}
      <section className="border-t border-[#8B5CF6]/15 py-16 sm:py-24">
        <div
          ref={ctaReveal.ref}
          className={`reveal-item mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 ${
            ctaReveal.visible ? 'is-visible' : ''
          }`}
        >
          <div className="glass-surface relative overflow-hidden rounded-3xl px-6 py-12 text-center sm:px-12 sm:py-16">
            {/* Soft royal purple & electric blue aura inside CTA container */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(65%_75%_at_50%_0%,rgba(139,92,246,0.28)_0%,rgba(59,130,246,0.16)_45%,rgba(19,13,46,0)_80%)]"
            />

            <div className="relative mx-auto flex max-w-2xl flex-col items-center">
              <div className="relative mb-6">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-3 rounded-3xl bg-gradient-to-tr from-[#8B5CF6]/40 to-[#3B82F6]/35 blur-2xl"
                />
                <img
                  src={ASSETS.dragonLogo}
                  alt="شعار التنين الرسمي لتطبيق Lamvo"
                  referrerPolicy="no-referrer"
                  className="relative h-24 w-24 sm:h-28 sm:w-28 rounded-3xl object-cover ring-2 ring-[#8B5CF6]/65 shadow-2xl"
                />
              </div>

              <h2 className="font-display text-3xl font-black text-white sm:text-4xl lg:text-[2.75rem] leading-tight [text-wrap:balance]">
                جاهز لتعيش أجواء{' '}
                <span className="text-royal-gradient">Lamvo</span>؟
              </h2>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#CBD5E1] sm:text-lg">
                حمّل التطبيق الآن مجاناً من Google Play، افتح غرفتك الصوتية أو
                ابدأ البث المباشر والمكالمات المدفوعة الخاصة، واستمتع بتجربة
                اجتماعية فاخرة لا تشبه أي تطبيق آخر.
              </p>

              <div className="mt-8">
                <GooglePlayButton
                  size="lg"
                  sublabel="تحميل مباشر وآمن من"
                  label="Google Play"
                  onPlaceholderClick={onDownloadPlaceholder}
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
