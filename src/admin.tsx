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

type Acc = { id: string; name: string; email: string; phone: string; biz: string; joined: string; role: 'user' | 'admin'; status: 'active' | 'suspended'; plan: string; cycle: string; cust: number; orders: number; msgs: number; days: number; last: string; ref?: string; refd?: boolean; notes?: string };
const ACCS0: Acc[] = [
  { id: 'A-1001', name: 'Sara Mahmoud', email: 'sara@demo-store.example', phone: '0100 000 0001', biz: 'Rose Boutique (sample)', joined: '11/02/2026', role: 'user', status: 'active', plan: 'PREMIUM', cycle: 'monthly', cust: 412, orders: 1288, msgs: 9120, days: 24, last: 'Today', ref: 'NOUR10' },
  { id: 'A-1002', name: 'Ahmed Samy', email: 'ahmed@demo-store.example', phone: '0100 000 0002', biz: 'Urban Gear (sample)', joined: '10/18/2026', role: 'user', status: 'active', plan: 'SCALE', cycle: 'yearly', cust: 1180, orders: 5402, msgs: 30211, days: 41, last: 'Today' },
  { id: 'A-1003', name: 'Menna Khaled', email: 'menna@demo-store.example', phone: '0100 000 0003', biz: 'Home Nest (sample)', joined: '11/10/2026', role: 'user', status: 'active', plan: 'FREE', cycle: 'monthly', cust: 38, orders: 90, msgs: 410, days: 6, last: 'Yesterday', ref: 'KARIM10' },
  { id: 'A-1004', name: 'Youssef Adel', email: 'youssef@demo-store.example', phone: '0100 000 0004', biz: 'Tech Corner (sample)', joined: '09/30/2026', role: 'user', status: 'suspended', plan: 'PREMIUM', cycle: 'monthly', cust: 220, orders: 640, msgs: 3902, days: 18, last: '12 days ago' },
  { id: 'A-1005', name: 'Nour Hassan', email: 'nour@demo-store.example', phone: '0100 000 0005', biz: 'Soft Textiles (sample)', joined: '11/21/2026', role: 'user', status: 'active', plan: '', cycle: '', cust: 0, orders: 0, msgs: 0, days: 1, last: 'Never', ref: 'HANA15' },
  { id: 'A-1006', name: 'Lina Fouad', email: 'lina@demo-store.example', phone: '0100 000 0006', biz: 'Baby Mom (sample)', joined: '08/14/2026', role: 'user', status: 'active', plan: 'ENTERPRISE', cycle: 'yearly', cust: 3020, orders: 14211, msgs: 88120, days: 90, last: 'Today' },
  { id: 'A-0001', name: 'Demo Admin', email: 'admin@demo.example', phone: '0100 000 0000', biz: '4Pixels (sample)', joined: '01/01/2026', role: 'admin', status: 'active', plan: 'ENTERPRISE', cycle: 'yearly', cust: 0, orders: 0, msgs: 0, days: 200, last: 'Today' },
];

function Tile({ k, v, s, c }: { k: string; v: string; s?: string; c: string }) { return <div className={'ad-tile ' + c}><small>{k}</small><b>{v}</b>{s && <em>{s}</em>}</div>; }
function Hero({ eye, h, p, dark, children }: { eye: string; h: string; p?: string; dark?: boolean; children?: React.ReactNode }) {
  return <div className={'ad-hero' + (dark ? ' dark' : '')}><div><span className="ad-eye">{eye}</span><h1>{h}</h1>{p && <p>{p}</p>}</div><div className="ad-hero-r">{children}</div></div>;
}
function Sample({ lang }: { lang: Lang }) { return <span className="ad-sample">{tr(lang, 'Sample data', 'بيانات تجريبية')}</span>; }

type PR = { id: string; accId: string; plan: string; amt: number; method: string; st: 'pending' | 'approved' | 'rejected' };
type SR = { id: string; brand: string; kind: string; st: 'Pending' | 'Approved' | 'Rejected' };
type Tx = { id: string; d: string; label: string; amt: number; k?: 'settle' };
type Aff = { code: string; name: string; rate: number; signups: number; conv: number; earned: number; paid: number; st: 'active' | 'paused' };
type Camp = { id: string; name: string; on: boolean; spend: number; pur: number; rev: number };
type Proj = { id: string; name: string; vis: boolean };
type DM = { id: string; from: string; text: string; time: string; reply?: string };
const PRICE: Record<string, number> = { FREE: 0, PREMIUM: 1200, SCALE: 2900, ENTERPRISE: 6000 };
const PLANS = ['', 'FREE', 'PREMIUM', 'SCALE', 'ENTERPRISE'];
const AR: Record<string,string> = { Token:'التوكن', Permissions:'الصلاحيات', 'Ad Accounts':'حسابات الإعلانات', Activation:'التفعيل', Missing:'ناقص', Ready:'جاهز', Granted:'متاحة', Validate:'تحقق', Found:'لقينا', 'Found 1':'لقينا 1', Discover:'اكتشاف', Connected:'متوصل', Off:'مطفي', 'Read access':'صلاحية القراءة', 'Write access':'صلاحية الكتابة', 'Accounts discovered':'حسابات مكتشفة', 'Validate to verify':'اعمل تحقق' };
const nf = (n: number) => Math.round(n).toLocaleString('en-US');
const INIT = () => ({
  accs: ACCS0.map(a => ({ ...a })),
  prs: [
    { id: 'PR-1', accId: 'A-1001', plan: 'SCALE', amt: 2900, method: 'Vodafone Cash', st: 'pending' },
    { id: 'PR-2', accId: 'A-1005', plan: 'PREMIUM', amt: 1200, method: 'InstaPay', st: 'pending' },
    { id: 'PR-3', accId: 'A-1003', plan: 'PREMIUM', amt: 1200, method: 'InstaPay', st: 'pending' },
  ] as PR[],
  srs: [{ id: 'S-1', brand: 'Brand X (sample)', kind: 'UGC video', st: 'Pending' }, { id: 'S-2', brand: 'Brand Y (sample)', kind: 'Media buying', st: 'Pending' }, { id: 'S-3', brand: 'Brand Z (sample)', kind: 'Session', st: 'Approved' }] as SR[],
  txs: [{ id: 't1', d: 'Nov 28', label: 'Subscription (sample)', amt: 1200 }, { id: 't2', d: 'Nov 26', label: 'Ads spend (sample)', amt: -900 }, { id: 't3', d: 'Nov 24', label: 'Subscription (sample)', amt: 2900 }, { id: 't4', d: 'Nov 20', label: 'Tools (sample)', amt: -350 }, { id: 't5', d: 'Nov 12', label: 'Subscription (sample)', amt: 6000 }, { id: 't6', d: 'Nov 08', label: 'Subscription (sample)', amt: 2400 }] as Tx[],
  affs: [{ code: 'NOUR10', name: 'Nour', rate: 10, signups: 18, conv: 6, earned: 870, paid: 400, st: 'active' }, { code: 'KARIM10', name: 'Karim', rate: 10, signups: 9, conv: 2, earned: 300, paid: 300, st: 'active' }, { code: 'HANA15', name: 'Hana', rate: 15, signups: 31, conv: 11, earned: 2150, paid: 1000, st: 'active' }] as Aff[],
  camps: [{ id: 'c1', name: 'Spring offer (sample)', on: true, spend: 1200, pur: 52, rev: 3900 }, { id: 'c2', name: 'Retargeting (sample)', on: true, spend: 800, pur: 34, rev: 2900 }, { id: 'c3', name: 'Brand video (sample)', on: false, spend: 300, pur: 10, rev: 500 }] as Camp[],
  projs: ['Tetiano', 'Moon', 'Erwana', 'N.S Home', 'Tharaa', 'Lamsa'].map((n, i) => ({ id: 'p' + i, name: n, vis: true })) as Proj[],
  dms: [{ id: 'd1', from: '@demo.shop1', text: 'Do you ship to Alexandria?', time: '2m' }, { id: 'd2', from: '@demo.shop2', text: 'Price for the blue set?', time: '14m' }, { id: 'd3', from: '@demo.shop3', text: 'Thanks!', time: '1h', reply: 'You are welcome!' }] as DM[],
  credits: { 'A-1001': 1200, 'A-1002': 300, 'A-1003': 0, 'A-1004': 2500 } as Record<string, number>,
  smsReq: { accId: 'A-1002', credits: 1500, st: 'pending' as 'pending' | 'approved' | 'rejected' },
  smsApproved: 4000,
  meta: 'unvalidated' as 'off' | 'unvalidated' | 'ok',
  carts: 5, cartsFix: false, renewSent: false,
  exported: [] as string[],
  settled: { A: 0, B: 0 } as Record<string, number>,
  log: [] as { t: string; m: string }[],
});

export function AdminApp({ lang, setLang, go, page, showToast }: P) {
  const L = (e: string, a?: string) => tr(lang, e, a);
  const [S, setS] = useState(INIT);
  const set = (p: Partial<ReturnType<typeof INIT>>) => setS(s => ({ ...s, ...p }));
  const { accs, prs, srs, txs, affs, camps, projs, dms } = S;
  const [q, setQ] = useState(''); const [fs, setFs] = useState(''); const [fr, setFr] = useState(''); const [fp, setFp] = useState('');
  const [openId, setOpenId] = useState<string | null>(null);
  const [menu, setMenu] = useState(false);
  const [ftab, setFtab] = useState('ov');
  const [conf, setConf] = useState<{ m: string; fn: () => void } | null>(null);
  const [proof, setProof] = useState<PR | null>(null);
  const [txForm, setTxForm] = useState(false); const [txL, setTxL] = useState(''); const [txA, setTxA] = useState(''); const [txT, setTxT] = useState('in');
  const [draft, setDraft] = useState<Record<string, { st: string; rate: string }>>({});
  const [editP, setEditP] = useState<string | null>(null); const [editN, setEditN] = useState('');
  const [tok, setTok] = useState(''); const [rep, setRep] = useState<string | null>(null); const [repT, setRepT] = useState('');
  const open = accs.find(a => a.id === openId) || null;
  const cur = NAV.find(n => n[0] === page) || NAV[0];
  const now = () => new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
  const say = (m: string) => showToast(m);
  const logit = (m: string, s?: Partial<ReturnType<typeof INIT>>) => setS(x => ({ ...x, ...s, log: [{ t: now(), m }, ...x.log].slice(0, 30) }));
  const accOf = (id: string) => accs.find(a => a.id === id);
  const upAcc = (id: string, f: (a: Acc) => Acc) => accs.map(a => a.id === id ? f(a) : a);

  // derived numbers shared across pages
  const users = accs.filter(a => a.role === 'user');
  const paidActive = accs.filter(a => a.plan && a.plan !== 'FREE' && a.status === 'active' && a.role === 'user');
  const mrr = paidActive.reduce((s, a) => s + PRICE[a.plan], 0);
  const inn = txs.filter(t => t.amt > 0).reduce((s, t) => s + t.amt, 0);
  const out = -txs.filter(t => t.amt < 0 && t.k !== 'settle').reduce((s, t) => s + t.amt, 0);
  const net = inn - out; const share = Math.round(net / 2);
  const pendPR = prs.filter(p => p.st === 'pending'); const pendSR = srs.filter(s => s.st === 'Pending');
  const outstanding = pendPR.reduce((s, p) => s + p.amt, 0);
  const smsPend = S.smsReq.st === 'pending';
  const toReview = pendPR.length + pendSR.length + (smsPend ? 1 : 0);
  const crm = accs.filter(a => a.status === 'active').reduce((s, a) => s + a.cust, 0) + 1500; const ready = Math.round(crm * 0.75);
  const list = accs.filter(a => (!q || (a.email + a.phone + a.name + a.biz).toLowerCase().includes(q.toLowerCase())) && (!fs || a.status === fs) && (!fr || a.role === fr) && (!fp || (fp === 'none' ? !a.plan : a.plan === fp)));

  const addTx = (label: string, amt: number, k?: 'settle') => ({ txs: [{ id: 't' + Date.now() + Math.random(), d: 'Today', label, amt, k }, ...S.txs] });
  const act = (a: Acc, what: string) => {
    if (what === 'suspend') { const to = a.status === 'active' ? 'suspended' : 'active'; logit(`${a.biz}: ${to}`, { accs: upAcc(a.id, x => ({ ...x, status: to })) }); say(L('Status changed: ' + to, 'الحالة اتغيرت: ' + to)); }
    else if (what === 'plan') { const n = PLANS[(PLANS.indexOf(a.plan) + 1) % PLANS.length]; logit(`${a.biz}: plan ${n || 'none'}`, { accs: upAcc(a.id, x => ({ ...x, plan: n, cycle: n ? 'monthly' : '' })) }); say(L('Plan changed: ' + (n || 'none'), 'الباقة اتغيرت: ' + (n || 'من غير')));  }
    else if (what === 'delete') setConf({ m: L(`Delete ${a.biz} from the demo list? You can restore everything with Reset demo.`, `مسح ${a.biz} من قايمة التجربة؟ تقدر ترجّع كل حاجة بزر إعادة ضبط التجربة.`), fn: () => { logit(`${a.biz}: deleted`, { accs: accs.filter(x => x.id !== a.id), prs: prs.filter(p => p.accId !== a.id) }); setOpenId(null); } });
  };
  const approvePR = (p: PR) => {
    const a = accOf(p.accId); if (!a) return;
    let affs2 = affs; let na = upAcc(a.id, x => ({ ...x, plan: p.plan, cycle: 'monthly', status: 'active', refd: true }));
    let extra = '';
    if (a.ref && !a.refd) { const af = affs.find(f => f.code === a.ref); if (af && af.st === 'active') { const c = Math.round(p.amt * af.rate / 100); affs2 = affs.map(f => f.code === af.code ? { ...f, conv: f.conv + 1, earned: f.earned + c } : f); extra = ` | ${af.name} +EGP ${c}`; } }
    logit(`Approved ${p.plan} for ${a.biz} (EGP ${nf(p.amt)})${extra}`, { prs: prs.map(x => x.id === p.id ? { ...x, st: 'approved' } : x), accs: na, affs: affs2, ...addTx(`Subscription ${p.plan} (sample)`, p.amt) });
    say(L(`Approved. ${a.biz} is now on ${p.plan}.`, `اتعتمد. ${a.biz} بقى على ${p.plan}.`));
  };
  const rejectPR = (p: PR) => { logit(`Rejected payment from ${accOf(p.accId)?.biz}`, { prs: prs.map(x => x.id === p.id ? { ...x, st: 'rejected' } : x) }); say(L('Request rejected', 'الطلب اتّرفض')); };
  const planBadge = (a: Acc) => a.plan ? <><b>{a.plan}</b><small>{a.cycle} | {a.status}</small></> : <b className="ad-noplan">{L('No plan', 'من غير باقة')}</b>;
  const Empty = ({ t }: { t: string }) => <div className="ad-card ad-emptyst"><b>{t}</b></div>;
  const approvedPR = 9 + prs.filter(p => p.st === 'approved').length; const rejectedPR = 1 + prs.filter(p => p.st === 'rejected').length;

  const Dash = () => <>
    <Hero eye="4PIXELS ADMIN" h={L('Admin Control Center', 'مركز تحكم الأدمن')} p={L('Accounts, SMS recharges, and requests in one workspace.', 'الحسابات وشحن SMS والطلبات في مكان واحد.')}>
      <div className="ad-mini"><b>{users.filter(a => a.joined.startsWith('11/')).length}</b><small>{L('New users this month', 'مستخدمين جدد الشهر ده')}</small></div><div className="ad-mini"><b>{accs.filter(a => a.last === 'Today').length}</b><small>{L('Today logins', 'دخول النهارده')}</small></div>
      <button className="ad-btn" onClick={() => setConf({ m: L('Reset all demo data to the starting state?', 'ترجيع كل بيانات التجربة لأول حالة؟'), fn: () => { setS(INIT()); say(L('Demo reset', 'التجربة اتعادت')); } })}>{L('Reset demo', 'إعادة ضبط')}</button></Hero>
    <div className="ad-tiles"><Tile c="b" k={L('TOTAL ACCOUNTS', 'إجمالي الحسابات')} v={String(accs.length)} s={L(`${users.length} users`, `${users.length} مستخدم`)} /><Tile c="g" k={L('ACTIVE ACCOUNTS', 'حسابات نشطة')} v={String(accs.filter(a => a.status === 'active').length)} s={`${Math.round(accs.filter(a => a.status === 'active').length / Math.max(1, accs.length) * 100)}%`} /><Tile c="p" k={L('PAID PLANS', 'باقات مدفوعة')} v={String(paidActive.length)} /><Tile c="r" k={L('SUSPENDED', 'موقوف')} v={String(accs.filter(a => a.status === 'suspended').length)} />
      <Tile c="a" k={L('REQUESTS TO REVIEW', 'طلبات للمراجعة')} v={String(toReview)} s={L(`${pendPR.length} دفع، ${pendSR.length} خدمات`, `${pendPR.length} دفع، ${pendSR.length} خدمات`)} /><Tile c="c" k={L('SMS CREDITS REQUESTED', 'رصيد SMS مطلوب')} v={nf(smsPend ? S.smsReq.credits : 0)} s={L(`${smsPend ? 1 : 0} pending`, `${smsPend ? 1 : 0} معلّق`)} /><Tile c="i" k={L('SMS CREDITS APPROVED', 'رصيد SMS معتمد')} v={nf(S.smsApproved)} /><Tile c="k" k={L('MONTHLY REVENUE', 'الإيراد الشهري')} v={'EGP ' + nf(mrr)} s={L(`${paidActive.length} active`, `${paidActive.length} نشط`)} />
      <Tile c="p" k={L('TOTAL ORDERS', 'إجمالي الأوردرات')} v={nf(accs.reduce((s, a) => s + a.orders, 0))} /><Tile c="t" k={L('TOTAL MESSAGES', 'إجمالي الرسائل')} v={nf(accs.reduce((s, a) => s + a.msgs, 0))} /></div>
    {smsPend && <div className="ad-card"><div className="ad-row"><div><b>{L('SMS recharge request', 'طلب شحن SMS')}</b><small>{accOf(S.smsReq.accId)?.biz} · {nf(S.smsReq.credits)} {L('credits', 'رصيد')}</small></div><button className="ad-btn ok" onClick={() => logit(`SMS recharge approved (+${S.smsReq.credits})`, { smsReq: { ...S.smsReq, st: 'approved' }, smsApproved: S.smsApproved + S.smsReq.credits, credits: { ...S.credits, [S.smsReq.accId]: (S.credits[S.smsReq.accId] || 0) + S.smsReq.credits } })}>{L('Approve', 'اعتماد')}</button><button className="ad-btn danger" onClick={() => logit('SMS recharge rejected', { smsReq: { ...S.smsReq, st: 'rejected' } })}>{L('Reject', 'رفض')}</button></div></div>}
    <div className="ad-dark"><span className="ad-eye">SMS CONTROL</span><h2>{L('SMS Accounts', 'حسابات SMS')}</h2><p>{L('All workspaces send through one master SMS provider account. This panel manages internal allocations.', 'كل المتاجر بتبعت من حساب SMS رئيسي واحد. اللوحة دي بتدير التوزيع الداخلي.')}</p>
      <div className="ad-sms">{accs.filter(a => a.id in S.credits).map((a, i) => <div key={a.id}><b>{a.biz}</b><small>Sender: DEMO{i + 1}</small><span>{nf(S.credits[a.id])} {L('credits', 'رصيد')}</span><button className="ad-btn ghost" onClick={() => logit(`+500 SMS credits to ${a.biz}`, { credits: { ...S.credits, [a.id]: S.credits[a.id] + 500 }, smsApproved: S.smsApproved + 500 })}>{L('Add credits', 'زوّد رصيد')}</button></div>)}</div></div>
    <div className="ad-card"><h3>{L('Recent activity', 'آخر النشاط')}</h3>{S.log.length ? S.log.slice(0, 8).map((l, i) => <div className="ad-row" key={i}><small>{l.t}</small><b>{l.m}</b></div>) : <p className="ad-p">{L('Actions you take in the admin show up here.', 'أي إجراء بتعمله في الأدمن هيظهر هنا.')}</p>}</div>
  </>;

  const Users = () => <>
    <Hero eye={L('ACCOUNTS', 'الحسابات')} h={L('Accounts Management', 'إدارة الحسابات')} p={L('Control account status, plans, and activity.', 'تحكم في حالة الحساب والباقة والنشاط.')}><Sample lang={lang} /></Hero>
    <div className="ad-tiles six"><Tile c="b" k={L('SHOWN', 'المعروض')} v={String(list.length)} /><Tile c="n" k={L('TOTAL', 'الإجمالي')} v={String(accs.length)} /><Tile c="g" k={L('ACTIVE', 'نشط')} v={String(accs.filter(a => a.status === 'active').length)} /><Tile c="r" k={L('SUSPENDED', 'موقوف')} v={String(accs.filter(a => a.status === 'suspended').length)} /><Tile c="i" k={L('ADMINS', 'أدمن')} v={String(accs.filter(a => a.role === 'admin').length)} /><Tile c="p" k={L('PAID PLANS', 'باقات مدفوعة')} v={String(accs.filter(a => a.plan && a.plan !== 'FREE').length)} /></div>
    <div className="ad-card ad-filters"><input className="ad-inp" placeholder={L('Search by email, phone, name or business', 'ابحث بالإيميل أو الموبايل أو الاسم')} value={q} onChange={e => setQ(e.target.value)} />
      <select className="ad-inp" value={fs} onChange={e => setFs(e.target.value)}><option value="">{L('All statuses', 'كل الحالات')}</option><option value="active">active</option><option value="suspended">suspended</option></select>
      <select className="ad-inp" value={fr} onChange={e => setFr(e.target.value)}><option value="">{L('All roles', 'كل الأدوار')}</option><option value="admin">admin</option><option value="user">user</option></select>
      <select className="ad-inp" value={fp} onChange={e => setFp(e.target.value)}><option value="">{L('All plans', 'كل الباقات')}</option><option>ENTERPRISE</option><option>FREE</option><option value="none">{L('No plan assigned', 'من غير باقة')}</option><option>PREMIUM</option><option>SCALE</option></select></div>
    <div className="ad-card ad-tablewrap"><table className="ad-table"><thead><tr><th>{L('Owner', 'المالك')}</th><th>{L('Account', 'الحساب')}</th><th>{L('Plan', 'الباقة')}</th><th>{L('Usage', 'الاستخدام')}</th><th>{L('Visits', 'الزيارات')}</th><th>{L('Actions', 'إجراءات')}</th></tr></thead><tbody>
      {list.map(a => <tr key={a.id}><td><b>{a.email}</b><small><bdi>{a.phone}</bdi></small><small>{a.biz} · {a.id}</small><small>{L('Joined', 'انضم')}: {a.joined}</small></td><td><span className={'ad-badge ' + (a.role === 'admin' ? 'i' : 'b')}>{a.role}</span> <span className={'ad-badge ' + (a.status === 'active' ? 'g' : 'r')}>{a.status}</span></td><td>{planBadge(a)}</td>
        <td><small>{L('Customers', 'عملاء')}: {a.cust}</small><small>{L('Orders', 'أوردرات')}: {a.orders}</small><small>{L('Messages', 'رسائل')}: {a.msgs}</small></td><td><small>{L('Days', 'أيام')}: {a.days}</small><small>{L('Last', 'آخر')}: {a.last}</small></td>
        <td className="ad-acts"><button className="ad-btn" onClick={() => setOpenId(a.id)}>{L('View', 'عرض')}</button><button className="ad-btn" onClick={() => act(a, 'plan')}>{L('Change Plan', 'تغيير الباقة')}</button><button className="ad-btn warn" onClick={() => act(a, 'suspend')}>{a.status === 'active' ? L('Suspend', 'إيقاف') : L('Activate', 'تفعيل')}</button><button className="ad-btn danger" onClick={() => act(a, 'delete')}>{L('Delete', 'حذف')}</button></td></tr>)}
      {!list.length && <tr><td colSpan={6} className="ad-empty">{L('No accounts match.', 'مفيش حسابات مطابقة.')}</td></tr>}</tbody></table></div>
  </>;

  const Plans = () => <>
    <Hero eye="ADMIN BILLING CONTROL" h={L('Plans, subscriptions, and payment review', 'الباقات والاشتراكات ومراجعة الدفع')} p={L('Approving a payment activates the plan, adds the income to Finance and updates the dashboard.', 'اعتماد الدفع بيفعّل الباقة ويسجل الإيراد في المالية ويحدّث الداشبورد.')}><Sample lang={lang} /></Hero>
    <div className="ad-tiles four"><Tile c="a" k={L('PENDING REVIEW', 'قيد المراجعة')} v={String(pendPR.length)} s={'EGP ' + nf(outstanding)} /><Tile c="g" k={L('APPROVED THIS MONTH', 'معتمد الشهر ده')} v={String(approvedPR)} /><Tile c="r" k={L('REJECTED', 'مرفوض')} v={String(rejectedPR)} /><Tile c="b" k={L('ACTIVE PAID', 'مدفوع نشط')} v={String(paidActive.length)} /></div>
    <div className="ad-card"><h3>{L('Payment requests', 'طلبات الدفع')}</h3>{!prs.length && <p className="ad-p">{L('No requests.', 'مفيش طلبات.')}</p>}{prs.map(p => <div className="ad-row" key={p.id}><div><b>{accOf(p.accId)?.biz}</b><small>{p.plan} · EGP {nf(p.amt)} · {p.method}</small></div><span className={'ad-badge ' + (p.st === 'approved' ? 'g' : p.st === 'rejected' ? 'r' : 'a')}>{p.st === 'pending' ? L('Pending', 'معلّق') : p.st === 'approved' ? L('Approved', 'معتمد') : L('Rejected', 'مرفوض')}</span><button className="ad-btn" onClick={() => setProof(p)}>{L('View proof', 'عرض الإثبات')}</button>{p.st === 'pending' && <><button className="ad-btn ok" onClick={() => approvePR(p)}>{L('Approve', 'اعتماد')}</button><button className="ad-btn danger" onClick={() => rejectPR(p)}>{L('Reject', 'رفض')}</button></>}</div>)}</div>
    <div className="ad-card"><h3>{L('Plan catalog', 'كتالوج الباقات')}</h3><div className="ad-plans">{[['FREE', 'EGP 0', '1 channel'], ['PREMIUM', 'EGP XXX', L('Placeholder price', 'سعر مؤقت')], ['SCALE', 'EGP XXX', L('Placeholder price', 'سعر مؤقت')], ['ENTERPRISE', L('Custom', 'مخصص'), L('Contact sales', 'تواصل معنا')]].map(p => <div key={p[0]}><b>{p[0]}</b><strong>{p[1]}</strong><small>{p[2]} · {accs.filter(a => a.plan === p[0]).length} {L('accounts', 'حساب')}</small></div>)}</div></div>
    <div className="ad-dark"><span className="ad-eye">4PIXELS ADS NETWORK POLICY</span><h2>{L('One audience policy for the whole network', 'سياسة جمهور واحدة للشبكة كلها')}</h2><div className="ad-sms">{[[L('CRM customers', 'عملاء CRM'), nf(crm)], [L('Network customers', 'عملاء الشبكة'), '1,980'], [L('Send-ready audience', 'جمهور جاهز للإرسال'), nf(ready)], [L('Active opt-outs', 'إلغاء اشتراك'), '88']].map(x => <div key={x[0]}><b>{x[1]}</b><small>{x[0]}</small></div>)}</div></div>
  </>;

  const addManual = () => { const v = Math.abs(parseFloat(txA)); if (!txL.trim() || !v) { say(L('Enter a label and an amount', 'اكتب الوصف والمبلغ')); return; } logit(`Transaction: ${txL} ${txT === 'in' ? '+' : '-'}${nf(v)}`, addTx(txL.trim() + ' (sample)', txT === 'in' ? v : -v)); setTxL(''); setTxA(''); setTxForm(false); };
  const Finance = () => <>
    <Hero dark eye="4PIXELS FINANCE" h={L('Finance & Accounting', 'المالية والحسابات')} p={L('Every approved payment and payout lands here.', 'كل دفعة معتمدة وكل تسوية بتتسجل هنا.')}><button className="ad-btn teal" onClick={() => setTxForm(!txForm)}>+ {L('Add transaction', 'إضافة معاملة')}</button></Hero>
    {txForm && <div className="ad-card ad-filters"><input className="ad-inp" placeholder={L('Label', 'الوصف')} value={txL} onChange={e => setTxL(e.target.value)} /><input className="ad-inp" inputMode="decimal" placeholder={L('Amount', 'المبلغ')} value={txA} onChange={e => setTxA(e.target.value)} /><select className="ad-inp" value={txT} onChange={e => setTxT(e.target.value)}><option value="in">{L('Money in', 'داخل')}</option><option value="out">{L('Money out', 'خارج')}</option></select><button className="ad-btn ok" onClick={addManual}>{L('Save', 'حفظ')}</button></div>}
    <div className="ad-card ad-tabs">{[['ov', 'Overview', 'نظرة عامة'], ['tx', 'Transactions', 'المعاملات'], ['cu', 'Customers', 'العملاء'], ['pa', 'Partners & Capital', 'الشركاء ورأس المال']].map(t => <button key={t[0]} className={ftab === t[0] ? 'on' : ''} onClick={() => setFtab(t[0])}>{L(t[1], t[2])}</button>)}</div>
    {ftab === 'ov' && <><div className="ad-tiles six"><Tile c="g" k={L('MONEY IN', 'داخل')} v={'EGP ' + nf(inn)} /><Tile c="b" k={L('NET PROFIT', 'صافي الربح')} v={'EGP ' + nf(net)} s={inn ? Math.round(net / inn * 100) + '%' : '0%'} /><Tile c="p" k="MRR" v={'EGP ' + nf(mrr)} s={L(`${paidActive.length} customers`, `${paidActive.length} عميل`)} /><Tile c="n" k={L('MONEY OUT', 'خارج')} v={'EGP ' + nf(out)} /><Tile c="a" k={L('OUTSTANDING', 'مستحق')} v={'EGP ' + nf(outstanding)} s={L(`${pendPR.length} pending`, `${pendPR.length} معلّق`)} /><Tile c="c" k={L('CAPITAL', 'رأس المال')} v="EGP 10,000" /></div>
      <div className="ad-card"><h3>{L('Monthly revenue and cost', 'الإيراد والتكلفة شهرياً')}</h3><div className="ad-bars">{[40, 55, 48, 70, 66].concat([Math.min(100, Math.max(8, inn / 200))]).map((h, i) => <div key={i}><i style={{ height: h + '%' }} /><u style={{ height: (i === 5 ? Math.min(100, out / 100) : h / 2.4) + '%' }} /><small>{['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'][i]}</small></div>)}</div></div></>}
    {ftab === 'tx' && <div className="ad-card"><h3>{L('Recent transactions', 'آخر المعاملات')}</h3>{txs.map(t => <div className="ad-row" key={t.id}><b>{t.label}</b><small>{t.d}</small><span className={t.amt > 0 ? 'ad-pos' : 'ad-neg'}>{t.amt > 0 ? '+' : '-'}EGP {nf(Math.abs(t.amt))}</span><button className="ad-btn danger" onClick={() => logit('Transaction removed: ' + t.label, { txs: txs.filter(x => x.id !== t.id) })}>×</button></div>)}</div>}
    {ftab === 'cu' && <div className="ad-card"><h3>{L('Paying customers', 'العملاء الدافعين')}</h3>{paidActive.length ? paidActive.map(a => <div className="ad-row" key={a.id}><b>{a.biz}</b><small>{a.plan}</small><span>EGP {nf(PRICE[a.plan])}</span><span className="ad-badge g">{L('Paid', 'مدفوع')}</span></div>) : <p className="ad-p">{L('No paying customers.', 'مفيش عملاء دافعين.')}</p>}</div>}
    {ftab === 'pa' && <div className="ad-card"><h3>{L('Partner settlements', 'تسويات الشركاء')}</h3>{[['A', 'Partner A (sample)'], ['B', 'Partner B (sample)']].map(r => { const due = Math.max(0, share - (S.settled[r[0]] || 0)); return <div className="ad-row" key={r[0]}><b>{r[1]}</b><small>{L('Share', 'النسبة')} 50%</small><span>EGP {nf(due)} {L('due', 'مستحق')}</span>{due > 0 ? <button className="ad-btn" onClick={() => logit(`Settled EGP ${nf(due)} with ${r[1]}`, { settled: { ...S.settled, [r[0]]: (S.settled[r[0]] || 0) + due }, ...addTx('Partner settlement (sample)', -due, 'settle') })}>{L('Settle', 'تسوية')}</button> : <span className="ad-badge g">{L('Settled', 'متسوّى')}</span>}</div>; })}</div>}
  </>;

  const aDraft = (f: Aff) => draft[f.code] || { st: f.st, rate: String(f.rate) };
  const Affs = () => <>
    <Hero eye="AFFILIATE CONTROL" h={L('Manage partners, rates, and live status', 'إدارة الشركاء والنسب والحالة')} p={L('A referred account that gets an approved payment earns the affiliate a commission.', 'لما حساب جاي من أفيليت يتعتمد دفعه، العمولة بتتحسب تلقائي.')}><Sample lang={lang} /></Hero>
    <div className="ad-tiles four"><Tile c="b" k={L('SIGNUPS', 'تسجيلات')} v={String(affs.reduce((s, f) => s + f.signups, 0))} /><Tile c="g" k={L('CONVERTED', 'تحولوا')} v={String(affs.reduce((s, f) => s + f.conv, 0))} /><Tile c="p" k={L('EARNED', 'مكسب')} v={'EGP ' + nf(affs.reduce((s, f) => s + f.earned, 0))} /><Tile c="a" k={L('PENDING PAYOUT', 'مستحق الدفع')} v={'EGP ' + nf(affs.reduce((s, f) => s + f.earned - f.paid, 0))} /></div>
    <div className="ad-grid2">{affs.map(a => { const d = aDraft(a); const due = a.earned - a.paid; return <div className="ad-card" key={a.code}><div className="ad-row"><b>{a.name} (sample)</b><span className={'ad-badge ' + (a.st === 'active' ? 'g' : 'a')}>{a.st}</span></div><small>demo-store.example/register?ref={a.code}</small>
      <div className="ad-mini3"><div><b>{a.rate}%</b><small>{L('Rate', 'النسبة')}</small></div><div><b>{a.signups}</b><small>{L('Signups', 'تسجيلات')}</small></div><div><b>{a.conv}</b><small>{L('Converted', 'تحولوا')}</small></div><div><b>EGP {nf(a.earned)}</b><small>{L('Earned', 'مكسب')}</small></div></div>
      <div className="ad-row"><select className="ad-inp" value={d.st} onChange={e => setDraft({ ...draft, [a.code]: { ...d, st: e.target.value } })}><option value="active">Active</option><option value="paused">Paused</option></select><input className="ad-inp" inputMode="numeric" value={d.rate} onChange={e => setDraft({ ...draft, [a.code]: { ...d, rate: e.target.value } })} /><button className="ad-btn" onClick={() => { const r = Math.min(100, Math.max(0, parseFloat(d.rate) || 0)); logit(`Affiliate ${a.name}: ${d.st}, ${r}%`, { affs: affs.map(f => f.code === a.code ? { ...f, st: d.st as 'active' | 'paused', rate: r } : f) }); say(L('Saved', 'اتحفظ')); }}>{L('Save', 'حفظ')}</button></div>
      <div className="ad-row"><small>{L('Pending payout', 'مستحق الدفع')}: EGP {nf(due)}</small>{due > 0 && <button className="ad-btn ok" onClick={() => logit(`Paid ${a.name} EGP ${nf(due)}`, { affs: affs.map(f => f.code === a.code ? { ...f, paid: f.earned } : f), ...addTx(`Affiliate payout ${a.name} (sample)`, -due) })}>{L('Mark paid', 'تم الدفع')}</button>}</div></div>; })}</div>
  </>;

  const Projects = () => <>
    <Hero eye="WEBSITE CONTENT" h={L('Projects', 'المشاريع')} p={L('Manage the public project cards, details pages and website links.', 'إدارة كروت المشاريع وصفحاتها وروابط المواقع.')}><button className="ad-btn" onClick={() => logit('New project added', { projs: [...projs, { id: 'p' + Date.now(), name: 'New project (sample)', vis: true }] })}>+ {L('New project', 'مشروع جديد')}</button></Hero>
    <div className="ad-tiles four"><Tile c="n" k={L('TOTAL', 'الإجمالي')} v={String(projs.length)} /><Tile c="g" k={L('VISIBLE ON SITE', 'ظاهر في الموقع')} v={String(projs.filter(p => p.vis).length)} /><Tile c="a" k={L('HIDDEN', 'مخفي')} v={String(projs.filter(p => !p.vis).length)} /></div>
    <div className="ad-card"><h3>{L('All projects', 'كل المشاريع')}</h3>{projs.map((p, i) => <div className="ad-row" key={p.id}><span className="ad-thumb">{p.name[0]}</span>{editP === p.id ? <input className="ad-inp" value={editN} onChange={e => setEditN(e.target.value)} /> : <div><b>{p.name}</b><small>{L('Placeholder description (sample)', 'وصف مؤقت (عينة)')}</small></div>}<span className={'ad-badge ' + (p.vis ? 'g' : 'a')}>{p.vis ? L('Visible', 'ظاهر') : L('Hidden', 'مخفي')}</span><small>{L('Order', 'الترتيب')} {i + 1}</small>
      {editP === p.id ? <button className="ad-btn ok" onClick={() => { logit(`Project renamed: ${editN}`, { projs: projs.map(x => x.id === p.id ? { ...x, name: editN.trim() || x.name } : x) }); setEditP(null); }}>{L('Save', 'حفظ')}</button> : <button className="ad-btn" onClick={() => { setEditP(p.id); setEditN(p.name); }}>{L('Edit', 'تعديل')}</button>}
      <button className="ad-btn" onClick={() => logit(`${p.name}: ${p.vis ? 'hidden' : 'visible'}`, { projs: projs.map(x => x.id === p.id ? { ...x, vis: !x.vis } : x) })}>{p.vis ? L('Hide', 'إخفاء') : L('Show', 'إظهار')}</button><button className="ad-btn danger" onClick={() => setConf({ m: L(`Delete ${p.name}?`, `مسح ${p.name}؟`), fn: () => logit(`Project deleted: ${p.name}`, { projs: projs.filter(x => x.id !== p.id) }) })}>{L('Delete', 'حذف')}</button></div>)}</div>
  </>;

  const setSR = (s: SR, st: SR['st']) => logit(`${s.brand}: ${st}`, { srs: srs.map(x => x.id === s.id ? { ...x, st } : x) });
  const Reqs = () => <>
    <Hero dark eye="PUBLIC SERVICE INBOX" h={L('Sessions, UGC & Media Buying Requests', 'طلبات الجلسات وUGC وشراء الإعلانات')}><button className="ad-btn" onClick={() => say(L('Refreshed', 'اتحدّث'))}>{L('Refresh', 'تحديث')}</button></Hero>
    <div className="ad-tiles four"><Tile c="n" k={L('CURRENT', 'الحالي')} v={String(srs.length)} /><Tile c="a" k={L('PENDING', 'معلّق')} v={String(pendSR.length)} /><Tile c="g" k={L('APPROVED', 'معتمد')} v={String(srs.filter(s => s.st === 'Approved').length)} /><Tile c="r" k={L('REJECTED', 'مرفوض')} v={String(srs.filter(s => s.st === 'Rejected').length)} /></div>
    <div className="ad-card"><h3>{L('Requests', 'الطلبات')} <Sample lang={lang} /></h3>{srs.map(r => <div className="ad-row" key={r.id}><b>{r.brand}</b><small>{r.kind}</small><span className={'ad-badge ' + (r.st === 'Approved' ? 'g' : r.st === 'Rejected' ? 'r' : 'a')}>{r.st}</span>{r.st !== 'Approved' && <button className="ad-btn ok" onClick={() => setSR(r, 'Approved')}>{L('Approve', 'اعتماد')}</button>}{r.st !== 'Rejected' && <button className="ad-btn danger" onClick={() => setSR(r, 'Rejected')}>{L('Reject', 'رفض')}</button>}</div>)}</div>
  </>;

  const metaOff = S.meta === 'off';
  const ConnectFirst = () => <div className="ad-card ad-emptyst"><b>{L('Meta is not connected', 'ميتا مش متوصلة')}</b><p className="ad-p">{L('Connect a Meta token first.', 'وصّل توكن ميتا الأول.')}</p><button className="ad-btn ok" onClick={() => go('admin/meta-accounts')}>{L('Open Meta Accounts', 'افتح حسابات ميتا')}</button></div>;
  const Meta = () => <>
    <Hero eye="ADMIN CONNECTION CENTER" h={L('Meta Accounts', 'حسابات ميتا')} p={L('Paste the Meta System User token once. It is validated and saved securely.', 'الصق توكن Meta مرة واحدة. بيتراجع ويتحفظ بأمان.')}><span className={'ad-badge ' + (metaOff ? 'a' : 'g')}>{metaOff ? L('Not connected', 'مش متوصل') : L('Meta Ads connected (demo)', 'ميتا متوصلة (تجربة)')}</span></Hero>
    <div className="ad-grid2"><div className="ad-card"><h3>{L('Connect Meta Ads', 'وصّل إعلانات ميتا')}</h3><div className="ad-steps">{[['Token', metaOff ? 'Missing' : 'Ready'], ['Permissions', S.meta === 'ok' ? 'Granted' : 'Validate'], ['Ad Accounts', S.meta === 'ok' ? 'Found 1' : 'Discover'], ['Activation', metaOff ? 'Off' : 'Connected']].map((s, i) => <div key={s[0]}><i>{i + 1}</i><b>{L(s[0], AR[s[0]])}</b><small>{L(s[1], AR[s[1]])}</small></div>)}</div>
      <input className="ad-inp" disabled={!metaOff} placeholder={L('Paste a sample token (any text)', 'الصق توكن تجريبي (أي كلام)')} value={metaOff ? tok : '••••••••••••sample'} onChange={e => setTok(e.target.value)} />
      <div className="ad-row"><button className="ad-btn" onClick={() => { if (metaOff) { say(L('Paste a token first', 'الصق توكن الأول')); return; } logit('Meta token validated', { meta: 'ok' }); say(L('Token validated', 'التوكن اتراجع')); }}>{L('Validate only', 'تحقق فقط')}</button><button className="ad-btn ok" onClick={() => { if (metaOff) { if (!tok.trim()) { say(L('Paste a token first', 'الصق توكن الأول')); return; } logit('Meta token saved', { meta: 'unvalidated' }); setTok(''); } else say(L('Default account saved', 'الحساب الافتراضي اتحفظ')); }}>{L('Save default account', 'حفظ الحساب الافتراضي')}</button><button className="ad-btn danger" onClick={() => { if (!metaOff) setConf({ m: L('Remove the saved token? Meta Ads and Instagram will disconnect.', 'مسح التوكن؟ إعلانات ميتا وإنستجرام هيتفصلوا.'), fn: () => logit('Meta token removed', { meta: 'off' }) }); }}>{L('Remove saved token', 'مسح التوكن')}</button></div></div>
      <div className="ad-card"><h3>{L('Connection health', 'حالة الاتصال')}</h3>{[['Token', metaOff ? '—' : '••••sample'], ['Read access', S.meta === 'ok' ? 'Granted' : metaOff ? '—' : 'Validate to verify'], ['Write access', S.meta === 'ok' ? 'Granted' : metaOff ? '—' : 'Validate to verify'], ['Accounts discovered', S.meta === 'ok' ? '1' : '0']].map(r => <div className="ad-row" key={r[0]}><small>{L(r[0], AR[r[0]])}</small><b>{L(r[1], AR[r[1]])}</b></div>)}</div></div>
  </>;
  const on = camps.filter(c => c.on); const cs = on.reduce((s, c) => s + c.spend, 0); const cp = on.reduce((s, c) => s + c.pur, 0); const cr = on.reduce((s, c) => s + c.rev, 0);
  const Ads = () => <>
    <Hero eye="META ADS OPERATOR" h={L('Meta Ads Operator', 'مشغل إعلانات ميتا')} p={L('Review campaigns and spend across connected ad accounts.', 'راجع الحملات والصرف على حسابات الإعلانات.')}><Sample lang={lang} /></Hero>
    {metaOff ? <ConnectFirst /> : <><div className="ad-tiles four"><Tile c="b" k={L('SPEND (ACTIVE)', 'الصرف (النشط)')} v={'EGP ' + nf(cs)} /><Tile c="g" k={L('PURCHASES', 'مشتريات')} v={String(cp)} /><Tile c="p" k="ROAS" v={cs ? (cr / cs).toFixed(1) + 'x' : '-'} /><Tile c="a" k="CPA" v={cp ? 'EGP ' + nf(cs / cp) : '-'} /></div>
      <div className="ad-card"><h3>{L('Campaigns', 'الحملات')}</h3>{camps.map(c => <div className="ad-row" key={c.id}><b>{c.name}</b><span className={'ad-badge ' + (c.on ? 'g' : 'a')}>{c.on ? L('Active', 'شغال') : L('Paused', 'متوقف')}</span><small>EGP {nf(c.spend)}</small><button className="ad-btn" onClick={() => logit(`${c.name}: ${c.on ? 'paused' : 'resumed'}`, { camps: camps.map(x => x.id === c.id ? { ...x, on: !x.on } : x) })}>{c.on ? L('Pause', 'إيقاف') : L('Resume', 'تشغيل')}</button></div>)}<div className="ad-row"><button className="ad-btn" onClick={() => logit('New campaign created', { camps: [...camps, { id: 'c' + Date.now(), name: 'New campaign (sample)', on: true, spend: 500, pur: 18, rev: 1300 }] })}>+ {L('New campaign', 'حملة جديدة')}</button></div></div></>}
  </>;
  const unread = dms.filter(d => !d.reply).length;
  const Insta = () => <>
    <Hero eye="INSTAGRAM" h={L('Instagram Inbox', 'إنبوكس إنستجرام')} p={L('Direct messages from the connected Instagram account.', 'رسائل إنستجرام المباشرة.')}>{!metaOff && <span className="ad-badge a">{unread} {L('unanswered', 'من غير رد')}</span>}<Sample lang={lang} /></Hero>
    {metaOff ? <ConnectFirst /> : <div className="ad-card">{dms.map(r => <div key={r.id}><div className="ad-row"><span className="ad-thumb">{r.from[1].toUpperCase()}</span><div><b>{r.from}</b><small>{r.text}</small>{r.reply && <small>↳ {r.reply}</small>}</div><small>{r.time}</small>{r.reply ? <span className="ad-badge g">{L('Replied', 'اتردّ')}</span> : <button className="ad-btn" onClick={() => { setRep(r.id); setRepT(''); }}>{L('Reply', 'رد')}</button>}</div>
      {rep === r.id && <div className="ad-row"><input className="ad-inp" autoFocus value={repT} onChange={e => setRepT(e.target.value)} placeholder={L('Write a reply', 'اكتب ردك')} /><button className="ad-btn ok" onClick={() => { if (!repT.trim()) return; logit(`Instagram reply to ${r.from}`, { dms: dms.map(x => x.id === r.id ? { ...x, reply: repT.trim() } : x) }); setRep(null); }}>{L('Send', 'ابعت')}</button></div>}</div>)}</div>}
  </>;
  const noPlan = users.filter(a => !a.plan); const expiring = paidActive.length;
  const Growth = () => <>
    <Hero eye="GROWTH OPERATOR AI" h={L('Growth Operator AI', 'مشغل النمو AI')} p={L('Suggested next actions based on the live sample data.', 'اقتراحات من بيانات التجربة الحالية.')}><Sample lang={lang} /></Hero>
    <div className="ad-grid2">
      <div className="ad-card"><b>{L(`${noPlan.length} stores have no plan`, `${noPlan.length} متاجر من غير باقة`)}</b><p className="ad-p">{L('Start them on the FREE plan.', 'ابدأهم على باقة FREE.')}</p>{noPlan.length ? <button className="ad-btn ok" onClick={() => logit(`FREE plan given to ${noPlan.length} store(s)`, { accs: accs.map(a => a.role === 'user' && !a.plan ? { ...a, plan: 'FREE', cycle: 'monthly' } : a) })}>{L('Run', 'تنفيذ')}</button> : <span className="ad-badge g">{L('Done', 'تم')}</span>}</div>
      <div className="ad-card"><b>{L(`${S.cartsFix ? 0 : S.carts} carts unrecovered this week`, `${S.cartsFix ? 0 : S.carts} سلة متسابة الأسبوع ده`)}</b><p className="ad-p">{L('Enable the 1h reminder.', 'فعّل تذكير بعد ساعة.')}</p>{S.cartsFix ? <span className="ad-badge g">{L('Done', 'تم')}</span> : <button className="ad-btn ok" onClick={() => logit('Cart reminder enabled', { cartsFix: true })}>{L('Run', 'تنفيذ')}</button>}</div>
      <div className="ad-card"><b>{L(`${expiring} paid plans renew soon`, `${expiring} باقات مدفوعة هتتجدد قريب`)}</b><p className="ad-p">{L('Send a renewal message.', 'ابعت رسالة تجديد.')}</p>{S.renewSent ? <span className="ad-badge g">{L('Sent', 'اتبعتت')}</span> : <button className="ad-btn ok" onClick={() => logit(`Renewal message sent to ${expiring} account(s)`, { renewSent: true })}>{L('Run', 'تنفيذ')}</button>}</div></div>
  </>;
  const AdsData = () => <>
    <Hero eye="ADS DATA HUB" h={L('4PIXELS Ads Data Hub', 'مركز بيانات الإعلانات')} p={L('Audience and consent data across the network. Suspended accounts are excluded.', 'بيانات الجمهور والموافقات. الحسابات الموقوفة مستبعدة.')}><Sample lang={lang} /></Hero>
    <div className="ad-tiles four"><Tile c="b" k={L('CRM CUSTOMERS', 'عملاء CRM')} v={nf(crm)} /><Tile c="g" k={L('SEND-READY', 'جاهز للإرسال')} v={nf(ready)} /><Tile c="r" k={L('OPT-OUTS', 'إلغاء اشتراك')} v="88" /><Tile c="p" k={L('DEDUPED', 'مكرر محذوف')} v="242" /></div>
    <div className="ad-card"><h3>{L('Audiences', 'الجمهور')}</h3>{['Recent buyers', 'Abandoned carts', 'Inactive 60d'].map((n, i) => <div className="ad-row" key={n}><b>{L(n, ['مشترين جدد', 'سلات متسابة', 'خاملين 60 يوم'][i])} ({L('sample', 'عينة')})</b><small>{nf([crm * 0.2, S.cartsFix ? 12 : 260, crm * 0.28][i])}</small>{S.exported.includes(n) ? <span className="ad-badge g">{L('Exported', 'اتصدّر')}</span> : <button className="ad-btn" onClick={() => logit(`Audience exported: ${n}`, { exported: [...S.exported, n] })}>{L('Export', 'تصدير')}</button>}</div>)}</div>
  </>;

  const body = page === 'admin/users' ? Users() : page === 'admin/plans' ? Plans() : page === 'admin/finance' ? Finance() : page === 'admin/affiliates' ? Affs() : page === 'admin/projects' ? Projects() : page === 'admin/requests' ? Reqs() : page === 'admin/meta-accounts' ? Meta() : page === 'admin/meta-ads' ? Ads() : page === 'admin/instagram' ? Insta() : page === 'admin/growth' ? Growth() : page === 'admin/ads-data' ? AdsData() : Dash();
  const badge = (k: string) => k === 'admin/plans' ? pendPR.length : k === 'admin/requests' ? pendSR.length : k === 'admin/instagram' ? (metaOff ? 0 : unread) : 0;
  return (
    <div className="ad-root">
      <aside className={'ad-side' + (menu ? ' open' : '')}>
        <div className="ad-brand"><span>4P</span><div><b>4Pixels</b><small>CRM & E-COMMERCE</small></div></div>
        <div className="ad-wsbox"><small>ADMIN WORKSPACE</small><p>{L('Company-wide control for accounts, plans, requests, finance, and projects.', 'تحكم كامل في الحسابات والباقات والطلبات والمالية والمشاريع.')}</p></div>
        <nav>{NAV.map(n => <button key={n[0]} className={n[0] === cur[0] ? 'on' : ''} onClick={() => { go(n[0]); setMenu(false); }}><I n={n[3]} size={18} />{L(n[1], n[2])}{badge(n[0]) > 0 && <em className="ad-cnt">{badge(n[0])}</em>}</button>)}</nav>
        <div className="ad-me"><small>{L('SIGNED IN AS', 'داخل باسم')}</small><b>admin@demo.example</b><span className="ad-badge i">ADMIN</span><div className="ad-row"><button className="ad-btn" onClick={() => go('home')}>{L('Public site', 'الموقع')}</button><button className="ad-btn danger" onClick={() => go('home')}>{L('Logout', 'خروج')}</button></div></div>
      </aside>
      <main className="ad-main">
        <div className="ad-top"><button className="ad-burger" onClick={() => setMenu(!menu)} aria-label="Menu"><I n="menu" size={20} /></button><div><small>ADMIN WORKSPACE</small><b>{L(cur[1], cur[2])}</b></div><button className="ad-btn" onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}>{lang === 'ar' ? 'English' : 'العربية'}</button></div>
        <div className="ad-body">{body}</div>
      </main>
      {open && <div className="ad-drawer-bg" onClick={() => setOpenId(null)}><div className="ad-drawer" onClick={e => e.stopPropagation()}>
        <button className="ad-x" onClick={() => setOpenId(null)}>×</button><span className="ad-eye">{L('ACCOUNT DETAILS', 'تفاصيل الحساب')}</span><h2>{open.biz}</h2><small><bdi>{open.email}</bdi> · <bdi>{open.phone}</bdi></small>
        <div className="ad-mini3"><div><b>{open.cust}</b><small>{L('Customers', 'عملاء')}</small></div><div><b>{open.orders}</b><small>{L('Orders', 'أوردرات')}</small></div><div><b>{open.msgs}</b><small>{L('Messages', 'رسائل')}</small></div></div>
        {[[L('Account ID', 'رقم الحساب'), open.id], [L('Role', 'الدور'), open.role], [L('Status', 'الحالة'), open.status], [L('Plan', 'الباقة'), open.plan || L('No plan', 'من غير باقة')], [L('Referred by', 'جاي من'), open.ref || '-'], [L('Joined', 'انضم'), open.joined], [L('Last login', 'آخر دخول'), open.last], [L('Active days', 'أيام النشاط'), String(open.days)]].map(r => <div className="ad-row" key={r[0]}><small>{r[0]}</small><b>{r[1]}</b></div>)}
        {prs.filter(p => p.accId === open.id).map(p => <div className="ad-row" key={p.id}><small>{L('Payment request', 'طلب دفع')}</small><b>{p.plan} · {p.st}</b></div>)}
        <textarea className="ad-inp" rows={3} placeholder={L('Internal notes (demo)', 'ملاحظات داخلية (تجربة)')} value={open.notes || ''} onChange={e => setS(s => ({ ...s, accs: s.accs.map(a => a.id === open.id ? { ...a, notes: e.target.value } : a) }))} />
        <div className="ad-row"><button className="ad-btn" onClick={() => act(open, 'plan')}>{L('Change Plan', 'تغيير الباقة')}</button><button className="ad-btn warn" onClick={() => act(open, 'suspend')}>{open.status === 'active' ? L('Suspend', 'إيقاف') : L('Activate', 'تفعيل')}</button><button className="ad-btn danger" onClick={() => act(open, 'delete')}>{L('Delete', 'حذف')}</button></div>
        <p className="ad-note">{L('Sample data, nothing here is real.', 'بيانات تجريبية، مفيش حاجة حقيقية هنا.')}</p></div></div>}
      {conf && <div className="ad-modal-bg" onClick={() => setConf(null)}><div className="ad-modal" onClick={e => e.stopPropagation()}><p>{conf.m}</p><div className="ad-row"><button className="ad-btn" onClick={() => setConf(null)}>{L('Cancel', 'إلغاء')}</button><button className="ad-btn danger" onClick={() => { const f = conf.fn; setConf(null); f(); }}>{L('Confirm', 'تأكيد')}</button></div></div></div>}
      {proof && <div className="ad-modal-bg" onClick={() => setProof(null)}><div className="ad-modal" onClick={e => e.stopPropagation()}><span className="ad-eye">{L('PAYMENT PROOF', 'إثبات الدفع')}</span><h3>{accOf(proof.accId)?.biz}</h3><div className="ad-proof">{L('Sample transfer receipt', 'إيصال تحويل تجريبي')}<b>EGP {nf(proof.amt)}</b><small>{proof.method} · {proof.plan}</small></div><div className="ad-row"><button className="ad-btn" onClick={() => setProof(null)}>{L('Close', 'قفل')}</button></div></div></div>}
    </div>
  );
}
