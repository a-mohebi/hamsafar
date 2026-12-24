# همسفر — صفحه معرفی محصول

لندینگ تک‌صفحه‌ای فارسی (RTL) برای معرفی پلتفرم هوشمند سفر **همسفر**.

## تکنولوژی

- React (سازگار با Preact compat) + TypeScript + Vite
  - کد با API ری‌اکت نوشته می‌شود، اما در بیلد با **Preact** جایگزین می‌شود تا حجم جاوااسکریپت حدود ۴۰ کیلوبایت کمتر باشد (نگاشت در `vite.config.ts`).
- فونت وزیرمتن متغیر (فقط زیرمجموعه فارسی)
- CSS خالص با توکن‌های طراحی (`src/styles/tokens.css`)؛ استایل هر بخش در فایل جدا (`navbar.css`، `hero.css`، `about.css`، …) و `src/styles/base.css` شامل پایه‌ها، دکمه‌ها و کارت‌هاست.
- پیش‌رندر در زمان بیلد: خروجی `dist/index.html` کل متن صفحه را دارد (برای سئو و نمایش سریع)، سپس اپ روی آن hydrate می‌شود.
- در موبایل (≤۷۲۰px) افکت‌های `backdrop-filter`، `filter: blur` و انیمیشن‌های شفق غیرفعال می‌شوند تا هزینه رندر کم شود؛ ظاهر با گرادیان‌های نرم و پس‌زمینه کمی مات‌تر حفظ شده است.

## اجرا

```bash
npm install
npm run dev            # حالت توسعه
npm run build          # بیلد نهایی + پیش‌رندر + robots.txt و sitemap.xml
npm run preview        # مشاهده خروجی بیلد
npm run typecheck      # بررسی تایپ‌ها
npm run lint           # ESLint
npm run format         # قالب‌بندی با Prettier
npm run format:check   # بررسی قالب‌بندی
npm run lighthouse     # Lighthouse CI روی خروجی dist (نیاز به بیلد قبلی)
```

> نکته TypeScript: پروژه با `typescript@7` (alias با نام `@typescript/native`) بیلد می‌شود و `typescript` به `@typescript/typescript6` نگاشت شده تا ابزارهایی مثل `typescript-eslint` که هنوز به API نسخه ۶ نیاز دارند کار کنند. این نگاشت‌ها در `package.json` هستند؛ آن‌ها را دستی عوض نکنید.

## ابزارها و CI

- **ESLint** (flat config در `eslint.config.js`) با قواعد TypeScript، React Hooks و React Refresh.
- **Prettier** (`.prettierrc.json`): بدون سمیکالن، نقل‌قول تک، عرض خط ۱۱۰.
- **Lighthouse CI** (`lighthouserc.json`): سه اجرا روی `dist`؛ دسترس‌پذیری حداقل ۰٫۹۵ (خطا) و عملکرد/سئو/بهترین‌روش‌ها حداقل ۰٫۹ (هشدار).
- ورک‌فلو `.github/workflows/build.yml` در هر push/PR ابتدا lint و format:check و build را اجرا می‌کند و سپس Lighthouse CI را روی خروجی بیلد می‌گیرد.

## تنظیم دامنه (مهم برای سئو)

فایل `.env.example` را به `.env` کپی کنید و دامنه نهایی را بنویسید:

```
SITE_URL=https://example.ir
```

بدون این مقدار، `canonical`، `og:url` و `sitemap.xml` ساخته نمی‌شوند، آدرس تصویر اشتراک‌گذاری نسبی می‌ماند و `@id` در JSON-LD حذف می‌شود.
در GitHub Actions هم می‌توانید آن را به‌عنوان متغیر مخزن (`Settings → Variables → SITE_URL`) تعریف کنید.

## ویرایش محتوا

همه متن‌ها، لینک‌ها و تصاویر در `src/content/site.ts` هستند. سؤالات متداول و داده ساختاریافته (JSON-LD) هر دو از همین فایل ساخته می‌شوند. بخش «چرا همسفر؟» (`benefits`) در `site.ts` است و به‌صورت پنل تیره داخل بخش «همسفر چیست؟» نمایش داده می‌شود.

- `closing.action.href`: وقتی فرم یا کانال اطلاع‌رسانی آماده شد، آدرسش را اینجا بگذارید تا دکمه «باخبرم کن» فعال شود.
- `footer.social`: لینک اینستاگرام، تلگرام، ایمیل و… (لینک‌های `http(s)` در تب جدید و `mailto:`/`tel:` در همان تب باز می‌شوند؛ در `sameAs` سئو هم فقط لینک‌های وب قرار می‌گیرند).
- `brand.logo`: پس از آماده شدن لوگو، مسیر فایل را اینجا بگذارید.

## تصاویر

تصاویر در `public/images` هستند.

- هیرو: دسکتاپ `hero-1040/1672` و موبایل `hero-mobile-640/780/992` در دو فرمت AVIF و WebP. نسخه ۷۸۰ پیکسلی مخصوص گوشی‌های با عرض متوسط (از جمله DPR 2) است و `index.html` هم همان srcset را preload می‌کند.
- تصویر اشتراک‌گذاری شبکه‌های اجتماعی: `public/images/og-image.jpg` (۱۲۰۰×۶۳۰).

## انتشار

خروجی `dist/` یک سایت ایستا است و روی هر هاست ایستا یا CDN قابل انتشار است. برای کاربران داخل ایران، CDN داخلی (مثل آروان‌کلاد) سرعت بهتری دارد. فشرده‌سازی Brotli و کش طولانی برای پوشه `assets/` را فعال کنید.
