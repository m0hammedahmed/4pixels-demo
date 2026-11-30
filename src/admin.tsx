import React, { useState } from 'react';
import { I } from './App';
import type { Lang } from './i18n';

const tr = (lang: Lang, en: string, ar?: string) => (lang === 'ar' && ar ? ar : en);
type P = { lang: Lang; setLang: (l: Lang) => void; go: (p: string) => void; page: string; showToast: (m: string) => void };

const NAV: [string, string, string, string][] = [
  ['admin', 'Dashboard', 'لوحة التحكم', 'overview'], ['admin/users', 'Accounts', 'الحسابات', 'chats'], ['admin/plans', 'Plans & Requests', 'الباقات والطلبات', 'doc'],
  ['admin/growth', 'Growth Operator AI', 'مشغل النمو AI', 'auto'], ['admin/ads-data', 'Ads Data Hub', 'مركز بيانات الإعلانات', 'retention'], ['admin/meta-accounts', 'Meta Accounts', 'حسابات ميتا', 'messenger'],
  ['admin/meta-ads', 'Meta Ads Operator', 'مشغل إعلانات ميتا', 'templates'], ['admin/instagram', 'Instagram Inbox', 'إنبوكس إنستجرام', 'instagram'], ['admin/finance', 'Finance', 'المالية', 'profit'],
  ['admin/affiliates', 'Affiliates', 'الأفيليت', 'loyalty'], ['admin/projects', 'Projects', 'المشاريع', 'shopify'], ['admin/requests', 'Service Requests', 'طلبات الخدمات', 'inbox'],
];

type Acc = { id: string; name: string; email: string; phone: string; biz: string; joined: string; role: 'user' | 'admin'; status: 'active' | 'suspended'; plan: string; cycle: string; cust: number; orders: number; msgs: number; days: number; last: string };
const ACCS0: Acc[] = [
  { id: 'A-1001', name: 'Sara Mahmoud', email: 'sara@demo-store.example', phone: '0100 000 0001', biz: 'Rose Boutique (sample)', joined: '11/02/2026', role: 'user', status: 'active', plan: 'PREMIUM', cycle: 'monthly', cust: 412, orders: 1288, msgs: 9120, days: 24, last: 'Today' },
  { id: 'A-1002', name: 'Ahmed Samy', email: 'ahmed@demo-store.example', phone: '0100 000 0002', biz: 'Urban Gear (sample)', joined: '10/18/2026', role: 'user', status: 'active', plan: 'SCALE', cycle: 'yearly', cust: 1180, orders: 5402, msgs: 30211, days: 41, last: 'Today' },
  { id: 'A-1003', name: 'Menna Khaled', email: 'menna@demo-store.example', phone: '0100 000 0003', biz: 'Home Nest (sample)', joined: '11/10/2026', role: 'user', status: 'active', plan: 'FREE', cycle: 'monthly', cust: 38, orders: 90, msgs: 410, days: 6, last: 'Yesterday' },
  { id: 'A-1004', name: 'Youssef Adel', email: 'youssef@demo-store.example', phone: '0100 000 0004', biz: 'Tech Corner (sample)', joined: '09/30/2026', role: 'user', status: 'suspended', plan: 'PREMIUM', cycle: 'monthly', cust: 220, orders: 640, msgs: 3902, days: 18, last: '12 days ago' },
  { id: 'A-1005', name: 'Nour Hassan', email: 'nour@demo-store.example', phone: '0100 000 0005', biz: 'Soft Textiles (sample)', joined: '11/21/2026', role: 'user', status: 'active', plan: '', cycle: '', cust: 0, orders: 0, msgs: 0, days: 1, last: 'Never' },
  { id: 'A-1006', name: 'Lina Fouad', email: 'lina@demo-store.example', phone: '0100 000 0006', biz: 'Baby Mom (sample)', joined: '08/14/2026', role: 'user', status: 'active', plan: 'ENTERPRISE', cycle: 'yearly', cust: 3020, orders: 14211, msgs: 88120, days: 90, last: 'Today' },
  { id: 'A-0001', name: 'Demo Admin', email: 'admin@demo.example', phone: '0100 000 0000', biz: '4Pixels (sample)', joined: '01/01/2026', role: 'admin', status: 'active', plan: 'ENTERPRISE', cycle: 'yearly', cust: 0, orders: 0, msgs: 0, days: 200, last: 'Today' },
];

function Tile({ k, v, s, c }: { k: string; v: string; s?: string; c: string }) { return <div className={'ad-tile ' + c}><small>{k}</small><b>{v}</b>{s && <em>{s}</em>}</div>; }
function Hero({ eye, h, p, dark, children }: { eye: string; h: string; p?: string; dark?: boolean; children?: React.ReactNode }) {
  return <div className={'ad-hero' + (dark ? ' dark' : '')}><div><span className="ad-eye">{eye}</span><h1>{h}</h1>{p && <p>{p}</p>}</div><div className="ad-hero-r">{children}</div></div>;
}
function Sample({ lang }: { lang: Lang }) { return <span className="ad-sample">{tr(lang, 'Sample data', 'بيانات تجريبية')}</span>; }

export function AdminApp({ lang, setLang, go, page, showToast }: P) {
  const L = (e: string, a?: string) => tr(lang, e, a);
  const [accs, setAccs] = useState<Acc[]>(ACCS0);
  const [q, setQ] = useState(''); const [fs, setFs] = useState(''); const [fr, setFr] = useState(''); const [fp, setFp] = useState('');
  const [open, setOpen] = useState<Acc | null>(null);
  const [menu, setMenu] = useState(false);
  const [ftab, setFtab] = useState('ov');
  const cur = NAV.find(n => n[0] === page) || NAV[0];
  const list = accs.filter(a => (!q || (a.email + a.phone + a.name + a.biz).toLowerCase().includes(q.toLowerCase())) && (!fs || a.status === fs) && (!fr || a.role === fr) && (!fp || (fp === 'none' ? !a.plan : a.plan === fp)));
  const act = (a: Acc, what: string) => {
    if (what === 'suspend') { setAccs(accs.map(x => x.id === a.id ? { ...x, status: x.status === 'active' ? 'suspended' : 'active' } : x)); showToast(L('Demo: status changed', 'تجربة: الحالة اتغيرت')); }
    else if (what === 'delete') showToast(L('Demo only: nothing was deleted', 'تجربة فقط: مفيش حاجة اتمسحت'));
    else if (what === 'plan') { const order = ['', 'FREE', 'PREMIUM', 'SCALE', 'ENTERPRISE']; const n = order[(order.indexOf(a.plan) + 1) % order.length]; setAccs(accs.map(x => x.id === a.id ? { ...x, plan: n, cycle: n ? 'monthly' : '' } : x)); setOpen(o => o && o.id === a.id ? { ...o, plan: n } : o); showToast(L('Demo: plan changed', 'تجربة: الباقة اتغيرت')); }
  };
  const planBadge = (a: Acc) => a.plan ? <><b>{a.plan}</b><small>{a.cycle} | {a.status}</small></> : <b className="ad-noplan">{L('No plan', 'من غير باقة')}</b>;

  const Dash = () => <>
    <Hero eye="4PIXELS ADMIN" h={L('Admin Control Center', 'مركز تحكم الأدمن')} p={L('Accounts, SMS recharges, and requests in one workspace.', 'الحسابات وشحن SMS والطلبات في مكان واحد.')}>
      <div className="ad-mini"><b>8</b><small>{L('New users this month', 'مستخدمين جدد الشهر ده')}</small></div><div className="ad-mini"><b>11</b><small>{L('Today logins', 'دخول النهارده')}</small></div><button className="ad-btn dark" onClick={() => showToast(L('Refreshed', 'اتحدّث'))}>{L('Refresh data', 'تحديث')}</button></Hero>
    <div className="ad-tiles"><Tile c="b" k={L('TOTAL ACCOUNTS', 'إجمالي الحسابات')} v="47" s={L('8 new this month', '8 جدد الشهر ده')} /><Tile c="g" k={L('ACTIVE ACCOUNTS', 'حسابات نشطة')} v="46" s="98%" /><Tile c="p" k={L('TOTAL ORDERS', 'إجمالي الأوردرات')} v="12,480" /><Tile c="t" k={L('TOTAL MESSAGES', 'إجمالي الرسائل')} v="180,200" />
      <Tile c="a" k={L('REQUESTS TO REVIEW', 'طلبات للمراجعة')} v="3" s={L('1 SMS recharge', '1 شحن SMS')} /><Tile c="c" k={L('SMS CREDITS REQUESTED', 'رصيد SMS مطلوب')} v="1,500" s={L('1 pending', '1 معلّق')} /><Tile c="i" k={L('SMS CREDITS APPROVED', 'رصيد SMS معتمد')} v="4,000" s={L('2 approved', '2 معتمد')} /><Tile c="k" k={L('MONTHLY REVENUE', 'الإيراد الشهري')} v="EGP 18,400" s={L('30 active', '30 نشط')} /></div>
    <div className="ad-dark"><span className="ad-eye">SMS CONTROL</span><h2>{L('SMS Accounts', 'حسابات SMS')}</h2><p>{L('All workspaces send through one master SMS provider account. This panel manages internal allocations.', 'كل المتاجر بتبعت من حساب SMS رئيسي واحد. هنا بتدير حصص كل متجر.')}</p>
      <div className="ad-sms">{accs.slice(0, 4).map((a, i) => <div key={a.id}><b>{a.biz}</b><small>Sender: DEMO{i + 1}</small><span>{[1200, 300, 0, 2500][i]} {L('credits', 'رصيد')}</span><button className="ad-btn ghost" onClick={() => showToast(L('Demo: credits added', 'تجربة: اتضاف رصيد'))}>{L('Add credits', 'إضافة رصيد')}</button></div>)}</div></div>
  </>;

  const Users = () => <>
    <Hero eye={L('ACCOUNTS', 'الحسابات')} h={L('Accounts Management', 'إدارة الحسابات')} p={L('Control account status, plans, and activity.', 'تحكم في حالة الحساب والباقة والنشاط.')}><Sample lang={lang} /></Hero>
    <div className="ad-tiles six"><Tile c="b" k={L('SHOWN', 'المعروض')} v={String(list.length)} /><Tile c="n" k={L('TOTAL', 'الإجمالي')} v={String(accs.length)} /><Tile c="g" k={L('ACTIVE', 'نشط')} v={String(accs.filter(a => a.status === 'active').length)} /><Tile c="r" k={L('SUSPENDED', 'موقوف')} v={String(accs.filter(a => a.status === 'suspended').length)} /><Tile c="i" k={L('ADMINS', 'أدمن')} v={String(accs.filter(a => a.role === 'admin').length)} /><Tile c="p" k={L('PAID PLANS', 'باقات مدفوعة')} v={String(accs.filter(a => a.plan && a.plan !== 'FREE').length)} /></div>
    <div className="ad-card ad-filters"><input className="ad-inp" placeholder={L('Search by email, phone, name or business', 'ابحث بالإيميل أو الموبايل أو الاسم')} value={q} onChange={e => setQ(e.target.value)} />
      <select className="ad-inp" value={fs} onChange={e => setFs(e.target.value)}><option value="">{L('All statuses', 'كل الحالات')}</option><option value="active">active</option><option value="suspended">suspended</option></select>
      <select className="ad-inp" value={fr} onChange={e => setFr(e.target.value)}><option value="">{L('All roles', 'كل الأدوار')}</option><option value="admin">admin</option><option value="user">user</option></select>
      <select className="ad-inp" value={fp} onChange={e => setFp(e.target.value)}><option value="">{L('All plans', 'كل الباقات')}</option><option>ENTERPRISE</option><option>FREE</option><option value="none">{L('No plan assigned', 'من غير باقة')}</option><option>PREMIUM</option><option>SCALE</option></select></div>
    <div className="ad-card ad-tablewrap"><table className="ad-table"><thead><tr><th>{L('Owner', 'المالك')}</th><th>{L('Account', 'الحساب')}</th><th>{L('Plan', 'الباقة')}</th><th>{L('Usage', 'الاستخدام')}</th><th>{L('Visits', 'الزيارات')}</th><th>{L('Actions', 'إجراءات')}</th></tr></thead><tbody>
      {list.map(a => <tr key={a.id}><td><b>{a.email}</b><small>{a.phone}</small><small>{a.biz} · {a.id}</small><small>{L('Joined', 'انضم')}: {a.joined}</small></td><td><span className={'ad-badge ' + (a.role === 'admin' ? 'i' : 'b')}>{a.role}</span> <span className={'ad-badge ' + (a.status === 'active' ? 'g' : 'r')}>{a.status}</span></td><td>{planBadge(a)}</td>
        <td><small>{L('Customers', 'عملاء')}: {a.cust}</small><small>{L('Orders', 'أوردرات')}: {a.orders}</small><small>{L('Messages', 'رسائل')}: {a.msgs}</small></td><td><small>{L('Days', 'أيام')}: {a.days}</small><small>{L('Last', 'آخر')}: {a.last}</small></td>
        <td className="ad-acts"><button className="ad-btn" onClick={() => setOpen(a)}>{L('View', 'عرض')}</button><button className="ad-btn" onClick={() => act(a, 'plan')}>{L('Change Plan', 'تغيير الباقة')}</button><button className="ad-btn warn" onClick={() => act(a, 'suspend')}>{a.status === 'active' ? L('Suspend', 'إيقاف') : L('Activate', 'تفعيل')}</button><button className="ad-btn danger" onClick={() => act(a, 'delete')}>{L('Delete', 'حذف')}</button></td></tr>)}
      {!list.length && <tr><td colSpan={6} className="ad-empty">{L('No accounts match.', 'مفيش حسابات مطابقة.')}</td></tr>}</tbody></table></div>
  </>;

  const Plans = () => <>
    <Hero eye="ADMIN BILLING CONTROL" h={L('Plans, subscriptions, and payment review', 'الباقات والاشتراكات ومراجعة الدفع')} p={L('Control the plan catalog, payment instructions and manual transfer approvals.', 'تحكم في الباقات وتعليمات الدفع واعتماد التحويلات.')}><Sample lang={lang} /></Hero>
    <div className="ad-tiles five"><Tile c="a" k={L('PENDING REVIEW', 'قيد المراجعة')} v="2" /><Tile c="g" k={L('APPROVED THIS MONTH', 'معتمد الشهر ده')} v="9" /><Tile c="r" k={L('REJECTED', 'مرفوض')} v="1" /><Tile c="b" k={L('ACTIVE PAID', 'مدفوع نشط')} v="20" /><Tile c="p" k={L('EXPIRING IN 7 DAYS', 'بينتهي خلال 7 أيام')} v="3" /></div>
    <div className="ad-card"><h3>{L('Pending payment requests', 'طلبات دفع معلّقة')}</h3>{[['Rose Boutique (sample)', 'PREMIUM', '1,200', 'Vodafone Cash'], ['Home Nest (sample)', 'SCALE', '2,900', 'InstaPay']].map(r => <div className="ad-row" key={r[0]}><div><b>{r[0]}</b><small>{r[1]} · EGP {r[2]} · {r[3]}</small></div><span className="ad-badge a">{L('Pending', 'معلّق')}</span><button className="ad-btn" onClick={() => showToast(L('Demo: proof opened', 'تجربة: فتح الإثبات'))}>{L('View proof', 'عرض الإثبات')}</button><button className="ad-btn ok" onClick={() => showToast(L('Demo: approved', 'تجربة: اتعتمد'))}>{L('Approve', 'اعتماد')}</button><button className="ad-btn danger" onClick={() => showToast(L('Demo: rejected', 'تجربة: اتّرفض'))}>{L('Reject', 'رفض')}</button></div>)}</div>
    <div className="ad-card"><h3>{L('Plan catalog', 'كتالوج الباقات')}</h3><div className="ad-plans">{[['FREE', 'EGP 0', '1 channel'], ['PREMIUM', 'EGP XXX', L('Placeholder price', 'سعر مؤقت')], ['SCALE', 'EGP XXX', L('Placeholder price', 'سعر مؤقت')], ['ENTERPRISE', L('Custom', 'مخصص'), L('Contact sales', 'تواصل معنا')]].map(p => <div key={p[0]}><b>{p[0]}</b><strong>{p[1]}</strong><small>{p[2]}</small><button className="ad-btn" onClick={() => showToast(L('Demo: edit plan', 'تجربة: تعديل الباقة'))}>{L('Edit', 'تعديل')}</button></div>)}</div></div>
    <div className="ad-dark"><span className="ad-eye">4PIXELS ADS NETWORK POLICY</span><h2>{L('One audience policy for the whole network', 'سياسة جمهور واحدة للشبكة كلها')}</h2><div className="ad-sms">{[['CRM customers', '2,140'], ['Network customers', '1,980'], ['Send-ready audience', '1,610'], ['Active opt-outs', '88']].map(x => <div key={x[0]}><b>{x[1]}</b><small>{x[0]}</small></div>)}</div></div>
  </>;

  const Finance = () => { const tab = ftab, setTab = setFtab; return <>
    <Hero dark eye="4PIXELS FINANCE" h={L('Finance & Accounting', 'المالية والحسابات')} p={L('Record any transaction in seconds.', 'سجّل أي معاملة في ثواني.')}><button className="ad-btn teal" onClick={() => showToast(L('Demo: transaction added', 'تجربة: اتضافت معاملة'))}>+ {L('Add transaction', 'إضافة معاملة')}</button></Hero>
    <div className="ad-card ad-tabs">{[['ov', 'Overview', 'نظرة عامة'], ['tx', 'Transactions', 'المعاملات'], ['cu', 'Customers', 'العملاء'], ['pa', 'Partners & Capital', 'الشركاء ورأس المال']].map(t => <button key={t[0]} className={tab === t[0] ? 'on' : ''} onClick={() => setTab(t[0])}>{L(t[1], t[2])}</button>)}</div>
    {tab === 'ov' && <><div className="ad-tiles six"><Tile c="g" k={L('MONEY IN', 'داخل')} v="EGP 18,400" /><Tile c="b" k={L('NET PROFIT', 'صافي الربح')} v="EGP 11,200" s="61%" /><Tile c="p" k="MRR" v="EGP 18,400" s={L('30 customers', '30 عميل')} /><Tile c="n" k={L('MONEY OUT', 'خارج')} v="EGP 7,200" /><Tile c="a" k={L('OUTSTANDING', 'مستحق')} v="EGP 1,200" /><Tile c="c" k={L('CAPITAL', 'رأس المال')} v="EGP 10,000" /></div>
      <div className="ad-card"><h3>{L('Monthly revenue and cost', 'الإيراد والتكلفة شهرياً')}</h3><div className="ad-bars">{[40, 55, 48, 70, 66, 90].map((h, i) => <div key={i}><i style={{ height: h + '%' }} /><u style={{ height: h / 2.4 + '%' }} /><small>{['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'][i]}</small></div>)}</div></div></>}
    {tab === 'tx' && <div className="ad-card"><h3>{L('Recent transactions', 'آخر المعاملات')}</h3>{[['Nov 28', 'Subscription (sample)', '+1,200'], ['Nov 26', 'Ads spend (sample)', '-900'], ['Nov 24', 'Subscription (sample)', '+2,900'], ['Nov 20', 'Tools (sample)', '-350']].map(r => <div className="ad-row" key={r[0] + r[1]}><b>{r[1]}</b><small>{r[0]}</small><span className={r[2][0] === '+' ? 'ad-pos' : 'ad-neg'}>EGP {r[2]}</span></div>)}</div>}
    {tab === 'cu' && <div className="ad-card"><h3>{L('Paying customers', 'العملاء الدافعين')}</h3>{accs.filter(a => a.plan).slice(0, 5).map(a => <div className="ad-row" key={a.id}><b>{a.biz}</b><small>{a.plan}</small><span className="ad-badge g">{L('Paid', 'مدفوع')}</span></div>)}</div>}
    {tab === 'pa' && <div className="ad-card"><h3>{L('Partner settlements', 'تسويات الشركاء')}</h3>{[['Partner A (sample)', '50%', '5,600'], ['Partner B (sample)', '50%', '5,600']].map(r => <div className="ad-row" key={r[0]}><b>{r[0]}</b><small>{L('Share', 'النسبة')} {r[1]}</small><span>EGP {r[2]}</span><button className="ad-btn" onClick={() => showToast(L('Demo: settled', 'تجربة: اتسوّت'))}>{L('Settle', 'تسوية')}</button></div>)}</div>}
  </>; };

  const Affs = () => <>
    <Hero eye="AFFILIATE CONTROL" h={L('Manage partners, rates, and live status', 'إدارة الشركاء والنسب والحالة')} p={L('Every affiliate has a unique code, tracked signups and earned commission.', 'كل أفيليت له كود وتسجيلات وعمولة متتبعة.')}><Sample lang={lang} /></Hero>
    <div className="ad-grid2">{[['Nour', 'NOUR10', 10, 18, 6, 870], ['Karim', 'KARIM10', 10, 9, 2, 300], ['Hana', 'HANA15', 15, 31, 11, 2150]].map(a => <div className="ad-card" key={a[1] as string}><div className="ad-row"><b>{a[0]} (sample)</b><span className="ad-badge g">active</span></div><small>demo-store.example/register?ref={a[1]}</small>
      <div className="ad-mini3"><div><b>{a[2]}%</b><small>{L('Rate', 'النسبة')}</small></div><div><b>{a[3]}</b><small>{L('Signups', 'تسجيلات')}</small></div><div><b>{a[4]}</b><small>{L('Converted', 'تحولوا')}</small></div><div><b>EGP {a[5]}</b><small>{L('Earned', 'مكسب')}</small></div></div>
      <div className="ad-row"><select className="ad-inp"><option>Active</option><option>Paused</option></select><input className="ad-inp" defaultValue={a[2] as number} /><button className="ad-btn" onClick={() => showToast(L('Demo: saved', 'تجربة: اتحفظ'))}>{L('Save', 'حفظ')}</button></div></div>)}</div>
  </>;

  const Projects = () => <>
    <Hero eye="WEBSITE CONTENT" h={L('Projects', 'المشاريع')} p={L('Manage the public project cards, details pages and website links.', 'إدارة كروت المشاريع وصفحاتها وروابط المواقع.')}><button className="ad-btn" onClick={() => showToast(L('Demo: new project', 'تجربة: مشروع جديد'))}>+ {L('New project', 'مشروع جديد')}</button></Hero>
    <div className="ad-card"><h3>{L('All projects', 'كل المشاريع')}</h3>{['Tetiano', 'Moon', 'Erwana', 'N.S Home', 'Tharaa', 'Lamsa'].map((n, i) => <div className="ad-row" key={n}><span className="ad-thumb">{n[0]}</span><div><b>{n}</b><small>{L('Placeholder description (sample)', 'وصف مؤقت (عينة)')}</small></div><span className="ad-badge g">Visible</span><small>Order {i + 1}</small><button className="ad-btn" onClick={() => showToast(L('Demo: edit', 'تجربة: تعديل'))}>{L('Edit', 'تعديل')}</button><button className="ad-btn" onClick={() => showToast(L('Demo: hidden', 'تجربة: اتخفّى'))}>{L('Hide', 'إخفاء')}</button><button className="ad-btn danger" onClick={() => showToast(L('Demo only: nothing deleted', 'تجربة فقط'))}>{L('Delete', 'حذف')}</button></div>)}</div>
  </>;

  const Reqs = () => <>
    <Hero dark eye="PUBLIC SERVICE INBOX" h={L('Sessions, UGC & Media Buying Requests', 'طلبات الجلسات وUGC وشراء الإعلانات')}><button className="ad-btn" onClick={() => showToast(L('Refreshed', 'اتحدّث'))}>{L('Refresh', 'تحديث')}</button></Hero>
    <div className="ad-tiles four"><Tile c="n" k={L('CURRENT', 'الحالي')} v="3" /><Tile c="a" k={L('PENDING', 'معلّق')} v="2" /><Tile c="g" k={L('APPROVED', 'معتمد')} v="1" /><Tile c="r" k={L('REJECTED', 'مرفوض')} v="0" /></div>
    <div className="ad-card"><h3>{L('Requests', 'الطلبات')} <Sample lang={lang} /></h3>{[['Brand X (sample)', 'UGC video', 'Pending'], ['Brand Y (sample)', 'Media buying', 'Pending'], ['Brand Z (sample)', 'Session', 'Approved']].map(r => <div className="ad-row" key={r[0]}><b>{r[0]}</b><small>{r[1]}</small><span className={'ad-badge ' + (r[2] === 'Approved' ? 'g' : 'a')}>{r[2]}</span><button className="ad-btn ok" onClick={() => showToast(L('Demo: approved', 'تجربة: اتعتمد'))}>{L('Approve', 'اعتماد')}</button><button className="ad-btn danger" onClick={() => showToast(L('Demo: rejected', 'تجربة: اتّرفض'))}>{L('Reject', 'رفض')}</button></div>)}</div>
  </>;

  const Meta = () => <>
    <Hero eye="ADMIN CONNECTION CENTER" h="Meta Accounts" p={L('Paste the Meta System User token once. It is validated and saved securely.', 'الصق توكن Meta مرة واحدة. بيتراجع ويتحفظ بأمان.')}><span className="ad-badge g">Meta Ads connected (demo)</span></Hero>
    <div className="ad-grid2"><div className="ad-card"><h3>Connect Meta Ads</h3><div className="ad-steps">{[['Token', 'Ready'], ['Permissions', 'Validate'], ['Ad Accounts', 'Discover'], ['Activation', 'Connected']].map((s, i) => <div key={s[0]}><i>{i + 1}</i><b>{s[0]}</b><small>{s[1]}</small></div>)}</div><input className="ad-inp" disabled value="••••••••••••sample" /><div className="ad-row"><button className="ad-btn" onClick={() => showToast(L('Demo: validated', 'تجربة: اتراجع'))}>Validate only</button><button className="ad-btn ok" onClick={() => showToast(L('Demo: saved', 'تجربة: اتحفظ'))}>Save default account</button><button className="ad-btn danger" onClick={() => showToast(L('Demo only', 'تجربة فقط'))}>Remove saved token</button></div></div>
      <div className="ad-card"><h3>Connection health</h3>{[['Token', '••••sample'], ['Read access', 'Validate to verify'], ['Write access', 'Validate to verify'], ['Accounts discovered', '1']].map(r => <div className="ad-row" key={r[0]}><small>{r[0]}</small><b>{r[1]}</b></div>)}</div></div>
  </>;
  const Ads = () => <>
    <Hero eye="META ADS OPERATOR" h="Meta Ads Operator" p={L('Review campaigns and spend across connected ad accounts.', 'راجع الحملات والصرف على حسابات الإعلانات.')}><Sample lang={lang} /></Hero>
    <div className="ad-tiles four"><Tile c="b" k="SPEND" v="EGP 4,200" /><Tile c="g" k="PURCHASES" v="96" /><Tile c="p" k="ROAS" v="3.1x" /><Tile c="a" k="CPA" v="EGP 44" /></div>
    <div className="ad-card"><h3>Campaigns</h3>{[['Spring offer (sample)', 'Active', '1,200'], ['Retargeting (sample)', 'Active', '800'], ['Brand video (sample)', 'Paused', '300']].map(r => <div className="ad-row" key={r[0]}><b>{r[0]}</b><span className={'ad-badge ' + (r[1] === 'Active' ? 'g' : 'a')}>{r[1]}</span><small>EGP {r[2]}</small><button className="ad-btn" onClick={() => showToast(L('Demo: toggled', 'تجربة: اتغيّر'))}>{r[1] === 'Active' ? 'Pause' : 'Resume'}</button></div>)}</div>
  </>;
  const Insta = () => <>
    <Hero eye="INSTAGRAM" h="Instagram Inbox" p={L('Direct messages from the connected Instagram account.', 'رسائل إنستجرام المباشرة.')}><Sample lang={lang} /></Hero>
    <div className="ad-card">{[['@demo.shop1', 'Do you ship to Alexandria?', '2m'], ['@demo.shop2', 'Price for the blue set?', '14m'], ['@demo.shop3', 'Thanks!', '1h']].map(r => <div className="ad-row" key={r[0]}><span className="ad-thumb">{r[0][1].toUpperCase()}</span><div><b>{r[0]}</b><small>{r[1]}</small></div><small>{r[2]}</small><button className="ad-btn" onClick={() => showToast(L('Demo: reply sent', 'تجربة: اتبعت رد'))}>{L('Reply', 'رد')}</button></div>)}</div>
  </>;
  const Growth = () => <>
    <Hero eye="GROWTH OPERATOR AI" h="Growth Operator AI" p={L('Suggested next actions based on sample account data.', 'اقتراحات قادمة من بيانات تجريبية.')}><Sample lang={lang} /></Hero>
    <div className="ad-grid2">{[['3 stores have no plan', 'Offer a free trial extension'], ['5 carts unrecovered this week', 'Enable the 1h reminder'], ['2 plans expire in 7 days', 'Send a renewal message']].map(r => <div className="ad-card" key={r[0]}><b>{r[0]}</b><p className="ad-p">{r[1]}</p><button className="ad-btn ok" onClick={() => showToast(L('Demo: action queued', 'تجربة: اتجدول'))}>{L('Run', 'تنفيذ')}</button></div>)}</div>
  </>;
  const AdsData = () => <>
    <Hero eye="ADS DATA HUB" h="4PIXELS Ads Data Hub" p={L('Audience and consent data across the network.', 'بيانات الجمهور والموافقات.')}><Sample lang={lang} /></Hero>
    <div className="ad-tiles four"><Tile c="b" k="CRM CUSTOMERS" v="2,140" /><Tile c="g" k="SEND-READY" v="1,610" /><Tile c="r" k="OPT-OUTS" v="88" /><Tile c="p" k="DEDUPED" v="242" /></div>
    <div className="ad-card"><h3>{L('Audiences', 'الجمهور')}</h3>{['Recent buyers', 'Abandoned carts', 'Inactive 60d'].map((n, i) => <div className="ad-row" key={n}><b>{n} (sample)</b><small>{[420, 260, 610][i]}</small><button className="ad-btn" onClick={() => showToast(L('Demo: exported', 'تجربة: اتصدّر'))}>{L('Export', 'تصدير')}</button></div>)}</div>
  </>;

  const body = page === 'admin/users' ? Users() : page === 'admin/plans' ? Plans() : page === 'admin/finance' ? Finance() : page === 'admin/affiliates' ? Affs() : page === 'admin/projects' ? Projects() : page === 'admin/requests' ? Reqs() : page === 'admin/meta-accounts' ? Meta() : page === 'admin/meta-ads' ? Ads() : page === 'admin/instagram' ? Insta() : page === 'admin/growth' ? Growth() : page === 'admin/ads-data' ? AdsData() : Dash();
  return (
    <div className="ad-root">
      <aside className={'ad-side' + (menu ? ' open' : '')}>
        <div className="ad-brand"><span>4P</span><div><b>4Pixels</b><small>CRM & E-COMMERCE</small></div></div>
        <div className="ad-wsbox"><small>ADMIN WORKSPACE</small><p>{L('Company-wide control for accounts, plans, requests, finance, and projects.', 'تحكم كامل في الحسابات والباقات والطلبات والمالية والمشاريع.')}</p></div>
        <nav>{NAV.map(n => <button key={n[0]} className={n[0] === cur[0] ? 'on' : ''} onClick={() => { go(n[0]); setMenu(false); }}><I n={n[3]} size={18} />{L(n[1], n[2])}</button>)}</nav>
        <div className="ad-me"><small>{L('SIGNED IN AS', 'داخل باسم')}</small><b>admin@demo.example</b><span className="ad-badge i">ADMIN</span><div className="ad-row"><button className="ad-btn" onClick={() => go('home')}>{L('Public site', 'الموقع')}</button><button className="ad-btn danger" onClick={() => go('home')}>{L('Logout', 'خروج')}</button></div></div>
      </aside>
      <main className="ad-main">
        <div className="ad-top"><button className="ad-burger" onClick={() => setMenu(!menu)} aria-label="Menu"><I n="menu" size={20} /></button><div><small>ADMIN WORKSPACE</small><b>{L(cur[1], cur[2])}</b></div><button className="ad-btn" onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}>{lang === 'ar' ? 'English' : 'العربية'}</button></div>
        <div className="ad-body">{body}</div>
      </main>
      {open && <div className="ad-drawer-bg" onClick={() => setOpen(null)}><div className="ad-drawer" onClick={e => e.stopPropagation()}>
        <button className="ad-x" onClick={() => setOpen(null)}>×</button><span className="ad-eye">{L('ACCOUNT DETAILS', 'تفاصيل الحساب')}</span><h2>{open.biz}</h2><small>{open.email} · {open.phone}</small>
        <div className="ad-mini3"><div><b>{open.cust}</b><small>{L('Customers', 'عملاء')}</small></div><div><b>{open.orders}</b><small>{L('Orders', 'أوردرات')}</small></div><div><b>{open.msgs}</b><small>{L('Messages', 'رسائل')}</small></div></div>
        {[[L('Account ID', 'رقم الحساب'), open.id], [L('Role', 'الدور'), open.role], [L('Status', 'الحالة'), open.status], [L('Plan', 'الباقة'), open.plan || L('No plan', 'من غير باقة')], [L('Joined', 'انضم'), open.joined], [L('Last login', 'آخر دخول'), open.last], [L('Active days', 'أيام النشاط'), String(open.days)]].map(r => <div className="ad-row" key={r[0]}><small>{r[0]}</small><b>{r[1]}</b></div>)}
        <textarea className="ad-inp" rows={3} placeholder={L('Internal notes (demo)', 'ملاحظات داخلية (تجربة)')} />
        <div className="ad-row"><button className="ad-btn" onClick={() => act(open, 'plan')}>{L('Change Plan', 'تغيير الباقة')}</button><button className="ad-btn warn" onClick={() => { act(open, 'suspend'); setOpen(null); }}>{open.status === 'active' ? L('Suspend', 'إيقاف') : L('Activate', 'تفعيل')}</button><button className="ad-btn danger" onClick={() => act(open, 'delete')}>{L('Delete', 'حذف')}</button></div>
        <p className="ad-note">{L('Sample data, nothing here is real.', 'بيانات تجريبية، مفيش حاجة حقيقية هنا.')}</p></div></div>}
    </div>
  );
}
