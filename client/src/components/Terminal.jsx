import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext.jsx';
import { useSite } from '../lib/SiteContext.jsx';
import { api } from '../lib/api.js';

const ROUTES = { home: '/', about: '/about', projects: '/projects', services: '/services', blog: '/blog', snippets: '/snippets', contact: '/contact', admin: '/admin' };

/**
 * طرفية تفاعلية حقيقية: الزائر يكتب أوامر للتنقل في الموقع
 * Interactive terminal: visitors type commands to explore the site.
 */
export default function Terminal() {
  const { lang, tr, toggleLang, toggleTheme, setMode } = useI18n();
  const { settings } = useSite();
  const navigate = useNavigate();
  const [lines, setLines] = useState([]);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([]);
  const [hIdx, setHIdx] = useState(-1);
  const bodyRef = useRef(null);
  const inputRef = useRef(null);
  const ar = lang === 'ar';

  const print = (...out) => setLines((l) => [...l, ...out.map((o) => (typeof o === 'string' ? { text: o } : o))]);

  useEffect(() => {
    setLines([
      { text: ar ? 'مرحباً بك في طرفية الطير 🦅' : 'Welcome to the AL-TEER terminal 🦅', cls: 'accent' },
      { text: ar ? "اكتب 'help' لعرض الأوامر المتاحة." : "Type 'help' to see available commands.", cls: 'muted' },
    ]);
  }, [ar]);

  useEffect(() => { bodyRef.current?.scrollTo(0, bodyRef.current.scrollHeight); }, [lines]);

  const help = [
    ['help', ar ? 'عرض الأوامر' : 'show commands'],
    ['whoami', ar ? 'من أنا' : 'about me'],
    ['ls', ar ? 'عرض صفحات الموقع' : 'list site pages'],
    ['cd <page>', ar ? 'الانتقال لصفحة (مثل: cd projects)' : 'go to a page (e.g. cd projects)'],
    ['projects', ar ? 'قائمة المشاريع' : 'list projects'],
    ['skills', ar ? 'المهارات' : 'list skills'],
    ['socials', ar ? 'حسابات التواصل' : 'social links'],
    ['lang', ar ? 'تبديل اللغة' : 'switch language'],
    ['theme', ar ? 'تبديل الثيم' : 'toggle theme'],
    ['date', ar ? 'التاريخ والوقت' : 'current date'],
    ['clear', ar ? 'مسح الشاشة' : 'clear screen'],
    ['exit', ar ? 'العودة للوضع العادي' : 'back to normal mode'],
  ];

  const run = async (raw) => {
    const cmd = raw.trim();
    print({ text: cmd, prompt: true });
    if (!cmd) return;
    setHistory((h) => [cmd, ...h].slice(0, 50));
    const [name, ...args] = cmd.split(/\s+/);
    const arg = args.join(' ').toLowerCase().replace(/^\/|\/$/g, '');

    switch (name.toLowerCase()) {
      case 'help':
        help.forEach(([c, d]) => print({ text: `${c.padEnd(12)} ${d}`, cls: 'pre' }));
        break;
      case 'whoami':
        print({ text: `${tr(settings?.name) || 'AL-TEER'} — ${tr(settings?.role) || ''}`, cls: 'accent' });
        if (settings?.bio) print(tr(settings.bio));
        break;
      case 'ls':
        print({ text: Object.keys(ROUTES).filter((k) => k !== 'admin').map((k) => `${k}/`).join('   '), cls: 'dir' });
        break;
      case 'cd':
      case 'open': {
        const to = arg === '~' || arg === '' || arg === '..' ? '/' : ROUTES[arg];
        if (to) { print({ text: `→ ${to}`, cls: 'muted' }); navigate(to); }
        else print({ text: `cd: ${arg}: ${ar ? 'لا يوجد مجلد بهذا الاسم' : 'no such directory'}`, cls: 'err' });
        break;
      }
      case 'home': case 'about': case 'blog': case 'snippets': case 'contact': case 'services':
        navigate(ROUTES[name.toLowerCase()]);
        break;
      case 'projects': {
        try {
          const { items } = await api.get('/projects?limit=20');
          if (!items.length) print({ text: ar ? 'لا توجد مشاريع بعد' : 'No projects yet', cls: 'muted' });
          items.forEach((p) => print({ text: `📁 ${p.slug.padEnd(22)} ${tr(p.title)}`, cls: 'pre', link: `/projects/${p.slug}` }));
          print({ text: ar ? "اضغط على مشروع أو اكتب: cd projects" : 'Click a project or type: cd projects', cls: 'muted' });
        } catch { print({ text: 'error: API unreachable', cls: 'err' }); }
        break;
      }
      case 'skills':
        (settings?.skills || []).forEach((s) => {
          const n = Math.round((s.level || 0) / 10);
          print({ text: `${s.name.padEnd(20)} [${'█'.repeat(n)}${'░'.repeat(10 - n)}] ${s.level}%`, cls: 'pre' });
        });
        break;
      case 'socials':
        Object.entries(settings?.socials || {}).filter(([, v]) => v).forEach(([k, v]) =>
          print({ text: `${k.padEnd(10)} ${v}`, cls: 'pre', href: k === 'email' ? `mailto:${v}` : v })
        );
        break;
      case 'lang': toggleLang(); break;
      case 'theme': toggleTheme(); print({ text: '✓ theme toggled', cls: 'muted' }); break;
      case 'date': print(new Date().toLocaleString(ar ? 'ar' : 'en')); break;
      case 'clear': setLines([]); break;
      case 'echo': print(args.join(' ')); break;
      case 'pwd': print(window.location.pathname); break;
      case 'sudo':
        if (arg.startsWith('hire')) {
          print({ text: ar ? '🔓 تم منح الصلاحية! جارٍ فتح صفحة التواصل...' : '🔓 Permission granted! Opening contact page...', cls: 'accent' });
          setTimeout(() => navigate('/contact'), 900);
        } else print({ text: ar ? 'محاولة جيدة 😄 جرّب: sudo hire-me' : 'Nice try 😄 try: sudo hire-me', cls: 'err' });
        break;
      case 'rm':
        print({ text: ar ? '🦅 الطير يحمي ملفاته. لا يمكن الحذف!' : '🦅 The eagle guards its files. Permission denied!', cls: 'err' });
        break;
      case 'exit':
        print({ text: ar ? '👋 العودة للوضع العادي...' : '👋 Back to normal mode...', cls: 'accent' });
        setTimeout(() => setMode('visitor'), 600);
        break;
      default:
        print({ text: `${name}: ${ar ? "أمر غير معروف، اكتب 'help'" : "command not found, type 'help'"}`, cls: 'err' });
    }
  };

  const onKey = (e) => {
    if (e.key === 'Enter') { run(input); setInput(''); setHIdx(-1); }
    else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const n = Math.min(hIdx + 1, history.length - 1);
      if (history[n] !== undefined) { setHIdx(n); setInput(history[n]); }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const n = hIdx - 1;
      setHIdx(Math.max(n, -1)); setInput(n >= 0 ? history[n] : '');
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const all = [...help.map(([c]) => c.split(' ')[0]), ...Object.keys(ROUTES).map((r) => `cd ${r}`)];
      const m = all.find((c) => c.startsWith(input) && c !== input);
      if (m) setInput(m);
    } else if (e.key === 'l' && e.ctrlKey) { e.preventDefault(); setLines([]); }
  };

  return (
    <div className="terminal" dir="ltr" onClick={() => inputRef.current?.focus({ preventScroll: true })}>
      <div className="terminal-bar">
        <span className="dots"><i /><i /><i /></span>
        <span className="terminal-title">visitor@alteer: ~</span>
      </div>
      <div className="terminal-body" ref={bodyRef}>
        {lines.map((l, i) => (
          <div key={i} className={`t-line ${l.cls || ''}`} dir={l.prompt || l.cls === 'pre' ? 'ltr' : 'auto'}>
            {l.prompt && <span className="t-prompt">visitor@alteer:~$ </span>}
            {l.link ? <a onClick={() => navigate(l.link)}>{l.text}</a>
              : l.href ? <a href={l.href} target="_blank" rel="noreferrer">{l.text}</a> : l.text}
          </div>
        ))}
        <div className="t-line t-input">
          <span className="t-prompt">visitor@alteer:~$ </span>
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKey}
            spellCheck="false"
            autoComplete="off"
            autoCapitalize="off"
            aria-label="terminal input"
          />
        </div>
      </div>
    </div>
  );
}
