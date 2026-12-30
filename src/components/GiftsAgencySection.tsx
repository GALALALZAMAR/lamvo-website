import { Award, Gem, Handshake, Maximize2, Sparkles } from 'lucide-react';
import { ASSETS } from '../config';
import { useReveal } from '../hooks/useReveal';
import { GooglePlayButton } from './GooglePlayButton';

interface GiftsAgencySectionProps {
  onDownloadPlaceholder: () => void;
  onOpenScreenshot: (screenshotId: string) => void;
}

const ECOSYSTEM_BLOCKS = [
  {
    title: 'هدايا التنين والأساطير ثلاثية الأبعاد',
    description:
      'من التنين الكريستالي إلى الأسد الذهبي والسيارة الرياضية الفاخرة؛ كل هدية تضيء الغرفة بمؤثر بصري وصوتي يخلّد لحظة الدعم ويكرّم الداعمين في لوحات الترتيب.',
    icon: Sparkles,
  },
  {
    title: 'نظام الوكالات ومركز المضيف والمكالمات المدفوعة',
    description:
      'انضم كمضيف رسمي لتحويل ساعات بثك والمكالمات المدفوعة الخاصة إلى أرباح ومكافآت مجزية، أو أسّس وكالتك لإدارة فريق من المبدعين بتقارير شفافة داخل التطبيق.',
    icon: Handshake,
  },
  {
    title: 'الشراكات (CP) ومستويات VIP والأوسمة',
    description:
      'ارفع مستواك لفتح شارات نادرة وإطارات ملكية ومزايا دخول خاصة، وكوّن شراكات CP مميزة مع أقرب أصدقائك لتظهروا معاً بأسلوب فريد في كل غرفة.',
    icon: Award,
  },
  {
    title: 'محفظة الألماس والشحن الآمن',
    description:
      'إدارة واضحة وفورية لرصيد الألماس للمكالمات المدفوعة والهدايا والمكافآت عبر «محفظتي»، مع خيارات شحن موثوقة وسجل معاملات شفاف ومؤمّن بالكامل.',
    icon: Gem,
  },
];

export function GiftsAgencySection({
  onDownloadPlaceholder,
  onOpenScreenshot,
}: GiftsAgencySectionProps) {
  const { ref, visible } = useReveal();

  return (
    <section
      id="gifts-agencies"
      className="relative border-t border-[#8B5CF6]/15 py-16 sm:py-24 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(45%_45%_at_15%_50%,rgba(139,92,246,0.16)_0%,transparent_72%),radial-gradient(40%_40%_at_80%_30%,rgba(59,130,246,0.14)_0%,transparent_72%)]"
      />

      <div
        ref={ref}
        className={`reveal-item relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 ${
          visible ? 'is-visible' : ''
        }`}
      >
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Ecosystem Copy & 4 Pillars */}
          <div className="lg:col-span-6">
            <p className="text-sm font-semibold text-[#A5B4FC]">
              الهدايا والوكالات والمكافآت
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-white sm:text-4xl [text-wrap:balance]">
              منظومة متكاملة للهدايا الأسطورية{' '}
              <span className="text-royal-gradient">ونمو المضيفين والوكالات</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#CBD5E1]">
              في Lamvo، لكل لحظة تفاعل قيمتها. سواء كنت داعماً يهدي مؤثرات
              ثلاثية الأبعاد، أو مضيفاً يبني جمهوره، أو وكيلاً يقود فريقاً من
              المبدعين، ستجد كل الأدوات مدمجة مباشرة في ملفك الشخصي.
            </p>

            <div className="mt-8 space-y-4">
              {ECOSYSTEM_BLOCKS.map((block) => {
                const Icon = block.icon;
                return (
                  <div
                    key={block.title}
                    className="glass-surface flex items-start gap-4 rounded-2xl p-4 sm:p-5"
                  >
                    <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#8B5CF6]/35 bg-gradient-to-br from-[#8B5CF6]/25 to-[#3B82F6]/20 text-[#93C5FD]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-base sm:text-lg font-bold text-white">
                        {block.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#CBD5E1]">
                        {block.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8">
              <GooglePlayButton
                size="md"
                label="ابدأ رحلتك كمضيف أو وكيل في Lamvo"
                onPlaceholderClick={onDownloadPlaceholder}
              />
            </div>
          </div>

          {/* Real In-App Proof Screens */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 items-center">
              <button
                type="button"
                onClick={() => onOpenScreenshot('profile-wallet')}
                aria-label="تكبير شاشة الملف الشخصي ومحفظة الألماس والوكالات"
                className="group relative mx-auto w-full max-w-[260px] phone-frame rounded-[2.1rem] p-2 transition-transform duration-300 hover:-translate-y-1.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#60A5FA]"
              >
                <div className="relative overflow-hidden rounded-[1.65rem] bg-[#0B0E24] aspect-[9/19]">
                  <img
                    src={ASSETS.profileWallet}
                    alt="شاشة الملف الشخصي في Lamvo: محفظة الألماس، الوكالة، مركز المضيف، VIP و CP"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-[#090B1A]/90 via-[#130D2E]/50 to-transparent px-4 py-3.5 text-right">
                    <span className="text-xs font-semibold text-white">
                      محفظتي · الوكالة · CP
                    </span>
                    <Maximize2 className="h-3.5 w-3.5 text-[#93C5FD]" />
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => onOpenScreenshot('live-stream')}
                aria-label="تكبير شاشة الهدايا ثلاثية الأبعاد في البث المباشر"
                className="group relative mx-auto w-full max-w-[260px] phone-frame rounded-[2.1rem] p-2 sm:translate-y-6 transition-transform duration-300 hover:-translate-y-1.5 sm:hover:translate-y-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#60A5FA]"
              >
                <div className="relative overflow-hidden rounded-[1.65rem] bg-[#0B0E24] aspect-[9/19]">
                  <img
                    src={ASSETS.liveStream}
                    alt="عرض هدية الأسد الذهبي ثلاثية الأبعاد داخل البث المباشر في Lamvo"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-[#090B1A]/90 via-[#130D2E]/50 to-transparent px-4 py-3.5 text-right">
                    <span className="text-xs font-semibold text-white">
                      هدايا 3D أسطورية
                    </span>
                    <Maximize2 className="h-3.5 w-3.5 text-[#93C5FD]" />
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
