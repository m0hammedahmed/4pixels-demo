import React, { useState, useEffect } from 'react';
import { I } from './App';
import type { Lang } from './i18n';

const tr = (lang: Lang, en: string, ar?: string) => (lang === 'ar' && ar ? ar : en);
type Props = { lang: Lang; setLang: (l: Lang) => void; go: (p: string) => void; page: string };

const NAV: [string, string, string][] = [['home', 'Home', 'الرئيسية'], ['about', 'About us', 'من نحن'], ['features', 'Features', 'المميزات'], ['pricing', 'Pricing', 'الأسعار'], ['projects', 'Projects', 'المشاريع'], ['contact', 'Contact', 'تواصل معنا']];

export function PublicSite({ lang, setLang, go, page }: Props) {
  const [menu, setMenu] = useState(false);
  const nav = (p: string) => { go(p); setMenu(false); };
  return (
    <div className="pub">
      <header className="pub-head">
        <div className="ph-in">
          <button className="brand" onClick={() => nav('home')}><span className="brand-mark">4P</span><span>4Pixels<small>CRM &amp; E-COMMERCE</small></span></button>
          <nav className={`pub-nav${menu ? ' open' : ''}`}>
            {NAV.map(([k, en, ar]) => <button key={k} className={page === k ? 'on' : ''} onClick={() => nav(k)}>{tr(lang, en, ar)}</button>)}
            <div className="pub-auth-m"><button className="btn btn-ghost btn-sm" onClick={() => nav('login')}>{tr(lang, 'Login', 'دخول')}</button><button className="btn btn-primary btn-sm" onClick={() => nav('login')}>{tr(lang, 'Create account', 'إنشاء حساب')}</button></div>
          </nav>
          <div className="pub-actions">
            <button className="lang-btn" onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}>{lang === 'en' ? 'عربي' : 'EN'}</button>
            <button className="btn btn-ghost btn-sm hide-m" onClick={() => nav('login')}>{tr(lang, 'Login', 'دخول')}</button>
            <button className="btn btn-primary btn-sm hide-m" onClick={() => nav('login')}>{tr(lang, 'Create account', 'إنشاء حساب')}</button>
            <button className="icon-btn pub-burger" onClick={() => setMenu(!menu)} aria-label="menu"><I n="menu" /></button>
          </div>
        </div>
      </header>
      <main>
        {page === 'home' && <Home lang={lang} go={nav} />}
        {page === 'about' && <About lang={lang} go={nav} />}
        {page === 'features' && <Features lang={lang} go={nav} />}
        {page === 'pricing' && <Pricing lang={lang} go={nav} />}
        {page === 'projects' && <Projects lang={lang} go={nav} />}
        {page === 'contact' && <Contact lang={lang} />}
        {page === 'case' && <CaseStudy lang={lang} go={nav} />}
      </main>
      <footer className="pub-foot">
        <div className="foot-grid">
          <div className="foot-brand"><span className="brand-row"><span className="brand-mark">4P</span><b>4Pixels CRM</b></span><p>{tr(lang, 'WhatsApp CRM for Shopify and e-commerce teams. One inbox, every order, clear next steps.', 'CRM على واتساب لفرق Shopify والتجارة الإلكترونية. إنبوكس واحد، كل الأوردرات، وخطوات واضحة.')}</p></div>
          <div><h5>{tr(lang, 'Product', 'المنتج')}</h5>{[['features', 'Features', 'المميزات'], ['pricing', 'Pricing', 'الأسعار'], ['login', 'Login', 'دخول'], ['login', 'Create account', 'إنشاء حساب']].map(([k, en, ar]) => <button key={en} onClick={() => nav(k)}>{tr(lang, en, ar)}</button>)}</div>
          <div><h5>{tr(lang, 'Company', 'الشركة')}</h5>{[['home', 'Home', 'الرئيسية'], ['about', 'About us', 'من نحن'], ['projects', 'Projects', 'المشاريع'], ['contact', 'Contact', 'تواصل معنا']].map(([k, en, ar]) => <button key={en} onClick={() => nav(k)}>{tr(lang, en, ar)}</button>)}</div>
          <div><h5>{tr(lang, 'Contact', 'تواصل')}</h5><span>{tr(lang, 'WhatsApp', 'واتساب')}: 01066184859</span><span>{tr(lang, 'Reach us on WhatsApp', 'كلمنا على واتساب')}</span><span>{tr(lang, 'Cairo, Egypt', 'القاهرة، مصر')}</span></div>
        </div>
        <div className="foot-bottom"><span>© 2026 4Pixels. {tr(lang, 'All rights reserved.', 'جميع الحقوق محفوظة.')}</span><span><button onClick={() => nav('contact')}>{tr(lang, 'Privacy', 'الخصوصية')}</button><button onClick={() => nav('contact')}>{tr(lang, 'Terms', 'الشروط')}</button></span></div>
      </footer>
    </div>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) { return <span className="pw-eye">{children}</span>; }

function AppMock({ lang }: { lang: Lang }) {
  const bars = [38, 55, 44, 70, 58, 82, 64, 92, 76, 100, 84, 96];
  return (
    <div className="aw">
      <div className="aw-chrome"><i /><i /><i /><span className="aw-url">app.4pixels</span></div>
      <div className="aw-body">
        <div className="aw-side"><span className="aw-logo">4P</span>{['overview', 'chats', 'orders', 'cart', 'templates', 'profit'].map((n, i) => <span key={n} className={`aw-ic${i === 0 ? ' on' : ''}`}><I n={n} size={15} /></span>)}</div>
        <div className="aw-main">
          <div className="aw-title"><b>{tr(lang, 'Dashboard', 'لوحة التحكم')}</b><span className="aw-pill">{tr(lang, 'Today', 'اليوم')}</span></div>
          <div className="aw-kpis">{[[tr(lang, 'Orders', 'الأوردرات'), '34'], [tr(lang, 'Delivered', 'تم التسليم'), '89'], [tr(lang, 'Open chats', 'محادثات'), '12']].map(([k, v]) => <div key={k}><b>{v}</b><small>{k}</small></div>)}</div>
          <div className="aw-chart"><p>{tr(lang, 'Sales this week', 'مبيعات الأسبوع')}</p><div className="aw-bars">{bars.map((h, i) => <span key={i} style={{ height: h + '%' }} />)}</div></div>
          <div className="aw-list">{[[tr(lang, 'Order confirmed', 'تم تأكيد الأوردر'), '2m'], [tr(lang, 'Out for delivery', 'خرج للتوصيل'), '5m'], [tr(lang, 'Cart recovered', 'سلة اتسترجعت'), '8m']].map(([t, m]) => <div className="aw-row" key={t}><span className="tick"><I n="check" size={11} /></span><span>{t}</span><small>{m}</small></div>)}</div>
        </div>
      </div>
    </div>
  );
}

const FEATURES: [string, string, string, string, string][] = [
  ['One customer view', 'Conversation history, orders, tags, notes, and customer value in one place.', 'inbox', 'عرض موحد للعميل', 'سجل المحادثات والأوردرات والتاجات والملاحظات وقيمة العميل في مكان واحد.'],
  ['Order operations', 'Confirm, edit, track, return, and follow up on orders without scattered tools.', 'orders', 'تشغيل الأوردرات', 'تأكيد وتعديل وتتبع ومرتجعات ومتابعة من غير أدوات متفرقة.'],
  ['Abandoned cart recovery', 'Bring incomplete checkouts back with timed messages and direct checkout links.', 'cart', 'استرجاع السلات المتروكة', 'رجّع السلات اللي مكملتش برسائل مجدولة ولينكات تشيك أوت مباشرة.'],
  ['Returns control', 'Record reasons, notes, status changes, and patterns that need action.', 'back', 'التحكم في المرتجعات', 'سجّل الأسباب والملاحظات والحالات والأنماط اللي محتاجة تدخل.'],
  ['Automation', 'Trigger confirmations, reminders, review requests, and post-purchase follow-up.', 'auto', 'الأتمتة', 'شغّل تأكيدات وتذكيرات وطلبات تقييم ومتابعة بعد الشراء.'],
  ['Clear analytics', 'See sales, confirmation, delivery, returns, campaigns, and team activity.', 'profit', 'تحليلات واضحة', 'شوف المبيعات والتأكيد والتسليم والمرتجعات والحملات ونشاط الفريق.'],
];
const FEAT_VIS: [string, string, string][][] = [
  [['Chat', 'محادثة', 'b'], ['Orders', 'أوردرات', 'g'], ['Tags', 'تاجات', 'a']],
  [['Confirmed', 'مؤكد', 'g'], ['Shipped', 'اتشحن', 'b'], ['Returned', 'مرتجع', 'r']],
  [['After 1h', 'بعد ساعة', 'b'], ['After 24h', 'بعد 24 ساعة', 'a'], ['Checkout link', 'لينك الشراء', 'g']],
  [['Reason', 'السبب', 'a'], ['Status', 'الحالة', 'b'], ['Notes', 'ملاحظات', 'g']],
  [['Confirm', 'تأكيد', 'g'], ['Remind', 'تذكير', 'a'], ['Review', 'تقييم', 'b']],
  [['Sales', 'مبيعات', 'b'], ['Delivery', 'تسليم', 'g'], ['Team', 'الفريق', 'a']],
];
const STEP_T = [['Message', 'رسالة'], ['Context', 'السياق'], ['Action', 'الإجراء'], ['Tracking', 'المتابعة']];
const MORE: [string, string][] = [['Team inbox & notes', 'إنبوكس فريق وملاحظات'], ['Template status', 'حالة التمبليتات'], ['Opt-in & quiet hours', 'موافقات وساعات هدوء'], ['Activity log', 'سجل النشاط'], ['Export anywhere', 'تصدير في كل مكان'], ['Date presets & ranges', 'تواريخ جاهزة ومدى مخصص'], ['Quick search (Ctrl+K)', 'بحث سريع (Ctrl+K)'], ['Delivery tracking', 'تتبع الشحنات']];
const REVIEWS: [string, string, string, string][] = [
  ['Sara Mahmoud', 'Instead of orders getting lost between WhatsApp and Shopify, everything is clear and we can see exactly who needs a reply.', 'سارة محمود', 'بدل ما الأوردرات تضيع بين واتساب وShopify، كل حاجة واضحة وعارفين مين محتاج رد.'],
  ['Ahmed Samy', 'Having the chat and the order in one place is the biggest relief. Everything is easier to follow.', 'أحمد سامي', 'وجود المحادثة والأوردر في مكان واحد أكبر راحة. كل حاجة أسهل في المتابعة.'],
  ['Menna Khaled', 'We used to review every order manually. Now the system shows the status and what follow-up is needed.', 'منة خالد', 'كنا بنراجع كل أوردر يدوي. دلوقتي السيستم بيوضح الحالة والمتابعة المطلوبة.'],
  ['Youssef Adel', 'Abandoned carts finally make sense. We know who came back and who needs a message.', 'يوسف عادل', 'السلات المتروكة بقت مفهومة أخيراً. عارفين مين رجع ومين محتاج رسالة.'],
];

function Home({ lang, go }: { lang: Lang; go: (p: string) => void }) {
  const [caseBrand, setCase] = useState('');
  return (
    <>
      <section className="pw-hero">
        <div className="pw-hero-in">
          <div className="pw-hero-txt">
            <Eyebrow>{tr(lang, 'Official WhatsApp Business API', 'واتساب للأعمال API الرسمي')}</Eyebrow>
            <h1>{tr(lang, 'Every customer, order and chat in one calm workspace.', 'كل عميل وأوردر ومحادثة في مساحة عمل واحدة مريحة.')}</h1>
            <p className="pw-lead">{tr(lang, '4Pixels connects your Shopify store to WhatsApp, so your team confirms orders, answers customers and recovers carts from one place.', '4Pixels بيربط متجر Shopify بتاعك بواتساب، عشان فريقك يأكد الأوردرات ويرد على العملاء ويسترجع السلات من مكان واحد.')}</p>
            <div className="btn-row"><button className="btn btn-primary btn-lg" onClick={() => go('login')}>{tr(lang, 'Start free trial', 'ابدأ التجربة المجانية')}</button><button className="btn btn-ghost btn-lg" onClick={() => go('login')}>{tr(lang, 'See the live demo', 'شوف الديمو المباشر')}</button></div>
            <div className="pw-trust"><span>{tr(lang, 'Free trial', 'تجربة مجانية')}</span><span>Shopify + WhatsApp</span><span>{tr(lang, 'Arabic & English', 'عربي وإنجليزي')}</span></div>
          </div>
          <div className="pw-mockwrap"><AppMock lang={lang} /><div className="pw-float f1"><span className="pw-fdot" /><div><b>{tr(lang, 'New order #1042', 'أوردر جديد #1042')}</b><small>{tr(lang, 'Confirmed on WhatsApp', 'اتأكد على واتساب')}</small></div></div><div className="pw-float f2"><span className="pw-fdot b" /><div><b>{tr(lang, 'Cart recovered', 'سلة اتسترجعت')}</b><small>{tr(lang, 'Sample data', 'بيانات تجريبية')}</small></div></div></div>
        </div>
      </section>
      <section className="pw-logos"><p>{tr(lang, 'Stores & websites built by the 4Pixels team', 'متاجر ومواقع من تنفيذ فريق 4Pixels')}</p><div>{BRANDS.map(n => <button key={n} className="pw-brand" onClick={() => setCase(n)}>{n}</button>)}</div></section>
      {caseBrand && <BrandCase lang={lang} name={caseBrand} close={() => setCase('')} />}
      <section className="pw-sec">
        <div className="pw-sec-head pw-compact"><Eyebrow>{tr(lang, 'Connections', 'الربط')}</Eyebrow><h2>{tr(lang, 'Your tools stay connected.', 'أدواتك متصلة ببعض.')}</h2><p>{tr(lang, 'Order, customer and next step, visible to the whole team.', 'الأوردر والعميل والخطوة الجاية ظاهرين للفريق كله.')}</p></div>
        <div className="pw-grid4">{[['shopify', 'Shopify', 'Orders and customers in sync.', 'الأوردرات والعملاء متزامنة.'], ['orders', 'Easy Order', 'Create orders inside the chat.', 'اعمل أوردر من جوه الشات.'], ['templates', 'Marketing', 'Campaigns and offers.', 'حملات وعروض.'], ['sms', 'SMS', 'Order updates and SMS campaigns.', 'تحديثات الأوردرات وحملات SMS.']].map(([ic, t, d, ard]) => <div className="pw-card" key={t}><span className="pw-ic"><I n={ic} size={20} /></span><h3>{t}</h3><p>{tr(lang, d, ard)}</p></div>)}</div>
      </section>
      <section className="pw-sec pw-alt">
        <div className="pw-sec-head"><Eyebrow>{tr(lang, 'Features', 'المميزات')}</Eyebrow><h2>{tr(lang, 'Practical tools for the work your team already does.', 'أدوات عملية للشغل اللي فريقك بيعمله فعلاً.')}</h2></div>
        <div className="pw-grid3 pw-feat">{FEATURES.map(([t, d, ic, art, ard], i) => <div className={'pw-card pw-fc t' + i} key={t}><span className="pw-ic"><I n={ic} size={20} /></span><h3>{tr(lang, t, art)}</h3><p>{tr(lang, d, ard)}</p><div className="pw-fv">{FEAT_VIS[i].map(([e, a, k]) => <span key={e} className={'pw-chip ' + k}>{tr(lang, e, a)}</span>)}</div></div>)}</div>
      </section>
      <section className="pw-sec">
        <div className="pw-sec-head"><Eyebrow>{tr(lang, 'How it works', 'إزاي بيشتغل')}</Eyebrow><h2>{tr(lang, 'Clear from first message to result.', 'واضح من أول رسالة لحد النتيجة.')}</h2></div>
        <div className="pw-flow">{[['A customer places an order or sends a message.', 'عميل يطلب أوردر أو يبعتلك رسالة.', 'orders'], ['4Pixels gathers the customer, order and channel context.', '4Pixels يجمع بيانات العميل والأوردر والقناة.', 'inbox'], ['The right automation or team action starts immediately.', 'الأتمتة أو إجراء الفريق المناسب يبدأ فوراً.', 'auto'], ['Everything is tracked in one clear operating view.', 'وكل حاجة تتتابع في شاشة تشغيل واحدة واضحة.', 'profit']].map(([e, a, ic], i) => <div className="pw-fstep" key={e}><div className="pw-fnode"><I n={ic} size={22} /><em>{i + 1}</em></div><div className="pw-fbody"><h4>{tr(lang, STEP_T[i][0], STEP_T[i][1])}</h4><p>{tr(lang, e, a)}</p><div className="pw-fmini">{i === 0 && <span className="pw-mb">{tr(lang, 'Where is my order?', 'فين الأوردر؟')}</span>}{i === 1 && <><span className="pw-chip b">{tr(lang, 'Customer', 'عميل')}</span><span className="pw-chip g">{tr(lang, 'Order', 'أوردر')}</span><span className="pw-chip a">WhatsApp</span></>}{i === 2 && <><span className="pw-chip g">{tr(lang, 'Confirm', 'تأكيد')}</span><span className="pw-chip b">{tr(lang, 'Assign', 'تعيين')}</span></>}{i === 3 && <span className="pw-chip g">{tr(lang, 'Delivered', 'اتسلّم')}</span>}</div></div></div>)}</div>
      </section>
      <section className="pw-sec pw-alt">
        <div className="pw-sec-head"><Eyebrow>{tr(lang, 'Reviews', 'الآراء')}</Eyebrow><h2>{tr(lang, 'What store teams say', 'فرق المتاجر بتقول إيه')}</h2><p>{tr(lang, 'Sample reviews from demo stores, shown for illustration.', 'آراء تجريبية من متاجر وهمية للعرض فقط.')}</p></div>
        <div className="pw-marq"><div className="pw-marq-track">{[...REVIEWS, ...REVIEWS].map(([n, t, arn, art], i) => <div className="pw-card pw-rev" key={i} aria-hidden={i >= REVIEWS.length}><div className="pw-stars">★★★★★</div><p>“{tr(lang, t, art)}”</p><div className="pw-by"><span className="pw-av">{n[0]}</span><div><b>{tr(lang, n, arn)}</b><small>{tr(lang, 'Demo store', 'متجر تجريبي')}</small></div></div></div>)}</div></div>
        <SampleToasts lang={lang} />
      </section>
      <CTA lang={lang} go={go} />
    </>
  );
}

const TOASTS: [string, string][] = [
  ['Sample: a demo store just started a free trial', 'مثال: متجر تجريبي بدأ تجربة مجانية'],
  ['Sample: "Everything is in one place now."', 'مثال: "كل حاجة بقت في مكان واحد."'],
  ['Sample: a demo store connected WhatsApp', 'مثال: متجر تجريبي ربط واتساب'],
  ['Sample: "We see who needs a reply."', 'مثال: "بنشوف مين محتاج رد."'],
];
function SampleToasts({ lang }: { lang: Lang }) {
  const [i, setI] = useState(-1);
  useEffect(() => {
    let k = 0; let hide: any;
    const show = () => { setI(k % TOASTS.length); k++; hide = setTimeout(() => setI(-1), 4500); };
    const first = setTimeout(show, 5000);
    const iv = setInterval(show, 11000);
    return () => { clearTimeout(first); clearTimeout(hide); clearInterval(iv); };
  }, []);
  if (i < 0) return null;
  return <div className="pw-toast" role="status"><span className="pw-toast-dot" />{tr(lang, TOASTS[i][0], TOASTS[i][1])}</div>;
}

const BRANDS = ['TETIANO', 'MOON', 'ERWANA', 'N.S HOME', 'THARAA', 'LAMSA'];
function BrandCase({ lang, name, close }: { lang: Lang; name: string; close: () => void }) {
  const msgs: [boolean, string, string][] = [
    [false, 'Hi, where is my order?', 'أهلاً، فين الأوردر بتاعي؟'],
    [true, 'Hello! Your order is on its way and arrives tomorrow.', 'أهلاً! الأوردر في الطريق وهيوصل بكرة.'],
    [false, 'Great, thank you!', 'تمام، شكراً!'],
  ];
  const res: [string, string, string][] = [['XX%', 'Faster replies', 'ردود أسرع'], ['XX', 'Orders confirmed on WhatsApp', 'أوردرات اتأكدت على واتساب'], ['XX%', 'Recovered carts', 'سلات مسترجعة']];
  return (
    <div className="pw-modal-bg" onClick={close}>
      <div className="pw-modal" onClick={e => e.stopPropagation()} role="dialog">
        <button className="pw-modal-x" onClick={close} aria-label="Close">×</button>
        <div className="pw-modal-head"><span className="pw-brand pw-brand-lg">{name}</span><span className="pw-sample-tag">{tr(lang, 'Sample, to be replaced with the real case', 'عينة، هتتبدل بالحالة الحقيقية')}</span></div>
        <h3>{tr(lang, 'Sample chat', 'شات تجريبي')}</h3>
        <div className="pw-mchat">{msgs.map(([me, e, a], i) => <div key={i} className={'pw-bub ' + (me ? 'me' : '')}>{tr(lang, e, a)}</div>)}</div>
        <h3>{tr(lang, 'Result', 'النتيجة')}</h3>
        <div className="pw-mres">{res.map(([n, e, a]) => <div key={e}><b>{n}</b><small>{tr(lang, e, a)}</small></div>)}</div>
        <p className="pw-modal-note">{tr(lang, 'Placeholder numbers (XX) will be replaced with the real results.', 'الأرقام (XX) مكان مؤقت وهتتبدل بالنتائج الحقيقية.')}</p>
      </div>
    </div>
  );
}

function CTA(_p: { lang: Lang; go: (p: string) => void }) {
  return null;
}

function PageHero({ lang, eye, h1, arH1, lead, arLead }: { lang: Lang; eye: string; h1: string; arH1: string; lead?: string; arLead?: string }) {
  return <section className="pw-pagehero"><Eyebrow>{eye}</Eyebrow><h1>{tr(lang, h1, arH1)}</h1>{lead && <p className="pw-lead">{tr(lang, lead, arLead)}</p>}</section>;
}

function About({ lang, go }: { lang: Lang; go: (p: string) => void }) {
  const values: [string, string, string, string, string][] = [
    ['One workspace', 'Everything your team needs lives on one screen, not in scattered tools.', 'overview', 'مساحة واحدة', 'كل اللي فريقك محتاجه في شاشة واحدة، مش أدوات متفرقة.'],
    ['Human control', 'Automation runs the routine; your team keeps the final say.', 'settings', 'تحكم بشري', 'الأتمتة تشغّل الروتين، وفريقك له الكلمة الأخيرة.'],
    ['Customer context', 'Every action starts from the customer\u2019s full picture.', 'inbox', 'سياق العميل', 'كل إجراء يبدأ من الصورة الكاملة للعميل.'],
    ['Arabic-first', 'Built for Arabic commerce teams, in Arabic and English.', 'chats', 'عربي أولاً', 'متبني لفرق التجارة العربية، بالعربي والإنجليزي.'],
  ];
  const areas: [string, string, string[], string, string, React.ReactNode][] = [
    ['Turn customer messages into controlled sales work.', 'The team sees the customer, the order, the owner and the next action from one clear inbox.', ['Team WhatsApp inbox', 'Order confirmation', 'Abandoned cart recovery'], 'حوّل رسائل العملاء لشغل مبيعات منظم.', 'الفريق يشوف العميل والأوردر والمسؤول والخطوة الجاية من إنبوكس واضح.', <ShotInbox lang={lang} />],
    ['Run orders without chasing.', 'Every order carries its status, shipping and return details.', ['Order tracking', 'Returns control', 'Delivery checks'], 'شغّل الأوردرات من غير مطاردة.', 'كل أوردر معاه حالته وتفاصيل الشحن والمرتجع.', <ShotOrders lang={lang} />],
    ['See the whole picture.', 'Sales, confirmation and team activity in one operating view.', ['Dashboard', 'Net profit', 'Shopify sales'], 'شوف الصورة كاملة.', 'المبيعات والتأكيد ونشاط الفريق في شاشة تشغيل واحدة.', <ShotStats lang={lang} />],
  ];
  const way: [string, string, string, string][] = [
    ['Listen', 'We start from how your team works today.', 'نسمع', 'بنبدأ من طريقة شغل فريقك النهارده.'],
    ['Connect', 'Shopify and WhatsApp are linked to one workspace.', 'نربط', 'Shopify وواتساب بيتربطوا بمساحة واحدة.'],
    ['Simplify', 'Routine steps are automated, the rest stays in your hands.', 'نبسّط', 'الخطوات الروتينية بتتأتمت والباقي في إيدك.'],
    ['Improve', 'We refine with your feedback, one change at a time.', 'نحسّن', 'بنطوّر بملاحظاتك، تغيير ورا تغيير.'],
  ];
  return (<>
    <section className="ab-hero"><div className="ab-hero-in">
      <div><Eyebrow>{tr(lang, 'About us', 'من نحن')}</Eyebrow>
        <h1>{tr(lang, 'We make running an online store feel calm.', 'بنخلّي تشغيل المتجر الأونلاين مريح.')}</h1>
        <p className="pw-lead">{tr(lang, '4Pixels brings conversations, orders, customers and analytics into one clear workspace, so your team spends time on customers instead of chasing tools.', '4Pixels بيجمع المحادثات والأوردرات والعملاء والتحليلات في مساحة واضحة، ففريقك يشتغل على العملاء بدل ما يجري ورا الأدوات.')}</p>
        <div className="btn-row"><button className="btn btn-primary btn-lg" onClick={() => go('contact')}>{tr(lang, 'Talk to us', 'كلمنا')}</button><button className="btn btn-ghost btn-lg" onClick={() => go('features')}>{tr(lang, 'See the features', 'شوف المميزات')}</button></div></div>
      <div className="ab-orbit"><div className="ab-core">4P</div>{[['Shopify', 'a'], ['WhatsApp', 'b'], ['Orders', 'c'], ['Customers', 'd']].map(([n, k]) => <span key={k} className={`ab-node ${k}`}>{tr(lang, n, ({ Shopify: 'Shopify', WhatsApp: 'واتساب', Orders: 'الأوردرات', Customers: 'العملاء' } as Record<string, string>)[n])}</span>)}<i className="ab-ring r1" /><i className="ab-ring r2" /></div>
    </div></section>
    <section className="ab-statement"><p>{tr(lang, '\u201CA store runs best when the whole operation is visible to the whole team.\u201D', '\u201Cالمتجر بيشتغل أحسن لما العملية كلها تكون قدام الفريق كله.\u201D')}</p><small>{tr(lang, 'How we think about the product', 'إزاي بنفكر في المنتج')}</small></section>
    <section className="pw-sec"><div className="pw-sec-head"><Eyebrow>{tr(lang, 'What we believe', 'بنؤمن بإيه')}</Eyebrow><h2>{tr(lang, 'Four principles behind every screen.', 'أربع مبادئ ورا كل شاشة.')}</h2></div>
      <div className="pw-grid4">{values.map(([t, d, ic, art, ard]) => <div className="pw-card" key={t}><span className="pw-ic"><I n={ic} size={20} /></span><h3>{tr(lang, t, art)}</h3><p>{tr(lang, d, ard)}</p></div>)}</div></section>
    <section className="pw-sec pw-alt"><div className="pw-sec-head"><Eyebrow>{tr(lang, 'What we build', 'بنبني إيه')}</Eyebrow><h2>{tr(lang, 'Three areas that run the store.', 'ثلاث مناطق بتشغّل المتجر.')}</h2><p>{tr(lang, 'Illustrative screens with sample data.', 'شاشات توضيحية ببيانات تجريبية.')}</p></div>
      <div className="pw-show">{areas.map(([t, d, l, art, ard, shot], i) => <div className={`pw-show-row${i % 2 ? ' rev' : ''}`} key={t}><div className="pw-show-txt"><span className="pw-num">0{i + 1}</span><h3>{tr(lang, t, art)}</h3><p>{tr(lang, d, ard)}</p><div className="chip-row">{l.map(x => <span className="chip blue" key={x}>{x}</span>)}</div></div><div className="pw-show-shot">{shot}</div></div>)}</div></section>
    <section className="pw-sec"><div className="pw-sec-head"><Eyebrow>{tr(lang, 'How we work', 'إزاي بنشتغل')}</Eyebrow><h2>{tr(lang, 'A simple way of working with you.', 'طريقة شغل بسيطة معاك.')}</h2></div>
      <div className="ab-way">{way.map(([t, d, art, ard], i) => <div key={t}><span className="ab-wn">{i + 1}</span><h3>{tr(lang, t, art)}</h3><p>{tr(lang, d, ard)}</p></div>)}</div></section>
    <section className="ab-close"><div><h2>{tr(lang, 'Want to see it with your own store in mind?', 'عاوز تشوفه على متجرك إنت؟')}</h2><p>{tr(lang, 'Tell us how your team works and we will show you around.', 'قولنا فريقك بيشتغل إزاي وهنوريك المنتج.')}</p></div><div className="btn-row"><button className="btn btn-primary btn-lg" onClick={() => go('contact')}>{tr(lang, 'Contact us', 'تواصل معنا')}</button><button className="btn btn-ghost btn-lg" onClick={() => go('projects')}>{tr(lang, 'See our work', 'شوف شغلنا')}</button></div></section></>);
}

function Features({ lang, go }: { lang: Lang; go: (p: string) => void }) {
  return (<>
    <PageHero lang={lang} eye={tr(lang, 'Features', 'المميزات')} h1="Everything your store operation needs." arH1="كل اللي عمليات متجرك محتاجاه." lead="From the first customer message to delivery, returns and repeat purchases." arLead="من أول رسالة من العميل لحد التسليم والمرتجعات وتكرار الشراء." />
    <section className="pw-sec"><div className="pw-grid3">{FEATURES.map(([t, d, ic, art, ard]) => <div className="pw-card" key={t}><span className="pw-ic"><I n={ic} size={20} /></span><h3>{tr(lang, t, art)}</h3><p>{tr(lang, d, ard)}</p></div>)}</div></section>
    <Showcase lang={lang} />
    <section className="pw-sec pw-alt"><div className="pw-sec-head"><h2>{tr(lang, 'And the details that make daily work easier.', 'والتفاصيل اللي بتسهّل الشغل اليومي.')}</h2></div>
      <div className="pw-grid4 pw-tiles">{MORE.map(([en, ar]) => <div className="pw-tile" key={en}><span className="tick"><I n="check" size={12} /></span>{tr(lang, en, ar)}</div>)}</div></section>
    <CTA lang={lang} go={go} /></>);
}

function Pricing({ lang, go }: { lang: Lang; go: (p: string) => void }) {
  const [per, setPer] = useState<'m' | 'y'>('m');
  const plans = [['Basic', 20, tr(lang, '1,200 orders / month', '1,200 أوردر / شهر')], ['Pro', 26, tr(lang, '2,200 orders / month', '2,200 أوردر / شهر')], ['Premium', 36, tr(lang, 'Unlimited orders', 'أوردرات غير محدودة')]] as const;
  const feats: [string, string][] = [[tr(lang, 'Unlimited customers', 'عملاء غير محدودين'), ''], [tr(lang, 'Unlimited messages', 'رسائل غير محدودة'), ''], [tr(lang, '5 team members', '5 أعضاء فريق'), ''], [tr(lang, 'Every CRM feature included', 'كل مميزات الـ CRM مشمولة'), '']];
  const faq: [string, string, string, string][] = [
    ['How does billing work?', 'You pick a plan inside Shopify and Shopify processes every charge. No transfers, no payment proof.', 'إزاي بيتم الدفع؟', 'بتختار الخطة من جوه Shopify وShopify بتتولى كل المدفوعات. من غير تحويلات أو إثبات دفع.'],
    ['Is there a free trial?', 'Yes. Every plan starts with a free trial with all features included.', 'في تجربة مجانية؟', 'أيوه. كل خطة بتبدأ بتجربة مجانية بكل المميزات.'],
    ['Can I change or cancel anytime?', 'Yes. Manage your plan from your Shopify admin whenever you like.', 'أقدر أغيّر أو ألغي في أي وقت؟', 'أيوه. تدير خطتك من لوحة Shopify في أي وقت.'],
  ];
  return (<>
    <PageHero lang={lang} eye={tr(lang, 'Pricing', 'الأسعار')} h1="Simple plans, billed securely by Shopify." arH1="خطط بسيطة، والدفع بأمان عن طريق Shopify." lead="Shopify App Store merchants choose and approve their plan directly in Shopify. No transfers or payment proof." arLead="تجار Shopify App Store يختاروا ويوافقوا على خطتهم مباشرة من Shopify. من غير تحويلات أو إثبات دفع." />
    <section className="pw-sec pw-plans-sec">
      <div className="seg center">{([['m', 'Monthly', 'شهري'], ['y', 'Yearly', 'سنوي']] as const).map(([k, en, ar]) => <button key={k} className={per === k ? 'on' : ''} onClick={() => setPer(k)}>{tr(lang, en, ar)}</button>)}</div>
      <div className="pw-plans">{plans.map(([n, usd, orders]) => <div className={`pw-plan${n === 'Pro' ? ' cur' : ''}`} key={n}>{n === 'Pro' && <span className="pw-pop">{tr(lang, 'Most popular', 'الأكثر اختياراً')}</span>}<h3>{n}</h3><div className="pw-price">${per === 'm' ? usd : Math.round(usd * 12 * 0.8)}<small>{per === 'm' ? tr(lang, 'USD / month', 'دولار / شهر') : tr(lang, 'USD / year', 'دولار / سنة')}</small></div><p className="pw-bill">{per === 'm' ? tr(lang, 'Billed by Shopify each month', 'الدفع عن طريق Shopify كل شهر') : tr(lang, 'Billed by Shopify yearly, 20% off', 'الدفع عن طريق Shopify سنوياً، خصم 20%')}</p><ul><li>{orders}</li>{feats.map(([f]) => <li key={f}>{f}</li>)}</ul><button className={`btn ${n === 'Pro' ? 'btn-primary' : 'btn-ghost'} btn-block`} onClick={() => go('login')}>{tr(lang, 'Start free trial', 'ابدأ التجربة المجانية')}</button></div>)}</div>
      <div className="pw-faq">{faq.map(([q, a, arq, ara]) => <div className="pw-faq-i" key={q}><h4>{tr(lang, q, arq)}</h4><p>{tr(lang, a, ara)}</p></div>)}</div>
    </section>
    <CTA lang={lang} go={go} /></>);
}

const PROJECTS: [string, string, string, string][] = [
  ['Tetiano', 'A premium Shopify website with a clean, responsive design, smooth shopping experience, product collections, and CRM/ERP-ready structure.', '#0284c7', 'موقع Shopify مميز بتصميم نظيف ومتجاوب وتجربة تسوق سلسة وكولكشنات وهيكل جاهز للـ CRM/ERP.'],
  ['Moon', 'A premium Shopify website with product collections and a smooth, responsive shopping experience.', '#6366f1', 'موقع Shopify مميز بكولكشنات وتجربة تسوق سلسة ومتجاوبة.'],
  ['Erwana', 'A premium Shopify website built for daily e-commerce operations and brand growth.', '#0d9488', 'موقع Shopify مميز متبني للتشغيل اليومي ونمو البراند.'],
  ['N.S Home Organization', 'An Arabic-first store for smart home-organization products with clear category navigation.', '#d97706', 'متجر عربي أولاً لمنتجات تنظيم البيت الذكية بتصفح أقسام واضح.'],
  ['Tharaa Gaming', 'A high-converting gaming store for consoles, games, controllers, and accessories.', '#7c3aed', 'متجر جيمنج عالي التحويل للأجهزة والألعاب والإكسسوارات.'],
  ['Lamsa Home & Textiles', 'An elegant home décor storefront for rugs, mats, curtains, and home-textile collections.', '#db2777', 'واجهة أنيقة لديكور البيت: سجاد ومفارش وستائر وكولكشنات مفروشات.'],
];

function StoreMock({ c, name }: { c: string; name: string }) {
  return (
    <div className="pj-frame">
      <div className="pj-chrome"><span className="pj-dots"><i /><i /><i /></span><span className="pj-url">{name}</span></div>
      <div className="pj-site">
        <div className="pj-nav" style={{ background: c }}><b /><i /><i /><i /></div>
        <div className="pj-hero" style={{ background: `linear-gradient(120deg, ${c}1f, ${c}08)` }}><b style={{ background: c }} /><em /><em className="s" /></div>
        <div className="pj-prods">{[0, 1, 2].map(i => <div className="pj-prod" key={i}><span style={{ background: `${c}1f` }} /><em /><em className="s" style={{ background: c }} /></div>)}</div>
      </div>
    </div>
  );
}

function Projects({ lang, go }: { lang: Lang; go: (p: string) => void }) {
  return (<>
    <PageHero lang={lang} eye={tr(lang, 'Projects', 'المشاريع')} h1="Selected websites, systems and commerce builds." arH1="مواقع وأنظمة ومتاجر مختارة من شغلنا." lead="A clear view of the work, the product type, and the final result." arLead="نظرة واضحة على الشغل ونوع المنتج والنتيجة النهائية." />
    <section className="pw-sec"><div className="pw-grid3 pw-projs">{PROJECTS.map(([t, d, c, ard]) => <div className="pw-proj" key={t}><StoreMock c={c} name={t} /><div className="pw-proj-body"><h3>{t}</h3><span className="chip blue">Shopify</span><p>{tr(lang, d, ard)}</p></div></div>)}</div><div className="pw-casebar"><div><b>{tr(lang, 'Sample case study', 'دراسة حالة تجريبية')}</b><p>{tr(lang, 'See how a store team could work in 4Pixels, with illustrative data.', 'شوف إزاي فريق متجر ممكن يشتغل في 4Pixels، ببيانات توضيحية.')}</p></div><button className="btn btn-primary" onClick={() => go('case')}>{tr(lang, 'Read the case study', 'اقرأ دراسة الحالة')}</button></div></section></>);
}

function Contact({ lang }: { lang: Lang }) {
  const [sent, setSent] = useState(false);
  return (<>
    <PageHero lang={lang} eye={tr(lang, 'Contact', 'تواصل معنا')} h1="Tell us what you need." arH1="قولنا محتاج إيه." lead="Send a short brief and we will continue on WhatsApp with the context already prepared." arLead="ابعت وصف مختصر وهنكمل معاك على واتساب وإحنا فاهمين المطلوب." />
    <section className="pw-sec"><div className="pw-contact">
      <div className="pw-card pw-form"><h3>{sent ? tr(lang, 'Thanks, we got your brief.', 'شكراً، وصلنا طلبك.') : tr(lang, 'Project brief', 'تفاصيل طلبك')}</h3>{sent ? <p>{tr(lang, 'We will message you on WhatsApp shortly.', 'هنبعتلك على واتساب قريب.')}</p> : <>
        <div className="field"><label>{tr(lang, 'Name', 'الاسم')}</label><input /></div>
        <div className="field"><label>{tr(lang, 'WhatsApp number', 'رقم واتساب')}</label><input /></div>
        <div className="field"><label>{tr(lang, 'What do you need?', 'محتاج إيه؟')}</label><textarea rows={4} className="inp" /></div>
        <button className="btn btn-primary" onClick={() => setSent(true)}>{tr(lang, 'Send brief', 'إرسال')}</button></>}</div>
      <div className="pw-card pw-info">
        <h3>{tr(lang, 'WhatsApp', 'واتساب')}</h3><p className="pw-phone">01066184859</p>
        <a className="btn btn-primary" href="https://wa.me/201066184859" target="_blank" rel="noreferrer">{tr(lang, 'Chat on WhatsApp', 'كلمنا على واتساب')}</a>
        <hr />
        <h3>{tr(lang, 'Response', 'الرد')}</h3><p>{tr(lang, 'We usually reply on WhatsApp the same day.', 'بنرد على واتساب عادة في نفس اليوم.')}</p>
        <h3>{tr(lang, 'Location', 'المكان')}</h3><p>{tr(lang, 'Cairo, Egypt', 'القاهرة، مصر')}</p>
      </div>
    </div></section></>);
}


function ShotInbox({ lang }: { lang: Lang }) {
  const rows: [string, string, string, string][] = [['S', 'Sara M.', tr(lang, 'Is my order confirmed?', 'الأوردر اتأكد؟'), '2m'], ['A', 'Ahmed S.', tr(lang, 'Can I change the size?', 'أقدر أغير المقاس؟'), '6m'], ['M', 'Menna K.', tr(lang, 'Thank you!', 'شكراً!'), '14m']];
  return <div className="sh"><div className="sh-bar"><i /><i /><i /><span>{tr(lang, 'Inbox', 'الإنبوكس')}</span></div><div className="sh-split"><div className="sh-list">{rows.map(([a, n, m, t], i) => <div key={n} className={`sh-row${i === 0 ? ' on' : ''}`}><span className="pw-av sm">{a}</span><div><b><bdi>{n}</bdi></b><small>{m}</small></div><em>{t}</em></div>)}</div><div className="sh-chat"><p className="b in">{tr(lang, 'Is my order confirmed?', 'الأوردر اتأكد؟')}</p><p className="b out">{tr(lang, 'Yes, it ships tomorrow.', 'أيوه، هيتشحن بكرة.')}</p><div className="sh-ord"><b>#1042</b><span className="chip blue">{tr(lang, 'Confirmed', 'مؤكد')}</span></div></div></div></div>;
}
function ShotOrders({ lang }: { lang: Lang }) {
  const rows: [string, string, string][] = [['#1042', tr(lang, 'Confirmed', 'مؤكد'), 'blue'], ['#1041', tr(lang, 'Out for delivery', 'خرج للتوصيل'), 'amber'], ['#1040', tr(lang, 'Delivered', 'تم التسليم'), 'green'], ['#1039', tr(lang, 'Return requested', 'طلب مرتجع'), 'red']];
  return <div className="sh"><div className="sh-bar"><i /><i /><i /><span>{tr(lang, 'Orders', 'الأوردرات')}</span></div><div className="sh-table">{rows.map(([id, st, c]) => <div key={id} className="sh-tr"><b>{id}</b><span className="sh-line" /><span className={`sh-st ${c}`}>{st}</span></div>)}</div></div>;
}
function ShotCart({ lang }: { lang: Lang }) {
  const steps: [string, string][] = [[tr(lang, 'Checkout left open', 'السلة اتساب'), '0h'], [tr(lang, 'Reminder sent on WhatsApp', 'تذكير على واتساب'), '1h'], [tr(lang, 'Customer returned', 'العميل رجع'), '3h'], [tr(lang, 'Order placed', 'الأوردر اتعمل'), '3h']];
  return <div className="sh"><div className="sh-bar"><i /><i /><i /><span>{tr(lang, 'Cart recovery', 'استرجاع السلات')}</span></div><div className="sh-flow">{steps.map(([t, h], i) => <div key={t} className="sh-step"><span className={`sh-dot${i === 3 ? ' ok' : ''}`}>{i === 3 ? '\u2713' : i + 1}</span><b>{t}</b><em>{h}</em></div>)}</div></div>;
}
function ShotStats({ lang }: { lang: Lang }) {
  const bars = [30, 52, 41, 66, 58, 80, 72, 94];
  return <div className="sh"><div className="sh-bar"><i /><i /><i /><span>{tr(lang, 'Analytics', 'التحليلات')}</span></div><div className="sh-kpis">{[[tr(lang, 'Sales', 'المبيعات'), '48.2K'], [tr(lang, 'Confirmed', 'مؤكد'), '91%'], [tr(lang, 'Returns', 'مرتجعات'), '4%']].map(([k, v]) => <div key={k}><b>{v}</b><small>{k}</small></div>)}</div><div className="aw-bars sh-bars">{bars.map((h, i) => <span key={i} style={{ height: h + '%' }} />)}</div></div>;
}
function Showcase({ lang }: { lang: Lang }) {
  const items: [string, string, string, string, string, React.ReactNode][] = [
    ['Team inbox', 'Every WhatsApp conversation next to the customer\u2019s order, so replies never start from zero.', 'inbox', 'إنبوكس الفريق', 'كل محادثة واتساب جنب أوردر العميل، فالرد مبيبدأش من الصفر.', <ShotInbox lang={lang} />],
    ['Order tracking', 'Confirmation, delivery and returns visible in one list with clear statuses.', 'orders', 'تتبع الأوردرات', 'التأكيد والتسليم والمرتجعات في قائمة واحدة بحالات واضحة.', <ShotOrders lang={lang} />],
    ['Cart recovery', 'Timed WhatsApp reminders bring unfinished checkouts back.', 'cart', 'استرجاع السلات', 'تذكيرات واتساب مجدولة بترجّع الطلبات اللي ماكملتش.', <ShotCart lang={lang} />],
    ['Clear analytics', 'Sales, confirmation and returns in one view your team can read at a glance.', 'profit', 'تحليلات واضحة', 'المبيعات والتأكيد والمرتجعات في شاشة واحدة تتقرا بسرعة.', <ShotStats lang={lang} />],
  ];
  return <section className="pw-sec"><div className="pw-sec-head"><Eyebrow>{tr(lang, 'Inside the product', 'جوه المنتج')}</Eyebrow><h2>{tr(lang, 'See each part at work.', 'شوف كل جزء وهو شغال.')}</h2><p>{tr(lang, 'Illustrative screens with sample data.', 'شاشات توضيحية ببيانات تجريبية.')}</p></div>
    <div className="pw-show">{items.map(([t, d, ic, art, ard, shot], i) => <div className={`pw-show-row${i % 2 ? ' rev' : ''}`} key={t}><div className="pw-show-txt"><span className="pw-ic"><I n={ic} size={20} /></span><h3>{tr(lang, t, art)}</h3><p>{tr(lang, d, ard)}</p></div><div className="pw-show-shot">{shot}</div></div>)}</div></section>;
}

function CaseStudy({ lang, go }: { lang: Lang; go: (p: string) => void }) {
  const steps: [string, string, string, string][] = [
    ['Before', 'Orders and chats lived in separate tools, and the team chased statuses by hand.', 'قبل', 'الأوردرات والمحادثات في أدوات منفصلة، والفريق بيطارد الحالات يدوي.'],
    ['Setup', 'Shopify and WhatsApp were connected, and message templates were prepared.', 'الإعداد', 'اتربط Shopify وواتساب واتجهزت قوالب الرسايل.'],
    ['After', 'One inbox shows the customer, the order and the next action.', 'بعد', 'إنبوكس واحد بيوضح العميل والأوردر والخطوة الجاية.'],
  ];
  return (<>
    <PageHero lang={lang} eye={tr(lang, 'Sample case study', 'دراسة حالة تجريبية')} h1="How a fashion store team could run on 4Pixels." arH1="إزاي فريق متجر أزياء ممكن يشتغل على 4Pixels." lead="An illustrative example with sample data, not a real customer result." arLead="مثال توضيحي ببيانات تجريبية، مش نتيجة عميل حقيقي." />
    <section className="pw-sec"><div className="pw-case-meta">{[[tr(lang, 'Store type', 'نوع المتجر'), tr(lang, 'Fashion, Shopify', 'أزياء، Shopify')], [tr(lang, 'Team', 'الفريق'), tr(lang, '4 people', '4 أشخاص')], [tr(lang, 'Channels', 'القنوات'), tr(lang, 'WhatsApp + Shopify', 'واتساب + Shopify')]].map(([k, v]) => <div key={k}><small>{k}</small><b>{v}</b></div>)}</div>
      <div className="pw-case-steps">{steps.map(([t, d, art, ard], i) => <div className="pw-card" key={t}><span className="pw-num">0{i + 1}</span><h3>{tr(lang, t, art)}</h3><p>{tr(lang, d, ard)}</p></div>)}</div></section>
    <section className="pw-sec pw-alt"><div className="pw-sec-head"><h2>{tr(lang, 'What the team sees', 'اللي الفريق بيشوفه')}</h2><p>{tr(lang, 'Sample data for illustration.', 'بيانات تجريبية للتوضيح.')}</p></div><div className="pw-case-shots"><ShotInbox lang={lang} /><ShotCart lang={lang} /></div>
      <div className="pw-case-cta"><button className="btn btn-primary btn-lg" onClick={() => go('login')}>{tr(lang, 'Start free trial', 'ابدأ التجربة المجانية')}</button><button className="btn btn-ghost btn-lg" onClick={() => go('projects')}>{tr(lang, 'Back to projects', 'رجوع للمشاريع')}</button></div></section></>);
}
