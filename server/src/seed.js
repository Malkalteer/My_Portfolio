/**
 * ينشئ حساب المدير + إعدادات الموقع + محتوى تجريبي (مرة واحدة)
 * Creates the admin account, site settings and demo content.
 *   npm run seed            -> admin + settings + demo content if empty
 *   npm run seed -- --reset-password  -> reset admin password from .env
 */
import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDB } from './config/db.js';
import User from './models/User.js';
import Settings from './models/Settings.js';
import Project from './models/Project.js';
import Post from './models/Post.js';
import Snippet from './models/Snippet.js';

await connectDB(process.env.MONGO_URI);

const { ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
if (!ADMIN_EMAIL || !ADMIN_PASSWORD) throw new Error('Set ADMIN_EMAIL and ADMIN_PASSWORD in .env');

let admin = await User.findOne({ email: ADMIN_EMAIL.toLowerCase() });
if (!admin) {
  admin = await User.create({ email: ADMIN_EMAIL, password: ADMIN_PASSWORD, name: 'AL-TEER' });
  console.log(`✔ Admin created: ${admin.email}`);
} else if (process.argv.includes('--reset-password')) {
  admin.password = ADMIN_PASSWORD;
  await admin.save();
  console.log(`✔ Admin password reset: ${admin.email}`);
} else {
  console.log(`• Admin already exists: ${admin.email}`);
}

const settings = await Settings.get();
if (!settings.skills.length) {
  settings.skills = [
    { name: 'JavaScript', level: 92, category: 'languages' },
    { name: 'TypeScript', level: 80, category: 'languages' },
    { name: 'Python', level: 75, category: 'languages' },
    { name: 'React', level: 90, category: 'frontend' },
    { name: 'Tailwind CSS', level: 80, category: 'frontend' },
    { name: 'Node.js / Express', level: 88, category: 'backend' },
    { name: 'MongoDB', level: 82, category: 'backend' },
    { name: 'Git & GitHub', level: 85, category: 'tools' },
    { name: 'Docker', level: 70, category: 'tools' },
  ];
  settings.about = {
    ar: '## مرحباً 👋\n\nأنا **الطير**، مطوّر برمجيات أحب تحويل الأفكار إلى منتجات حقيقية.\n\nعدّل هذا النص من لوحة التحكم ← الإعدادات.',
    en: "## Hello 👋\n\nI'm **AL-TEER**, a developer who loves turning ideas into real products.\n\nEdit this text from Dashboard → Settings.",
  };
  await settings.save();
  console.log('✔ Settings initialised');
}

if (!(await Project.countDocuments())) {
  await Project.create([
    {
      slug: 'alteer-portfolio',
      title: { ar: 'موقع الطير الشخصي', en: 'AL-TEER Portfolio' },
      summary: {
        ar: 'هذا الموقع نفسه: معرض أعمال ثنائي اللغة مع لوحة تحكم كاملة.',
        en: 'This very site: a bilingual portfolio with a full admin dashboard.',
      },
      content: {
        ar: '### التقنيات\n\n- React + Vite\n- Express\n- MongoDB\n\n```js\nconsole.log("مرحباً من الطير");\n```',
        en: '### Stack\n\n- React + Vite\n- Express\n- MongoDB\n\n```js\nconsole.log("Hello from AL-TEER");\n```',
      },
      tech: ['React', 'Express', 'MongoDB', 'Node.js'],
      category: 'website',
      challenge: { ar: 'كنت أحتاج مكاناً واحداً أعرض فيه أعمالي بشكل احترافي وأستقبل فيه طلبات العملاء.', en: 'I needed one professional place to show my work and receive client requests.' },
      solution: { ar: 'موقع ثنائي اللغة بواجهة بسيطة للزوار ووضع خاص للمبرمجين، مع لوحة تحكم كاملة.', en: 'A bilingual site with a simple visitor view, a developer mode, and a full dashboard.' },
      results: { ar: 'أضيف وأعدّل كل المحتوى بنفسي خلال دقائق، والعملاء يتواصلون مباشرة.', en: 'I manage all content myself in minutes, and clients reach me directly.' },
      featured: true,
      order: 10,
    },
    {
      slug: 'task-cli',
      title: { ar: 'أداة مهام سطر الأوامر', en: 'Task CLI' },
      summary: { ar: 'مدير مهام سريع يعمل من الطرفية.', en: 'A fast task manager that lives in your terminal.' },
      tech: ['Node.js', 'CLI'],
      category: 'tool',
      featured: true,
      order: 5,
    },
  ]);
  await Post.create({
    slug: 'hello-world',
    title: { ar: 'مرحباً بالعالم', en: 'Hello, World' },
    excerpt: { ar: 'أول مقال في المدونة.', en: 'The first post on the blog.' },
    content: {
      ar: 'هذا أول مقال. اكتب مقالاتك بصيغة **Markdown** من لوحة التحكم.\n\n```bash\nnpm run dev\n```',
      en: 'This is the first post. Write your posts in **Markdown** from the dashboard.\n\n```bash\nnpm run dev\n```',
    },
    tags: ['general'],
  });
  await Snippet.create({
    slug: 'debounce',
    title: { ar: 'دالة Debounce', en: 'Debounce function' },
    description: { ar: 'تأخير تنفيذ دالة حتى يتوقف المستخدم عن الكتابة.', en: 'Delay a function until the user stops typing.' },
    language: 'javascript',
    code: 'export function debounce(fn, ms = 300) {\n  let t;\n  return (...args) => {\n    clearTimeout(t);\n    t = setTimeout(() => fn(...args), ms);\n  };\n}',
    tags: ['javascript', 'utils'],
  });
  console.log('✔ Demo content created');
}

await mongoose.disconnect();
console.log('Done.');
