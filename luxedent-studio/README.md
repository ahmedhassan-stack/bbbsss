# 🦷 LuxeDent Studio

موقع ديمو لعيادة أسنان فاخرة — مبني بـ Next.js 14, TypeScript, Tailwind CSS, Framer Motion.

## 🚀 رفع على Vercel (خطوات)

### ١. إضافة الصور
ضع صورتين في مجلد `public/images/`:
- `before-smile.jpg` — صورة قبل
- `after-smile.jpg` — صورة بعد
- `og-image.jpg` في `public/` — صورة الـ Open Graph (1200×630)

### ٢. رفع على GitHub
```bash
git init
git add .
git commit -m "initial commit"
git remote add origin https://github.com/USERNAME/luxedent-studio.git
git push -u origin main
```

### ٣. ربط Vercel
1. اذهب إلى [vercel.com](https://vercel.com)
2. اضغط **Add New Project**
3. اختر الـ repository
4. أضف Environment Variables:

```
RESEND_API_KEY=re_your_key_here
CLINIC_EMAIL=hello@luxedent.studio
FROM_EMAIL=hello@luxedent.studio
NEXT_PUBLIC_WHATSAPP_NUMBER=15551234567
```

5. اضغط **Deploy** ✅

## 🛠 تشغيل محلي

```bash
npm install
cp .env.local.example .env.local
# عدّل .env.local بمعلوماتك
npm run dev
```

## 📁 هيكل المشروع

```
app/(marketing)/     ← صفحات الموقع العامة
app/api/booking/     ← API استقبال الحجوزات
components/
  forms/             ← BookingForm
  sections/          ← Hero, Services, FAQ, TrustIndicators
  shared/            ← Header, Footer, SectionWrapper, BeforeAfter
  ui/                ← shadcn/ui components
lib/                 ← schema, email, metadata, structured-data
public/images/       ← ضع الصور هنا
```

## ✅ ما تم إصلاحه

- ✅ VeneerIcon معطوب → AlignCenter
- ✅ API route `/api/booking` كامل مع rate limiting
- ✅ Memory leak في BeforeAfter
- ✅ XSS في email templates → escapeHtml()
- ✅ Honeypot مخفي صح
- ✅ صفحات 404 / loading / error
- ✅ Sitemap ديناميكي
- ✅ openingHours → Array
- ✅ Header active state
- ✅ Footer hover styles
- ✅ robots.txt مُصحح
- ✅ BookingForm submitLabel prop
- ✅ Privacy + Terms + Gallery + Testimonials pages
- ✅ BeforeAfter → ChevronsLeftRight + Before/After labels
