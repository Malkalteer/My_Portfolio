<div align="center">
  <img src="client/public/logo-dark.png" width="140" alt="AL-TEER" />

  # AL-TEER — Developer Portfolio

  موقع شخصي ثنائي اللغة (عربي / English) بطابع برمجي، مع لوحة تحكم كاملة.
  <br/>
  A bilingual, code-themed developer portfolio with a full admin dashboard.

  **React · Express · MongoDB**
</div>

---

## ✨ المميزات / Features

| | |
|---|---|
| 👥 **وضعان للموقع** | **الوضع العادي** (الافتراضي) بلغة بسيطة يفهمها الجميع، و**وضع المبرمج** بزر `</>` يحوّل الموقع إلى شكل محرر الكود |
| 🎬 **مشهد "الكود يتحوّل إلى موقع"** | في الرئيسية: كود يُكتب ويتشكّل بجانبه موقع حقيقي |
| 🧰 **خدماتي، الأرقام، خطوات العمل، آراء العملاء** | كلها تُعدّل من لوحة التحكم ← الإعدادات (قسم الآراء يظهر تلقائياً عند إضافة أول رأي) |
| 💬 **زر واتساب عائم** | يظهر عند إضافة الرقم من الإعدادات |
| 📖 **المشروع كقصة** | المشكلة ← الحل ← النتيجة، ونوع المشروع (موقع، متجر، تطبيق…) |
| 🖥️ **واجهة على شكل محرر كود** (وضع المبرمج) | تبويبات كأنها ملفات (`home.jsx`, `about.json`…)، شريط حالة، ثيم داكن وفاتح |
| 💻 **Terminal تفاعلي** | الزائر يكتب `help`, `ls`, `cd projects`, `skills`, `sudo hire-me` 😄 |
| 🌐 **عربي / إنجليزي** | الاتجاه يتغير تلقائياً (RTL / LTR) وكل محتوى له نسختان |
| 📁 **مشاريع** | بحث وفلترة حسب التقنية، صفحة تفاصيل بـ Markdown، روابط GitHub والتجربة |
| 📝 **مدونة** | مقالات Markdown مع تلوين الكود وزر نسخ |
| 🧩 **مقتطفات كود** | أكواد جاهزة مع ترقيم الأسطر وزر نسخ |
| ✉️ **نموذج تواصل** | الرسائل تصل إلى لوحة التحكم (مع حماية من البوتات) |
| 🛠️ **لوحة تحكم كاملة** `/admin` | إحصائيات، إضافة وتعديل وحذف كل شيء، رفع صور، نشر / مسودة، مميز، المهارات، الحسابات، SEO، تغيير كلمة المرور |

---

## 🚀 التشغيل على جهازك / Run locally

**المتطلبات:** Node.js 20+ و MongoDB (محلي أو مجاني على [MongoDB Atlas](https://www.mongodb.com/atlas)).

```bash
# 1) تثبيت الحزم
npm run install:all

# 2) إعداد المتغيرات
cp server/.env.example server/.env
#   ثم عدّل MONGO_URI و JWT_SECRET و ADMIN_EMAIL و ADMIN_PASSWORD

# 3) إنشاء حساب المدير + محتوى تجريبي (مرة واحدة)
npm run seed

# 4) التشغيل (في نافذتين)
npm run dev:server     # API على http://localhost:5000
npm run dev:client     # الموقع على http://localhost:5173
```

- الموقع: `http://localhost:5173`
- لوحة التحكم: `http://localhost:5173/admin`

> لتوليد `JWT_SECRET` قوي:
> `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`

---

## ☁️ الرفع على GitHub

```bash
git init
git add .
git commit -m "Initial commit: AL-TEER portfolio"
git branch -M main
git remote add origin https://github.com/<username>/alteer-portfolio.git
git push -u origin main
```

> ملف `.env` لا يُرفع أبداً (موجود في `.gitignore`) — كلمات السر تبقى على جهازك وسيرفرك فقط.
> مع كل push يتحقق GitHub Actions تلقائياً أن المشروع يُبنى دون أخطاء.

---

## 🖥️ النقل إلى سيرفرك الخاص (VPS)

### الطريقة 1: Docker (الأسهل ✅)

```bash
git clone https://github.com/<username>/alteer-portfolio.git
cd alteer-portfolio
cp server/.env.example server/.env   # عدّل القيم
docker compose up -d --build
docker compose exec app npm run seed
```

يعمل الموقع على المنفذ `5000`، وقاعدة البيانات والصور المرفوعة محفوظة في volumes.

### الطريقة 2: Node + PM2

```bash
npm run install:all
npm run build            # يبني واجهة React في client/dist
npm run seed
npm i -g pm2
pm2 start deploy/ecosystem.config.cjs && pm2 save && pm2 startup
```

في الإنتاج، Express يقدّم الواجهة والـ API معاً من نفس المنفذ.

### ربط الدومين + HTTPS

```bash
sudo cp deploy/nginx.conf /etc/nginx/sites-available/alteer   # عدّل اسم الدومين
sudo ln -s /etc/nginx/sites-available/alteer /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
sudo certbot --nginx -d alteer.dev -d www.alteer.dev          # شهادة SSL مجانية
```

---

## 🗂️ هيكل المشروع / Structure

```
alteer-portfolio/
├── client/                 # React (Vite)
│   ├── public/             # اللوغو والأيقونة
│   └── src/
│       ├── admin/          # لوحة التحكم
│       │   └── resources.js   ← حقول كل نوع محتوى (أضف حقلاً هنا فيظهر في اللوحة)
│       ├── components/     # Terminal, Layout, CodeBlock, Markdown...
│       ├── i18n/dict.js    ← كل نصوص الواجهة بالعربي والإنجليزي
│       ├── pages/          # صفحات الموقع
│       └── styles/         ← الألوان في أعلى global.css
├── server/                 # Express + Mongoose
│   └── src/
│       ├── models/         # Project, Post, Snippet, Message, Settings, User
│       ├── routes/         # auth, settings, messages, upload, stats
│       └── utils/crud.js   # CRUD عام لكل أنواع المحتوى
├── deploy/                 # nginx + pm2
├── Dockerfile
└── docker-compose.yml
```

## 🔌 API

| Method | Endpoint | |
|---|---|---|
| `POST` | `/api/auth/login` | تسجيل الدخول |
| `GET` | `/api/{projects,posts,snippets}` | قائمة (عامة: المنشور فقط) |
| `GET` | `/api/{projects,posts,snippets}/:slug` | عنصر واحد |
| `POST / PUT / DELETE` | `/api/{projects,posts,snippets}[/:id]` | 🔒 مدير |
| `GET / PUT` | `/api/settings` | إعدادات الموقع (التعديل 🔒) |
| `POST` | `/api/messages` | رسالة من زائر |
| `GET / PATCH / DELETE` | `/api/messages[/:id]` | 🔒 مدير |
| `POST` | `/api/upload` | 🔒 رفع صورة / PDF |
| `GET` | `/api/stats` | 🔒 إحصائيات |

## 🔐 الأمان / Security

- كلمات المرور مشفّرة بـ bcrypt، والجلسات بـ JWT.
- حد لمحاولات الدخول (10 كل 15 دقيقة) ولرسائل التواصل (5 في الساعة).
- رفع الملفات محصور في الصور و PDF بحد 8MB.
- لاستعادة كلمة المرور: عدّل `ADMIN_PASSWORD` في `.env` ثم `npm run seed -- --reset-password`.

---

<div align="center">Made with 🦅 by <b>AL-TEER</b></div>
