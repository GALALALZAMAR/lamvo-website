/**
 * إعدادات روابط تطبيق Lamvo — مكان واحد سهل التعديل
 * ============================================================
 * ضع رابط التطبيق الرسمي على متجر Google Play داخل المتغير التالي:
 * مثال: 'https://play.google.com/store/apps/details?id=com.lamvo.live'
 */
export const GOOGLE_PLAY_DOWNLOAD_URL: string =
  'https://play.google.com/store/apps/details?id=com.aistudio.nexoralive.kpvqzm';

export const TELEGRAM_URL: string = 'https://t.me/Lamvo1';

export const BRAND_NAME = 'Lamvo';
export const PACKAGE_NAME = 'com.aistudio.nexoralive.kpvqtzm';
export const COPYRIGHT_YEAR = '2026';
export const SUPPORT_EMAIL = 'support.lamvo@gmail.com';

/**
 * جميع مسارات الصور نسبية (./) لضمان العمل المباشر عند رفع الموقع
 * كملفات ثابتة (Static Files / ZIP) على Cloudflare Pages.
 */
export const ASSETS = {
  dragonLogo: './assets/aistudio/file_000000005a2891f4ab275ec31a6__2__a0df6200.png',
  promoBanner: './assets/aistudio/1798639030412_5e66e883.jpg',
  voiceRoom: './assets/aistudio/1798639591783_3df36065.jpg',
  liveStream: './assets/aistudio/IMG_20261229_185848_562_bae895a0.jpg',
  discoverHub: './assets/aistudio/1798639505912_13b5ae33.jpg',
  profileWallet: './assets/aistudio/IMG_20261229_185841_317_0d18ea2d.jpg',
  inboxMessages: './assets/aistudio/1798639348487_a2306e16.jpg',
  postsFeed: './assets/aistudio/IMG_20261229_185832_114_61d73bac.jpg',
  shortVideos: './assets/aistudio/IMG_20261229_185844_771_9776af7c.jpg',
} as const;
