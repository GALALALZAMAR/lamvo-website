import { ASSETS } from '../config';

export interface NavItem {
  label: string;
  href: string;
}

export interface FeatureItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  iconName:
    | 'mic'
    | 'video'
    | 'phone'
    | 'gift'
    | 'building'
    | 'crown'
    | 'gem'
    | 'shield';
  featured?: boolean;
}

export type ScreenshotCategory = 'all' | 'live' | 'social' | 'profile';

export interface ScreenshotItem {
  id: string;
  src: string;
  title: string;
  category: Exclude<ScreenshotCategory, 'all'>;
  categoryLabel: string;
  description: string;
  orientation: 'portrait' | 'landscape';
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'الرئيسية', href: '#hero' },
  { label: 'المميزات', href: '#features' },
  { label: 'لقطات الشاشة', href: '#screenshots' },
  { label: 'الهدايا والوكالات', href: '#gifts-agencies' },
  { label: 'الأسئلة الشائعة', href: '#faq' },
];

export const CORE_FEATURES: FeatureItem[] = [
  {
    id: 'live-streaming',
    number: '01',
    title: 'البث المباشر الفوري بجودة عالية',
    subtitle: 'HD Live Streaming',
    description:
      'انطلق في بث مباشر بلمسة واحدة وشارك موهبتك أو يومياتك مع جمهور متفاعل عبر دردشة حية وترتيب ساعي وتحديات تنافسية مثيرة.',
    highlights: ['بث مستقر وزمن استجابة منخفض', 'تفاعل مباشر ولحظي مع المتابعين'],
    iconName: 'video',
    featured: true,
  },
  {
    id: 'voice-rooms',
    number: '02',
    title: 'الغرف الصوتية التفاعلية',
    subtitle: 'Voice Chat Rooms',
    description:
      'افتح غرفتك الصوتية الخاصة أو انضم إلى سهرات مفتوحة تضم حتى 8 مقاعد صوتية بنقاء استوديو، مع تحكم كامل في المايكروفون وإطارات ملكية فاخرة.',
    highlights: ['نقاء صوتي عالٍ بدون تقطيع', 'إدارة سهلة للمقاعد والمشرفين'],
    iconName: 'mic',
    featured: true,
  },
  {
    id: 'paid-calls',
    number: '03',
    title: 'المكالمات المدفوعة الخاصة (صوت وفيديو)',
    subtitle: 'Paid 1-on-1 Calls',
    description:
      'تواصل مباشرة مع المضيفين وصناع المحتوى المفضلين عبر مكالمات صوتية أو مرئية خاصة عالية الجودة، مع احتساب شفاف بالدقيقة من رصيد الألماس وخصوصية كاملة.',
    highlights: ['مكالمات خاصة مشفرة 1-on-1', 'دخل مباشر للمضيفين عن كل دقيقة'],
    iconName: 'phone',
    featured: true,
  },
  {
    id: '3d-gifts',
    number: '04',
    title: 'الهدايا الافتراضية ثلاثية الأبعاد',
    subtitle: '3D Legendary Gifts',
    description:
      'عبّر عن دعمك وإعجابك بهدايا متحركة تملأ الشاشة بمؤثرات سينمائية مذهلة، من التنين الكريستالي والأسد الذهبي إلى السيارة الرياضية الفاخرة.',
    highlights: ['مؤثرات دخول بصرية وصوتية', 'تصنيفات خاصة لكبار الداعمين'],
    iconName: 'gift',
  },
  {
    id: 'agency-host',
    number: '05',
    title: 'نظام الوكالات والمضيفين',
    subtitle: 'Agency & Host Center',
    description:
      'فرصة حقيقية لتحويل حضورك وموهبتك إلى دخل مستمر عبر البث المباشر والمكالمات المدفوعة ومركز المضيف ونظام الوكالات المعتمد بتقارير شفافة.',
    highlights: ['مركز مضيف مخصص للتقارير', 'برامج مكافآت وحوافز شهرية'],
    iconName: 'building',
  },
  {
    id: 'cp-vip',
    number: '06',
    title: 'الشراكات (CP) والمستويات والأوسمة',
    subtitle: 'CP · VIP · Badges',
    description:
      'كوّن روابط مميزة مع أصدقائك عبر نظام الشراكات (CP)، وارتقِ عبر مستويات VIP لتفتح إطارات حصرية وأوسمة نادرة تمنحك حضوراً استثنائياً في كل غرفة.',
    highlights: ['شارات CP وإطارات ملكية', 'مزايا متصاعدة مع كل مستوى'],
    iconName: 'crown',
  },
  {
    id: 'diamond-wallet',
    number: '07',
    title: 'محفظة الألماس والشحن الآمن',
    subtitle: 'Diamond Wallet',
    description:
      'أدِر رصيد الألماس للمكالمات المدفوعة والهدايا والمكافآت بكل شفافية عبر محفظة رقمية محمية تدعم الشحن الفوري وتتبع العمليات بوضوح تام.',
    highlights: ['معاملات مشفرة وموثوقة', 'شحن سريع ومتابعة فورية للرصيد'],
    iconName: 'gem',
  },
  {
    id: 'safety-support',
    number: '08',
    title: 'دعم فني وأمان وحماية الخصوصية',
    subtitle: '24/7 Safety & Privacy',
    description:
      'نلتزم ببيئة مجتمعية راقية عبر أنظمة إشراف ذكية على مدار الساعة، وحماية كاملة لخصوصية المكالمات الخاصة، وفريق خدمة عملاء متاح مباشرة من داخل التطبيق.',
    highlights: ['رقابة ذكية ضد المحتوى المخالف', 'خدمة عملاء متاحة داخل الملف الشخصي'],
    iconName: 'shield',
  },
];

export const SCREENSHOT_CATEGORIES: { id: ScreenshotCategory; label: string }[] = [
  { id: 'all', label: 'جميع الواجهات' },
  { id: 'live', label: 'البث والغرف والمكالمات' },
  { id: 'social', label: 'التواصل والمنشورات' },
  { id: 'profile', label: 'الملف الشخصي والهوية' },
];

export const SCREENSHOTS: ScreenshotItem[] = [
  {
    id: 'voice-room',
    src: ASSETS.voiceRoom,
    title: 'غرفة الدردشة الصوتية «سهرة لايف»',
    category: 'live',
    categoryLabel: 'غرف صوتية',
    description:
      'ثمانية مقاعد صوتية بإطارات ملكية مضيئة، دردشة نصية فورية، وعرض ثلاثي الأبعاد لهدية السيارة الرياضية الذهبية.',
    orientation: 'portrait',
  },
  {
    id: 'live-stream',
    src: ASSETS.liveStream,
    title: 'البث المباشر التفاعلي والهدايا الأسطورية',
    category: 'live',
    categoryLabel: 'بث مباشر',
    description:
      'تجربة بث فيديو عالية الوضوح مع ترتيب كل ساعة ومؤثر هدية الأسد الذهبي وتفاعل لحظي من الجمهور.',
    orientation: 'portrait',
  },
  {
    id: 'discover-hub',
    src: ASSETS.discoverHub,
    title: 'مركز الاكتشاف والمكالمات والغرف الرائجة',
    category: 'live',
    categoryLabel: 'بث ومكالمات',
    description:
      'وصول مباشر إلى قسم «المكالمات» المدفوعة، وزر «غرفتي»، وأحدث البثوث المباشرة والغرف الصوتية والمسابقات اليومية.',
    orientation: 'portrait',
  },
  {
    id: 'profile-wallet',
    src: ASSETS.profileWallet,
    title: 'الملف الشخصي ومحفظة الألماس والوكالات',
    category: 'profile',
    categoryLabel: 'الحساب والمحفظة',
    description:
      'إدارة كاملة لرصيد الألماس، مستويات VIP، المتجر، نظام الوكالة، مركز المضيف، الشراكات (CP)، وخدمة العملاء.',
    orientation: 'portrait',
  },
  {
    id: 'inbox-messages',
    src: ASSETS.inboxMessages,
    title: 'صندوق الوارد والقصص ومساعد لامفو الذكي',
    category: 'social',
    categoryLabel: 'الرسائل والقصص',
    description:
      'تابع قصص الأصدقاء وإشعارات النشاط وتواصل عبر الرسائل الخاصة مع ميزة مساعد لامفو الذكي والترجمة الفورية.',
    orientation: 'portrait',
  },
  {
    id: 'posts-feed',
    src: ASSETS.postsFeed,
    title: 'مجتمع المنشورات ومشاركة اللحظات',
    category: 'social',
    categoryLabel: 'المنشورات',
    description:
      'شارك صورك ويومياتك مع متابعيك وتفاعل بالإعجابات والتعليقات وإعادة النشر بواجهة مريحة وسريعة.',
    orientation: 'portrait',
  },
  {
    id: 'short-videos',
    src: ASSETS.shortVideos,
    title: 'مقاطع الفيديو القصيرة بملء الشاشة',
    category: 'social',
    categoryLabel: 'فيديو قصير',
    description:
      'استعرض مقاطع إبداعية متجددة بجودة فائقة وتابع صناع المحتوى وقوائم التشغيل المفضلة لديك.',
    orientation: 'portrait',
  },
  {
    id: 'promo-banner',
    src: ASSETS.promoBanner,
    title: 'الهوية البصرية الشاملة لـ Lamvo Live',
    category: 'profile',
    categoryLabel: 'نظرة عامة',
    description:
      'منصة واحدة تجمع البث المباشر، الغرف الصوتية، المكالمات المدفوعة، والرسائل الذكية تحت شعار التنين الكريستالي.',
    orientation: 'landscape',
  },
];

export const WHY_METRICS = [
  {
    value: 'بث HD',
    label: 'بث مباشر وغرف صوتية فائقة النقاء',
    detail: '8 مقاعد صوتية متزامنة وفيديو مستقر بزمن استجابة منخفض',
  },
  {
    value: '1-on-1',
    label: 'مكالمات مدفوعة خاصة ومشفرة',
    detail: 'تواصل صوتي ومرئي خاص باحتساب شفاف بالدقيقة عبر الألماس',
  },
  {
    value: '3D HD',
    label: 'مؤثرات هدايا سينمائية',
    detail: 'تصاميم ثلاثية الأبعاد تمنح كل لحظة حضوراً ملكياً',
  },
  {
    value: '24 / 7',
    label: 'مجتمع نشط وإشراف وحماية مستمرة',
    detail: 'غرف مفتوحة وبثوث حية ودعم فني وخصوصية كاملة على مدار الساعة',
  },
];

export const WHY_PILLARS = [
  {
    number: '01',
    title: 'أداء سريع واستهلاك خفيف للإنترنت',
    description:
      'بُني Lamvo بتقنيات بث وضغط صوتي متطورة تضمن ثبات البث المباشر والغرف الصوتية والمكالمات الخاصة حتى عند ضعف الشبكة، مع الحفاظ على بطارية الهاتف.',
  },
  {
    number: '02',
    title: 'مجتمع حيّ ومكالمات فورية على مدار الساعة',
    description:
      'سواء كنت تبحث عن سهرة صوتية هادئة، بث مباشر ممتع، أو مكالمة مدفوعة خاصة مع مضيفك المفضل في أي وقت، ستجد دائماً تواصلاً حقيقياً ومباشراً.',
  },
  {
    number: '03',
    title: 'تحديثات مستمرة ومؤثرات بصرية سينمائية',
    description:
      'نضيف باستمرار هدايا أسطورية جديدة، إطارات موسمية، ومزايا متطورة للمضيفين والوكالات تبقي تجربتك داخل التطبيق متجددة وممتعة في كل زيارة.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-download',
    question: 'كيف يمكنني تحميل تطبيق Lamvo والبدء في استخدامه؟',
    answer:
      'اضغط على زر «حمّل التطبيق من Google Play» الموجود في أعلى الصفحة أو أسفلها للانتقال مباشرة إلى صفحة التطبيق الرسمية وتثبيته مجاناً. بعد التثبيت، أنشئ حسابك في خطوات سريعة وابدأ فوراً في البث المباشر والغرف الصوتية والمكالمات.',
  },
  {
    id: 'faq-paid-calls',
    question: 'كيف تعمل المكالمات المدفوعة الخاصة في Lamvo؟',
    answer:
      'يمكنك الدخول إلى قسم «المكالمات» من شاشة الاكتشاف واختيار المضيف المتاح لبدء مكالمة صوتية أو مرئية خاصة عالية الجودة. يتم احتساب التكلفة بشفافية بالدقيقة من رصيد الألماس في محفظتك، ويحصل المضيف على أرباحه مباشرة داخل مركز المضيف.',
  },
  {
    id: 'faq-room',
    question: 'كيف أنشئ غرفتي الصوتية الخاصة وأدعو أصدقائي؟',
    answer:
      'من شاشة الاكتشاف داخل التطبيق اضغط على أيقونة «غرفتي» أو زر الإضافة (+) في الشريط السفلي، اختر اسماً مميزاً وغلافاً للغرفة وحدد إعدادات المقاعد، ثم شارك رقم الغرفة التعريفي أو رابط الدعوة مع أصدقائك للانضمام مباشرة.',
  },
  {
    id: 'faq-gifts',
    question: 'كيف يعمل نظام الهدايا الافتراضية ومحفظة الألماس؟',
    answer:
      'يعتمد Lamvo على محفظة الألماس الآمنة المتاحة داخل ملفك الشخصي. يمكنك شحن رصيدك بخطوات موثوقة لاستخدامه في المكالمات المدفوعة وإرسال الهدايا المتحركة ثلاثية الأبعاد مثل التنين الكريستالي والأسد الذهبي والسيارة الفاخرة.',
  },
  {
    id: 'faq-agency',
    question: 'كيف أنضم كمضيف معتمد أو أؤسس وكالة في Lamvo؟',
    answer:
      'يوفر التطبيق «مركز المضيف» وقسم «الوكالة» مباشرة داخل شاشة الملف الشخصي. يمكنك التقديم كمضيف لتحقيق دخل من البث المباشر والغرف الصوتية والمكالمات المدفوعة، أو التسجيل كوكيل لإدارة فريق من المضيفين والاستفادة من نسب المكافآت والحوافز الشهرية.',
  },
  {
    id: 'faq-safety',
    question: 'ما هي معايير الأمان وحماية الخصوصية داخل التطبيق؟',
    answer:
      'سلامة وخصوصية مجتمع Lamvo أولوية قصوى؛ يمنع النظام أي محتوى مسيء أو مخالف، ويحمي المكالمات الخاصة بأعلى معايير الخصوصية، مع أدوات كتم وطرد وحظر فورية وفريق خدمة عملاء متاح على مدار الساعة.',
  },
];
