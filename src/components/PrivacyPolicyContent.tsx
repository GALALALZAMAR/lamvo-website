import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { PACKAGE_NAME, SUPPORT_EMAIL } from '../config';

type PolicyLang = 'ar' | 'en';

export function PrivacyPolicyContent() {
  const [lang, setLang] = useState<PolicyLang>('ar');

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 pl-12">
        <div>
          <p className="text-xs font-semibold text-[#A5B4FC]">
            الوثيقة الرسمية · سياسة الخصوصية
          </p>
          <h3 className="mt-1 font-display text-2xl font-extrabold text-white">
            {lang === 'ar'
              ? 'سياسة الخصوصية لتطبيق Lamvo'
              : 'Privacy Policy — Lamvo'}
          </h3>
        </div>

        {/* Language Switcher: Arabic summary/translation & Official English text */}
        <div
          role="tablist"
          aria-label="لغة سياسة الخصوصية"
          className="flex items-center gap-1 rounded-xl border border-[#8B5CF6]/30 bg-[#090B1A]/75 p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={lang === 'ar'}
            onClick={() => setLang('ar')}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
              lang === 'ar'
                ? 'bg-gradient-to-l from-[#8B5CF6] to-[#3B82F6] text-white'
                : 'text-[#CBD5E1] hover:text-white'
            }`}
          >
            العربية
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={lang === 'en'}
            onClick={() => setLang('en')}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
              lang === 'en'
                ? 'bg-gradient-to-l from-[#8B5CF6] to-[#3B82F6] text-white'
                : 'text-[#CBD5E1] hover:text-white'
            }`}
          >
            English
          </button>
        </div>
      </div>

      {/* Policy Metadata Strip */}
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-y border-[#8B5CF6]/20 py-3 text-xs text-[#CBD5E1]">
        <span>
          {lang === 'ar'
            ? 'تاريخ السريان: 30 ديسمبر 2026'
            : 'Effective Date: December 30, 2026'}
        </span>
        <span aria-hidden="true" className="text-[#8B5CF6]/50">·</span>
        <span>
          {lang === 'ar' ? 'معرّف الحزمة:' : 'Package:'}{' '}
          <code className="text-[#93C5FD]" dir="ltr">
            {PACKAGE_NAME}
          </code>
        </span>
        <span aria-hidden="true" className="text-[#8B5CF6]/50">·</span>
        <a
          href={`mailto:${SUPPORT_EMAIL}`}
          className="text-[#93C5FD] underline-offset-2 hover:underline"
          dir="ltr"
        >
          {SUPPORT_EMAIL}
        </a>
      </div>

      {lang === 'ar' ? (
        <div className="mt-5 space-y-5 text-sm leading-relaxed text-[#CBD5E1]">
          <p>
            يحترم تطبيق <strong className="text-white">Lamvo</strong> خصوصيتك
            ويلتزم بحماية بياناتك الشخصية وفقاً لسياسات مطوري Google Play. توضح
            هذه السياسة البيانات التي نجمعها، وكيف نستخدمها، ومزودي الخدمات من
            الأطراف الثالثة، وكيفية طلب حذف حسابك وبياناتك.
          </p>

          <div>
            <h4 className="font-display text-base font-bold text-white">
              1. المعلومات التي نجمعها
            </h4>
            <ul className="mt-2 list-disc space-y-1.5 pr-5">
              <li>
                <strong className="text-white">بيانات الحساب والملف الشخصي:</strong>{' '}
                الاسم، البريد الإلكتروني، الصورة الشخصية، الدولة، الجنس أو تاريخ
                الميلاد (اختياري)، ومعرّف المستخدم عند تسجيل الدخول (بما في ذلك
                تسجيل الدخول عبر Google).
              </li>
              <li>
                <strong className="text-white">المحتوى الذي ينشئه المستخدم:</strong>{' '}
                الرسائل، التعليقات، المنشورات، مقاطع الفيديو القصيرة، والصوت
                والفيديو الفوري المُرسَل أثناء الغرف الصوتية والبث المباشر
                والمكالمات.
              </li>
              <li>
                <strong className="text-white">المشتريات الافتراضية والمعاملات:</strong>{' '}
                سجلات شراء الألماس، الهدايا الافتراضية، عناصر المتجر، والعضويات.
                لا نقوم أبداً بتخزين بيانات بطاقات الدفع؛ حيث تتم معالجة جميع
                المشتريات بأمان عبر Google Play Billing.
              </li>
              <li>
                <strong className="text-white">بيانات طلبات الوكالة (اختياري):</strong>{' '}
                فقط عند تقديم طلب فتح وكالة: اسم الوكالة، شعارها، الدولة، رقم
                الهاتف، البريد الإلكتروني الاختياري، وصورة التحقق من الهوية
                المستخدمة حصراً للمراجعة الإدارية.
              </li>
              <li>
                <strong className="text-white">بيانات الجهاز والإشعارات والتشخيص:</strong>{' '}
                معرّف الجهاز (لمنع الاحتيال وتنفيذ قرارات الحظر)، حالة الشبكة،
                رمز إشعارات Firebase (FCM)، ومعرّفات الإعلانات عند عرض الإعلانات.
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-base font-bold text-white">
              2. الأذونات المستخدمة في التطبيق
            </h4>
            <ul className="mt-2 list-disc space-y-1.5 pr-5">
              <li>
                <strong className="text-white">المايكروفون (RECORD_AUDIO, MODIFY_AUDIO_SETTINGS):</strong>{' '}
                للصوت الفوري في الغرف الصوتية والبث المباشر والمكالمات.
              </li>
              <li>
                <strong className="text-white">الكاميرا (CAMERA):</strong>{' '}
                للبث المباشر بالفيديو، مكالمات الفيديو، والتقاط صور الملف الشخصي.
              </li>
              <li>
                <strong className="text-white">البلوتوث (BLUETOOTH, BLUETOOTH_CONNECT):</strong>{' '}
                لتوجيه الصوت عبر السماعات اللاسلكية أثناء المكالمات والغرف الصوتية.
              </li>
              <li>
                <strong className="text-white">الإشعارات وتنبيهات المكالمات الواردة (POST_NOTIFICATIONS, USE_FULL_SCREEN_INTENT):</strong>{' '}
                لتنبيهات الرسائل، المكالمات الواردة، الهدايا، وإشعارات الحساب.
              </li>
              <li>
                <strong className="text-white">اختيار الوسائط والصوتيات (READ_MEDIA_AUDIO, Android Photo Picker):</strong>{' '}
                فقط عندما تختار بنفسك رفع صور أو مقاطع فيديو أو ملفات صوتية.
              </li>
              <li>
                <strong className="text-white">الفوترة داخل التطبيق (com.android.vending.BILLING):</strong>{' '}
                لإتمام المشتريات بأمان عبر Google Play.
              </li>
              <li>
                <strong className="text-white">الشبكة (INTERNET, ACCESS_NETWORK_STATE):</strong>{' '}
                مطلوبة للتواصل الفوري والمزامنة السحابية.
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-base font-bold text-white">
              3. مزودو الخدمات من الأطراف الثالثة
            </h4>
            <ul className="mt-2 list-disc space-y-1.5 pr-5">
              <li>Google Play Services و Google Sign-In و Google Play Billing (المصادقة والمدفوعات)</li>
              <li>Google AdMob (مع شركاء الوساطة مثل Pangle و Liftoff Monetize) للإعلانات</li>
              <li>Firebase Cloud Messaging (FCM) للإشعارات الفورية</li>
              <li>Agora RTC للغرف الصوتية والبث المباشر والمكالمات الفورية</li>
              <li>Supabase لقاعدة البيانات والمصادقة والمزامنة اللحظية</li>
              <li>Backblaze B2 لتخزين الوسائط السحابي الآمن</li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-base font-bold text-white">
              4. أمان البيانات ومشاركتها
            </h4>
            <ul className="mt-2 list-disc space-y-1.5 pr-5">
              <li>يتم تشفير جميع اتصالات الشبكة عبر HTTPS/TLS (تم تعطيل النقل غير المشفر).</li>
              <li>تم تعطيل النسخ الاحتياطي التلقائي غير المشفر للجهاز لحماية بيانات الجلسة.</li>
              <li>لا نبيع بياناتك الشخصية أبداً. تبقى صور التحقق من هوية الوكالات محفوظة حصراً للمراجعة الإدارية الداخلية ولا تُعرض للعامة ولا تُشارك مع المعلنين.</li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-base font-bold text-white">
              5. سلامة المستخدمين والإشراف
            </h4>
            <p className="mt-1.5">
              يوفر Lamvo أدوات الإبلاغ (Report) والحظر (Block) داخل التطبيق لمنع
              المضايقات والمحتوى المسيء. تتم مراجعة المحتوى والحسابات المُبلَّغ
              عنها وإزالتها أو حظرها عند مخالفة قواعد المجتمع.
            </p>
          </div>

          <div>
            <h4 className="font-display text-base font-bold text-white">
              6. خصوصية الأطفال
            </h4>
            <p className="mt-1.5">
              تطبيق Lamvo غير موجّه للأطفال دون سن 13 عاماً (وميزات البث المباشر
              والوكالات والمشتريات مخصصة للمستخدمين بعمر 18+ عاماً). لا نجمع
              عن علم بيانات شخصية من الأطفال، وسنقوم فوراً بحذف أي حساب من هذا
              القبيل فور اكتشافه.
            </p>
          </div>

          <div>
            <h4 className="font-display text-base font-bold text-white">
              7. الاحتفاظ بالبيانات وحذف الحساب
            </h4>
            <p className="mt-1.5">
              نحتفظ ببياناتك طالما بقي حسابك نشطاً أو وفقاً لما يقتضيه القانون.
              يمكنك طلب الحذف الدائم لحسابك وبياناتك الشخصية في أي وقت عبر إرسال
              بريد إلكتروني إلى{' '}
              <a
                href={`mailto:${SUPPORT_EMAIL}?subject=Lamvo%20Account%20Deletion%20Request`}
                className="text-[#93C5FD] underline"
                dir="ltr"
              >
                {SUPPORT_EMAIL}
              </a>{' '}
              من بريدك المسجّل بعنوان{' '}
              <code className="rounded bg-[#8B5CF6]/20 px-1.5 py-0.5 text-[#C4B5FD]" dir="ltr">
                Lamvo Account Deletion Request
              </code>{' '}
              مع تضمين اسم المستخدم أو المعرّف (ID). تتم معالجة الطلبات خلال 30
              يوماً باستثناء السجلات التي يتطلب القانون الاحتفاظ بها.
            </p>
          </div>

          <div>
            <h4 className="font-display text-base font-bold text-white">
              8. التعديلات على هذه السياسة
            </h4>
            <p className="mt-1.5">
              قد نقوم بتحديث سياسة الخصوصية هذه من وقت لآخر، وسيتم نشر أي
              تعديلات في هذه الصفحة مع تحديث تاريخ السريان.
            </p>
          </div>
        </div>
      ) : (
        <div
          dir="ltr"
          className="mt-5 space-y-5 text-left text-sm leading-relaxed text-[#CBD5E1]"
        >
          <p>
            <strong className="text-white">Lamvo</strong> respects your privacy
            and is committed to protecting your personal data in compliance with
            Google Play Developer Policies. This Privacy Policy explains what
            data we collect, how we use it, which third-party services we
            integrate, and how you can request deletion of your account and
            data.
          </p>

          <div>
            <h4 className="font-display text-base font-bold text-white">
              1. Information We Collect
            </h4>
            <ul className="mt-2 list-disc space-y-1.5 pl-5">
              <li>
                <strong className="text-white">Account &amp; Profile Data:</strong>{' '}
                Name, email address, profile photo, country, optional gender/date
                of birth, and user ID when you sign in (including Google
                Sign-In).
              </li>
              <li>
                <strong className="text-white">User-Generated Content:</strong>{' '}
                Messages, comments, posts, short videos/reels, and real-time
                audio/video transmitted during voice rooms, live streams, and
                calls.
              </li>
              <li>
                <strong className="text-white">Virtual Purchases &amp; Transactions:</strong>{' '}
                Records of diamond purchases, virtual gifts, store items, and
                memberships. Payment card details are never stored by us;
                purchases are processed securely via Google Play Billing.
              </li>
              <li>
                <strong className="text-white">Agency Application Data (Optional):</strong>{' '}
                Only if you submit an agency request: agency name, agency logo,
                country, phone number, optional email, and an ID verification
                image used strictly for administrative review.
              </li>
              <li>
                <strong className="text-white">Device, Notification &amp; Diagnostic Data:</strong>{' '}
                Device identifier (for fraud prevention and ban enforcement),
                network state, Firebase push notification token (FCM), and
                advertising identifiers where ads are shown.
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-base font-bold text-white">
              2. Permissions Used
            </h4>
            <ul className="mt-2 list-disc space-y-1.5 pl-5">
              <li>
                <strong className="text-white">Microphone (RECORD_AUDIO, MODIFY_AUDIO_SETTINGS):</strong>{' '}
                For real-time audio in voice rooms, live streams, and calls.
              </li>
              <li>
                <strong className="text-white">Camera (CAMERA):</strong> For
                live video streaming, video calls, and capturing profile photos.
              </li>
              <li>
                <strong className="text-white">Bluetooth (BLUETOOTH, BLUETOOTH_CONNECT):</strong>{' '}
                For wireless headset audio routing during calls and voice rooms.
              </li>
              <li>
                <strong className="text-white">Notifications &amp; Incoming Call Alerts (POST_NOTIFICATIONS, USE_FULL_SCREEN_INTENT):</strong>{' '}
                For messages, incoming calls, gifts, and account alerts.
              </li>
              <li>
                <strong className="text-white">Media &amp; Audio Selection (READ_MEDIA_AUDIO, Android Photo Picker):</strong>{' '}
                Only when you actively choose to upload photos, videos, or audio
                files.
              </li>
              <li>
                <strong className="text-white">In-App Billing (com.android.vending.BILLING):</strong>{' '}
                For secure purchases through Google Play.
              </li>
              <li>
                <strong className="text-white">Network (INTERNET, ACCESS_NETWORK_STATE):</strong>{' '}
                Required for real-time communication and cloud synchronization.
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-base font-bold text-white">
              3. Third-Party Service Providers
            </h4>
            <ul className="mt-2 list-disc space-y-1.5 pl-5">
              <li>Google Play Services, Google Sign-In &amp; Google Play Billing (Authentication &amp; Payments)</li>
              <li>Google AdMob (with mediation partners such as Pangle and Liftoff Monetize) for advertising</li>
              <li>Firebase Cloud Messaging (FCM) for push notifications</li>
              <li>Agora RTC for real-time voice rooms, live streaming, and calls</li>
              <li>Supabase for database, authentication, and realtime sync</li>
              <li>Backblaze B2 for secure cloud media storage</li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-base font-bold text-white">
              4. Data Security &amp; Sharing
            </h4>
            <ul className="mt-2 list-disc space-y-1.5 pl-5">
              <li>All network traffic is encrypted over HTTPS/TLS (cleartext traffic is disabled).</li>
              <li>Unencrypted device auto-backup is disabled to protect session data.</li>
              <li>We never sell your personal data. Agency ID verification images are kept strictly for internal admin review and are never publicly displayed or shared with advertisers.</li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-base font-bold text-white">
              5. User Safety &amp; Moderation
            </h4>
            <p className="mt-1.5">
              Lamvo provides in-app Report and Block features to help prevent
              harassment and abusive content. Reported content and accounts
              violating our community rules are reviewed and removed or banned.
            </p>
          </div>

          <div>
            <h4 className="font-display text-base font-bold text-white">
              6. Children&apos;s Privacy
            </h4>
            <p className="mt-1.5">
              Lamvo is not directed to children under 13 (and live streaming,
              agency, and purchase features are intended for users 18+). We do
              not knowingly collect personal information from children and will
              promptly delete any such account upon discovery.
            </p>
          </div>

          <div>
            <h4 className="font-display text-base font-bold text-white">
              7. Data Retention &amp; Account Deletion
            </h4>
            <p className="mt-1.5">
              We retain your data while your account remains active or as
              required by law. You may request permanent deletion of your
              account and personal data at any time by emailing{' '}
              <a
                href={`mailto:${SUPPORT_EMAIL}?subject=Lamvo%20Account%20Deletion%20Request`}
                className="text-[#93C5FD] underline"
              >
                {SUPPORT_EMAIL}
              </a>{' '}
              from your registered email with the subject &quot;Lamvo Account
              Deletion Request&quot; (include your username or ID). Requests are
              processed within 30 days, except for records required to be
              retained by law.
            </p>
          </div>

          <div>
            <h4 className="font-display text-base font-bold text-white">
              8. Changes to This Policy
            </h4>
            <p className="mt-1.5">
              We may update this Privacy Policy from time to time. Any changes
              will be posted on this page with an updated effective date.
            </p>
          </div>
        </div>
      )}

      {/* Standalone page link for direct sharing / Google Play Console */}
      <div className="mt-6 flex items-center justify-between border-t border-[#8B5CF6]/20 pt-4 text-xs text-[#94A3B8]">
        <span>Lamvo Privacy Policy</span>
        <a
          href="./privacy.html"
          className="inline-flex items-center gap-1.5 font-semibold text-[#93C5FD] hover:text-white transition-colors"
        >
          <span>{lang === 'ar' ? 'فتح كصفحة مستقلة' : 'Open standalone page'}</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
}
