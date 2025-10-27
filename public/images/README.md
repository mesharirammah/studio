# مجلد الصور - Images Folder

هذا المجلد مخصص لحفظ جميع الصور الخاصة بالمشروع.

## كيفية الاستخدام

### 1. إضافة الصور
ضع جميع الصور الخاصة بالمشروع في هذا المجلد أو في مجلدات فرعية منظمة مثل:
- `images/logos/` - للشعارات
- `images/services/` - لصور الخدمات
- `images/team/` - لصور الفريق
- `images/banners/` - للبانرات والصور الكبيرة

### 2. استخدام الصور في الكود

#### في مكونات Next.js:
```tsx
import Image from 'next/image';

<Image
  src="/images/logo.png"
  alt="وصف الصورة"
  width={500}
  height={300}
/>
```

#### في CSS:
```css
background-image: url('/images/background.jpg');
```

### 3. ملاحظات مهمة
- المسار يبدأ بـ `/images/` وليس `/public/images/`
- استخدم صيغ الصور المناسبة (WebP, PNG, JPG, SVG)
- قم بضغط الصور قبل رفعها لتحسين الأداء
- استخدم أسماء واضحة للصور باللغة الإنجليزية

## البنية المقترحة
```
public/
  images/
    logos/
      logo-white.png
      logo-dark.png
    services/
      service-1.jpg
      service-2.jpg
    team/
      member-1.jpg
      member-2.jpg
    banners/
      hero-banner.jpg
    icons/
      icon-1.svg
      icon-2.svg
```
