import type { IconName } from '../components/Icons'

export type ImageAsset = {
  src: string
  alt: string
  width: number
  height: number
  /** نسخه‌های چند اندازه برای srcset؛ مرورگر کوچک‌ترین نسخه مناسب را دانلود می‌کند. */
  srcSet?: string
  /** همان srcset با فرمت AVIF (حدود ۴۰٪ سبک‌تر)؛ مرورگرهای قدیمی‌تر همان WebP را می‌گیرند. */
  avifSrcSet?: string
  sizes?: string
  mobile?: { src: string; width: number; height: number; srcSet?: string; avifSrcSet?: string }
}
export type Link = { label: string; href: string }
export type Action = Link & { variant: 'primary' | 'secondary' }

export type SiteContent = {
  brand: {
    name: string
    slogan: string
    logo: ImageAsset | null
  }
  nav: {
    links: Link[]
    action: Link
  }
  hero: {
    title: string
    titleHighlight: string
    slogan: string
    paragraphs: string[]
    actions: Action[]
    highlights: { icon: IconName; label: string }[]
    image: ImageAsset | null
  }
  about: {
    id: string
    index: string
    title: string
    paragraphs: string[]
    pillars: { icon: IconName; title: string; description: string }[]
    image: ImageAsset | null
  }
  features: {
    id: string
    index: string
    title: string
    description: string
    items: {
      icon: IconName
      title: string
      description: string
      points: string[]
      note?: string
    }[]
  }
  howItWorks: {
    id: string
    index: string
    title: string
    description: string
    steps: { icon: IconName; title: string; description: string }[]
    note?: string
  }
  audiences: {
    id: string
    index: string
    title: string
    description: string
    items: { icon: IconName; title: string; description: string }[]
  }
  benefits: {
    id: string
    title: string
    description: string
    items: { title: string; description: string }[]
  }
  guidesSection: {
    id: string
    index: string
    title: string
    description: string
  }
  faq: {
    id: string
    index: string
    title: string
    items: { question: string; answer: string }[]
  }
  closing: {
    title: string
    paragraphs: string[]
    /** وقتی آدرس فرم/کانال اطلاع‌رسانی آماده شد، href را پر کنید تا دکمه فعال شود. */
    action: { label: string; note: string; href?: string }
    image: ImageAsset | null
  }
  footer: {
    links: Link[]
    /** شبکه‌های اجتماعی و راه‌های تماس؛ خالی بماند تا آدرس واقعی آماده شود. */
    social: Link[]
    copyright: string
  }
}

// تصاویر استفاده‌شده در پوشه public/images هستند و نسخه اصلی آن‌ها در پوشه archive/images نگه‌داری می‌شود؛ لوگو تا تحویل فایل واقعی خالی است.
export const siteContent: SiteContent = {
  brand: {
    name: 'همسفر',
    slogan: 'همسفر، بهترین همسفر',
    logo: null,
  },
  nav: {
    links: [
      { label: 'همسفر چیست؟', href: '#about' },
      { label: 'قابلیت‌ها', href: '#features' },
      { label: 'نحوه کار', href: '#how-it-works' },
      { label: 'برای چه کسانی؟', href: '#audiences' },
      { label: 'سؤالات متداول', href: '#faq' },
    ],
    action: { label: 'با همسفر آشنا شو', href: '#about' },
  },
  hero: {
    title: 'برنامه‌ریزی سفر و پیدا کردن همسفر، در یک جا',
    titleHighlight: 'در یک جا',
    slogan: 'همسفر، بهترین همسفر',
    paragraphs: [
      'همسفر پلتفرم هوشمند سفر است: مقصد بعدی‌ات را کشف کن، بلیت و اقامتگاه را مقایسه کن، برنامه سفر و بودجه‌اش را با کمک دستیار هوش مصنوعی بچین و برای مسیرت همسفر پیدا کن.',
    ],
    actions: [
      { label: 'آشنایی با قابلیت‌ها', href: '#features', variant: 'primary' },
      { label: 'همسفر چیست؟', href: '#about', variant: 'secondary' },
    ],
    highlights: [
      { icon: 'mapPin', label: 'کشف مقصد' },
      { icon: 'calendar', label: 'برنامه‌ریزی سفر' },
      { icon: 'sparkles', label: 'دستیار هوشمند' },
      { icon: 'users', label: 'پیدا کردن همسفر' },
    ],
    image: {
      src: '/images/hero.webp',
      alt: 'کاراکتر کره‌زمین گردشگر همسفر با کلاه و کوله‌پشتی نارنجی، در کنار گوشی هوشمندی که نقشه ایران و مسیر سفر را نشان می‌دهد',
      width: 1672,
      height: 941,
      srcSet: '/images/hero-1040.webp 1040w, /images/hero.webp 1672w',
      avifSrcSet: '/images/hero-1040.avif 1040w, /images/hero.avif 1672w',
      sizes: '(max-width: 960px) min(36rem, 100vw), 40rem',
      mobile: {
        src: '/images/hero-mobile.webp',
        width: 992,
        height: 941,
        srcSet: '/images/hero-mobile-640.webp 640w, /images/hero-mobile.webp 992w',
        avifSrcSet:
          '/images/hero-mobile-640.avif 640w, /images/hero-mobile-780.avif 780w, /images/hero-mobile.avif 992w',
      },
    },
  },
  about: {
    id: 'about',
    index: '۰۱',
    title: 'همسفر چیست؟',
    paragraphs: [
      'امروز برای یک سفر ساده باید بین چند سایت بلیت، اپ نقشه، گروه‌های همسفریابی و یادداشت‌های پراکنده جابه‌جا شوید. همسفر همه این مراحل را در یک پلتفرم کنار هم می‌آورد؛ از انتخاب مقصد تا ثبت سفرنامه.',
      'مثلاً برای یک سفر سه‌روزه به شیراز: جاذبه‌ها و آب‌وهوای مقصد را می‌بینید، بلیت و اقامتگاه را مقایسه می‌کنید و از سایت ارائه‌دهنده رزرو می‌کنید، برنامه روزانه و بودجه را می‌چینید، از دستیار هوشمند می‌پرسید از کدام باغ شروع کنید و اگر تنها هستید، برای همان تاریخ همسفر پیدا می‌کنید.',
    ],
    pillars: [
      {
        icon: 'compass',
        title: 'کشف و دسترسی',
        description: 'شناخت مقصدها و پیدا کردن خدمات و مکان‌های موردنیاز.',
      },
      {
        icon: 'calendar',
        title: 'برنامه‌ریزی و مدیریت',
        description: 'کمک به تنظیم برنامه سفر و مدیریت بخش‌های مختلف آن.',
      },
      {
        icon: 'users',
        title: 'ارتباط و تجربه مشترک',
        description: 'فراهم کردن بستری برای یافتن همسفر و آشنایی با تجربه‌های دیگران.',
      },
    ],
    image: {
      src: '/images/about-landmark.webp',
      alt: 'کاراکتر کره‌زمین گردشگر همسفر با کلاه و کوله‌پشتی نارنجی، در حال اشاره به برج آزادی با هواپیمایی در آسمان',
      width: 743,
      height: 416,
    },
  },
  features: {
    id: 'features',
    index: '۰۲',
    title: 'امکانات همسفر برای یک سفر بی‌دردسر',
    description: 'از کشف مقصد و مقایسه بلیت تا برنامه‌ریزی، مدیریت هزینه‌ها و همسفریابی؛ شش بخش اصلی همسفر.',
    items: [
      {
        icon: 'mapPin',
        title: 'کشف مقصد و اطلاعات گردشگری',
        description: 'مقصدهای گردشگری را بهتر بشناسید و مکان‌ها و امکانات موردنیازتان را در مقصد پیدا کنید.',
        points: [
          'معرفی جاذبه‌های گردشگری و تاریخی',
          'معرفی تفریحات و فعالیت‌های مقصد',
          'جست‌وجوی مکان‌ها و خدمات محلی مانند مراکز درمانی و فروشگاه‌ها',
          'مشاهده اطلاعات آب‌وهوا',
        ],
      },
      {
        icon: 'ticket',
        title: 'جست‌وجو و دسترسی به خدمات سفر',
        description: 'برای پیدا کردن خدمات موردنیاز سفر، مسیر دسترسی ساده‌تری داشته باشید.',
        points: [
          'جست‌وجوی اقامتگاه',
          'جست‌وجوی بلیت هواپیما، قطار و اتوبوس',
          'جست‌وجوی اجاره خودرو',
          'جست‌وجوی رستوران و امکان دسترسی به صفحه رزرو آن',
        ],
        note: 'برای خرید بلیت و رزرو اقامتگاه، همسفر شما را مستقیم به صفحه ارائه‌دهنده خدمت می‌برد.',
      },
      {
        icon: 'calendar',
        title: 'برنامه‌ریزی و مدیریت سفر',
        description: 'بخش‌های مختلف سفر را منظم‌تر برنامه‌ریزی و پیگیری کنید.',
        points: [
          'برنامه‌ریزی سفر و زمان‌بندی فعالیت‌ها',
          'کمک به مسیریابی و دسترسی به حمل‌ونقل',
          'مدیریت بودجه و هزینه‌های سفر',
          'یادآوری‌ها و اعلان‌های مرتبط با برنامه سفر',
          'ذخیره مکان‌های موردعلاقه',
          'پیگیری وضعیت بلیت یا سفر، در صورت دسترسی به اطلاعات تأمین‌کننده',
        ],
      },
      {
        icon: 'sparkles',
        title: 'دستیار هوش مصنوعی سفر',
        description: 'سؤال‌های سفرتان را به زبان ساده بپرسید و برای تصمیم‌ها پیشنهاد بگیرید.',
        points: [
          'پاسخ به پرسش‌های سفر و گردشگری به فارسی',
          'پیشنهاد برنامه سفر روزبه‌روز بر اساس مقصد، مدت و بودجه',
          'پیشنهاد جاذبه، رستوران و فعالیت متناسب با سلیقه شما',
        ],
      },
      {
        icon: 'users',
        title: 'همسفریابی و سفرهای گروهی',
        description: 'برای مسیر و تاریخ سفرتان همسفر پیدا کنید یا در تورهای کاربران ثبت‌نام کنید.',
        points: [
          'انتشار درخواست برای پیدا کردن همسفر',
          'مشاهده درخواست‌های همراهی در سفر',
          'ایجاد و انتشار تور توسط کاربران واجد شرایط',
          'ثبت‌نام و پرداخت آنلاین برای تورهای کاربرمحور در بستر همسفر',
        ],
      },
      {
        icon: 'star',
        title: 'تجربه‌ها و محتوای کاربران',
        description: 'تجربه‌های سفر را ثبت کنید و از تجربه دیگران بهره ببرید.',
        points: ['ثبت امتیاز و نظر درباره مکان‌ها و خدمات', 'ثبت سفرنامه و خاطرات سفر'],
      },
    ],
  },
  howItWorks: {
    id: 'how-it-works',
    index: '۰۳',
    title: 'سفر با همسفر، از کجا شروع می‌شود؟',
    description:
      'همسفر در همه مراحل سفر همراه شماست؛ از زمانی که به فکر انتخاب مقصد می‌افتید تا زمانی که تجربه سفر خود را ثبت می‌کنید.',
    steps: [
      {
        icon: 'mapPin',
        title: 'مقصدت را انتخاب کن',
        description: 'مقصد موردعلاقه‌ات را مشخص کن و درباره آن اطلاعات بگیر.',
      },
      {
        icon: 'search',
        title: 'گزینه‌هایت را پیدا کن',
        description: 'جاذبه‌ها، اقامتگاه‌ها، رستوران‌ها و خدمات موردنیازت را جست‌وجو کن.',
      },
      {
        icon: 'calendar',
        title: 'سفرت را برنامه‌ریزی کن',
        description: 'برنامه سفر، هزینه‌ها و فعالیت‌هایت را منظم کن.',
      },
      {
        icon: 'sparkles',
        title: 'از تجربه سفر لذت ببر',
        description: 'از دستیار هوشمند، امکانات ارتباطی و ابزارهای مدیریت سفر استفاده کن.',
      },
      {
        icon: 'star',
        title: 'تجربه‌ات را به اشتراک بگذار',
        description: 'خاطرات و نظراتت را برای دیگران ثبت کن.',
      },
    ],
  },
  audiences: {
    id: 'audiences',
    index: '۰۴',
    title: 'همسفر برای چه کسانی است؟',
    description:
      'چه تنها سفر کنید، چه همراه خانواده و دوستان، یا بخواهید تجربه سفر گروهی و گردشگری را توسعه دهید، همسفر برای گروه‌های مختلفی از مخاطبان طراحی می‌شود.',
    items: [
      {
        icon: 'user',
        title: 'مسافران فردی و خانوادگی',
        description:
          'برای کسانی که می‌خواهند مقصدها و خدمات سفر را پیدا کنند و برنامه سفرشان را بهتر مدیریت کنند.',
      },
      {
        icon: 'users',
        title: 'علاقه‌مندان به سفرهای گروهی',
        description: 'برای کسانی که به دنبال پیدا کردن همراه سفر و تجربه سفر مشترک هستند.',
      },
      {
        icon: 'flag',
        title: 'برگزارکنندگان مستقل تور',
        description: 'برای افرادی که می‌خواهند تورهای خود را معرفی و منتشر کنند و ثبت‌نام دریافت کنند.',
      },
      {
        icon: 'store',
        title: 'کسب‌وکارهای گردشگری',
        description:
          'برای رستوران‌ها، اقامتگاه‌ها، مراکز تفریحی و دیگر ارائه‌دهندگان خدمات گردشگری که به معرفی خدمات خود به مسافران علاقه‌مندند.',
      },
    ],
  },
  benefits: {
    id: 'benefits',
    title: 'چرا همسفر؟',
    description:
      'به‌جای ده‌ها تب و اپ جداگانه، اطلاعات مقصد، خدمات سفر، برنامه‌ریزی و همسفرها در یک جا کنار هم قرار می‌گیرند.',
    items: [
      {
        title: 'تجربه یکپارچه‌تر',
        description: 'کنار هم قرار گرفتن حوزه‌های مکمل سفر در یک پلتفرم.',
      },
      {
        title: 'برنامه‌ریزی آسان‌تر',
        description: 'ابزارهایی برای نظم دادن به برنامه و هزینه‌های سفر.',
      },
      {
        title: 'همراهی هوشمند',
        description: 'دستیار هوشمند برای کمک به پرسش‌ها و تصمیم‌های سفر.',
      },
      {
        title: 'ارتباط میان مسافران',
        description: 'بستری برای یافتن همسفر و تجربه سفر گروهی.',
      },
      {
        title: 'فرصت معرفی کسب‌وکارها',
        description: 'فراهم کردن مسیر معرفی خدمات گردشگری به کاربران.',
      },
    ],
  },
  guidesSection: {
    id: 'guides',
    index: '۰۵',
    title: 'راهنمای سفر',
    description: 'راهنماهای کاربردی برای سفر بهتر؛ از پیدا کردن همسفر مطمئن تا چک‌لیست کارهای قبل از سفر.',
  },
  faq: {
    id: 'faq',
    index: '۰۶',
    title: 'سؤالات متداول',
    items: [
      {
        question: 'همسفر چیست؟',
        answer:
          'همسفر یک پلتفرم هوشمند برنامه‌ریزی سفر است که کشف مقصد، مقایسه بلیت و اقامتگاه، برنامه‌ریزی و مدیریت بودجه سفر، دستیار هوش مصنوعی و پیدا کردن همسفر را در یک جا جمع می‌کند.',
      },
      {
        question: 'آیا همسفر فقط برای رزرو بلیت و اقامتگاه است؟',
        answer:
          'خیر. هدف همسفر فراتر از دسترسی به خدمات سفر است و حوزه‌هایی مانند کشف مقصد، مدیریت سفر، دستیار هوشمند و ارتباط میان مسافران را نیز در بر می‌گیرد.',
      },
      {
        question: 'آیا خرید بلیت و رزرو اقامتگاه مستقیماً در همسفر انجام می‌شود؟',
        answer:
          'نه. همسفر بهترین گزینه‌ها را پیدا می‌کند و برای تکمیل خرید یا رزرو، شما را به صفحه ارائه‌دهنده خدمت می‌برد.',
      },
      {
        question: 'آیا در همسفر می‌توانم همراه سفر پیدا کنم؟',
        answer:
          'بله. می‌توانید برای مقصد و تاریخ موردنظرتان درخواست همراهی منتشر کنید یا درخواست‌های دیگران را ببینید و با افراد علاقه‌مند به همان مسیر همسفر شوید.',
      },
      {
        question: 'سفر با همسفری که از قبل نمی‌شناسم امن است؟',
        answer:
          'با چند احتیاط ساده بله: قبل از سفر تماس تصویری بگیرید یا در مکانی عمومی همدیگر را ببینید، روی هزینه‌ها و قواعد سفر از قبل توافق کنید، برنامه سفر را با یکی از نزدیکانتان در میان بگذارید و مدارک و پولتان را خودتان نگه دارید. جزئیات بیشتر در راهنمای «پیدا کردن همسفر مطمئن» آمده است.',
      },
      {
        question: 'برنامه‌ریزی سفر با هوش مصنوعی در همسفر چطور کار می‌کند؟',
        answer:
          'مقصد، مدت سفر و بودجه‌تان را به دستیار هوشمند همسفر می‌گویید و یک برنامه روزبه‌روز با جاذبه‌ها، رستوران‌ها و فعالیت‌های پیشنهادی می‌گیرید که می‌توانید آن را تغییر دهید و در برنامه سفرتان ذخیره کنید.',
      },
      {
        question: 'آیا کاربران می‌توانند تور برگزار کنند؟',
        answer:
          'بله. برگزارکنندگان واجد شرایط با تهیه اشتراک ویژه می‌توانند تور خود را منتشر کنند و ثبت‌نام و پرداخت آنلاین را در همسفر دریافت کنند.',
      },
      {
        question: 'همسفر کی عرضه می‌شود؟',
        answer:
          'همسفر در حال طراحی و توسعه است و زمان عرضه نسخه اول پس از نهایی شدن اعلام می‌شود. با عضویت در فهرست انتظار، زودتر از همه باخبر می‌شوید.',
      },
    ],
  },
  closing: {
    title: 'جزو اولین کاربران همسفر باش',
    paragraphs: [
      'همسفر در حال ساخت است. در فهرست انتظار عضو شو تا زودتر از همه از عرضه نسخه اول باخبر شوی و اولین سفرت را با همسفر برنامه‌ریزی کنی.',
    ],
    action: {
      label: 'عضویت در فهرست انتظار',
      note: 'فرم اطلاع‌رسانی هنوز فعال نشده است.',
    },
    image: {
      src: '/images/closing-banner.webp',
      alt: 'دو مسافر، کاراکتر کره‌زمین همسفر و جوانی با کوله‌پشتی، در حال تماشای شهر در غروب آفتاب با شعار «همسفر، بهترین همسفر»',
      width: 529,
      height: 254,
    },
  },
  footer: {
    links: [
      { label: 'همسفر چیست؟', href: '#about' },
      { label: 'قابلیت‌ها', href: '#features' },
      { label: 'نحوه کار', href: '#how-it-works' },
      { label: 'برای چه کسانی؟', href: '#audiences' },
      { label: 'سؤالات متداول', href: '#faq' },
    ],
    social: [],
    copyright: '© ۱۴۰۵ همسفر. تمام حقوق محفوظ است.',
  },
}
