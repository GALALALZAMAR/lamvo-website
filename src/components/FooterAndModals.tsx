import React, { useEffect, useState } from 'react';
import { Check, CheckCircle2, Copy, Mail, Send, X } from 'lucide-react';
import {
  ASSETS,
  BRAND_NAME,
  COPYRIGHT_YEAR,
  GOOGLE_PLAY_DOWNLOAD_URL,
  SUPPORT_EMAIL,
  TELEGRAM_URL,
} from '../config';
import { NAV_ITEMS } from '../data/lamvoContent';
import { PrivacyPolicyContent } from './PrivacyPolicyContent';

export type ModalType = 'privacy' | 'terms' | 'contact' | 'download' | null;

interface FooterAndModalsProps {
  activeModal: ModalType;
  onOpenModal: (modal: ModalType) => void;
  onCloseModal: () => void;
}

export function FooterAndModals({
  activeModal,
  onOpenModal,
  onCloseModal,
}: FooterAndModalsProps) {
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [mailtoHref, setMailtoHref] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (!activeModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseModal();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeModal, onCloseModal]);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = contactName.trim();
    const trimmedEmail = contactEmail.trim();
    const trimmedMessage = contactMessage.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);
    if (!trimmedName || !emailValid || trimmedMessage.length < 8) {
      setFormError(
        'يرجى إدخال اسمك وبريد إلكتروني صحيح ورسالة واضحة لا تقل عن 8 أحرف.'
      );
      return;
    }

    const subject = encodeURIComponent(`رسالة من موقع Lamvo — ${trimmedName}`);
    const body = encodeURIComponent(
      `الاسم: ${trimmedName}\nالبريد الإلكتروني: ${trimmedEmail}\n\nالرسالة:\n${trimmedMessage}`
    );
    const url = `mailto:${SUPPORT_EMAIL}?subject=${subject}&body=${body}`;

    setMailtoHref(url);
    setFormError('');
    setFormSubmitted(true);

    // Open user's email client pre-filled to support.lamvo@gmail.com
    const link = document.createElement('a');
    link.href = url;
    link.click();
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SUPPORT_EMAIL);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setCopiedEmail(false);
    }
  };

  const resetAndClose = () => {
    setFormSubmitted(false);
    setFormError('');
    setContactName('');
    setContactEmail('');
    setContactMessage('');
    setMailtoHref('');
    setCopiedEmail(false);
    onCloseModal();
  };

  return (
    <>
      <footer className="border-t border-[#8B5CF6]/20 bg-[#090B1A]/90 py-12 sm:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            {/* Brand Column */}
            <div className="md:col-span-5">
              <a
                href="#hero"
                className="inline-flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#60A5FA] rounded-lg"
              >
                <img
                  src={ASSETS.dragonLogo}
                  alt="شعار Lamvo"
                  referrerPolicy="no-referrer"
                  className="h-11 w-11 rounded-xl object-cover ring-1 ring-[#8B5CF6]/55"
                />
                <span className="font-display text-2xl font-black text-royal-gradient">
                  {BRAND_NAME}
                </span>
              </a>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#CBD5E1]/90">
                تطبيق البث المباشر والغرف الصوتية التفاعلية والمكالمات المدفوعة
                الخاصة والهدايا ثلاثية الأبعاد في بيئة آمنة وراقية.
              </p>

              {/* Social Links */}
              <div className="mt-6 flex items-center gap-3">
                <a
                  href={GOOGLE_PLAY_DOWNLOAD_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="صفحة Lamvo على Google Play"
                  className="glass-surface flex h-10 w-10 items-center justify-center rounded-xl text-[#CBD5E1] transition-colors hover:border-[#60A5FA]/60 hover:text-white"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                    <path d="M3.61 1.814L13.793 12 3.61 22.186a1.52 1.52 0 0 1-.61-1.22V3.034c0-.49.235-.935.61-1.22zm1.425-.89L16.57 7.59l-2.796 2.796L5.035.924zm11.535 15.486L5.035 23.076l8.739-8.74 2.796 2.074zm4.09-5.592a1.51 1.51 0 0 1 0 2.364l-2.81 1.622-2.77-2.77 2.77-2.77 2.81 1.554z" />
                  </svg>
                </a>
                <button
                  type="button"
                  onClick={() => onOpenModal('contact')}
                  aria-label="تواصل مع دعم Lamvo عبر البريد"
                  className="glass-surface flex h-10 w-10 items-center justify-center rounded-xl text-[#CBD5E1] transition-colors hover:border-[#60A5FA]/60 hover:text-white"
                >
                  <Mail className="h-4 w-4" />
                </button>
                <a
                  href={TELEGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="انضم إلى تليجرام Lamvo"
                  className="glass-surface flex h-10 w-10 items-center justify-center rounded-xl text-[#CBD5E1] transition-colors hover:border-[#60A5FA]/60 hover:text-white"
                >
                  <Send className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Quick Navigation */}
            <div className="md:col-span-3">
              <h3 className="font-display text-sm font-bold text-white">
                أقسام الموقع
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#CBD5E1]">
                {NAV_ITEMS.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="transition-colors hover:text-[#93C5FD]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal & Support */}
            <div className="md:col-span-4">
              <h3 className="font-display text-sm font-bold text-white">
                الروابط القانونية والدعم
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#CBD5E1]">
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal('privacy')}
                    className="transition-colors hover:text-[#93C5FD]"
                  >
                    سياسة الخصوصية
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal('terms')}
                    className="transition-colors hover:text-[#93C5FD]"
                  >
                    الشروط والأحكام
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal('contact')}
                    className="transition-colors hover:text-[#93C5FD]"
                  >
                    تواصل معنا ودعم الوكالات
                  </button>
                </li>
                <li>
                  <a
                    href={TELEGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-[#93C5FD]"
                  >
                    <span>انضم إلى مجتمع Lamvo على تليجرام</span>
                  </a>
                </li>
                <li className="pt-2 text-xs text-[#94A3B8]">
                  البريد الرسمي للدعم:{' '}
                  <a
                    href={`mailto:${SUPPORT_EMAIL}`}
                    dir="ltr"
                    className="text-[#93C5FD] transition-colors hover:text-white hover:underline"
                  >
                    {SUPPORT_EMAIL}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#8B5CF6]/18 pt-6 text-xs text-[#94A3B8] sm:flex-row">
            <p>
              © {COPYRIGHT_YEAR} {BRAND_NAME}. جميع الحقوق محفوظة.
            </p>
            <p>Lamvo Live · بث مباشر · غرف صوتية · مكالمات مدفوعة</p>
          </div>
        </div>
      </footer>

      {/* Interactive Modals (Privacy / Terms / Contact / Download info) */}
      {activeModal && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={resetAndClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#060816]/88 p-4 sm:p-6 backdrop-blur-lg"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`glass-surface relative max-h-[88vh] w-full overflow-y-auto rounded-3xl bg-[#130D2E]/96 p-6 sm:p-8 shadow-2xl ${
              activeModal === 'privacy' ? 'max-w-3xl' : 'max-w-xl'
            }`}
          >
            <button
              type="button"
              onClick={resetAndClose}
              aria-label="إغلاق النافذة"
              className="absolute left-5 top-5 z-10 flex h-10 w-10 items-center justify-center rounded-xl border border-[#8B5CF6]/30 bg-[#1E1641]/80 text-white transition-colors hover:border-[#60A5FA]/65 hover:text-[#93C5FD]"
            >
              <X className="h-5 w-5" />
            </button>

            {activeModal === 'privacy' && <PrivacyPolicyContent />}

            {activeModal === 'terms' && (
              <div>
                <p className="text-xs font-semibold text-[#A5B4FC]">
                  الوثائق القانونية
                </p>
                <h3 className="mt-2 font-display text-2xl font-extrabold text-white">
                  الشروط والأحكام
                </h3>
                <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#CBD5E1]">
                  <p>
                    باستخدامك لتطبيق Lamvo فإنك توافق على احترام قواعد المجتمع
                    والامتناع التام عن نشر أي محتوى مسيء أو مخالف للقوانين أو
                    ينتهك حقوق الآخرين.
                  </p>
                  <p>
                    يحتفظ فريق الإشراف بحق تقييد أو إيقاف أي حساب يخالف معايير
                    السلامة داخل الغرف الصوتية أو البث المباشر لضمان بيئة آمنة
                    ومحترمة لجميع الأعضاء.
                  </p>
                  <p>
                    تخضع برامج المضيفين والوكالات والهدايا الافتراضية للسياسات
                    المحدثة داخل «مركز المضيف» و«محفظتي» في التطبيق.
                  </p>
                </div>
              </div>
            )}

            {activeModal === 'contact' && (
              <div>
                <p className="text-xs font-semibold text-[#A5B4FC]">
                  خدمة العملاء والوكالات
                </p>
                <h3 className="mt-2 font-display text-2xl font-extrabold text-white">
                  تواصل مع فريق Lamvo
                </h3>
                <p className="mt-2 text-sm text-[#CBD5E1]">
                  للاستفسارات الفنية، طلبات فتح الوكالات، أو الدعم السريع أرسل
                  رسالتك أدناه، أو راسلنا على{' '}
                  <a
                    href={`mailto:${SUPPORT_EMAIL}`}
                    dir="ltr"
                    className="font-semibold text-[#93C5FD] hover:underline"
                  >
                    {SUPPORT_EMAIL}
                  </a>{' '}
                  أو تواصل معنا عبر{' '}
                  <a
                    href={TELEGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#93C5FD] hover:underline"
                  >
                    تليجرام
                  </a>
                  .
                </p>

                {formSubmitted ? (
                  <div className="glass-surface mt-6 rounded-2xl p-6 text-center">
                    <CheckCircle2 className="mx-auto h-10 w-10 text-[#60A5FA]" />
                    <h4 className="mt-3 font-display text-lg font-bold text-white">
                      تم تجهيز رسالتك وتوجيهها إلى بريد الدعم
                    </h4>
                    <p className="mt-2 text-sm text-[#CBD5E1]">
                      سيفتح تطبيق البريد لديك الآن لإرسال رسالتك مباشرة إلى{' '}
                      <span dir="ltr" className="font-semibold text-[#93C5FD]">
                        {SUPPORT_EMAIL}
                      </span>
                      . إذا لم يفتح تلقائياً اضغط الزر أدناه.
                    </p>
                    <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
                      <a
                        href={mailtoHref || `mailto:${SUPPORT_EMAIL}`}
                        className="btn-royal-primary inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold"
                      >
                        <Mail className="h-4 w-4" />
                        <span>فتح تطبيق البريد للإرسال</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#8B5CF6]/35 bg-[#1E1641]/70 px-4 py-2.5 text-sm font-semibold text-[#CBD5E1] transition-colors hover:border-[#60A5FA]/60 hover:text-white"
                      >
                        {copiedEmail ? (
                          <>
                            <Check className="h-4 w-4 text-[#60A5FA]" />
                            <span>تم نسخ البريد</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-4 w-4" />
                            <span>نسخ البريد</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="mt-6 space-y-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-[#CBD5E1]"
                      >
                        الاسم الكامل
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="أدخل اسمك"
                        className="mt-1.5 w-full rounded-xl border border-[#8B5CF6]/30 bg-[#090B1A]/85 px-4 py-3 text-sm text-white placeholder:text-[#64748B] focus:border-[#60A5FA] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-[#CBD5E1]"
                      >
                        البريد الإلكتروني
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        placeholder="name@example.com"
                        dir="ltr"
                        className="mt-1.5 w-full rounded-xl border border-[#8B5CF6]/30 bg-[#090B1A]/85 px-4 py-3 text-sm text-white text-left placeholder:text-[#64748B] focus:border-[#60A5FA] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-semibold text-[#CBD5E1]"
                      >
                        الرسالة أو الاستفسار
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={contactMessage}
                        onChange={(e) => setContactMessage(e.target.value)}
                        placeholder="اكتب استفسارك حول التطبيق أو الانضمام كوكيل..."
                        className="mt-1.5 w-full rounded-xl border border-[#8B5CF6]/30 bg-[#090B1A]/85 px-4 py-3 text-sm text-white placeholder:text-[#64748B] focus:border-[#60A5FA] focus:outline-none"
                      />
                    </div>
                    {formError && (
                      <p role="alert" className="text-xs font-medium text-[#F472B6]">
                        {formError}
                      </p>
                    )}
                    <button
                      type="submit"
                      className="btn-royal-primary inline-flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold"
                    >
                      <Mail className="h-4 w-4" />
                      <span>إرسال الرسالة عبر البريد</span>
                    </button>
                  </form>
                )}
              </div>
            )}

            {activeModal === 'download' && (
              <div className="text-center">
                <img
                  src={ASSETS.dragonLogo}
                  alt="شعار Lamvo"
                  referrerPolicy="no-referrer"
                  className="mx-auto h-16 w-16 rounded-2xl object-cover ring-1 ring-[#8B5CF6]/55"
                />
                <h3 className="mt-4 font-display text-2xl font-extrabold text-white">
                  رابط تحميل Lamvo من Google Play
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
                  يمكنك تعديل رابط التحميل المباشر في أي وقت عبر المتغير{' '}
                  <code className="rounded bg-[#8B5CF6]/20 px-1.5 py-0.5 text-[#C4B5FD]">
                    GOOGLE_PLAY_DOWNLOAD_URL
                  </code>{' '}
                  في ملف{' '}
                  <code className="rounded bg-[#8B5CF6]/20 px-1.5 py-0.5 text-[#C4B5FD]">
                    src/config.ts
                  </code>
                  .
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
