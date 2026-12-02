# Real Estate
## دموی آنلاین

[مشاهده سایت](https://real-estate-site-roan.vercel.app)

## دسترسی به پنل ادمین

- Email: `yasaman@gmail.com`
- Password: `12345`

## درباره پروژه

این پروژه با هدف تمرین و پیاده‌سازی مفاهیم کاربردی و مهم در Next.js توسعه داده شده است. تمرکز اصلی آن بر منطق برنامه، مدیریت داده‌ها، احراز هویت و کنترل دسترسی کاربران بوده و طراحی رابط کاربری (UI) در اولویت اصلی پروژه قرار نداشته است.

## اهداف و مفاهیم پیاده‌سازی‌شده

- احراز هویت با NextAuth
- ثبت‌نام و ورود با ایمیل و رمز عبور
- رمزنگاری رمز عبور با bcryptjs
- مدیریت نشست و JWT
- سطح دسترسی کاربران و مدیر (RBAC)
- محافظت از صفحات و مسیرها
- پیاده‌سازی API Routes و عملیات CRUD
- اتصال به MongoDB با Mongoose
- استفاده از Aggregation و Lookup
- مدیریت وضعیت انتشار و تأیید آگهی‌ها
- استفاده از Server Components و Client Components
- مدیریت State در کامپوننت‌های تعاملی

## تکنولوژی‌های استفاده‌شده

- Next.js
- React
- JavaScript
- MongoDB
- Mongoose
- NextAuth
- bcryptjs
- CSS Modules
- React Icons
- React Hot Toast
- React Multi Date Picker

## ساختار پروژه

- `app`: صفحات و API Routes
- `components`: کامپوننت‌ها و قالب صفحات
- `models`: مدل‌های کاربران و آگهی‌ها
- `providers`: مدیریت Providerها
- `constants`: مقادیر ثابت
- `utils`: توابع کمکی و اتصال دیتابیس

## مدیریت و ذخیره اطلاعات

اطلاعات فرم‌ها با React State مدیریت و از طریق Fetch API به API Routes ارسال می‌شوند. سپس با استفاده از Mongoose در MongoDB ذخیره می‌شوند.

ارتباط آگهی‌ها با کاربران از طریق `userId` برقرار شده است. آگهی‌های جدید با وضعیت `published: false` ذخیره می‌شوند و پس از تأیید مدیر در سایت نمایش داده می‌شوند.

