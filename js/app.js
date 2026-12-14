/* DX Forward Jordan 2027 — event app demo (attendee app + organizer panel) */
(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const store = {
  get(k, d) { try { const v = localStorage.getItem('dx27_' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('dx27_' + k, JSON.stringify(v)); } catch (e) {} },
};

/* ---------- state ---------- */
const st = {
  lang: store.get('lang', 'ar'),
  role: null,
  tab: 'home',
  stack: [],
  saved: store.get('saved', ['s2', 's5', 'close']),
  ticket: store.get('ticket', null),
  conns: store.get('conns', ['p2']),
  sent: store.get('sent', []),
  meets: store.get('meets', [{ p: 'p2', t: '11:20' }]),
  chats: store.get('chats', {}),
  votedQ: store.get('votedQ', []),
  pollVote: store.get('pollVote', null),
  rated: store.get('rated', {}),
  qna: QNA.map((q) => ({ ...q })),
  myQs: [],
  netTab: 'sug', netFilter: 'all',
  liveTab: 'qa',
  agendaFilter: 'all', agendaRoom: 'all',
  notifs: NOTIFS.map((n) => ({ ...n })),
  pushed: false,
  // admin
  aview: 'dash',
  regs: REGS.map((r) => ({ ...r })),
  checked: 164,
  regFilter: 'all', regQ: '',
  sentPush: [{ t: { ar: 'مرحباً بكم في الملتقى', en: 'Welcome to the forum' }, a: 'all', n: 287, at: '08:00' }],
  modQs: [
    { id: 'm1', who: { ar: 'رزان الكردي', en: 'Razan Kurdi' }, q: { ar: 'هل ستتوفر الشرائح بعد الجلسة؟', en: 'Will the slides be shared after the session?' }, s: 'new' },
    { id: 'm2', who: { ar: 'أنس الحياري', en: 'Anas Hiyari' }, q: { ar: 'ما الميزانية المناسبة لأول مشروع ذكاء اصطناعي في شركة متوسطة؟', en: 'What budget suits a first AI project in a mid-size company?' }, s: 'new' },
    ...QNA.map((q) => ({ id: q.id, who: q.who, q: q.q, s: 'ok', v: q.v })),
  ],
  pollLive: false, pollRes: POLL.o.map((o) => o.v),
  sessPub: {},
};
const ar = () => st.lang === 'ar';
const L = (o) => (o == null ? '' : typeof o === 'string' ? o : o[st.lang] ?? o.en ?? '');
const save = () => { ['lang', 'saved', 'ticket', 'conns', 'sent', 'meets', 'chats', 'votedQ', 'pollVote', 'rated'].forEach((k) => store.set(k, st[k])); };

/* ---------- i18n ---------- */
const TX = {
  demo: ['نسخة تجريبية', 'Demo'],
  appFor: ['التطبيق الرسمي للملتقى — نسخة تجريبية', 'The official forum app — demo'],
  attendee: ['تطبيق الحضور', 'Attendee app'],
  attendeeS: ['الأجندة، التذكرة، التواصل والأسئلة المباشرة', 'Agenda, ticket, networking & live Q&A'],
  organizer: ['لوحة المنظّم', 'Organizer panel'],
  organizerS: ['التسجيل، تسجيل الدخول بالـ QR، الإشعارات والإحصائيات', 'Registrations, QR check-in, push & stats'],
  sampleNote: ['المتحدثون والرعاة والتوقيتات في هذه النسخة بيانات تجريبية', 'Speakers, sponsors and times in this demo are sample data'],
  home: ['الرئيسية', 'Home'], agenda: ['الأجندة', 'Agenda'], badge: ['تذكرتي', 'My badge'], net: ['التواصل', 'Network'], more: ['المزيد', 'More'],
  hi: ['أهلاً بك في', 'Welcome to'], days: ['يوم', 'Days'], hrs: ['ساعة', 'Hours'], mins: ['دقيقة', 'Min'], secs: ['ثانية', 'Sec'],
  qAgenda: ['الأجندة', 'Agenda'], qLive: ['اسأل وصوّت', 'Q&A & polls'], qMap: ['الخريطة', 'Venue map'], qSpk: ['المتحدثون', 'Speakers'],
  liveNow: ['مباشر الآن', 'LIVE NOW'], dayPrev: ['معاينة يوم الملتقى', 'Event-day preview'], join: ['انضم', 'Join'],
  tenSessions: ['الجلسات العشر', 'The ten sessions'], seeAll: ['عرض الكل', 'See all'], speakers: ['المتحدثون', 'Speakers'], sponsors: ['الرعاة والعارضون', 'Sponsors & exhibitors'],
  session: ['الجلسة', 'Session'], all: ['الكل', 'All'], mine: ['أجندتي', 'My agenda'], room: ['القاعة', 'Room'], time: ['الوقت', 'Time'],
  addAgenda: ['أضف لأجندتي', 'Add to my agenda'], inAgenda: ['في أجندتك', 'In your agenda'], askQ: ['اسأل سؤالاً', 'Ask a question'], rate: ['قيّم الجلسة', 'Rate session'],
  addCal: ['أضف للتقويم', 'Add to calendar'], about: ['عن الجلسة', 'About the session'], sponsoredBy: ['برعاية', 'Sponsored by'],
  savedT: ['أُضيفت لأجندتك وسنذكّرك قبلها بـ 10 دقائق', 'Added to your agenda — we will remind you 10 min before'], removedT: ['أُزيلت من أجندتك', 'Removed from your agenda'],
  getTicket: ['احصل على تذكرتك', 'Get your ticket'], oneTicket: ['تذكرة واحدة. سعر واحد.', 'One ticket. One price.'], ticketInc: ['تشمل جميع الجلسات العشر، الغداء، القهوة، التواصل وتطبيق الملتقى', 'Includes all ten sessions, lunch, coffee, networking and the forum app'],
  regNow: ['سجّل الآن', 'Register now'], step1: ['بياناتك', 'Your details'], step2: ['الدفع', 'Payment'], step3: ['تم', 'Done'],
  fname: ['الاسم الكامل', 'Full name'], email: ['البريد الإلكتروني', 'Email'], phone: ['رقم الهاتف', 'Phone'], org: ['المؤسسة', 'Organization'], jtitle: ['المسمى الوظيفي', 'Job title'], sector: ['القطاع', 'Sector'],
  interests: ['اهتماماتك (لمقترحات التواصل)', 'Your interests (for networking matches)'], next: ['التالي', 'Next'], pay: ['ادفع', 'Pay'],
  card: ['بطاقة Visa / Mastercard', 'Visa / Mastercard card'], apple: ['Apple Pay', 'Apple Pay'], google: ['Google Pay', 'Google Pay'],
  demoPay: ['دفع تجريبي — لن يُخصم أي مبلغ', 'Demo payment — nothing is charged'], ticketPrice: ['سعر التذكرة', 'Ticket price'], total: ['الإجمالي', 'Total'], fees: ['رسوم الخدمة', 'Service fee'],
  paid: ['تم الدفع وإصدار تذكرتك', 'Payment done — your ticket is issued'], paidS: ['أرسلنا التذكرة لبريدك، وهي محفوظة هنا داخل التطبيق ويمكن عرضها بدون إنترنت', 'We emailed your ticket; it is also saved here and works offline'],
  showBadge: ['اعرض تذكرتي', 'Show my badge'], attendeeL: ['مشارك', 'ATTENDEE'], showQR: ['اعرض هذا الرمز عند المدخل', 'Show this code at the entrance'],
  bright: ['ارفع سطوع الشاشة للمسح', 'Turn up brightness to scan'], wallet: ['أضف للمحفظة', 'Add to Wallet'], share: ['مشاركة', 'Share'],
  sug: ['مقترحون لك', 'Suggested'], conns: ['تواصلاتي', 'My contacts'], meets: ['لقاءاتي', 'Meetings'], connect: ['تواصل', 'Connect'], pending: ['بانتظار القبول', 'Pending'], connected: ['متصل', 'Connected'],
  message: ['رسالة', 'Message'], book: ['احجز لقاء', 'Book a meeting'], match: ['توافق', 'match'], scanBadge: ['امسح بطاقة', 'Scan badge'], bookT: ['اختر وقتاً للقاء خلال الاستراحات', 'Pick a time during the breaks'],
  confirm: ['تأكيد', 'Confirm'], booked: ['تم حجز اللقاء وإرسال الدعوة', 'Meeting booked and invite sent'], reqSent: ['تم إرسال طلب التواصل', 'Connection request sent'],
  typeMsg: ['اكتب رسالة…', 'Type a message…'], table: ['طاولة', 'Table'], noMeets: ['لا توجد لقاءات بعد', 'No meetings yet'],
  qa: ['الأسئلة', 'Q&A'], polls: ['التصويت', 'Poll'], rating: ['التقييم', 'Rating'], yourQ: ['اكتب سؤالك للمتحدث…', 'Type your question for the speaker…'], anon: ['أرسل بدون اسم', 'Send anonymously'],
  send: ['إرسال', 'Send'], qSent: ['وصل سؤالك للمشرف وسيظهر بعد الموافقة', 'Your question was sent to the moderator'], votes: ['صوت', 'votes'],
  thanksVote: ['شكراً، تم احتساب صوتك', 'Thanks, your vote counted'], rateQ: ['كيف كانت الجلسة؟', 'How was the session?'], comment: ['ملاحظة (اختياري)', 'Comment (optional)'], thanksRate: ['شكراً لتقييمك', 'Thanks for rating'],
  venue: ['المكان والخريطة', 'Venue & map'], directions: ['الاتجاهات', 'Directions'], floor: ['مخطط الطابق', 'Floor plan'], youHere: ['أنت هنا', 'You are here'], illus: ['مخطط توضيحي', 'Illustrative plan'],
  notifs: ['الإشعارات', 'Notifications'], profile: ['ملفي', 'My profile'], language: ['اللغة', 'Language'], switchOrg: ['لوحة المنظّم', 'Organizer panel'], exit: ['الخروج للبداية', 'Back to start'],
  booth: ['الجناح', 'Booth'], visit: ['زرت الجناح', 'I visited'], reqDemo: ['اطلب عرضاً', 'Request a demo'], reqDone: ['تم إرسال طلبك للراعي', 'Your request was sent to the sponsor'],
  exhib: ['خريطة المعرض', 'Exhibition map'], sessions: ['الجلسات', 'Sessions'], bio: ['نبذة', 'Bio'], follow: ['متابعة', 'Follow'],
  bioTxt: ['خبرة تزيد على 15 عاماً في قيادة مشاريع التحول الرقمي في المنطقة. (نص تجريبي)', '15+ years leading digital transformation projects in the region. (sample text)'],
  sampleSp: ['متحدث تجريبي', 'Sample speaker'], sampleSpN: ['سيُعلَن المتحدثون لاحقاً — هذه أسماء وصور تجريبية', 'Speakers will be announced — these are sample names and photos'],
  sampleSpo: ['شعارات تجريبية', 'Sample logos'], times: ['توقيتات تجريبية', 'Sample times'],
  emptyAg: ['أضف جلسات بالنجمة لتظهر هنا', 'Star sessions to add them here'],
  // admin
  dash: ['لوحة التحكم', 'Dashboard'], regs: ['التسجيلات', 'Registrations'], checkin: ['تسجيل الدخول', 'Check-in'], agendaM: ['إدارة الأجندة', 'Agenda'], spkM: ['المتحدثون', 'Speakers'],
  spoM: ['الرعاة', 'Sponsors'], push: ['الإشعارات', 'Notifications'], liveM: ['الإشراف المباشر', 'Live moderation'], appPrev: ['معاينة التطبيق', 'App preview'],
  regd: ['المسجّلون', 'Registered'], ofTarget: ['من 300 مستهدف', 'of 300 target'], checkedIn: ['حضروا الآن', 'Checked in'], revenue: ['الإيرادات', 'Revenue'], engage: ['تفاعل التطبيق', 'App engagement'],
  regTrend: ['التسجيلات اليومية', 'Daily registrations'], bySector: ['الحضور حسب القطاع', 'Attendees by sector'], topSess: ['الجلسات الأكثر حجزاً', 'Most saved sessions'], liveFeed: ['آخر الداخلين', 'Latest check-ins'],
  search: ['بحث بالاسم أو رقم التذكرة…', 'Search name or ticket no…'], export: ['تصدير Excel', 'Export CSV'], status: ['الحالة', 'Status'], pay_: ['الدفع', 'Payment'], in_: ['حضر', 'In'], notYet: ['لم يحضر', 'Not yet'],
  invite: ['دعوة', 'Invite'], resend: ['إعادة إرسال التذكرة', 'Resend ticket'], manualIn: ['تسجيل دخول يدوي', 'Manual check-in'], doneT: ['تم', 'Done'],
  scanNext: ['امسح التذكرة التالية', 'Scan next ticket'], scanning: ['جارٍ المسح…', 'Scanning…'], welcomeIn: ['تم تسجيل الدخول — أهلاً', 'Checked in — welcome'], printBadge: ['طباعة البطاقة', 'Print badge'],
  manual: ['أو ابحث يدوياً', 'Or search manually'], entrance: ['بوابة المدخل الرئيسي', 'Main entrance gate'],
  addSess: ['إضافة جلسة', 'Add session'], publish: ['منشورة', 'Published'], title: ['العنوان', 'Title'], start: ['البداية', 'Start'], save: ['حفظ', 'Save'],
  addSpk: ['إضافة متحدث', 'Add speaker'], addSpo: ['إضافة راعٍ', 'Add sponsor'], tier: ['الفئة', 'Tier'], company: ['الشركة', 'Company'],
  compose: ['إشعار جديد', 'New notification'], audience: ['الجمهور', 'Audience'], body: ['النص', 'Message'], sendNow: ['إرسال الآن', 'Send now'], schedule: ['جدولة', 'Schedule'],
  aAll: ['جميع المسجّلين', 'All registered'], aIn: ['الحاضرون الآن', 'Checked-in now'], aSess: ['حضور جلسة محددة', 'A session audience'], aNo: ['لم يحضروا بعد', 'Not checked in'],
  history: ['الإشعارات المرسلة', 'Sent notifications'], pushSent: ['تم إرسال الإشعار إلى', 'Notification sent to'], people: ['شخص', 'people'],
  incoming: ['أسئلة واردة', 'Incoming questions'], approve: ['موافقة', 'Approve'], hide: ['إخفاء', 'Hide'], launchPoll: ['إطلاق التصويت', 'Launch poll'], stopPoll: ['إيقاف التصويت', 'Close poll'], onScreen: ['اعرض على الشاشة', 'Show on screen'],
  previewPh: ['معاينة على هاتف المشارك', 'Preview on attendee phone'], admin: ['مشرف الملتقى', 'Forum admin'], menu: ['القائمة', 'Menu'],
};
const t = (k) => { const v = TX[k]; return v ? v[ar() ? 0 : 1] : k; };

/* ---------- icons ---------- */
const P = {
  home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  cal: '<rect x="3" y="4" width="18" height="18" rx="3"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  qr: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM21 14v.01M14 21h.01M17 21h4v-4"/>',
  users: '<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0"/><path d="M16 3.5a4 4 0 0 1 0 8M22 21a7 7 0 0 0-4-6.3"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 17v5"/>',
  star: '<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8-6.2-3.2-6.2 3.2L7 14.2 2 9.3l6.9-1z"/>',
  map: '<path d="M9 3 3 5.5v15L9 18l6 3 6-2.5v-15L15 6z"/><path d="M9 3v15M15 6v15"/>',
  pin: '<path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  chat: '<path d="M21 12a8 8 0 0 1-11.8 7L3 21l2-6A8 8 0 1 1 21 12z"/>',
  poll: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  gift: '<rect x="3" y="8" width="18" height="13" rx="2"/><path d="M12 8v13M3 12h18M12 8S10 3 7.5 4 9 8 12 8zm0 0s2-5 4.5-4S15 8 12 8"/>',
  ticket: '<path d="M3 8a2 2 0 0 0 2-2h14a2 2 0 0 0 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 0-2 2H5a2 2 0 0 0-2-2v-2a2 2 0 0 0 0-4z"/><path d="M13 6v12" stroke-dasharray="2 2"/>',
  bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  back: '<path d="M15 18l-6-6 6-6"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  send: '<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  up: '<path d="m18 15-6-6-6 6"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  scan: '<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2M7 12h10"/>',
  chart: '<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 6-6"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  award: '<circle cx="12" cy="9" r="6"/><path d="M8.2 13.8 7 22l5-3 5 3-1.2-8.2"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
  download: '<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>',
  edit: '<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  building: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01"/>',
  mega: '<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
  share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>',
  nav: '<path d="M3 11 22 2l-9 19-2-8z"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  phone: '<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/>',
  drag: '<path d="M9 5h.01M15 5h.01M9 12h.01M15 12h.01M9 19h.01M15 19h.01"/>',
  wallet: '<rect x="2" y="6" width="20" height="14" rx="3"/><path d="M2 10h20M16 15h2"/>',
};
const ic = (n, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24">${P[n] || ''}</svg>`;

/* ---------- helpers ---------- */
const sById = (id) => SESSIONS.find((s) => s.id === id);
const spById = (id) => SPEAKERS.find((s) => s.id === id);
const pById = (id) => PEOPLE.find((p) => p.id === id);
const tr = (s) => TRACKS[s.tr] || TRACKS.main;
const fmtN = (n) => n.toLocaleString('en-US');
const ini = (name) => name.replace(/^(د\.|م\.|Dr\.|Eng\.)\s*/, '').split(' ').filter(Boolean).slice(0, 2).map((w) => (/^ال./.test(w) ? w[2] : w[0])).join(ar() && /[\u0600-\u06FF]/.test(name) ? ' ' : '');
const avatar = (p, size = 46) => (p.img ? `<img src="${p.img}" alt="" loading="lazy" style="width:${size}px;height:${size}px;border-radius:${Math.round(size * 0.32)}px;object-fit:cover;flex:none">` : `<div class="ini" style="width:${size}px;height:${size}px;flex:none">${esc(ini(L(p.n)))}</div>`);
const isNow = (s) => s.id === 's2' || s.id === 's4';
const sampleTag = (k = 'demo') => `<span class="sample">${esc(t(k))}</span>`;

/* ---------- root render ---------- */
const app = $('#app');
function render() {
  document.documentElement.lang = st.lang;
  document.documentElement.dir = ar() ? 'rtl' : 'ltr';
  document.title = ar() ? 'دي إكس فورورد الأردن 2027 — تطبيق الملتقى' : 'DX Forward Jordan 2027 — Forum App';
  cleanupMap();
  if (!st.role) app.innerHTML = landing();
  else if (st.role === 'att') app.innerHTML = attendee();
  else app.innerHTML = admin();
  after();
}
function after() {
  countUps();
  startCountdown();
  initParallax();
  initTilt();
  if ($('#map')) { try { initMap(); } catch (e) { console.warn('map', e); } }
  if ($('#qrcode')) drawQR();
  $$('.pollopt .fill').forEach((f) => requestAnimationFrame(() => (f.style.width = f.dataset.w + '%')));
  $$('.donut circle.seg').forEach((c) => requestAnimationFrame(() => c.setAttribute('stroke-dasharray', c.dataset.d)));
  const ch = $('.chat'); if (ch) ch.lastElementChild?.scrollIntoView({ block: 'end' });
  if (st.role === 'att' && st.tab === 'home' && !st.stack.length && !st.pushed) {
    st.pushed = true;
    setTimeout(() => { if (st.role === 'att') pushN(L(NOTIFS[0].t), L(NOTIFS[0].b)); }, 4500);
  }
}

/* ---------- landing ---------- */
function landing() {
  return `<div class="land view">
    <div class="ph" style="background-image:url('${EVENT.hero}')"></div><div class="shade"></div>
    <button class="lang" data-act="lang">${ar() ? 'English' : 'العربية'}</button>
    <div class="in">
      <div class="sweep logo-big"><img src="img/dx-logo-600.png?v=4" alt="DX Forward Jordan 2027"></div>
      <div style="text-align:center"><span class="eyebrow">${esc(L(EVENT.tag))}</span></div>
      <h1>${ar() ? 'من الفكرة <b>إلى التنفيذ</b>' : 'From Idea <b>to Execution</b>'}</h1>
      <p class="mut" style="text-align:center;margin:0">${esc(t('appFor'))}</p>
      <div class="meta3">
        <div><small>${ar() ? 'التاريخ' : 'Date'}</small>${ar() ? '10 نيسان 2027' : '10 April 2027'}</div>
        <div><small>${ar() ? 'المكان' : 'Venue'}</small>${esc(L(EVENT.venue))}</div>
        <div><small>${ar() ? 'المدينة' : 'City'}</small>${esc(L(EVENT.city))}</div>
      </div>
      <div style="flex:1"></div>
      <div>
        <button class="role" data-act="role" data-v="att"><span class="ri">${ic('phone')}</span><span class="grow"><b>${t('attendee')}</b><span class="small mut">${t('attendeeS')}</span></span>${ic('back', ar() ? '' : 'flip')}</button>
        <button class="role" data-act="role" data-v="org"><span class="ri v">${ic('chart')}</span><span class="grow"><b>${t('organizer')}</b><span class="small mut">${t('organizerS')}</span></span>${ic('back', ar() ? '' : 'flip')}</button>
      </div>
      <div class="demo-note">${t('sampleNote')}</div>
    </div></div>`;
}

/* ---------- attendee shell ---------- */
function attendee() {
  const top = st.stack[st.stack.length - 1];
  let body;
  if (top) body = sub(top);
  else body = { home, agenda, badge, net, more }[st.tab]();
  const tabs = [['home', 'home'], ['agenda', 'cal'], ['badge', 'qr'], ['net', 'users'], ['more', 'grid']];
  return `<div class="bgfx"><div class="au a1"></div><div class="au a2"></div><div class="au a3"></div><div class="grid"></div></div>
  <div class="phone" id="scroller"><div class="view" key="${top || st.tab}">${body}</div>
  <nav class="tabbar">${tabs.map(([k, i]) => k === 'badge'
    ? `<button class="tab mid ${st.tab === k && !top ? 'on' : ''}" data-act="tab" data-v="${k}"><span class="orb">${ic(i)}</span>${t(k)}</button>`
    : `<button class="tab ${st.tab === k && !top ? 'on' : ''}" data-act="tab" data-v="${k}">${ic(i)}${t(k)}</button>`).join('')}</nav></div>`;
}
const topbar = (title, right = '') => `<header class="top"><button class="icb" data-act="back">${ic('back', ar() ? 'flip' : '')}</button><h2>${title}</h2>${right}</header>`;
const bellBtn = () => `<button class="icb" data-act="push" data-v="notifs">${ic('bell')}${st.notifs.some((n) => n.nw) ? '<i class="dot"></i>' : ''}</button>`;

function home() {
  const live = sById('s2');
  const me = st.ticket ? st.ticket.name.split(' ')[0] : null;
  return `<section class="hero">
    <div class="ph" id="hph" style="background-image:url('${EVENT.hero}')"></div><div class="shade"></div>
    <div style="position:absolute;top:14px;inset-inline:16px;display:flex;justify-content:space-between;z-index:3">
      <button class="icb" data-act="lang" style="width:auto;padding:0 12px;font-size:12.5px;font-weight:700">${ar() ? 'EN' : 'ع'}</button>${bellBtn()}
    </div>
    <div class="in">
      <div class="hello">${me ? (ar() ? 'مرحباً ' : 'Hi ') + esc(me) + ' 👋' : esc(t('hi'))}</div>
      <img class="lg sweep" src="img/dx-logo-600.png?v=4" alt="DX Forward Jordan 2027">
      <div class="row small" style="gap:14px;color:#cfe3f1">${ic('cal')} ${esc(L(EVENT.date))}</div>
      <div class="row small" style="gap:14px;color:#cfe3f1;margin-top:2px">${ic('pin')} ${esc(L(EVENT.venue))} · ${esc(L(EVENT.city))}</div>
      <div class="cd" id="cd">${['days', 'hrs', 'mins', 'secs'].map((k) => `<div><b data-k="${k}">00</b><span>${t(k)}</span></div>`).join('')}</div>
    </div></section>
  <div class="pad">
    <div class="quick">
      ${[['agenda', 'cal', 'qAgenda', '#38d6f0'], ['live', 'mic', 'qLive', '#ff7a9c'], ['venue', 'map', 'qMap', '#ffc861'], ['speakers', 'award', 'qSpk', '#8b9cff']].map(([v, i, k, c]) =>
        `<button data-act="${v === 'agenda' ? 'tab' : 'push'}" data-v="${v}"><span class="qi" style="--c:${c}">${ic(i)}</span>${t(k)}</button>`).join('')}
    </div>
    <div class="sec"><h3>${t('liveNow')}</h3>${sampleTag('dayPrev')}</div>
    <button class="card beam live" data-act="push" data-v="live" style="width:100%;text-align:start">
      <div class="lv"><img src="${live.img}" alt=""></div>
      <div class="grow"><span class="onair"><i></i>${t('liveNow')} · ${esc(L(ROOMS[live.room]))}</span>
        <div style="font-weight:700;font-size:14px;line-height:1.35;margin:3px 0" class="ell2">${esc(L(live.t))}</div>
        <div class="prog"><i style="width:62%"></i></div>
        <div class="row tiny mut" style="justify-content:space-between;margin-top:5px"><span>${live.time}</span><span>${t('qLive')} →</span><span>${live.end}</span></div>
      </div></button>
    ${!st.ticket ? `<div class="card" style="margin-top:14px;padding:16px;overflow:hidden">
        <div style="position:absolute;inset:0;background:radial-gradient(80% 120% at 100% 0,rgba(31,200,182,.3),transparent 60%)"></div>
        <div class="row" style="position:relative"><div class="grow"><div class="eyebrow">${t('oneTicket')}</div>
        <div style="font-family:Sora;font-size:26px;font-weight:800">${EVENT.ticket} <span class="small">${L(EVENT.currency)}</span></div>
        <div class="small mut">${t('ticketInc')}</div></div></div>
        <button class="btn full" style="margin-top:12px;position:relative" data-act="push" data-v="register">${ic('ticket')} ${t('getTicket')}</button></div>` : ''}
    <div class="sec"><h3>${t('tenSessions')}</h3><button class="more" data-act="tab" data-v="agenda">${t('seeAll')}</button></div>
    <div class="hs">${SESSIONS.filter((s) => s.n).sort((a, b) => a.n - b.n).map((s) => `<button class="scard" data-act="sess" data-v="${s.id}">
      <img src="${s.img}" alt="" loading="lazy"><div class="sh"></div><span class="no">${s.n}</span>
      <div class="tx"><span class="tag" style="--c:${tr(s).c}"><i></i>${esc(L(tr(s)))}</span><h4>${esc(L(s.t))}</h4>
      <div class="tiny mut">${s.time} · ${esc(L(ROOMS[s.room]))}</div></div></button>`).join('')}</div>
    <div class="sec"><h3>${t('speakers')}</h3><button class="more" data-act="push" data-v="speakers">${t('seeAll')}</button></div>
    <div class="hs">${SPEAKERS.map((p) => `<button class="spk" data-act="spk" data-v="${p.id}"><div class="av"><img src="${p.img}" alt="" loading="lazy"></div><b>${esc(L(p.n))}</b><span>${esc(L(p.t))}</span></button>`).join('')}</div>
    <div class="small" style="margin-top:2px">${sampleTag('sampleSp')}</div>
    <div class="sec"><h3>${t('sponsors')}</h3><button class="more" data-act="push" data-v="sponsors">${t('seeAll')}</button></div>
    <div class="sponsor-strip"><div class="tr">${[...SPONSORS, ...SPONSORS].map((s) => `<div class="slogo" style="--c1:${s.c1};--c2:${s.c2}"><span>${s.n}</span></div>`).join('')}</div></div>
    <div class="card" style="margin:22px 0 10px;padding:16px;display:flex;gap:12px;align-items:center">
      <img src="img/icon-192.png" style="width:44px;height:44px;border-radius:12px" alt="">
      <div class="small"><b>${esc(L(EVENT.organizer))}</b><div class="mut tiny">${ar() ? 'الجهة المنظِّمة · Saltus ONE' : 'Organizer · Saltus ONE'}</div></div>
    </div>
  </div>`;
}

/* ---------- agenda ---------- */
function agenda() {
  const f = st.agendaFilter;
  let list = SESSIONS.filter((s) => st.sessPub[s.id] !== false);
  if (f === 'mine') list = list.filter((s) => st.saved.includes(s.id));
  if (st.agendaRoom !== 'all') list = list.filter((s) => s.room === st.agendaRoom || s.room === 'F');
  const groups = {};
  list.forEach((s) => (groups[s.time] = groups[s.time] || []).push(s));
  return `<header class="top"><h2>${t('agenda')}</h2>${sampleTag('times')}</header>
  <div class="pad">
    <div class="card daybar"><div class="dd"><small>${ar() ? 'نيسان' : 'APR'}</small><b>10</b></div>
      <div class="grow"><b>${esc(L(EVENT.date))}</b><div class="small mut">${esc(L(EVENT.venue))} · <bdi dir="ltr">08:00 – 16:00</bdi></div></div></div>
    <div class="seg">${[['all', 'all'], ['mine', 'mine']].map(([k, l]) => `<button class="${f === k ? 'on' : ''}" data-act="agf" data-v="${k}">${t(l)}${k === 'mine' ? ` (${st.saved.length})` : ''}</button>`).join('')}</div>
    <div class="chips" style="margin-bottom:14px">${[['all', t('all')], ['A', L(ROOMS.A)], ['B', L(ROOMS.B)]].map(([k, l]) => `<button class="chip ${st.agendaRoom === k ? 'on' : ''}" data-act="agr" data-v="${k}">${esc(l)}</button>`).join('')}</div>
    ${list.length ? `<div class="tl">${Object.entries(groups).map(([tm, ss], gi) => `<div class="slot ${ss.some(isNow) ? 'now' : ''}" style="animation-delay:${gi * 50}ms">
      <div class="tm">${tm} ${ss.some(isNow) ? `<span class="onair" style="margin-inline-start:6px"><i></i>${t('liveNow')}</span>` : ''}</div>
      ${ss.map(sessRow).join('')}</div>`).join('')}</div>` : `<div class="empty"><div class="ei">${ic('star')}</div>${t('emptyAg')}</div>`}
  </div>`;
}
function sessRow(s) {
  if (s.tr === 'break') return `<button class="brk" data-act="sess" data-v="${s.id}" style="width:100%;margin-bottom:8px">${ic('clock')}<span class="grow" style="text-align:start">${esc(L(s.t))}</span><span class="tiny"><bdi dir="ltr">${s.time}–${s.end}</bdi></span></button>`;
  const on = st.saved.includes(s.id);
  const sps = (s.sp || []).map(spById);
  return `<div class="card sess" style="--c:${tr(s).c}">
    <span class="bar"></span>
    <button class="grow" style="text-align:start" data-act="sess" data-v="${s.id}">
      <div class="row" style="gap:6px;flex-wrap:wrap">${s.n ? `<span class="tag" style="--c:${tr(s).c}"><i></i>${t('session')} ${s.n}</span>` : ''}<span class="tiny mut">${esc(L(tr(s)))}</span></div>
      <h4>${esc(L(s.t))}</h4>
      <div class="meta">${ic('pin')}${esc(L(ROOMS[s.room]))} · <bdi dir="ltr">${s.time}–${s.end}</bdi>${sps.length ? `<span class="avs">${sps.map((p) => `<img src="${p.img}" alt="">`).join('')}</span>` : ''}</div>
    </button>
    <button class="star ${on ? 'on' : ''}" data-act="save" data-v="${s.id}" aria-label="save">${ic('star')}</button>
  </div>`;
}

/* ---------- badge / ticket ---------- */
function badge() {
  if (!st.ticket) {
    return `<header class="top"><h2>${t('badge')}</h2></header><div class="pad">
      <div class="card" style="margin-top:18px;overflow:hidden">
        <img src="${SESSIONS[1].img}" style="height:180px;width:100%;object-fit:cover" alt="">
        <div style="padding:18px"><div class="eyebrow">${t('oneTicket')}</div>
        <div style="font-family:Sora;font-size:34px;font-weight:800">${EVENT.ticket} <span style="font-size:15px">${L(EVENT.currency)}</span></div>
        <p class="mut small">${t('ticketInc')}</p>
        <button class="btn full" data-act="push" data-v="register">${ic('ticket')} ${t('regNow')}</button></div></div></div>`;
  }
  const tk = st.ticket;
  return `<header class="top"><h2>${t('badge')}</h2><button class="icb" data-act="toast" data-v="share">${ic('share')}</button></header>
  <div class="pad"><div class="badgewrap"><div class="ebadge" id="tilt">
    <div class="holo"></div><div class="lanyard"></div>
    <div class="bh"><div class="row" style="justify-content:space-between"><img class="lg" src="img/dx-logo-600.png?v=4" alt=""><span class="access">${t('attendeeL')}</span></div></div>
    <div class="who"><div class="ini">${esc(ini(tk.name))}</div><div class="grow"><b style="font-size:18px">${esc(tk.name)}</b><div class="small mut">${esc(tk.title)} · ${esc(tk.org)}</div></div></div>
    <div class="qrbox"><div id="qrcode"></div></div>
    <div class="small mut" style="text-align:center;margin-top:10px">${t('showQR')}</div>
    <div class="perf"></div>
    <div class="bf"><div><span class="mut">${ar() ? 'رقم التذكرة' : 'Ticket no.'}</span><b class="lat">${tk.id}</b></div>
      <div><span class="mut">${ar() ? 'التاريخ' : 'Date'}</span><b>${ar() ? '10 نيسان 2027' : '10 Apr 2027'}</b></div>
      <div><span class="mut">${ar() ? 'الدخول' : 'Doors'}</span><b class="lat">08:00</b></div></div>
  </div></div>
  <div class="row"><button class="btn ghost grow" data-act="toast" data-v="wallet">${ic('wallet')} ${t('wallet')}</button><button class="btn ghost grow" data-act="push" data-v="myagenda">${ic('star')} ${t('mine')}</button></div>
  <p class="tiny mut" style="text-align:center">☀️ ${t('bright')}</p></div>`;
}
function drawQR() {
  try {
    const q = qrcode(0, 'M');
    q.addData(`DX27|${st.ticket.id}|${st.ticket.name}`);
    q.make();
    $('#qrcode').innerHTML = q.createSvgTag({ cellSize: 6, margin: 0, scalable: true });
  } catch (e) { $('#qrcode').textContent = st.ticket.id; }
}

/* ---------- registration ---------- */
let reg = { step: 1, pay: 'card', name: '', email: '', phone: '+962 7', org: '', title: '', sector: 'mfg', ints: ['ai', 'data'] };
function register() {
  const s = reg.step;
  const stepsBar = `<div class="steps">${[1, 2, 3].map((i) => `<i class="${i <= s ? 'on' : ''}"></i>`).join('')}</div>`;
  let b = '';
  if (s === 1) {
    b = `<div class="eyebrow">${t('step1')}</div>
      <label class="fld"><span>${t('fname')}</span><input class="inp" id="r_name" value="${esc(reg.name || (ar() ? 'باسل عبيدات' : 'Basel Obeidat'))}"></label>
      <div class="row"><label class="fld grow"><span>${t('org')}</span><input class="inp" id="r_org" value="${esc(reg.org || 'Saltus ONE')}"></label>
      <label class="fld grow"><span>${t('jtitle')}</span><input class="inp" id="r_title" value="${esc(reg.title || (ar() ? 'المدير التنفيذي' : 'Executive Director'))}"></label></div>
      <label class="fld"><span>${t('email')}</span><input class="inp lat" id="r_email" type="email" value="${esc(reg.email || 'name@company.jo')}" dir="ltr"></label>
      <label class="fld"><span>${t('phone')}</span><input class="inp lat" id="r_phone" value="${esc(reg.phone)}" dir="ltr"></label>
      <label class="fld"><span>${t('sector')}</span><select class="inp" id="r_sector">${SECTORS.map((k) => `<option value="${k}" ${reg.sector === k ? 'selected' : ''}>${esc(L(SECTOR_N[k]))}</option>`).join('')}</select></label>
      <div class="fld"><span>${t('interests')}</span><div class="row" style="flex-wrap:wrap;gap:8px">${['ai', 'data', 'cyber', 'cloud', 'mfg', 'cx', 'fin', 'auto', 'people'].map((k) => `<button class="chip ${reg.ints.includes(k) ? 'on' : ''}" data-act="rint" data-v="${k}">${esc(L(TRACKS[k]))}</button>`).join('')}</div></div>
      <button class="btn full" data-act="reg1" style="margin-top:6px">${t('next')} ${ic('back', ar() ? '' : 'flip')}</button>`;
  } else if (s === 2) {
    b = `<div class="eyebrow">${t('step2')}</div>
      ${[['card', 'VISA', 'card'], ['apple', '', 'apple'], ['google', 'G', 'google']].map(([k, logo, l]) => `<button class="pay ${reg.pay === k ? 'on' : ''}" data-act="rpay" data-v="${k}"><span class="pi">${k === 'apple' ? '<b style="font-size:11px">Pay</b>' : logo}</span><span class="grow">${t(l)}</span><span class="radio"></span></button>`).join('')}
      ${reg.pay === 'card' ? `<div class="card" style="padding:14px;margin-bottom:12px"><label class="fld"><span>${ar() ? 'رقم البطاقة' : 'Card number'}</span><input class="inp lat" value="4242 4242 4242 4242" dir="ltr"></label><div class="row"><input class="inp lat grow" value="12/29" dir="ltr"><input class="inp lat grow" value="•••" dir="ltr"></div></div>` : ''}
      <div class="sum"><div class="row"><span>${t('ticketPrice')}</span><b class="lat">${EVENT.ticket}.00 ${L(EVENT.currency)}</b></div>
      <div class="row mut"><span>${t('fees')}</span><span class="lat">0.00</span></div>
      <div class="row tot"><span>${t('total')}</span><span class="lat">${EVENT.ticket}.00 ${L(EVENT.currency)}</span></div></div>
      <p class="tiny" style="color:var(--gold);text-align:center">🔒 ${t('demoPay')}</p>
      <button class="btn full" data-act="reg2" id="paybtn">${t('pay')} ${EVENT.ticket} ${L(EVENT.currency)}</button>`;
  } else {
    b = `<div class="success"><div class="check"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7"/></svg></div>
      <h3 style="margin:10px 0 4px">${t('paid')}</h3><p class="mut small">${t('paidS')}</p>
      <button class="btn full" data-act="tab" data-v="badge">${ic('qr')} ${t('showBadge')}</button></div>`;
  }
  return topbar(t('regNow')) + `<div class="pad">${stepsBar}${b}</div>`;
}

/* ---------- networking ---------- */
function net() {
  const tb = st.netTab;
  let body = '';
  if (tb === 'sug') {
    let ps = PEOPLE.filter((p) => !st.conns.includes(p.id));
    if (st.netFilter !== 'all') ps = ps.filter((p) => p.int.includes(st.netFilter));
    body = `<div class="chips" style="margin-bottom:12px">${['all', 'ai', 'data', 'cyber', 'cloud', 'cx', 'fin'].map((k) => `<button class="chip ${st.netFilter === k ? 'on' : ''}" data-act="nf" data-v="${k}">${k === 'all' ? t('all') : esc(L(TRACKS[k]))}</button>`).join('')}</div>
      ${ps.map((p, i) => personCard(p, i)).join('')}`;
  } else if (tb === 'conn') {
    const ps = st.conns.map(pById).filter(Boolean);
    body = ps.length ? ps.map((p, i) => personCard(p, i)).join('') : `<div class="empty"><div class="ei">${ic('users')}</div></div>`;
  } else {
    body = st.meets.length ? st.meets.map((m) => { const p = pById(m.p); return `<div class="card pcard">${avatar(p, 50)}<div class="grow"><b>${esc(L(p.n))}</b><div class="small mut">${esc(L(p.o))}</div></div><div style="text-align:center"><div style="font-family:Sora;font-weight:800;font-size:18px;color:var(--teal)">${m.t}</div><div class="tiny mut">${t('table')} ${(m.p.charCodeAt(1) % 9) + 1}</div></div></div>`; }).join('') : `<div class="empty"><div class="ei">${ic('cal')}</div>${t('noMeets')}</div>`;
  }
  return `<header class="top"><h2>${t('net')}</h2><button class="icb" data-act="scanbadge" title="${t('scanBadge')}">${ic('scan')}</button></header>
  <div class="pad"><div class="seg">${[['sug', 'sug'], ['conn', 'conns'], ['meet', 'meets']].map(([k, l]) => `<button class="${tb === k ? 'on' : ''}" data-act="nt" data-v="${k}">${t(l)}</button>`).join('')}</div>${body}</div>`;
}
function personCard(p, i) {
  const c = st.conns.includes(p.id), s = st.sent.includes(p.id);
  return `<div class="card pcard" style="animation:up .4s ${i * 50}ms both">
    <button data-act="person" data-v="${p.id}" style="flex:none">${avatar(p, 54)}</button>
    <button class="grow" style="text-align:start;min-width:0" data-act="person" data-v="${p.id}"><b class="ell" style="display:block">${esc(L(p.n))}</b><div class="small mut ell">${esc(L(p.t))} · ${esc(L(p.o))}</div>
      <div class="ints">${p.int.slice(0, 3).map((k) => `<span class="tag" style="--c:${TRACKS[k].c}">${esc(L(TRACKS[k]))}</span>`).join('')}</div></button>
    ${c ? `<button class="icb" data-act="chat" data-v="${p.id}">${ic('chat')}</button>` : s ? `<span class="tiny mut">${t('pending')}</span>` : `<div class="ring" style="--p:${p.m}"><b>${p.m}%</b></div>`}
  </div>`;
}
function chatView(id) {
  const p = pById(id);
  const msgs = st.chats[id] || [{ me: 0, x: ar() ? 'أهلاً! سعيدة بالتواصل، نلتقي في استراحة القهوة؟' : 'Hi! Glad to connect — meet at the coffee break?' }];
  return topbar(`<span class="row">${avatar(p, 32)} ${esc(L(p.n))}</span>`) + `<div class="chat" id="chatbox">${msgs.map((m) => `<div class="bub ${m.me ? 'me' : 'them'}">${esc(m.x)}</div>`).join('')}</div>
  <div class="composer"><input class="inp grow" id="chatin" placeholder="${t('typeMsg')}" style="height:46px"><button class="btn sm" data-act="chatsend" data-v="${id}" style="height:46px;width:46px;padding:0">${ic('send', ar() ? 'flip' : '')}</button></div>`;
}

/* ---------- more ---------- */
function more() {
  const items = [['myagenda', 'star', 'mine'], ['speakers', 'award', 'speakers'], ['sponsors', 'building', 'sponsors'], ['venue', 'map', 'venue'], ['live', 'mic', 'qLive'], ['notifs', 'bell', 'notifs']];
  return `<header class="top"><h2>${t('more')}</h2></header><div class="pad">
    <div class="card" style="padding:16px;margin-top:16px;display:flex;gap:14px;align-items:center">
      <div class="ini" style="width:58px;height:58px;font-size:20px">${esc(st.ticket ? ini(st.ticket.name) : 'DX')}</div>
      <div class="grow"><b>${esc(st.ticket ? st.ticket.name : (ar() ? 'ضيف' : 'Guest'))}</b><div class="small mut">${st.ticket ? esc(st.ticket.title + ' · ' + st.ticket.org) : t('getTicket')}</div></div>
      ${st.ticket ? `<span class="access">${t('attendeeL')}</span>` : `<button class="btn sm" data-act="push" data-v="register">${t('regNow')}</button>`}
    </div>
    <div class="card" style="margin-top:14px">${items.map(([v, i, k]) => `<button class="list-i" data-act="push" data-v="${v}"><span class="li">${ic(i)}</span><span class="grow">${t(k)}</span>${v === 'notifs' && st.notifs.some((n) => n.nw) ? '<span class="sample" style="color:var(--cyan);border-color:rgba(56,214,240,.4);background:rgba(56,214,240,.1)">2</span>' : ''}${ic('back', ar() ? '' : 'flip')}</button>`).join('')}</div>
    <div class="card" style="margin-top:14px">
      <button class="list-i" data-act="lang"><span class="li">${ic('globe')}</span><span class="grow">${t('language')}</span><span class="mut small">${ar() ? 'العربية' : 'English'}</span></button>
      <button class="list-i" data-act="role" data-v="org"><span class="li">${ic('chart')}</span><span class="grow">${t('switchOrg')}</span></button>
      <button class="list-i" data-act="home0"><span class="li">${ic('logout')}</span><span class="grow">${t('exit')}</span></button>
    </div>
    <p class="tiny mut" style="text-align:center;margin:18px 0">${t('sampleNote')}</p></div>`;
}

/* ---------- sub screens ---------- */
function sub(k) {
  if (k.startsWith('chat:')) return chatView(k.slice(5));
  switch (k) {
    case 'register': return register();
    case 'speakers': return topbar(t('speakers')) + `<div class="pad"><p class="small" style="margin:14px 0">${sampleTag('sampleSpN')}</p>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:14px 8px">${SPEAKERS.map((p, i) => `<button class="spk" style="width:auto;animation:up .5s ${i * 40}ms both" data-act="spk" data-v="${p.id}"><div class="av" style="width:86px;height:86px"><img src="${p.img}" alt="" loading="lazy"></div><b>${esc(L(p.n))}</b><span>${esc(L(p.t))}</span></button>`).join('')}</div></div>`;
    case 'sponsors': return sponsors();
    case 'venue': return venue();
    case 'live': return liveView();
    case 'notifs': st.notifs.forEach((n) => setTimeout(() => (n.nw = 0), 50)); return topbar(t('notifs')) + `<div class="pad">${st.notifs.map((n, i) => `<div class="nitem ${n.nw ? 'new' : ''}" style="animation-delay:${i * 50}ms"><span class="ni">${ic(n.ic)}</span><div class="grow"><b style="font-size:14px">${esc(L(n.t))}</b><div class="small mut">${esc(L(n.b))}</div><div class="tiny mut2" style="color:var(--mut2)">${esc(L(n.ago))}</div></div></div>`).join('')}</div>`;
    case 'myagenda': { const ss = SESSIONS.filter((s) => st.saved.includes(s.id)); return topbar(t('mine')) + `<div class="pad" style="margin-top:14px">${ss.length ? ss.map(sessRow).join('') : `<div class="empty"><div class="ei">${ic('star')}</div>${t('emptyAg')}</div>`}</div>`; }
  }
  return '';
}
function sponsors() {
  return topbar(t('sponsors')) + `<div class="pad"><p class="small" style="margin:14px 0">${sampleTag('sampleSpo')}</p>
    ${['diamond', 'gold', 'silver'].map((tier) => `<div class="sec"><h3>${esc(L(TIERS[tier]))}</h3></div>
      <div style="display:grid;grid-template-columns:${tier === 'diamond' ? '1fr' : '1fr 1fr'};gap:10px">${SPONSORS.filter((s) => s.tier === tier).map((s) => `<button class="card ${tier === 'diamond' ? 'beam' : ''}" data-act="spo" data-v="${s.id}" style="padding:${tier === 'diamond' ? 26 : 16}px 12px;text-align:center;--c1:${s.c1};--c2:${s.c2}">
        <div class="slogo" style="background:none;border:0;height:auto;font-size:${tier === 'diamond' ? 26 : 16}px"><span>${s.n}</span></div><div class="tiny mut" style="margin-top:4px">${esc(L(s.s))} · ${t('booth')} ${s.booth}</div></button>`).join('')}</div>`).join('')}
    <div class="sec"><h3>${t('exhib')}</h3></div>${floorPlan(true)}</div>`;
}
function venue() {
  return topbar(t('venue')) + `<div class="pad" style="margin-top:14px">
    <div class="card" style="overflow:hidden;margin-bottom:14px"><img src="${EVENT.city2}" style="height:150px;width:100%;object-fit:cover" alt="">
      <div style="padding:14px"><b>${esc(L(EVENT.venue))}</b><div class="small mut">${ar() ? 'شارع زهران، عمّان، الأردن' : 'Zahran St, Amman, Jordan'}</div></div></div>
    <div id="map"></div>
    <div class="row" style="margin-top:10px"><a class="btn grow" href="https://www.google.com/maps/search/?api=1&query=${EVENT.lat},${EVENT.lng}" target="_blank" rel="noopener">${ic('nav')} ${t('directions')}</a><button class="btn ghost" data-act="toast" data-v="parking">🅿️ ${ar() ? 'المواقف' : 'Parking'}</button></div>
    <div class="sec"><h3>${t('floor')}</h3><span class="sample">${t('illus')}</span></div>${floorPlan(false)}
    <div id="zoneinfo" class="small mut" style="margin:10px 2px 20px">${ar() ? 'اضغط على أي قاعة لمعرفة ما يحدث فيها الآن' : 'Tap a hall to see what is on now'}</div></div>`;
}
function floorPlan(expo) {
  const Z = (id, x, y, w, h, label, sub2) => `<g class="zone" data-act="zone" data-v="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="rgba(56,214,240,.08)" stroke="rgba(56,214,240,.35)"/><text x="${x + w / 2}" y="${y + h / 2 - (sub2 ? 4 : -4)}" text-anchor="middle" fill="#eaf4fb" font-size="13" font-weight="700">${esc(label)}</text>${sub2 ? `<text x="${x + w / 2}" y="${y + h / 2 + 14}" text-anchor="middle" fill="#8ea7bd" font-size="10.5">${esc(sub2)}</text>` : ''}</g>`;
  const booths = SPONSORS.map((s, i) => `<g class="zone" data-act="spo" data-v="${s.id}"><rect x="${20 + i * 55}" y="214" width="48" height="36" rx="7" fill="${s.c1}" fill-opacity=".22" stroke="${s.c1}"/><text x="${44 + i * 55}" y="237" text-anchor="middle" fill="#fff" font-size="11" font-weight="800">${s.booth}</text></g>`).join('');
  return `<div class="floor"><svg viewBox="0 0 360 300" font-family="Sora,Tajawal,sans-serif">
    <defs><pattern id="gp" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="rgba(255,255,255,.04)"/></pattern></defs>
    <rect width="360" height="300" fill="url(#gp)"/>
    ${Z('A', 14, 14, 200, 120, L(ROOMS.A), ar() ? 'الجلسات 01 · 02 · 05 · 07 · 09' : 'Sessions 01·02·05·07·09')}
    ${Z('B', 224, 14, 122, 120, ar() ? 'قاعة العملية' : 'Practical Hall', ar() ? 'الجلسات الزوجية' : 'Sessions 03·04·06…')}
    ${Z('R', 14, 144, 110, 56, ar() ? 'التسجيل' : 'Registration', '')}
    ${Z('C', 134, 144, 110, 56, ar() ? 'القهوة' : 'Coffee', '')}
    ${Z('P', 254, 144, 92, 56, ar() ? 'المصلى' : 'Prayer', '')}
    <rect x="14" y="208" width="332" height="78" rx="10" fill="none" stroke="rgba(255,200,97,.35)" stroke-dasharray="4 4"/>
    <text x="340" y="280" text-anchor="end" fill="#ffc861" font-size="10">${esc(L(ROOMS.F))}</text>
    ${booths}
    ${expo ? '' : `<circle class="youare" cx="70" cy="190" r="7" fill="#ff4d6d" stroke="#fff" stroke-width="2"/><text x="82" y="194" fill="#ff9aa8" font-size="10.5" font-weight="700">${t('youHere')}</text>`}
  </svg></div>`;
}
function liveView() {
  const s = sById('s2');
  const tb = st.liveTab;
  let b = '';
  if (tb === 'qa') {
    const qs = [...st.myQs, ...st.qna].sort((a, b) => b.v - a.v);
    b = `<div class="card" style="padding:12px;margin-bottom:14px"><textarea class="inp" id="qin" placeholder="${t('yourQ')}"></textarea>
      <div class="row" style="margin-top:10px"><label class="row small mut grow"><input type="checkbox" id="qanon"> ${t('anon')}</label><button class="btn sm" data-act="askq">${ic('send', ar() ? 'flip' : '')} ${t('send')}</button></div></div>
      ${qs.map((q, i) => `<div class="card qa" style="animation-delay:${i * 40}ms"><button class="vote ${st.votedQ.includes(q.id) ? 'on' : ''}" data-act="upq" data-v="${q.id}">${ic('up')}${q.v}</button>
        <div class="grow"><div style="font-size:14px;font-weight:600">${esc(L(q.q))}</div><div class="tiny mut" style="margin-top:4px">${esc(L(q.who))}${q.pending ? ` · <span style="color:var(--gold)">${ar() ? 'بانتظار الموافقة' : 'awaiting approval'}</span>` : ''}</div></div></div>`).join('')}`;
  } else if (tb === 'poll') {
    const tot = POLL.o.reduce((a, o, i) => a + o.v + (st.pollVote === i ? 1 : 0), 0);
    b = `<div class="card" style="padding:16px"><div class="onair" style="margin-bottom:6px"><i></i>${ar() ? 'تصويت مباشر' : 'Live poll'}</div><h3 style="margin:0 0 14px;font-size:16px">${esc(L(POLL.q))}</h3>
      ${POLL.o.map((o, i) => { const v = o.v + (st.pollVote === i ? 1 : 0); const pc = Math.round((v / tot) * 100); return `<button class="pollopt ${st.pollVote === i ? 'mine' : ''}" data-act="vote" data-v="${i}"><span class="fill" data-w="${st.pollVote == null ? 0 : pc}"></span><span>${esc(L(o))}</span><span class="lat">${st.pollVote == null ? '' : pc + '%'}</span></button>`; }).join('')}
      <div class="tiny mut" style="text-align:center">${st.pollVote == null ? (ar() ? 'اختر إجابة لترى النتائج' : 'Pick an answer to see results') : `${tot} ${t('votes')}`}</div></div>`;
  } else {
    const r = st.rated[s.id] || 0;
    b = `<div class="card" style="padding:18px;text-align:center"><h3 style="margin:0">${t('rateQ')}</h3><div class="small mut">${esc(L(s.t))}</div>
      <div class="stars5">${[1, 2, 3, 4, 5].map((i) => `<button class="${i <= r ? 'on' : ''}" data-act="rate" data-v="${i}">${ic('star')}</button>`).join('')}</div>
      <textarea class="inp" placeholder="${t('comment')}"></textarea><button class="btn full" style="margin-top:12px" data-act="rated">${t('send')}</button></div>`;
  }
  return topbar(t('qLive')) + `<div class="pad">
    <div class="card live" style="margin-top:14px"><div class="lv"><img src="${s.img}" alt=""></div><div class="grow"><span class="onair"><i></i>${t('liveNow')}</span><div style="font-weight:700;font-size:13.5px;line-height:1.35">${esc(L(s.t))}</div><div class="tiny mut">${esc(L(ROOMS[s.room]))}</div></div></div>
    <div class="seg">${[['qa', 'qa'], ['poll', 'polls'], ['rate', 'rating']].map(([k, l]) => `<button class="${tb === k ? 'on' : ''}" data-act="lt" data-v="${k}">${t(l)}</button>`).join('')}</div>${b}</div>`;
}

/* ---------- sheets ---------- */
function sheet(html) {
  closeSheet(true);
  const d = document.createElement('div');
  d.innerHTML = `<div class="scrim" data-act="closesheet"></div><div class="sheet" role="dialog">${html}</div>`;
  d.id = 'sheetwrap';
  document.body.appendChild(d);
  countUps();
}
function closeSheet(now) { const w = $('#sheetwrap'); if (w) w.remove(); }
function sessSheet(id) {
  const s = sById(id); const on = st.saved.includes(id); const sps = (s.sp || []).map(spById);
  const spo = SPONSORS.find((x) => x.sess === id);
  sheet(`${s.img ? `<div class="cov"><img src="${s.img}" alt=""></div>` : '<div class="grab"></div>'}<button class="x" data-act="closesheet">${ic('x')}</button>
    <div class="pad">${s.n ? `<span class="tag" style="--c:${tr(s).c}"><i></i>${t('session')} ${s.n} · ${esc(L(tr(s)))}</span>` : ''}
    <h3>${esc(L(s.t))}</h3>
    <div class="kv"><div><small>${t('time')}</small><b class="lat"><bdi dir="ltr">${s.time} – ${s.end}</bdi></b></div><div><small>${t('room')}</small><b>${esc(L(ROOMS[s.room]))}</b></div></div>
    <div class="small" style="color:#cfe0ec">${esc(L(s.d))}</div>
    ${spo ? `<div class="row small" style="margin-top:12px"><span class="mut">${t('sponsoredBy')}</span><span class="slogo" style="height:34px;min-width:0;font-size:13px;--c1:${spo.c1};--c2:${spo.c2}"><span>${spo.n}</span></span>${sampleTag('demo')}</div>` : ''}
    ${sps.length ? `<div class="sec"><h3>${t('speakers')}</h3>${sampleTag('sampleSp')}</div>${sps.map((p) => `<button class="prow" style="width:100%;text-align:start" data-act="spk" data-v="${p.id}"><img src="${p.img}" alt=""><div class="grow"><b>${esc(L(p.n))}</b><div class="small mut">${esc(L(p.t))} · ${esc(L(p.o))}</div></div></button>`).join('')}` : ''}
    ${s.tr !== 'break' ? `<div class="col" style="margin-top:16px"><button class="btn full ${on ? 'done' : ''}" data-act="save" data-v="${id}" data-sheet="1">${ic(on ? 'check' : 'star')} ${on ? t('inAgenda') : t('addAgenda')}</button>
    <div class="row"><button class="btn ghost grow" data-act="push" data-v="live" data-close="1">${ic('mic')} ${t('askQ')}</button><button class="btn ghost grow" data-act="ics" data-v="${id}">${ic('cal')} ${t('addCal')}</button></div></div>` : ''}</div>`);
}
function spkSheet(id) {
  const p = spById(id); const ss = SESSIONS.filter((s) => (s.sp || []).includes(id));
  sheet(`<div class="grab"></div><button class="x" data-act="closesheet">${ic('x')}</button><div class="pad" style="text-align:center">
    <div class="spk" style="width:auto"><div class="av" style="width:120px;height:120px;margin-top:10px"><img src="${p.img}" alt=""></div></div>
    <h3 style="margin:6px 0 2px">${esc(L(p.n))}</h3><div class="mut small">${esc(L(p.t))} · ${esc(L(p.o))}</div><div style="margin:8px 0">${sampleTag('sampleSp')}</div>
    <p class="small" style="text-align:start;color:#cfe0ec">${t('bioTxt')}</p>
    <div class="sec"><h3>${t('sessions')}</h3></div><div style="text-align:start">${ss.map(sessRow).join('')}</div></div>`);
}
function personSheet(id) {
  const p = pById(id); const c = st.conns.includes(id), s = st.sent.includes(id);
  sheet(`<div class="grab"></div><button class="x" data-act="closesheet">${ic('x')}</button><div class="pad" style="text-align:center">
    <div style="display:grid;place-items:center;margin-top:8px">${avatar(p, 96)}</div>
    <h3 style="margin:10px 0 2px">${esc(L(p.n))}</h3><div class="mut small">${esc(L(p.t))} · ${esc(L(p.o))}</div>
    <div class="match" style="margin:8px 0">${ic('bolt')} ${p.m}% ${t('match')}</div>
    <div class="ints" style="justify-content:center">${p.int.map((k) => `<span class="tag" style="--c:${TRACKS[k].c}">${esc(L(TRACKS[k]))}</span>`).join('')}</div>
    <div class="col" style="margin-top:18px">${c ? `<button class="btn full" data-act="chat" data-v="${id}" data-close="1">${ic('chat')} ${t('message')}</button>` : `<button class="btn full ${s ? 'done' : ''}" data-act="conn" data-v="${id}">${ic(s ? 'check' : 'plus')} ${s ? t('pending') : t('connect')}</button>`}
    <button class="btn ghost full" data-act="book" data-v="${id}">${ic('cal')} ${t('book')}</button></div></div>`);
}
function bookSheet(id) {
  const p = pById(id);
  const slots = ['11:15', '11:20', '11:30', '13:15', '13:30', '13:45', '13:50', '15:00', '16:00'];
  sheet(`<div class="grab"></div><button class="x" data-act="closesheet">${ic('x')}</button><div class="pad"><h3>${t('book')}</h3>
    <div class="row" style="margin-bottom:12px">${avatar(p, 40)}<div><b>${esc(L(p.n))}</b><div class="small mut">${t('bookT')}</div></div></div>
    <div class="slots">${slots.map((s, i) => `<button data-act="slot" data-v="${s}" ${i === 1 || i === 5 ? 'disabled' : ''}>${s}</button>`).join('')}</div>
    <button class="btn full" style="margin-top:16px" data-act="bookok" data-v="${id}">${t('confirm')}</button></div>`);
}
function spoSheet(id) {
  const s = SPONSORS.find((x) => x.id === id); const ses = s.sess && sById(s.sess);
  sheet(`<div class="grab"></div><button class="x" data-act="closesheet">${ic('x')}</button><div class="pad" style="text-align:center">
    <div class="slogo" style="font-size:30px;height:110px;margin-top:10px;--c1:${s.c1};--c2:${s.c2}"><span>${s.n}</span></div>
    <div style="margin:10px 0">${esc(L(TIERS[s.tier]))} · ${t('booth')} <b class="lat">${s.booth}</b> ${sampleTag('sampleSpo')}</div>
    <p class="small mut">${esc(L(s.s))}</p>
    ${ses ? `<div style="text-align:start"><div class="sec"><h3>${t('sponsoredBy')} ${s.n}</h3></div>${sessRow(ses)}</div>` : ''}
    <div class="row" style="margin-top:14px"><button class="btn grow" data-act="toast" data-v="reqdemo">${t('reqDemo')}</button><button class="btn ghost grow" data-act="toast" data-v="visit">${ic('scan')} ${t('visit')}</button></div></div>`);
}
function scanBadgeSheet() {
  sheet(`<div class="grab"></div><button class="x" data-act="closesheet">${ic('x')}</button><div class="pad"><h3>${t('scanBadge')}</h3>
    <div class="scanner" id="scn"><div class="cam" style="background-image:url('${U('1515169067868-5387ec356754', 600)}')"></div><div class="frame"><i></i><i></i><i></i><i></i></div><div class="line"></div><div class="qrfake" id="qf"></div><div class="okfx">${ic('check')}</div></div>
    <p class="small mut" style="text-align:center">${ar() ? 'وجّه الكاميرا نحو رمز QR على بطاقة الشخص لتبادل بيانات التواصل' : 'Point the camera at a badge QR to exchange contacts'}</p></div>`);
  const q = qrcode(0, 'L'); q.addData('DX27|p5'); q.make(); $('#qf').innerHTML = q.createSvgTag({ cellSize: 4, margin: 0, scalable: true });
  setTimeout(() => $('#scn')?.classList.add('has'), 900);
  setTimeout(() => {
    const sc = $('#scn'); if (!sc) return; sc.classList.add('ok'); buzz();
    if (!st.conns.includes('p5')) st.conns.push('p5'); save();
    setTimeout(() => { closeSheet(); st.netTab = 'conn'; render(); pushN(ar() ? 'تمت إضافة جهة اتصال' : 'Contact added', L(pById('p5').n) + ' · ' + L(pById('p5').o)); confetti(); }, 900);
  }, 2300);
}

/* ---------- ADMIN ---------- */
const NAV = [['dash', 'chart'], ['regs', 'users'], ['checkin', 'scan'], ['agendaM', 'cal'], ['spkM', 'award'], ['spoM', 'building'], ['push', 'mega'], ['liveM', 'mic']];
function admin() {
  const v = st.aview;
  const view = { dash: aDash, regs: aRegs, checkin: aCheck, agendaM: aAgenda, spkM: aSpk, spoM: aSpo, push: aPush, liveM: aLive }[v]();
  return `<div class="bgfx"><div class="au a1"></div><div class="au a2"></div><div class="grid"></div></div>
  <div class="adm"><aside class="side"><img class="lg" src="img/dx-logo-600.png?v=4" alt="">
    ${NAV.map(([k, i]) => `<button class="navi ${v === k ? 'on' : ''}" data-act="av" data-v="${k}">${ic(i)}${t(k)}${k === 'liveM' ? `<span class="cnt">${st.modQs.filter((q) => q.s === 'new').length}</span>` : ''}</button>`).join('')}
    <div style="flex:1"></div>
    <button class="navi" data-act="role" data-v="att">${ic('phone')}${t('appPrev')}</button>
    <button class="navi" data-act="lang">${ic('globe')}${ar() ? 'English' : 'العربية'}</button>
    <button class="navi" data-act="home0">${ic('logout')}${t('exit')}</button>
    <div class="row small" style="padding:12px 8px 0;border-top:1px solid var(--line);margin-top:8px"><div class="ini" style="width:36px;height:36px;font-size:12px">SO</div><div><b>Saltus ONE</b><div class="tiny mut">${t('admin')}</div></div></div>
  </aside>
  <main class="main"><div class="view" key="${v}">${view}</div></main></div>
  <nav class="mbar">${[['dash', 'chart'], ['checkin', 'scan'], ['regs', 'users'], ['push', 'mega']].map(([k, i]) => `<button class="tab ${v === k ? 'on' : ''}" data-act="av" data-v="${k}">${ic(i)}${t(k)}</button>`).join('')}<button class="tab" data-act="amenu">${ic('grid')}${t('menu')}</button></nav>`;
}
const ahead = (title, right = '') => `<div class="ah"><h1>${title}</h1>${right}<button class="icb mob-only" data-act="lang" style="width:auto;padding:0 12px;font-weight:700;font-size:12.5px">${ar() ? 'EN' : 'ع'}</button></div>`;
function aDash() {
  const regd = 287;
  const kp = [['regd', regd, `${t('ofTarget')}`, '#1fc8b6'], ['checkedIn', st.checked, `${Math.round(st.checked / regd * 100)}% · ${t('dayPrev')}`, '#38d6f0'], ['revenue', regd * EVENT.ticket - 12 * EVENT.ticket, L(EVENT.currency) + ' · ' + t('demo'), '#ffc861'], ['engage', 92, '%', '#8b9cff']];
  const days = [3, 5, 4, 8, 6, 9, 7, 12, 10, 9, 14, 11, 13, 16, 12, 15, 18, 14, 17, 21, 16, 19, 23, 18, 22, 26, 20, 24, 28, 25];
  const max = 30, W = 600, H = 180;
  const pts = days.map((d, i) => [i * (W / (days.length - 1)), H - (d / max) * H]);
  const path = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
  const secs = [['mfg', 22, '#ffb547'], ['bank', 19, '#34d399'], ['tel', 15, '#38d6f0'], ['gov', 13, '#8b9cff'], ['health', 10, '#ff7a9c'], ['edu', 9, '#fbbf24'], ['log', 7, '#60a5fa'], ['start', 5, '#c084fc']];
  let acc = 0; const C = 2 * Math.PI * 52;
  const top = SESSIONS.filter((s) => s.n).map((s, i) => ({ s, v: [212, 248, 131, 118, 176, 140, 163, 122, 109, 97][+s.n - 1] })).sort((a, b) => b.v - a.v).slice(0, 5);
  return ahead(t('dash'), `<span class="sample">${t('dayPrev')}</span>`) + `
  <div class="kpis">${kp.map(([k, v, s, c], i) => `<div class="card kpi" style="--c:${c};animation:up .5s ${i * 70}ms both"><span class="glow"></span><small>${t(k)}</small><b data-count="${v}">0</b><div class="dl">${esc(s)}</div></div>`).join('')}</div>
  <div class="g2">
    <div class="card panel chart"><h3>${t('regTrend')} <span class="tiny mut">${ar() ? 'آخر 30 يوماً' : 'last 30 days'}</span></h3>
      <svg viewBox="0 -10 ${W} ${H + 30}"><defs><linearGradient id="lg1" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#1fc8b6" stop-opacity=".45"/><stop offset="1" stop-color="#1fc8b6" stop-opacity="0"/></linearGradient><linearGradient id="lg2" x1="0" x2="1"><stop offset="0" stop-color="#1fc8b6"/><stop offset="1" stop-color="#38d6f0"/></linearGradient></defs>
      ${[0, 1, 2, 3].map((i) => `<line x1="0" x2="${W}" y1="${i * H / 3}" y2="${i * H / 3}" stroke="rgba(255,255,255,.06)"/>`).join('')}
      <path d="${path} L${W} ${H} L0 ${H}Z" fill="url(#lg1)" style="animation:fade 1.5s"/>
      <path class="ln" pathLength="1" d="${path}" fill="none" stroke="url(#lg2)" stroke-width="3" stroke-linecap="round" style="filter:drop-shadow(0 0 6px #38d6f0)"/>
      <circle cx="${pts[pts.length - 1][0]}" cy="${pts[pts.length - 1][1]}" r="6" fill="#38d6f0" stroke="#fff" stroke-width="2"><animate attributeName="r" values="5;8;5" dur="1.6s" repeatCount="indefinite"/></circle></svg></div>
    <div class="card panel"><h3>${t('bySector')}</h3><div class="donut"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" fill="none" stroke="rgba(255,255,255,.06)" stroke-width="14"/>
      ${secs.map(([k, v, c]) => { const len = C * v / 100; const off = -acc; acc += len; return `<circle class="seg" cx="60" cy="60" r="52" fill="none" stroke="${c}" stroke-width="14" stroke-dasharray="0 ${C}" data-d="${len - 2} ${C - len + 2}" stroke-dashoffset="${off}" transform="rotate(-90 60 60)"/>`; }).join('')}
      <text x="60" y="58" text-anchor="middle" fill="#fff" font-size="20" font-weight="800" font-family="Sora">${regd}</text><text x="60" y="74" text-anchor="middle" fill="#8ea7bd" font-size="9">${t('regd')}</text></svg>
      <div class="lgd">${secs.slice(0, 6).map(([k, v, c]) => `<span><i style="background:${c}"></i>${esc(L(SECTOR_N[k]))} <b class="lat">${v}%</b></span>`).join('')}</div></div></div>
  </div>
  <div class="g2">
    <div class="card panel"><h3>${t('topSess')}</h3>${top.map(({ s, v }, i) => `<div style="margin-bottom:12px"><div class="row small" style="justify-content:space-between"><span class="ell" style="max-width:80%">${s.n} · ${esc(L(s.t))}</span><b class="lat">${v}</b></div><div class="prog" style="height:8px"><i style="width:${v / 2.6}%;background:linear-gradient(90deg,${tr(s).c},#38d6f0);animation:fill 1s ${i * 0.1}s both"></i></div></div>`).join('')}</div>
    <div class="card panel"><h3>${t('liveFeed')} <span class="onair"><i></i>LIVE</span></h3><div id="feed">${st.regs.filter((r) => r.in).slice(0, 5).map(feedRow).join('')}</div></div>
  </div>`;
}
const feedRow = (r) => `<div class="prow" style="animation:up .4s both"><div class="ini" style="width:38px;height:38px;font-size:12px">${esc(ini(L(r.n)))}</div><div class="grow"><b class="small">${esc(L(r.n))}</b><div class="tiny mut">${esc(L(r.o))} · ${esc(t('entrance'))}</div></div><span class="tiny lat mut">${r.at}</span></div>`;
function aRegs() {
  let rs = st.regs;
  if (st.regFilter === 'in') rs = rs.filter((r) => r.in); if (st.regFilter === 'no') rs = rs.filter((r) => !r.in);
  if (st.regQ) { const q = st.regQ.toLowerCase(); rs = rs.filter((r) => (r.n.ar + r.n.en + r.id).toLowerCase().includes(q)); }
  const payN = { card: 'Visa / MC', apple: 'Apple Pay', google: 'Google Pay', invite: t('invite') };
  return ahead(t('regs'), `<button class="btn sm ghost" data-act="csv">${ic('download')} ${t('export')}</button>`) + `
  <div class="card panel"><div class="row" style="flex-wrap:wrap;margin-bottom:12px"><div class="grow" style="position:relative;min-width:200px"><input class="inp" id="regq" placeholder="${t('search')}" value="${esc(st.regQ)}" style="height:44px"></div>
    ${[['all', t('all') + ' (287)'], ['in', t('in_')], ['no', t('notYet')]].map(([k, l]) => `<button class="chip ${st.regFilter === k ? 'on' : ''}" data-act="rf" data-v="${k}">${esc(l)}</button>`).join('')}</div>
  <div style="overflow-x:auto"><table class="tbl"><thead><tr><th>${t('fname')}</th><th class="hm">${t('org')}</th><th class="hm">${ar() ? 'رقم التذكرة' : 'Ticket'}</th><th class="hm">${t('pay_')}</th><th>${t('status')}</th></tr></thead>
  <tbody>${rs.map((r, i) => `<tr data-act="regrow" data-v="${r.id}" style="cursor:pointer;animation-delay:${i * 25}ms"><td><div class="row"><div class="ini" style="width:34px;height:34px;font-size:11px">${esc(ini(L(r.n)))}</div><b>${esc(L(r.n))}</b></div></td><td class="hm mut">${esc(L(r.o))}</td><td class="hm lat mut">${r.id}</td><td class="hm">${esc(payN[r.pay])}</td><td>${r.in ? `<span class="st ok">● ${t('in_')} ${r.at}</span>` : `<span class="st wait">● ${t('notYet')}</span>`}</td></tr>`).join('')}</tbody></table></div>
  <p class="tiny mut">${ar() ? 'يعرض أول 24 تسجيلاً (بيانات تجريبية)' : 'Showing first 24 registrations (sample data)'}</p></div>`;
}
function regSheet(id) {
  const r = st.regs.find((x) => x.id === id);
  sheet(`<div class="grab"></div><button class="x" data-act="closesheet">${ic('x')}</button><div class="pad">
    <div class="row" style="margin:6px 0 10px"><div class="ini" style="width:56px;height:56px;font-size:18px">${esc(ini(L(r.n)))}</div><div><h3 style="margin:0">${esc(L(r.n))}</h3><div class="small mut">${esc(L(r.o))} · ${esc(L(SECTOR_N[r.sec]))}</div></div></div>
    <div class="kv"><div><small>${ar() ? 'رقم التذكرة' : 'Ticket'}</small><b class="lat">${r.id}</b></div><div><small>${t('status')}</small>${r.in ? `<span class="st ok">${t('in_')} ${r.at}</span>` : `<span class="st wait">${t('notYet')}</span>`}</div></div>
    <div class="col">${r.in ? '' : `<button class="btn full" data-act="manin" data-v="${r.id}">${ic('check')} ${t('manualIn')}</button>`}
    <div class="row"><button class="btn ghost grow" data-act="toast" data-v="resent">${ic('send', ar() ? 'flip' : '')} ${t('resend')}</button><button class="btn ghost grow" data-act="toast" data-v="print">${ic('ticket')} ${t('printBadge')}</button></div></div></div>`);
}
let scanIdx = 0;
function aCheck() {
  return ahead(t('checkin'), `<span class="sample">${t('dayPrev')}</span>`) + `
  <div class="g2" style="margin-top:0">
    <div class="card panel"><h3>${t('entrance')} <span class="onair"><i></i>LIVE</span></h3>
      <div class="scanner" id="scn"><div class="cam" style="background-image:url('${U('1560439514-4e9645039924', 700)}')"></div><div class="frame"><i></i><i></i><i></i><i></i></div><div class="line"></div><div class="qrfake" id="qf"></div><div class="okfx"><svg class="ic" viewBox="0 0 24 24" style="width:80px;height:80px;stroke:#fff;stroke-width:3"><path d="M20 6 9 17l-5-5"/></svg></div></div>
      <button class="btn full" style="margin-top:14px" data-act="doscan" id="scanbtn">${ic('scan')} ${t('scanNext')}</button>
      <div id="scanres"></div></div>
    <div class="col" style="gap:14px">
      <div class="card kpi panel" style="--c:#1fc8b6"><span class="glow"></span><small>${t('checkedIn')}</small><b id="chkn" class="lat">${st.checked}</b><div class="prog" style="height:10px"><i id="chkbar" style="width:${st.checked / 287 * 100}%"></i></div><div class="dl"><bdi dir="ltr" id="chkdl">${st.checked} / 287</bdi></div></div>
      <div class="card panel"><h3>${t('manual')}</h3><input class="inp" placeholder="${t('search')}" data-act="none" style="height:44px">
        ${st.regs.filter((r) => !r.in).slice(0, 4).map((r) => `<div class="prow"><div class="ini" style="width:36px;height:36px;font-size:12px">${esc(ini(L(r.n)))}</div><div class="grow small"><b>${esc(L(r.n))}</b><div class="tiny mut lat">${r.id}</div></div><button class="btn sm" data-act="manin" data-v="${r.id}">${ic('check')}</button></div>`).join('')}</div>
    </div></div>`;
}
function doScan() {
  const sc = $('#scn'); if (!sc || sc.dataset.busy) return; sc.dataset.busy = 1;
  const pend = st.regs.filter((r) => !r.in); const r = pend[scanIdx % Math.max(pend.length, 1)] || st.regs[scanIdx % st.regs.length]; scanIdx++;
  const q = qrcode(0, 'L'); q.addData('DX27|' + r.id); q.make(); $('#qf').innerHTML = q.createSvgTag({ cellSize: 4, margin: 0, scalable: true });
  sc.classList.remove('ok'); sc.classList.add('has'); $('#scanbtn').innerHTML = `<span class="spinner"></span> ${t('scanning')}`;
  setTimeout(() => {
    sc.classList.add('ok'); buzz();
    r.in = true; r.at = new Date().toTimeString().slice(0, 5); st.checked++;
    $('#chkn').textContent = st.checked; $('#chkbar').style.width = (st.checked / 287 * 100) + '%'; $('#chkdl').textContent = st.checked + ' / 287';
    $('#scanres').innerHTML = `<div class="card scanres"><div class="ini" style="width:50px;height:50px">${esc(ini(L(r.n)))}</div><div class="grow"><div class="small" style="color:var(--green);font-weight:700">✓ ${t('welcomeIn')}</div><b>${esc(L(r.n))}</b><div class="tiny mut">${esc(L(r.o))} · <span class="lat">${r.id}</span></div></div><button class="btn sm ghost" data-act="toast" data-v="print">${ic('ticket')}</button></div>`;
    $('#scanbtn').innerHTML = `${ic('scan')} ${t('scanNext')}`;
    setTimeout(() => { sc.classList.remove('has', 'ok'); delete sc.dataset.busy; }, 1200);
  }, 1300);
}
function aAgenda() {
  return ahead(t('agendaM'), `<button class="btn sm" data-act="addsess">${ic('plus')} ${t('addSess')}</button>`) + `
  <div class="card panel" style="padding:6px 0">${SESSIONS.map((s) => `<div class="editrow"><span class="lat" style="font-weight:700;color:var(--teal)">${s.time}</span>
    <div style="min-width:0"><div class="ell" style="font-weight:600;font-size:14px">${s.n ? s.n + ' · ' : ''}${esc(L(s.t))}</div><div class="tiny mut">${esc(L(ROOMS[s.room]))}${(s.sp || []).length ? ' · ' + t('speakers') + ': ' + s.sp.length : ''}</div></div>
    <div class="row"><button class="sw ${st.sessPub[s.id] !== false ? 'on' : ''}" data-act="pub" data-v="${s.id}" title="${t('publish')}"></button><button class="icb" data-act="editsess" data-v="${s.id}">${ic('edit')}</button></div></div>`).join('')}</div>`;
}
function sessForm(id) {
  const s = id ? sById(id) : { time: '15:00', end: '15:45', room: 'B', t: { ar: '', en: '' }, tr: 'ai' };
  sheet(`<div class="grab"></div><button class="x" data-act="closesheet">${ic('x')}</button><div class="pad"><h3>${id ? (ar() ? 'تعديل الجلسة' : 'Edit session') : t('addSess')}</h3>
    <label class="fld"><span>${t('title')}</span><input class="inp" id="f_t" value="${esc(L(s.t))}" placeholder="${ar() ? 'مثال: ورشة خطة الـ 90 يوماً' : 'e.g. 90-day plan workshop'}"></label>
    <div class="row"><label class="fld grow"><span>${t('start')}</span><input class="inp lat" id="f_time" value="${s.time}"></label><label class="fld grow"><span>${ar() ? 'النهاية' : 'End'}</span><input class="inp lat" id="f_end" value="${s.end}"></label></div>
    <label class="fld"><span>${t('room')}</span><select class="inp" id="f_room">${Object.keys(ROOMS).map((k) => `<option value="${k}" ${s.room === k ? 'selected' : ''}>${esc(L(ROOMS[k]))}</option>`).join('')}</select></label>
    <label class="fld"><span>${ar() ? 'المسار' : 'Track'}</span><select class="inp" id="f_tr">${Object.keys(TRACKS).filter((k) => k !== 'break').map((k) => `<option value="${k}" ${s.tr === k ? 'selected' : ''}>${esc(L(TRACKS[k]))}</option>`).join('')}</select></label>
    <button class="btn full" data-act="savesess" data-v="${id || ''}">${t('save')}</button></div>`);
}
function aSpk() {
  return ahead(t('spkM'), `<button class="btn sm" data-act="addspk">${ic('plus')} ${t('addSpk')}</button>`) + `<p class="small">${sampleTag('sampleSpN')}</p>
  <div class="g3" style="grid-template-columns:repeat(auto-fill,minmax(220px,1fr))">${SPEAKERS.map((p, i) => `<div class="card" style="padding:14px;display:flex;gap:12px;align-items:center;animation:up .4s ${i * 40}ms both">${p.img ? `<img src="${p.img}" style="width:56px;height:56px;border-radius:16px;object-fit:cover" alt="">` : `<div class="ini" style="width:56px;height:56px;border-radius:16px">${esc(ini(L(p.n)))}</div>`}<div class="grow" style="min-width:0"><b class="ell" style="display:block">${esc(L(p.n))}</b><div class="tiny mut ell">${esc(L(p.t))}</div><div class="tiny" style="color:var(--teal)">${SESSIONS.filter((s) => (s.sp || []).includes(p.id)).length} ${t('sessions')}</div></div><button class="icb" data-act="toast" data-v="edit">${ic('edit')}</button></div>`).join('')}</div>`;
}
function aSpo() {
  return ahead(t('spoM'), `<button class="btn sm" data-act="addspo">${ic('plus')} ${t('addSpo')}</button>`) + `<p class="small">${sampleTag('sampleSpo')}</p>
  <div class="kpis" style="margin-bottom:14px">${['diamond', 'gold', 'silver'].map((k, i) => `<div class="card kpi" style="--c:${['#38d6f0', '#ffc861', '#cbd5e1'][i]}"><span class="glow"></span><small>${esc(L(TIERS[k]))}</small><b>${SPONSORS.filter((s) => s.tier === k).length}</b><div class="dl" style="color:var(--mut)">${ar() ? 'حسب باقات الرعاية' : 'per sponsorship packages'}</div></div>`).join('')}<div class="card kpi" style="--c:#ff7a9c"><span class="glow"></span><small>${ar() ? 'زيارات الأجنحة' : 'Booth visits'}</small><b data-count="1284">0</b><div class="dl">${ar() ? 'عبر مسح QR' : 'via QR scans'}</div></div></div>
  <div class="card panel" style="padding:6px 0">${SPONSORS.map((s) => `<div class="mod"><div class="slogo" style="height:44px;min-width:120px;font-size:13px;--c1:${s.c1};--c2:${s.c2}"><span>${s.n}</span></div><div class="grow"><b>${esc(L(TIERS[s.tier]))}</b><div class="tiny mut">${t('booth')} ${s.booth} · ${esc(L(s.s))}</div></div><span class="tiny mut lat">${40 + s.n.length * 13} ${ar() ? 'طلب' : 'leads'}</span></div>`).join('')}</div>`;
}
let pushDraft = { t: '', b: '', a: 'all' };
function aPush() {
  const aud = { all: [t('aAll'), 287], in: [t('aIn'), st.checked], sess: [t('aSess') + ' (02)', 248], no: [t('aNo'), 287 - st.checked] };
  const pt = pushDraft.t || (ar() ? 'الجلسة 05 تبدأ بعد 10 دقائق' : 'Session 05 starts in 10 minutes');
  const pb = pushDraft.b || (ar() ? 'توجّهوا إلى القاعة الكبرى — من بيانات مجزأة إلى قرارات موثوقة' : 'Head to the Grand Ballroom — From fragmented data to trusted decisions');
  return ahead(t('push')) + `<div class="g2" style="margin-top:0">
    <div class="card panel"><h3>${t('compose')}</h3>
      <label class="fld"><span>${t('title')}</span><input class="inp" id="p_t" value="${esc(pt)}" data-live="1"></label>
      <label class="fld"><span>${t('body')}</span><textarea class="inp" id="p_b" data-live="1">${esc(pb)}</textarea></label>
      <div class="fld"><span>${t('audience')}</span><div class="row" style="flex-wrap:wrap;gap:8px">${Object.entries(aud).map(([k, [l, n]]) => `<button class="chip ${pushDraft.a === k ? 'on' : ''}" data-act="aud" data-v="${k}">${esc(l)} · <span class="lat">${n}</span></button>`).join('')}</div></div>
      <div class="row"><button class="btn grow" data-act="sendpush">${ic('send', ar() ? 'flip' : '')} ${t('sendNow')}</button><button class="btn ghost" data-act="toast" data-v="sched">${ic('clock')} ${t('schedule')}</button></div>
      <h3 style="margin-top:20px">${t('history')}</h3>${st.sentPush.map((p) => `<div class="mod"><span class="li" style="width:36px;height:36px;border-radius:10px;display:grid;place-items:center;background:rgba(31,200,182,.12)">${ic('mega')}</span><div class="grow small"><b>${esc(L(p.t))}</b><div class="tiny mut">${esc(aud[p.a][0])} · <span class="lat">${p.n}</span> ${t('people')}</div></div><span class="tiny lat mut">${p.at}</span></div>`).join('')}
    </div>
    <div class="card panel"><h3>${t('previewPh')}</h3><div class="phone-prev"><div class="scr" style="background-image:url('${EVENT.hero}')"><div class="clock">09:50</div>
      <div class="push"><span class="pic"></span><div class="grow"><b id="pv_t">${esc(pt)}</b><span id="pv_b">${esc(pb)}</span></div></div></div></div></div>
  </div>`;
}
function aLive() {
  const tot = st.pollRes.reduce((a, b) => a + b, 0);
  return ahead(t('liveM'), `<span class="onair"><i></i>${esc(L(sById('s2').t)).slice(0, 40)}…</span>`) + `<div class="g2" style="margin-top:0">
    <div class="card panel"><h3>${t('incoming')}</h3>${st.modQs.filter((q) => q.s !== 'hid').map((q) => `<div class="mod" style="animation:up .4s both"><div class="grow"><div style="font-weight:600;font-size:14px">${esc(L(q.q))}</div><div class="tiny mut">${esc(L(q.who))}${q.v ? ` · ▲ ${q.v}` : ''}</div></div>
      ${q.s === 'new' ? `<button class="btn sm" data-act="modok" data-v="${q.id}">${ic('check')}</button><button class="btn sm ghost" data-act="modhide" data-v="${q.id}">${ic('x')}</button>` : `<span class="st ok">${t('approve')}</span><button class="btn sm ghost" data-act="toast" data-v="onscreen" title="${t('onScreen')}">${ic('eye')}</button>`}</div>`).join('')}</div>
    <div class="card panel"><h3>${t('polls')} ${st.pollLive ? '<span class="onair"><i></i>LIVE</span>' : ''}</h3><div class="small" style="margin-bottom:12px;font-weight:600">${esc(L(POLL.q))}</div>
      ${POLL.o.map((o, i) => { const pc = Math.round(st.pollRes[i] / tot * 100); return `<div class="pollopt"><span class="fill" data-w="${pc}"></span><span>${esc(L(o))}</span><span class="lat"><bdi dir="ltr">${pc}%</bdi> <small class="mut">(${st.pollRes[i]})</small></span></div>`; }).join('')}
      <button class="btn full ${st.pollLive ? 'danger' : ''}" data-act="polltog">${st.pollLive ? t('stopPoll') : t('launchPoll')}</button></div></div>`;
}

/* ---------- actions ---------- */
let slotSel = null, rateSel = 0, pollTimer = null, feedTimer = null;
document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-act]'); if (!el) return;
  const a = el.dataset.act, v = el.dataset.v;
  if (el.dataset.close) closeSheet();
  switch (a) {
    case 'lang': st.lang = ar() ? 'en' : 'ar'; save(); render(); break;
    case 'role': st.role = v; st.stack = []; st.tab = 'home'; closeSheet(); render(); scrollTop(); startTimers(); break;
    case 'home0': st.role = null; closeSheet(); stopTimers(); render(); break;
    case 'tab': st.tab = v; st.stack = []; closeSheet(); render(); scrollTop(); break;
    case 'push': if (v === 'register') reg.step = 1; st.stack.push(v); closeSheet(); render(); scrollTop(); break;
    case 'back': st.stack.pop(); render(); break;
    case 'sess': sessSheet(v); break;
    case 'spk': spkSheet(v); break;
    case 'person': personSheet(v); break;
    case 'spo': spoSheet(v); break;
    case 'closesheet': closeSheet(); break;
    case 'save': {
      const i = st.saved.indexOf(v); if (i >= 0) st.saved.splice(i, 1); else st.saved.push(v); save();
      toast(i >= 0 ? t('removedT') : t('savedT'));
      if (el.dataset.sheet) { sessSheet(v); render(); } else { el.classList.toggle('on'); el.classList.add('pop'); if (st.agendaFilter === 'mine' || st.stack.includes('myagenda')) setTimeout(render, 300); }
      break;
    }
    case 'agf': st.agendaFilter = v; render(); break;
    case 'agr': st.agendaRoom = v; render(); break;
    case 'nt': st.netTab = v; render(); break;
    case 'nf': st.netFilter = v; render(); break;
    case 'conn': if (!st.sent.includes(v)) st.sent.push(v); save(); toast(t('reqSent')); personSheet(v); render();
      setTimeout(() => { if (!st.conns.includes(v)) { st.conns.push(v); save(); pushN(L(pById(v).n), ar() ? 'قبل طلب التواصل 🤝' : 'accepted your request 🤝'); if (st.role === 'att') render(); } }, 3500); break;
    case 'book': slotSel = null; bookSheet(v); break;
    case 'slot': $$('.slots button').forEach((b) => b.classList.remove('on')); el.classList.add('on'); slotSel = v; break;
    case 'bookok': if (!slotSel) { toast(ar() ? 'اختر وقتاً أولاً' : 'Pick a time first'); break; } st.meets.push({ p: v, t: slotSel }); save(); closeSheet(); st.netTab = 'meet'; st.tab = 'net'; st.stack = []; render(); confetti(); toast(t('booked')); break;
    case 'chat': closeSheet(); st.stack.push('chat:' + v); render(); scrollTop(); break;
    case 'chatsend': sendChat(v); break;
    case 'scanbadge': scanBadgeSheet(); break;
    case 'lt': st.liveTab = v; render(); break;
    case 'askq': { const x = $('#qin').value.trim(); if (!x) break; st.myQs.unshift({ id: 'u' + Date.now(), q: { ar: x, en: x }, who: $('#qanon').checked ? { ar: 'مجهول', en: 'Anonymous' } : { ar: st.ticket?.name || 'أنت', en: st.ticket?.name || 'You' }, v: 0, pending: 1 }); st.modQs.unshift({ id: 'x' + Date.now(), who: st.ticket?.name || (ar() ? 'مشارك' : 'Attendee'), q: { ar: x, en: x }, s: 'new' }); toast(t('qSent')); render(); break; }
    case 'upq': { const q = [...st.myQs, ...st.qna].find((x) => x.id === v); const i = st.votedQ.indexOf(v); if (i >= 0) { st.votedQ.splice(i, 1); q.v--; } else { st.votedQ.push(v); q.v++; } save(); render(); break; }
    case 'vote': st.pollVote = +v; save(); render(); toast(t('thanksVote')); break;
    case 'rate': rateSel = +v; $$('.stars5 button').forEach((b, i) => b.classList.toggle('on', i < rateSel)); break;
    case 'rated': if (!rateSel) break; st.rated.s2 = rateSel; save(); toast(t('thanksRate')); confetti(); render(); break;
    case 'zone': { const z = { A: [L(ROOMS.A), L(sById('s2').t)], B: [L(ROOMS.B), L(sById('s4').t)], R: [ar() ? 'التسجيل' : 'Registration', ar() ? 'استلام البطاقات بمسح QR — من 08:00' : 'Badge pickup by QR — from 08:00'], C: [ar() ? 'القهوة' : 'Coffee', ar() ? 'مفتوحة طوال اليوم' : 'Open all day'], P: [ar() ? 'المصلى' : 'Prayer room', ar() ? 'الطابق الأول' : 'First floor'] }[v]; $$('.floor .zone').forEach((g) => g.classList.remove('on')); el.classList.add('on'); const zi = $('#zoneinfo'); if (zi && z) zi.innerHTML = `<b style="color:var(--ink)">${esc(z[0])}</b> — ${esc(z[1])}`; break; }
    case 'rint': { const i = reg.ints.indexOf(v); if (i >= 0) reg.ints.splice(i, 1); else reg.ints.push(v); el.classList.toggle('on'); break; }
    case 'reg1': reg.name = $('#r_name').value || 'Guest'; reg.org = $('#r_org').value; reg.title = $('#r_title').value; reg.email = $('#r_email').value; reg.phone = $('#r_phone').value; reg.sector = $('#r_sector').value; reg.step = 2; render(); scrollTop(); break;
    case 'rpay': reg.pay = v; render(); break;
    case 'reg2': el.innerHTML = '<span class="spinner"></span>'; el.disabled = true; setTimeout(() => { st.ticket = { id: 'DX27-' + String(Math.floor(10000 + Math.random() * 89999)), name: reg.name, org: reg.org, title: reg.title }; save(); reg.step = 3; render(); confetti(); }, 1600); break;
    case 'toast': toast({ share: ar() ? 'تم نسخ رابط بطاقتك' : 'Badge link copied', wallet: ar() ? 'تمت إضافة التذكرة إلى المحفظة' : 'Ticket added to Wallet', parking: ar() ? 'مواقف الفندق متاحة للضيوف — المدخل من شارع زهران' : 'Hotel parking available — entrance on Zahran St', reqdemo: t('reqDone'), visit: ar() ? 'تم تسجيل زيارتك للجناح 🎁' : 'Booth visit recorded 🎁', resent: ar() ? 'أُعيد إرسال التذكرة بالبريد ورسالة SMS' : 'Ticket resent by email & SMS', print: ar() ? 'أُرسلت البطاقة للطابعة' : 'Badge sent to printer', edit: ar() ? 'نموذج التعديل في النسخة الكاملة' : 'Edit form in the full version', sched: ar() ? 'تمت جدولة الإشعار' : 'Notification scheduled', onscreen: ar() ? 'السؤال معروض على شاشة القاعة' : 'Question shown on the hall screen' }[v] || v); break;
    case 'ics': downloadICS(v); break;
    // admin
    case 'av': st.aview = v; closeSheet(); render(); scrollTop(); break;
    case 'amenu': sheet(`<div class="grab"></div><div class="pad">${NAV.map(([k, i]) => `<button class="navi ${st.aview === k ? 'on' : ''}" data-act="av" data-v="${k}">${ic(i)}${t(k)}</button>`).join('')}<button class="navi" data-act="role" data-v="att">${ic('phone')}${t('appPrev')}</button><button class="navi" data-act="lang">${ic('globe')}${ar() ? 'English' : 'العربية'}</button><button class="navi" data-act="home0">${ic('logout')}${t('exit')}</button></div>`); break;
    case 'rf': st.regFilter = v; render(); break;
    case 'regrow': regSheet(v); break;
    case 'manin': { const r = st.regs.find((x) => x.id === v); if (r && !r.in) { r.in = true; r.at = new Date().toTimeString().slice(0, 5); st.checked++; } closeSheet(); render(); toast(t('welcomeIn') + ' ' + L(r.n)); buzz(); break; }
    case 'csv': downloadCSV(); break;
    case 'doscan': doScan(); break;
    case 'pub': st.sessPub[v] = st.sessPub[v] === false; el.classList.toggle('on'); toast(st.sessPub[v] === false ? (ar() ? 'أُخفيت الجلسة من التطبيق' : 'Session hidden from the app') : (ar() ? 'نُشرت الجلسة في التطبيق' : 'Session published to the app')); break;
    case 'addsess': sessForm(null); break;
    case 'editsess': sessForm(v); break;
    case 'savesess': {
      const tt = $('#f_t').value.trim() || (ar() ? 'جلسة جديدة' : 'New session');
      if (v) { const s = sById(v); s.t = { ar: tt, en: tt }; s.time = $('#f_time').value; s.end = $('#f_end').value; s.room = $('#f_room').value; s.tr = $('#f_tr').value; }
      else { SESSIONS.push({ id: 'n' + Date.now(), time: $('#f_time').value, end: $('#f_end').value, room: $('#f_room').value, tr: $('#f_tr').value, t: { ar: tt, en: tt }, d: { ar: 'جلسة أضافها المنظم من لوحة التحكم.', en: 'Session added by the organizer from the panel.' }, img: U('1505373877841-8d25f7d46678') }); SESSIONS.sort((a, b) => a.time.localeCompare(b.time)); }
      closeSheet(); render(); toast(ar() ? 'تم الحفظ وظهرت في تطبيق الحضور فوراً' : 'Saved — live in the attendee app instantly'); break;
    }
    case 'addspk': sheet(`<div class="grab"></div><button class="x" data-act="closesheet">${ic('x')}</button><div class="pad"><h3>${t('addSpk')}</h3><label class="fld"><span>${t('fname')}</span><input class="inp" id="k_n"></label><label class="fld"><span>${t('jtitle')}</span><input class="inp" id="k_t"></label><label class="fld"><span>${t('company')}</span><input class="inp" id="k_o"></label><div class="fld"><span>${ar() ? 'الصورة' : 'Photo'}</span><div class="inp" style="display:grid;place-items:center;height:80px;border-style:dashed;color:var(--mut)">${ic('plus')} ${ar() ? 'رفع صورة' : 'Upload photo'}</div></div><button class="btn full" data-act="savespk">${t('save')}</button></div>`); break;
    case 'savespk': { const n = $('#k_n').value.trim() || (ar() ? 'متحدث جديد' : 'New speaker'); SPEAKERS.push({ id: 'k' + Date.now(), n: { ar: n, en: n }, t: { ar: $('#k_t').value, en: $('#k_t').value }, o: { ar: $('#k_o').value, en: $('#k_o').value }, img: '' }); closeSheet(); render(); toast(ar() ? 'أُضيف المتحدث' : 'Speaker added'); break; }
    case 'addspo': sheet(`<div class="grab"></div><button class="x" data-act="closesheet">${ic('x')}</button><div class="pad"><h3>${t('addSpo')}</h3><label class="fld"><span>${t('company')}</span><input class="inp" id="o_n"></label><label class="fld"><span>${t('tier')}</span><select class="inp" id="o_t">${Object.keys(TIERS).map((k) => `<option value="${k}">${esc(L(TIERS[k]))}</option>`).join('')}</select></label><label class="fld"><span>${t('booth')}</span><input class="inp lat" id="o_b" value="S4"></label><button class="btn full" data-act="savespo">${t('save')}</button></div>`); break;
    case 'savespo': { const n = ($('#o_n').value.trim() || 'NEW SPONSOR').toUpperCase(); SPONSORS.push({ id: 'o' + Date.now(), tier: $('#o_t').value, n, s: { ar: 'راعٍ جديد', en: 'New sponsor' }, c1: '#ffc861', c2: '#38d6f0', booth: $('#o_b').value }); closeSheet(); render(); toast(ar() ? 'أُضيف الراعي وظهر في التطبيق' : 'Sponsor added to the app'); break; }
    case 'aud': pushDraft.a = v; pushDraft.t = $('#p_t').value; pushDraft.b = $('#p_b').value; render(); break;
    case 'sendpush': { const n = { all: 287, in: st.checked, sess: 248, no: 287 - st.checked }[pushDraft.a]; const tt = $('#p_t').value, bb = $('#p_b').value; st.sentPush.unshift({ t: { ar: tt, en: tt }, a: pushDraft.a, n, at: new Date().toTimeString().slice(0, 5) }); st.notifs.unshift({ ic: 'mega', t: { ar: tt, en: tt }, b: { ar: bb, en: bb }, ago: { ar: 'الآن', en: 'now' }, nw: 1 }); pushDraft = { t: tt, b: bb, a: pushDraft.a }; render(); pushN(tt, bb); setTimeout(() => toast(`${t('pushSent')} ${n} ${t('people')}`), 600); break; }
    case 'modok': st.modQs.find((q) => q.id === v).s = 'ok'; render(); break;
    case 'modhide': st.modQs.find((q) => q.id === v).s = 'hid'; render(); break;
    case 'polltog': st.pollLive = !st.pollLive; render(); break;
  }
});
document.addEventListener('input', (e) => {
  if (e.target.id === 'regq') { st.regQ = e.target.value; const pos = e.target.selectionStart; render(); const i = $('#regq'); i.focus(); i.setSelectionRange(pos, pos); }
  if (e.target.dataset.live) { $('#pv_t').textContent = $('#p_t').value; $('#pv_b').textContent = $('#p_b').value; }
});
document.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.id === 'chatin') { const b = $('[data-act=chatsend]'); b && sendChat(b.dataset.v); } if (e.key === 'Escape') closeSheet(); });
document.addEventListener('pointerdown', (e) => {
  const b = e.target.closest('.btn,.role,.quick button'); if (!b) return;
  const r = b.getBoundingClientRect(); const s = document.createElement('span'); const d = Math.max(r.width, r.height);
  s.className = 'ripple'; s.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
  if (getComputedStyle(b).position === 'static') b.style.position = 'relative'; b.style.overflow = 'hidden';
  b.appendChild(s); setTimeout(() => s.remove(), 650);
});

function sendChat(id) {
  const i = $('#chatin'); const x = i.value.trim(); if (!x) return;
  st.chats[id] = st.chats[id] || [{ me: 0, x: ar() ? 'أهلاً! سعيدة بالتواصل، نلتقي في استراحة القهوة؟' : 'Hi! Glad to connect — meet at the coffee break?' }];
  st.chats[id].push({ me: 1, x }); save(); render();
  const box = $('#chatbox'); const ty = document.createElement('div'); ty.className = 'bub them'; ty.innerHTML = '<span class="typing"><i></i><i></i><i></i></span>'; box.appendChild(ty); ty.scrollIntoView({ block: 'end' });
  setTimeout(() => { st.chats[id].push({ me: 0, x: ar() ? 'ممتاز، أراك عند الطاولة 4 بعد الجلسة 👍' : 'Great, see you at table 4 after the session 👍' }); save(); if (st.stack[st.stack.length - 1] === 'chat:' + id) render(); }, 1800);
}

/* ---------- effects ---------- */
function toast(msg) {
  const old = $('.toastx'); old && old.remove();
  const d = document.createElement('div'); d.className = 'push toastx'; d.style.top = 'auto'; d.style.bottom = 'calc(100px + env(safe-area-inset-bottom,0px))';
  d.innerHTML = `<span class="ni" style="width:30px;height:30px;border-radius:50%;display:grid;place-items:center;background:rgba(52,211,153,.2);flex:none">${ic('check')}</span><span style="color:#fff;font-size:13.5px">${esc(msg)}</span>`;
  d.style.animation = 'up .4s cubic-bezier(.2,1.2,.3,1)';
  document.body.appendChild(d); setTimeout(() => { d.style.transition = '.3s'; d.style.opacity = 0; d.style.transform = 'translateY(20px)'; setTimeout(() => d.remove(), 300); }, 2600);
}
function pushN(title, body) {
  const d = document.createElement('div'); d.className = 'push';
  d.innerHTML = `<span class="pic"></span><div class="grow"><div class="row tiny" style="justify-content:space-between;color:#9fb6c8"><span>DX FORWARD JORDAN</span><span>${ar() ? 'الآن' : 'now'}</span></div><b>${esc(title)}</b><span>${esc(body)}</span></div>`;
  d.addEventListener('click', () => { d.remove(); if (st.role === 'att') { st.stack = ['notifs']; render(); } });
  document.body.appendChild(d); buzz();
  setTimeout(() => { d.classList.add('out'); setTimeout(() => d.remove(), 400); }, 4200);
}
function buzz() { try { navigator.vibrate && navigator.vibrate(30); } catch (e) {} }
function confetti() {
  const c = document.createElement('canvas'); c.className = 'confetti'; document.body.appendChild(c);
  const x = c.getContext('2d'); const W = (c.width = innerWidth), H = (c.height = innerHeight);
  const cols = ['#1fc8b6', '#38d6f0', '#ffc861', '#8b9cff', '#ffffff', '#ff7a9c'];
  const ps = Array.from({ length: 140 }, () => ({ x: W / 2, y: H * 0.45, vx: (Math.random() - 0.5) * 16, vy: -Math.random() * 16 - 4, r: Math.random() * 6 + 3, c: cols[(Math.random() * cols.length) | 0], a: Math.random() * 6, s: Math.random() > 0.5 }));
  let f = 0; (function loop() { x.clearRect(0, 0, W, H); ps.forEach((p) => { p.vy += 0.45; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.a += 0.2; x.save(); x.translate(p.x, p.y); x.rotate(p.a); x.fillStyle = p.c; p.s ? x.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2) : (x.beginPath(), x.moveTo(0, -p.r / 2), x.lineTo(p.r / 2, p.r / 2), x.lineTo(-p.r / 2, p.r / 2), x.fill()); x.restore(); }); if (++f < 110) requestAnimationFrame(loop); else c.remove(); })();
}
function countUps() {
  $$('[data-count]').forEach((el) => {
    if (el.dataset.done) return; el.dataset.done = 1; const end = +el.dataset.count; const t0 = performance.now();
    (function step(n) { const p = Math.max(0, Math.min(1, (n - t0) / 1300)); const e = 1 - Math.pow(1 - p, 3); el.textContent = fmtN(Math.round(end * e)); if (p < 1) requestAnimationFrame(step); })(t0);
  });
}
let cdTimer = null;
function startCountdown() {
  clearInterval(cdTimer); const cd = $('#cd'); if (!cd) return;
  const end = new Date(EVENT.start).getTime(); const prev = {};
  const tick = () => {
    if (!document.body.contains(cd)) return clearInterval(cdTimer);
    let s = Math.max(0, Math.floor((end - Date.now()) / 1000));
    const v = { days: Math.floor(s / 86400), hrs: Math.floor((s % 86400) / 3600), mins: Math.floor((s % 3600) / 60), secs: s % 60 };
    for (const k in v) { const b = cd.querySelector(`[data-k=${k}]`); const txt = String(v[k]).padStart(2, '0'); if (b.textContent !== txt) { b.textContent = txt; if (prev[k] != null) { b.classList.remove('tick'); void b.offsetWidth; b.classList.add('tick'); } prev[k] = txt; } }
  };
  tick(); cdTimer = setInterval(tick, 1000);
}
let parBound = false;
function initParallax() {
  if (parBound) return; parBound = true;
  const onS = (y) => { const h = $('#hph'); if (h) h.style.transform = `translateY(${y * 0.35}px) scale(${1 + y * 0.0006})`; };
  addEventListener('scroll', () => onS(scrollY), { passive: true });
  document.addEventListener('scroll', (e) => { if (e.target.id === 'scroller') onS(e.target.scrollTop); }, { passive: true, capture: true });
}
function initTilt() {
  const el = $('#tilt'); if (!el) return;
  const mv = (cx, cy) => { const r = el.getBoundingClientRect(); const x = (cx - r.left) / r.width - 0.5, y = (cy - r.top) / r.height - 0.5; el.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 12}deg)`; };
  el.addEventListener('pointermove', (e) => mv(e.clientX, e.clientY));
  el.addEventListener('pointerleave', () => (el.style.transform = ''));
  let a = 0; (function idle() { if (!document.body.contains(el)) return; if (!el.matches(':hover')) { a += 0.02; el.style.transform = `rotateY(${Math.sin(a) * 6}deg) rotateX(${Math.cos(a * 0.8) * 3}deg)`; } requestAnimationFrame(idle); })();
}
let map = null;
function cleanupMap() { if (map) { try { map.remove(); } catch (e) {} map = null; } }
function initMap() {
  const LF = window.L; if (!LF || !LF.map) return;
  map = LF.map('map', { zoomControl: false, attributionControl: true }).setView([EVENT.lat, EVENT.lng], 15);
  LF.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '© OpenStreetMap', maxZoom: 19, className: 'darktiles' }).addTo(map);
  LF.marker([EVENT.lat, EVENT.lng], { icon: LF.divIcon({ className: '', html: '<div class="pin" style="width:44px;height:44px"><img src="img/icon-192.png" style="width:30px;height:30px;border-radius:50%;transform:rotate(45deg)"></div>', iconSize: [44, 44], iconAnchor: [22, 50] }) }).addTo(map);
  LF.circle([EVENT.lat, EVENT.lng], { radius: 260, color: '#1fc8b6', weight: 1, fillOpacity: 0.12 }).addTo(map);
}
function startTimers() {
  stopTimers();
  if (st.role !== 'org') return;
  feedTimer = setInterval(() => {
    if (st.aview === 'dash') { const f = $('#feed'); if (!f) return; const r = REGS[(Math.random() * REGS.length) | 0]; const d = document.createElement('div'); d.innerHTML = feedRow({ ...r, at: new Date().toTimeString().slice(0, 5) }); f.prepend(d.firstChild); f.children.length > 5 && f.lastChild.remove(); st.checked++; const k = $$('.kpi b')[1]; if (k) k.textContent = st.checked; }
    if (st.aview === 'liveM' && st.pollLive) { st.pollRes = st.pollRes.map((v, i) => v + (Math.random() < [0.5, 0.35, 0.25, 0.2][i] ? 1 : 0)); const tot = st.pollRes.reduce((a, b) => a + b, 0); $$('.pollopt').forEach((o, i) => { o.querySelector('.fill').style.width = Math.round(st.pollRes[i] / tot * 100) + '%'; o.lastElementChild.textContent = Math.round(st.pollRes[i] / tot * 100) + '% · ' + st.pollRes[i]; }); }
  }, 2600);
}
function stopTimers() { clearInterval(feedTimer); }
function scrollTop() { scrollTo(0, 0); const s = $('#scroller'); if (s) s.scrollTop = 0; }
function downloadCSV() {
  const rows = [['Ticket', 'Name', 'Organization', 'Sector', 'Payment', 'Checked in', 'Time'], ...st.regs.map((r) => [r.id, r.n.en, r.o.en, SECTOR_N[r.sec].en, r.pay, r.in ? 'yes' : 'no', r.in ? r.at : ''])];
  const blob = new Blob(['﻿' + rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n')], { type: 'text/csv' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'dxforward-registrations.csv'; a.click(); toast(ar() ? 'تم تنزيل الملف' : 'File downloaded');
}
function downloadICS(id) {
  const s = sById(id); const d = '20270410'; const z = (h) => h.replace(':', '') + '00';
  const ics = `BEGIN:VCALENDAR\nVERSION:2.0\nPRODID:-//DX Forward Jordan 2027//Demo//EN\nBEGIN:VEVENT\nUID:${id}@dxforward-demo\nDTSTART;TZID=Asia/Amman:${d}T${z(s.time)}\nDTEND;TZID=Asia/Amman:${d}T${z(s.end)}\nSUMMARY:${L(s.t)}\nLOCATION:${L(ROOMS[s.room])}, ${L(EVENT.venue)}\nEND:VEVENT\nEND:VCALENDAR`;
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' })); a.download = `dxforward-${id}.ics`; a.click(); toast(ar() ? 'تمت إضافة الجلسة للتقويم' : 'Added to calendar');
}

render();
})();
