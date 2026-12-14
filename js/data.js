/* DX Forward Jordan 2027 — demo data. Speakers, sponsors, attendees and times are SAMPLE content. */
const U = (id, w = 800) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=70`;

const EVENT = {
  start: '2027-04-10T09:00:00+03:00',
  name: { ar: 'دي إكس فورورد الأردن 2027', en: 'DX Forward Jordan 2027' },
  tag: { ar: 'ملتقى التحول الرقمي الناجح', en: 'Successful Digital Transformation Forum' },
  slogan: { ar: 'من الفكرة إلى التنفيذ', en: 'From Idea to Execution' },
  date: { ar: 'السبت 10 نيسان 2027', en: 'Saturday, 10 April 2027' },
  venue: { ar: 'فندق لو رويال عمّان', en: 'Le Royal Hotel Amman' },
  city: { ar: 'عمّان، الأردن', en: 'Amman, Jordan' },
  organizer: { ar: 'مسارات سالتوس لإدارة المعارض والفعاليات', en: 'Saltus Pathway for Exhibition and Event Management' },
  ticket: 250, currency: { ar: 'د.أ', en: 'JOD' },
  lat: 31.9533997, lng: 35.9090248,
  hero: U('1572905421176-6fa2f11a236e', 1100),
  city2: U('1768451673681-7e793a7f4900', 1000),
};

const TRACKS = {
  roadmap: { ar: 'خرائط الطريق', en: 'Roadmaps', c: '#2ad1c2' },
  ai: { ar: 'الذكاء الاصطناعي', en: 'Artificial Intelligence', c: '#7c8cff' },
  mfg: { ar: 'التصنيع الذكي', en: 'Smart Manufacturing', c: '#ffb547' },
  cx: { ar: 'تجربة العميل', en: 'Customer Experience', c: '#ff7a9c' },
  data: { ar: 'البيانات', en: 'Data', c: '#38bdf8' },
  fin: { ar: 'التمويل الرقمي', en: 'Digital Finance', c: '#34d399' },
  cyber: { ar: 'الأمن السيبراني', en: 'Cybersecurity', c: '#f87171' },
  cloud: { ar: 'السحابة', en: 'Cloud', c: '#60a5fa' },
  auto: { ar: 'أتمتة الخدمة', en: 'Service Automation', c: '#c084fc' },
  people: { ar: 'الإنسان والتغيير', en: 'People & Change', c: '#fbbf24' },
  main: { ar: 'الجلسة العامة', en: 'Plenary', c: '#e2e8f0' },
  break: { ar: 'استراحة', en: 'Break', c: '#94a3b8' },
};

const ROOMS = {
  A: { ar: 'القاعة الكبرى', en: 'Grand Ballroom' },
  B: { ar: 'قاعة الجلسات العملية', en: 'Practical Sessions Hall' },
  F: { ar: 'بهو المعرض', en: 'Exhibition Foyer' },
};

const SPEAKERS = [
  { id: 'sp1', n: { ar: 'د. ليث الحمّود', en: 'Dr. Laith Al-Hammoud' }, t: { ar: 'رئيس التحول الرقمي', en: 'Chief Digital Officer' }, o: { ar: 'مجموعة صناعية أردنية', en: 'Jordanian industrial group' }, img: U('1560250097-0b93528c311a', 400) },
  { id: 'sp2', n: { ar: 'رنا خوري', en: 'Rana Khoury' }, t: { ar: 'مديرة البيانات والتحليلات', en: 'Head of Data & Analytics' }, o: { ar: 'بنك تجاري', en: 'Commercial bank' }, img: U('1573496359142-b8d87734a5a2', 400) },
  { id: 'sp3', n: { ar: 'م. عمر النابلسي', en: 'Eng. Omar Nabulsi' }, t: { ar: 'خبير الذكاء الاصطناعي', en: 'AI Lead' }, o: { ar: 'شركة تقنية', en: 'Technology company' }, img: U('1519085360753-af0119f7cbe7', 400) },
  { id: 'sp4', n: { ar: 'سارة العبادي', en: 'Sara Al-Abbadi' }, t: { ar: 'مديرة تجربة العملاء', en: 'Customer Experience Director' }, o: { ar: 'شركة اتصالات', en: 'Telecom operator' }, img: U('1573497019940-1c28c88b4f3e', 400) },
  { id: 'sp5', n: { ar: 'خالد المصري', en: 'Khaled Al-Masri' }, t: { ar: 'مدير أمن المعلومات', en: 'CISO' }, o: { ar: 'مؤسسة مالية', en: 'Financial institution' }, img: U('1500648767791-00dcc994a43e', 400) },
  { id: 'sp6', n: { ar: 'د. هبة الزعبي', en: 'Dr. Hiba Al-Zoubi' }, t: { ar: 'أستاذة نظم المعلومات', en: 'Professor of Information Systems' }, o: { ar: 'جامعة أردنية', en: 'Jordanian university' }, img: U('1573496358961-3c82861ab8f4', 400) },
  { id: 'sp7', n: { ar: 'يزن الطراونة', en: 'Yazan Tarawneh' }, t: { ar: 'مهندس حلول سحابية', en: 'Cloud Solutions Architect' }, o: { ar: 'مزوّد خدمات سحابية', en: 'Cloud provider' }, img: U('1595211877493-41a4e5f236b3', 400) },
  { id: 'sp8', n: { ar: 'لينا حدّاد', en: 'Lina Haddad' }, t: { ar: 'مديرة الموارد البشرية والتغيير', en: 'HR & Change Director' }, o: { ar: 'شركة خدمات', en: 'Services company' }, img: U('1627161683077-e34782c24d81', 400) },
  { id: 'sp9', n: { ar: 'فراس العمري', en: 'Firas Al-Omari' }, t: { ar: 'مدير العمليات', en: 'COO' }, o: { ar: 'شركة لوجستية', en: 'Logistics company' }, img: U('1790597037801-547c3eb30a7e', 400) },
  { id: 'sp10', n: { ar: 'ديما سلامة', en: 'Dima Salameh' }, t: { ar: 'رئيسة المدفوعات الرقمية', en: 'Head of Digital Payments' }, o: { ar: 'مزوّد مدفوعات', en: 'Payments provider' }, img: U('1760543998147-117ae5649c5c', 400) },
];

const S = (o) => o;
const SESSIONS = [
  S({ id: 'reg', time: '08:00', end: '09:00', room: 'F', tr: 'break', t: { ar: 'التسجيل واستلام البطاقات والقهوة', en: 'Registration, badges & coffee' }, d: { ar: 'امسح رمز QR الخاص بك عند المدخل لاستلام بطاقتك.', en: 'Scan your QR at the entrance to collect your badge.' } }),
  S({ id: 'open', time: '09:00', end: '09:40', room: 'A', tr: 'main', img: U('1540575467063-178a50c2df87'), sp: ['sp1'], t: { ar: 'الافتتاح: من الفكرة إلى التنفيذ', en: 'Opening: From Idea to Execution' }, d: { ar: 'كلمة الجهة المنظمة وإطلاق أعمال الملتقى، وعرض منهجية الجلسات العملية وخطة الـ 90 يوماً.', en: 'Organizer welcome, forum launch and an overview of the practical-session method and the 90-day plan.' } }),
  S({ id: 's1', n: '01', time: '09:45', end: '10:30', room: 'A', tr: 'roadmap', img: U('1532622785990-d2c36a76f5a6'), sp: ['sp1', 'sp9'], t: { ar: 'من فكرة رقمية إلى خطة طريق قابلة للتنفيذ', en: 'From a Digital Idea to an Implementable Roadmap' }, d: { ar: 'كيف نحدد المشكلة الرقمية، ونرتّب أولويات المبادرات، ونختار المشروع الأول، ونبني دراسة الجدوى، ونحدد المسؤوليات، ونضع خطة تنفيذ لمدة 90 يوماً.', en: 'How to define a digital problem, prioritize initiatives, select the first project, build a business case, assign accountability, and develop a 90-day implementation plan.' } }),
  S({ id: 's3', n: '03', time: '09:45', end: '10:30', room: 'B', tr: 'mfg', img: U('1581091212991-8891c7d4bd9b'), sp: ['sp9'], t: { ar: 'المصنع الذكي: تحويل البيانات إلى إنتاجية وربحية', en: 'The Smart Factory: Turning Data into Productivity and Profitability' }, d: { ar: 'أتمتة خطوط الإنتاج، وإنترنت الأشياء، والصيانة التنبؤية، وتحسين الجودة، وإدارة المخزون، وسلاسل التوريد، وتكامل الأنظمة الصناعية والإدارية.', en: 'Production-line automation, the Internet of Things, predictive maintenance, quality improvement, inventory management, supply chains, and integration of industrial and administrative systems.' } }),
  S({ id: 's2', n: '02', time: '10:30', end: '11:15', room: 'A', tr: 'ai', img: U('1694903089438-bf28d4697d9a'), sp: ['sp3', 'sp2'], t: { ar: 'الذكاء الاصطناعي: من التجربة إلى قيمة أعمال قابلة للقياس', en: 'Artificial Intelligence: From Experimentation to Measurable Business Value' }, d: { ar: 'اختيار حالات الاستخدام المناسبة والانتقال بالذكاء الاصطناعي من تجربة محدودة إلى قيمة عملية، مع التركيز على جودة البيانات والحاكمية وحماية المعلومات وقياس العائد.', en: 'Selecting suitable use cases and moving AI from a limited experiment to practical value, with a focus on data quality, governance, information protection, and return measurement.' } }),
  S({ id: 's4', n: '04', time: '10:30', end: '11:15', room: 'B', tr: 'cx', img: U('1509017174183-0b7e0278f1ec'), sp: ['sp4'], t: { ar: 'من العمليات التقليدية إلى تجربة عميل رقمية متكاملة', en: 'From Traditional Operations to an Integrated Digital Customer Experience' }, d: { ar: 'إدارة علاقات العملاء، وأتمتة البيع والخدمة، والفوترة والتحصيل الإلكتروني، والقنوات الرقمية، ومراكز الاتصال، وقياس رضا العملاء.', en: 'Customer relationship management, sales and service automation, electronic billing and collection, digital channels, contact centers, and customer satisfaction measurement.' } }),
  S({ id: 'cof', time: '11:15', end: '11:45', room: 'F', tr: 'break', img: U('1515169067868-5387ec356754'), t: { ar: 'استراحة قهوة وتواصل وزيارة المعرض', en: 'Coffee, networking & exhibition' }, d: { ar: 'وقت مخصص للقاءات المحجوزة عبر التطبيق وزيارة أجنحة الرعاة.', en: 'Time for meetings booked in the app and sponsor booth visits.' } }),
  S({ id: 's5', n: '05', time: '11:45', end: '12:30', room: 'A', tr: 'data', img: U('1558494949-ef010cbdcc31'), sp: ['sp2', 'sp6'], t: { ar: 'من بيانات مجزأة إلى قرارات مؤسسية موثوقة', en: 'From Fragmented Data to Trusted Institutional Decisions' }, d: { ar: 'جودة البيانات، وملكية البيانات، وتكامل الأنظمة، ولوحات المؤشرات، وقابلية التشغيل البيني، والأنظمة القديمة، والانتقال من التقارير إلى التنبؤ.', en: 'Data quality, data ownership, systems integration, dashboards, interoperability, legacy systems, and the transition from reporting to forecasting.' } }),
  S({ id: 's6', n: '06', time: '11:45', end: '12:30', room: 'B', tr: 'fin', img: U('1556742521-9713bf272865'), sp: ['sp10'], t: { ar: 'الخدمات المالية الرقمية: السرعة والثقة والأمان', en: 'Digital Financial Services: Speed, Trust, and Security' }, d: { ar: 'المدفوعات الرقمية، وتجربة العميل في الخدمات البنكية الرقمية، ومكافحة الاحتيال، والهوية الرقمية، والامتثال، وحماية البيانات، ودور الذكاء الاصطناعي في الخدمات المالية.', en: 'Digital payments, digital banking customer experience, fraud prevention, digital identity, compliance, data protection, and the role of AI in financial services.' } }),
  S({ id: 's7', n: '07', time: '12:30', end: '13:15', room: 'A', tr: 'cyber', img: U('1614064641938-3bbee52942c7'), sp: ['sp5'], t: { ar: 'الأمن السيبراني ليس وظيفة تقنية فقط: حماية استمرارية الأعمال', en: 'Cybersecurity Is Not Only an IT Function: Protecting Business Continuity' }, d: { ar: 'إدارة المخاطر، وحماية الحسابات والهويات، وأمن السحابة والأجهزة والشبكات، والاستجابة للحوادث، والنسخ الاحتياطي والاستعادة، وتوعية الموظفين.', en: 'Risk management, account and identity protection, cloud, device and network security, incident response, backup, recovery, and employee awareness.' } }),
  S({ id: 's8', n: '08', time: '12:30', end: '13:15', room: 'B', tr: 'cloud', img: U('1584169417032-d34e8d805e8b'), sp: ['sp7'], t: { ar: 'الانتقال إلى السحابة: قرار عمل أم قرار تقني؟', en: 'Moving to the Cloud: A Business Decision or a Technology Decision?' }, d: { ar: 'السحابة الهجينة، وإدارة الكلف، والأمن والامتثال، وترحيل الأنظمة القديمة، واستمرارية الأعمال، وتطوير الفرق الداخلية.', en: 'Hybrid cloud, cost management, security and compliance, legacy system migration, business continuity, and internal team development.' } }),
  S({ id: 'lun', time: '13:15', end: '14:15', room: 'F', tr: 'break', img: U('1531058020387-3be344556be6'), t: { ar: 'غداء وصلاة وتواصل', en: 'Lunch, prayer & networking' }, d: { ar: 'غداء في المطعم الرئيسي، ومصلى في الطابق الأول.', en: 'Lunch in the main restaurant, prayer room on the first floor.' } }),
  S({ id: 's9', n: '09', time: '14:15', end: '15:00', room: 'A', tr: 'auto', img: U('1571867424488-4565932edb41'), sp: ['sp4', 'sp3'], t: { ar: 'كيف تقلّل المؤسسة كلف الخدمة دون أن تفقد العميل؟', en: 'How Can an Organization Reduce Service Costs Without Losing the Customer?' }, d: { ar: 'نقاط الاحتكاك في رحلة العميل، وأتمتة الطلبات المتكررة، ومراكز الاتصال، والمساعدات الرقمية، والخدمة الذاتية، وقياس زمن الاستجابة وجودة الخدمة.', en: 'Customer journey friction points, automation of repetitive requests, contact centers, digital assistants, self-service, and measuring response time and service quality.' } }),
  S({ id: 's10', n: '10', time: '14:15', end: '15:00', room: 'B', tr: 'people', img: U('1681949287382-052ea3954a51'), sp: ['sp8', 'sp6'], t: { ar: 'التحول الرقمي يبدأ بالإنسان: المهارات والقيادة وتبنّي التغيير', en: 'Digital Transformation Starts with People: Skills, Leadership, and Change Adoption' }, d: { ar: 'مقاومة التغيير، ودور الإدارة الوسطى، والتدريب المرتبط بالوظيفة، وقياس تبنّي الأنظمة، وإعادة تصميم الأدوار، والمهارات الرقمية، وإدارة التغيير بعد الإطلاق.', en: 'Resistance to change, the role of middle management, job-related training, system adoption measurement, role redesign, digital skills, and post-launch change management.' } }),
  S({ id: 'close', time: '15:15', end: '16:00', room: 'A', tr: 'main', img: U('1582192730841-2a682d7375f9'), sp: ['sp1', 'sp8', 'sp2'], t: { ar: 'الخطوة التالية: خطط الـ 90 يوماً والختام', en: 'The Next Step: 90-day plans & closing' }, d: { ar: 'كل مؤسسة تخرج بأولوية واحدة وفريق مسؤول وخطة تنفيذ لتسعين يوماً، ثم الختام والتواصل.', en: 'Each organization leaves with one priority, an accountable team and a 90-day plan, then closing and networking.' } }),
];

const SPONSORS = [
  { id: 'nova', tier: 'diamond', n: 'NOVA CLOUD', s: { ar: 'حلول سحابية', en: 'Cloud solutions' }, c1: '#2ad1c2', c2: '#7c8cff', booth: 'D1', sess: 's8' },
  { id: 'qudra', tier: 'gold', n: 'QUDRA', s: { ar: 'أنظمة صناعية ذكية', en: 'Smart industrial systems' }, c1: '#ffb547', c2: '#ff7a59', booth: 'G1', sess: 's3' },
  { id: 'sanad', tier: 'gold', n: 'SANAD CYBER', s: { ar: 'أمن سيبراني', en: 'Cybersecurity' }, c1: '#f87171', c2: '#c084fc', booth: 'G2', sess: 's7' },
  { id: 'nabd', tier: 'silver', n: 'nabd.data', s: { ar: 'تحليلات البيانات', en: 'Data analytics' }, c1: '#38bdf8', c2: '#2ad1c2', booth: 'S1' },
  { id: 'fintra', tier: 'silver', n: 'Fintra Pay', s: { ar: 'مدفوعات رقمية', en: 'Digital payments' }, c1: '#34d399', c2: '#38bdf8', booth: 'S2' },
  { id: 'wadi', tier: 'silver', n: 'WADI LABS', s: { ar: 'أتمتة وذكاء اصطناعي', en: 'Automation & AI' }, c1: '#c084fc', c2: '#7c8cff', booth: 'S3' },
];
const TIERS = { diamond: { ar: 'الراعي الماسي', en: 'Diamond sponsor' }, gold: { ar: 'الرعاة الذهبيون', en: 'Gold sponsors' }, silver: { ar: 'الرعاة الفضيون', en: 'Silver sponsors' } };

const SECTORS = ['mfg', 'bank', 'tel', 'gov', 'health', 'edu', 'log', 'start'];
const SECTOR_N = {
  mfg: { ar: 'الصناعة والتصنيع', en: 'Manufacturing' }, bank: { ar: 'البنوك والتأمين', en: 'Banking & insurance' },
  tel: { ar: 'الاتصالات والتكنولوجيا', en: 'Telecom & tech' }, gov: { ar: 'جهات حكومية', en: 'Government' },
  health: { ar: 'الرعاية الصحية', en: 'Healthcare' }, edu: { ar: 'التعليم', en: 'Education' },
  log: { ar: 'اللوجستيات', en: 'Logistics' }, start: { ar: 'شركات ناشئة', en: 'Startups' },
};

const PEOPLE = [
  { id: 'p1', n: { ar: 'أحمد الرواشدة', en: 'Ahmad Rawashdeh' }, t: { ar: 'مدير تقنية المعلومات', en: 'IT Director' }, o: { ar: 'مصنع أدوية', en: 'Pharma manufacturer' }, sec: 'mfg', int: ['ai', 'mfg', 'data'], img: U('1629425733761-caae3b5f2e50', 300), m: 92 },
  { id: 'p2', n: { ar: 'نور الشريف', en: 'Nour Al-Sharif' }, t: { ar: 'رئيسة التحول الرقمي', en: 'Head of Digital' }, o: { ar: 'شركة تأمين', en: 'Insurance company' }, sec: 'bank', int: ['ai', 'cx', 'fin'], img: U('1765005204058-10418f5123c5', 300), m: 88 },
  { id: 'p3', n: { ar: 'محمد القضاة', en: 'Mohammad Qudah' }, t: { ar: 'مؤسس ومدير تنفيذي', en: 'Founder & CEO' }, o: { ar: 'شركة ناشئة في التقنية المالية', en: 'Fintech startup' }, sec: 'start', int: ['fin', 'cloud'], m: 81, ini: 'MQ' },
  { id: 'p4', n: { ar: 'ريم البطاينة', en: 'Reem Batayneh' }, t: { ar: 'مديرة البيانات', en: 'Data Manager' }, o: { ar: 'مستشفى خاص', en: 'Private hospital' }, sec: 'health', int: ['data', 'cyber'], img: U('1781888681811-332968760c2a', 300), m: 76 },
  { id: 'p5', n: { ar: 'طارق العزة', en: 'Tareq Azzeh' }, t: { ar: 'مدير العمليات', en: 'Operations Manager' }, o: { ar: 'شركة لوجستية', en: 'Logistics company' }, sec: 'log', int: ['auto', 'data'], m: 71, ini: 'TA' },
  { id: 'p6', n: { ar: 'سلمى الخطيب', en: 'Salma Khatib' }, t: { ar: 'مديرة الموارد البشرية', en: 'HR Manager' }, o: { ar: 'جامعة خاصة', en: 'Private university' }, sec: 'edu', int: ['people', 'ai'], img: U('1765005204227-bf58bcdd4449', 300), m: 68 },
  { id: 'p7', n: { ar: 'زيد المجالي', en: 'Zaid Majali' }, t: { ar: 'مدير أمن المعلومات', en: 'Security Manager' }, o: { ar: 'جهة حكومية', en: 'Government entity' }, sec: 'gov', int: ['cyber', 'cloud'], m: 64, ini: 'ZM' },
  { id: 'p8', n: { ar: 'هالة النمري', en: 'Hala Nimri' }, t: { ar: 'مديرة تجربة العملاء', en: 'CX Manager' }, o: { ar: 'شركة اتصالات', en: 'Telecom operator' }, sec: 'tel', int: ['cx', 'auto'], m: 59, ini: 'HN' },
];

const POLL = {
  q: { ar: 'ما أولوية مؤسستك الرقمية الأولى في 2027؟', en: "What is your organization's #1 digital priority for 2027?" },
  o: [
    { ar: 'الذكاء الاصطناعي', en: 'Artificial intelligence', v: 41 },
    { ar: 'البيانات ولوحات المؤشرات', en: 'Data & dashboards', v: 27 },
    { ar: 'الأمن السيبراني', en: 'Cybersecurity', v: 18 },
    { ar: 'تجربة العميل', en: 'Customer experience', v: 14 },
  ],
};

const QNA = [
  { id: 'q1', who: { ar: 'نور الشريف', en: 'Nour Al-Sharif' }, q: { ar: 'كيف نقيس عائد مشروع ذكاء اصطناعي في أول 90 يوماً؟', en: 'How do we measure the ROI of an AI project in the first 90 days?' }, v: 34 },
  { id: 'q2', who: { ar: 'أحمد الرواشدة', en: 'Ahmad Rawashdeh' }, q: { ar: 'ما أول خطوة عملية قبل تبنّي أي نموذج لغوي في مصنع؟', en: 'What is the first practical step before adopting a language model in a factory?' }, v: 21 },
  { id: 'q3', who: { ar: 'مجهول', en: 'Anonymous' }, q: { ar: 'كيف نحمي بيانات العملاء عند استخدام أدوات سحابية؟', en: 'How do we protect customer data when using cloud AI tools?' }, v: 17 },
];

const NOTIFS = [
  { ic: 'bolt', t: { ar: 'الجلسة 02 تبدأ بعد 10 دقائق', en: 'Session 02 starts in 10 minutes' }, b: { ar: 'الذكاء الاصطناعي — القاعة الكبرى', en: 'Artificial Intelligence — Grand Ballroom' }, ago: { ar: 'الآن', en: 'now' }, nw: 1 },
  { ic: 'chat', t: { ar: 'نور الشريف قبلت طلب التواصل', en: 'Nour Al-Sharif accepted your request' }, b: { ar: 'لقاء محجوز 11:20 عند الطاولة 4', en: 'Meeting booked 11:20 at table 4' }, ago: { ar: 'قبل 5 د', en: '5m ago' }, nw: 1 },
  { ic: 'poll', t: { ar: 'تصويت مباشر مفتوح الآن', en: 'Live poll is open' }, b: { ar: 'شارك برأيك في أولويات 2027', en: 'Share your view on 2027 priorities' }, ago: { ar: 'قبل 12 د', en: '12m ago' } },
  { ic: 'gift', t: { ar: 'زر جناح NOVA CLOUD', en: 'Visit the NOVA CLOUD booth' }, b: { ar: 'امسح رمز الجناح D1 واربح استشارة مجانية', en: 'Scan booth D1 and win a free consultation' }, ago: { ar: 'قبل 30 د', en: '30m ago' } },
  { ic: 'ticket', t: { ar: 'تذكرتك جاهزة', en: 'Your ticket is ready' }, b: { ar: 'اعرض رمز QR عند المدخل', en: 'Show your QR at the entrance' }, ago: { ar: 'أمس', en: 'yesterday' } },
];

const FIRST = ['سامي', 'ليلى', 'باسل', 'دانة', 'عمر', 'رزان', 'مالك', 'جود', 'فادي', 'تالا', 'كريم', 'ميس', 'أنس', 'ريما', 'وسيم', 'رغد', 'حمزة', 'لمى', 'إياد', 'شهد', 'معاذ', 'آية', 'قيس', 'بيان'];
const FIRST_EN = ['Sami', 'Layla', 'Basem', 'Dana', 'Omar', 'Razan', 'Malek', 'Joud', 'Fadi', 'Tala', 'Karim', 'Mais', 'Anas', 'Rima', 'Waseem', 'Raghad', 'Hamza', 'Lama', 'Iyad', 'Shahd', 'Moath', 'Aya', 'Qais', 'Bayan'];
const LAST = ['الحياري', 'العموش', 'الزيود', 'الفايز', 'الشوبكي', 'المومني', 'الكردي', 'الصمادي', 'عبيدات', 'الدويري', 'الخصاونة', 'النسور'];
const LAST_EN = ['Hiyari', 'Amoush', 'Zyoud', 'Fayez', 'Shobaki', 'Momani', 'Kurdi', 'Smadi', 'Obeidat', 'Duwairi', 'Khasawneh', 'Nsour'];
const ORGS = [{ ar: 'مجموعة صناعية', en: 'Industrial group' }, { ar: 'بنك', en: 'Bank' }, { ar: 'شركة اتصالات', en: 'Telecom' }, { ar: 'وزارة', en: 'Ministry' }, { ar: 'مستشفى', en: 'Hospital' }, { ar: 'جامعة', en: 'University' }, { ar: 'شركة شحن', en: 'Shipping co.' }, { ar: 'شركة ناشئة', en: 'Startup' }];
const REGS = Array.from({ length: 24 }, (_, i) => ({
  id: 'DX27-' + String(1042 + i * 7).padStart(5, '0'),
  n: { ar: FIRST[i] + ' ' + LAST[i % 12], en: FIRST_EN[i] + ' ' + LAST_EN[i % 12] },
  o: ORGS[i % 8], sec: SECTORS[i % 8],
  pay: ['card', 'apple', 'google', 'card', 'invite'][i % 5],
  in: i % 3 !== 0, at: `08:${String(5 + i * 2).padStart(2, '0')}`,
}));
