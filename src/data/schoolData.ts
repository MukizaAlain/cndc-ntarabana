import type { Lang } from '../i18n/LanguageContext';

export type Bilingual<T = string> = Record<Lang, T>;

export interface PriestLeader {
  period: Bilingual;
  name: string;
  title: Bilingual;
  isCurrent?: boolean;
}

export interface AcademicProgram {
  id: string;
  badge: Bilingual;
  title: Bilingual;
  shortDesc: Bilingual;
  subjects: Bilingual<string[]>;
  cohortInfo: Bilingual;
  feeNote: Bilingual;
  accent: 'navy' | 'emerald' | 'gold';
}

export interface NewsArticle {
  slug: string;
  category: Bilingual;
  date: Bilingual;
  title: Bilingual;
  excerpt: Bilingual;
  body: Bilingual<string[]>;
  mediaVariant: 'campus' | 'science' | 'chapel' | 'students';
  imageSrc?: string;
  imageAlt?: Bilingual;
}

export interface SchoolDocument {
  id: string;
  title: Bilingual;
  date: Bilingual;
  category: Bilingual;
  summary: Bilingual;
  sections: Bilingual<{ heading: string; points: string[] }[]>;
}

export interface FacilityItem {
  id: string;
  title: Bilingual;
  category: Bilingual;
  description: Bilingual;
  highlights: Bilingual<string[]>;
  mediaVariant: 'campus' | 'science' | 'library' | 'boarding' | 'chapel' | 'sports' | 'students';
  imageSrc?: string;
  imageAlt?: Bilingual;
}

export interface GalleryItem {
  id: string;
  title: Bilingual;
  category: Bilingual;
  caption: Bilingual;
  mediaVariant: 'campus' | 'science' | 'library' | 'boarding' | 'chapel' | 'sports' | 'students';
  imageSrc?: string;
  imageAlt?: Bilingual;
}

export interface ReviewItem {
  id: string;
  name: string;
  role: Bilingual;
  rating: number;
  quote: Bilingual;
  photoDataUrl?: string;
  isUserSubmitted?: boolean;
}

export const SCHOOL_INFO = {
  shortName: 'CNDC Ntarabana',
  fullName: 'Collège Notre Dame Consolatrice de Ntarabana',
  phoneDisplay: '0783 452 932',
  phoneRaw: '0783452932',
  phoneHref: 'tel:+250783452932',
  foundedDate: {
    en: 'February 2, 2009',
    rw: '2 Gashyantare 2009',
  },
  govAidedDate: {
    en: 'February 3, 2010',
    rw: '3 Gashyantare 2010',
  },
  location: {
    en: 'Rongi Sector, Muhanga District, Southern Province, Rwanda',
    rw: 'Umurenge wa Rongi, Akarere ka Muhanga, Intara y’Amajyepfo, u Rwanda',
  },
  locationShort: {
    en: 'Rongi, Muhanga · Southern Province',
    rw: 'Rongi, Muhanga · Intara y’Amajyepfo',
  },
  ownership: {
    en: 'Catholic Church (Diocese of Kabgayi) · Government-Aided',
    rw: 'Kiliziya Gatolika (Diyosezi ya Kabgayi) · Ifatanya na Leta',
  },
  schoolType: {
    en: 'Mixed Boarding · Advanced Level (S4–S6)',
    rw: 'Ishuri Rihuriweho (Abahungu n’Abakobwa) · Icumbi · Icyiciro cya Kabiri (S4–S6)',
  },
  motto: 'Surge Illuminare',
  valuesLine: {
    en: 'Surge Illuminare · Knowledge · Discipline · Faith',
    rw: 'Surge Illuminare · Ubumenyi · Uburere · Ukwemera',
  },
  currentHead: 'Father André Mbarushimana',
  currentHeadRw: 'Padiri André Mbarushimana',
  studentsTotal: 476,
  studentsGirls: 252,
  studentsBoys: 224,
  studentsInitial: 120,
  yearsActive: 17,
};

export const UI_TEXT = {
  nav: {
    home: { en: 'Home', rw: 'Ahabanza' },
    about: { en: 'About', rw: 'Amateka' },
    academics: { en: 'Academics', rw: 'Amasomo' },
    facilities: { en: 'Facilities', rw: 'Ibikorwaremezo' },
    news: { en: 'News & Events', rw: 'Amakuru' },
    gallery: { en: 'Gallery', rw: 'Amafoto' },
    staff: { en: 'Leadership', rw: 'Ubuyobozi' },
    contact: { en: 'Contact', rw: 'Twandikire' },
  },
  topBar: {
    dioceseLabel: {
      en: 'Diocese of Kabgayi · Government-Aided Boarding School',
      rw: 'Diyosezi ya Kabgayi · Ishuri Rifashwa na Leta (Icumbi)',
    },
    switchLabel: { en: 'Kinyarwanda', rw: 'English' },
  },
  hero: {
    eyebrow: {
      en: 'DIOCESE OF KABGAYI · EST. 2009 · MUHANGA, RWANDA',
      rw: 'DIYOSEZI YA KABGAYI · RYASHINZWE 2009 · MUHANGA, RWANDA',
    },
    title: {
      en: 'Welcome to CNDC Ntarabana',
      rw: 'Ikaze muri CNDC Ntarabana',
    },
    subtitle: {
      en: 'Collège Notre Dame Consolatrice de Ntarabana — a Catholic, government-aided mixed boarding Advanced Level school forming capable young women and men rooted in science, discipline, and Christian values.',
      rw: 'Collège Notre Dame Consolatrice de Ntarabana — ishuri ry’icyiciro cya kabiri ry’abakobwa n’abahungu biga baba mu kigo, ryashinzwe na Diyosezi ya Kabgayi rikaba rifatanya na Leta gutanga ubumenyi buhamye, uburere n’indangagaciro za gikirisitu.',
    },
    ctaExplore: { en: 'Explore the School', rw: 'Menya Ishuri' },
    ctaContact: { en: 'Contact Us', rw: 'Twandikire' },
    ctaEnroll: { en: 'Admissions & Pathways', rw: 'Kwiyandikisha & Amashami' },
    badgeBoarding: {
      en: 'Mixed Boarding · S4, S5 & S6',
      rw: 'Abakobwa n’Abahungu · Icumbi · S4–S6',
    },
  },
  stats: {
    sectionTitle: {
      en: 'Our School in Numbers',
      rw: 'Ishuri mu Mibare',
    },
    students: { en: 'Students Enrolled', rw: 'Abanyeshuri Biga' },
    studentsDetail: { en: '252 Girls · 224 Boys (from 120 in 2009)', rw: 'Abakobwa 252 · Abahungu 224 (kuva ku 120 mu 2009)' },
    years: { en: 'Years of Formation', rw: 'Imyaka y’Uburere' },
    yearsDetail: { en: 'Founded February 2, 2009', rw: 'Ryatangiye 2 Gashyantare 2009' },
    pathways: { en: 'Science Learning Streams', rw: 'Amashami ya Siyansi' },
    pathwaysDetail: { en: 'Stream I & II + S6 MPG, MEG, MCB', rw: 'Stream I & II + S6 MPG, MEG, MCB' },
    classes: { en: 'Advanced Level Years', rw: 'Imyaka y’Icyiciro cya Kabiri' },
    classesDetail: { en: 'Senior 4, Senior 5 & Senior 6', rw: 'Umwaka wa 4, wa 5 n’uwa 6' },
  },
  home: {
    programsEyebrow: { en: 'ACADEMIC EXCELLENCE', rw: 'IREME RY’UBUREZI' },
    programsTitle: { en: 'Advanced Level Programs & Learning Pathways', rw: 'Amashami n’Imyigire (Learning Pathways)' },
    programsSubtitle: {
      en: 'Following Rwanda’s 2025/2026 Learning Pathways reform alongside our concluding 2026/2027 Senior 6 cohorts in MPG, MEG, and MCB.',
      rw: 'Ishuri rikurikiza gahunda y’uburezi ya Learning Pathways yatangiye mu 2025/2026, hamwe n’amasomo asoza umwaka wa gatandatu (MPG, MEG, MCB) muri 2026/2027.',
    },
    learnMore: { en: 'Learn more', rw: 'Soma birambuye' },
    viewAllAcademics: { en: 'Explore Full Curriculum & Admissions', rw: 'Reba Amasomo Yuzuye & Kwiyandikisha' },
    newsEyebrow: { en: 'SCHOOL LIFE & MILESTONES', rw: 'AMAKURU N’IBIKORWA' },
    newsTitle: { en: 'Latest News & Milestones', rw: 'Amakuru Agezweho n’Amateka' },
    readMore: { en: 'Read more', rw: 'Soma inkuru' },
    viewAllNews: { en: 'All News & Events', rw: 'Amakuru Yose' },
    docsEyebrow: { en: 'OFFICIAL INFORMATION', rw: 'INYANDIKO Z’ISHURI' },
    docsTitle: { en: 'Documents & School Notices', rw: 'Inyandiko n’Amatangazo' },
    viewDoc: { en: 'View', rw: 'Reba' },
    voicesEyebrow: { en: 'COMMUNITY VOICES', rw: 'IBITEKEREZO BY’UMURYANGO W’ISHURI' },
    voicesTitle: { en: 'Parents, Alumni & Community Reflections', rw: 'Ijambo ry’Ababyeyi, Abanyuze mu Ishuri n’Abafatanyabikorwa' },
    shareReview: { en: 'Share My Review', rw: 'Tanga Igitekerezo' },
  },
  popup: {
    badge: { en: '2026/2027 Academic Notice', rw: 'Itangazo ry’Umwaka wa 2026/2027' },
    title: {
      en: '2026/2027 Learning Pathways & Admissions Open for Inquiries',
      rw: 'Umwaka w’Amashuri 2026/2027: Learning Pathways & Kwakira Ibibazo',
    },
    body: {
      en: 'CNDC Ntarabana welcomes inquiries for Senior 4–6 Maths & Science Learning Pathways (Stream I: Physics–Chemistry–Biology–Math; Stream II: Physics–Geography–Economics–Math) while our Senior 6 class completes MPG, MEG, and MCB under Father André Mbarushimana.',
      rw: 'CNDC Ntarabana iha ikaze abifuza kumenya amakuru kuri gahunda ya Maths & Science (Stream I na Stream II) mu mwaka wa 2026/2027, mu gihe abanyeshuri bo mu wa gatandatu basoza amashami ya MPG, MEG na MCB bayobowe na Padiri André Mbarushimana.',
    },
    ctaPrimary: { en: 'View Academic Programs', rw: 'Reba Amashami' },
    ctaContact: { en: 'Call 0783 452 932', rw: 'Hamagara 0783 452 932' },
    close: { en: 'Close notice', rw: 'Funga itangazo' },
  },
  footer: {
    description: {
      en: 'A Catholic, government-aided mixed boarding Advanced Level school in Rongi Sector, Muhanga District, Diocese of Kabgayi — shining in knowledge, discipline, and Christian values since 2009.',
      rw: 'Ishuri ry’abakobwa n’abahungu biga baba mu kigo mu cyiciro cya kabiri (S4–S6), ryashinzwe na Diyosezi ya Kabgayi mu Murenge wa Rongi, Akarere ka Muhanga, rikaba rifatanya na Leta kuva mu 2010.',
    },
    quickLinks: { en: 'Quick Links', rw: 'Ibyihuse' },
    contactTitle: { en: 'Contact & Location', rw: 'Aho Duherereye' },
    phoneLabel: { en: 'Administration Phone', rw: 'Telefoni y’Ubuyobozi' },
    ownershipLabel: { en: 'Diocese & Status', rw: 'Nyir’ishuri & Imikorere' },
    copyright: {
      en: 'Collège Notre Dame Consolatrice de Ntarabana (CNDC Ntarabana). All rights reserved.',
      rw: 'Collège Notre Dame Consolatrice de Ntarabana (CNDC Ntarabana). Uburenganzira bwose burarinzwe.',
    },
    designedWith: {
      en: 'Designed with ♥ for CNDC Ntarabana',
      rw: 'Byateguwe n’urukundo ♥ kuri CNDC Ntarabana',
    },
  },
};

export const PRIEST_LEADERS: PriestLeader[] = [
  {
    period: { en: '2009 – 2011', rw: '2009 – 2011' },
    name: 'Father Bernard Hategekimana',
    title: {
      en: 'Founding Principal (Padiri Bernard Hategekimana) — Guided the opening of the school in Feb 2009 and the 2010 government-aided contract.',
      rw: 'Padiri Bernard Hategekimana — Umuyobozi wa mbere watangije ishuri muri Gashyantare 2009 n’amasezerano na Leta mu 2010.',
    },
  },
  {
    period: { en: '2011 – 2018', rw: '2011 – 2018' },
    name: 'Father Emmanuel Nzamurambaho',
    title: {
      en: 'Principal (Padiri Emmanuel Nzamurambaho) — Consolidated academic standards, campus growth, and the launch of MEG in 2018.',
      rw: 'Padiri Emmanuel Nzamurambaho — Yateje imbere ireme ry’imyigire, inyubako z’ishuri n’itangizwa rya MEG mu 2018.',
    },
  },
  {
    period: { en: '2019 – 2020', rw: '2019 – 2020' },
    name: 'Father René Mupenzi Marie Rudahunga',
    title: {
      en: 'Principal (Padiri Rudahunga René Mupenzi Marie) — Strengthened discipline and Christian formation.',
      rw: 'Padiri Rudahunga René Mupenzi Marie — Yashimangiye ikinyabupfura n’uburere bwa gikirisitu.',
    },
  },
  {
    period: { en: '2020', rw: '2020' },
    name: 'Father Jean Baptiste Habimfura',
    title: {
      en: 'Principal (Padiri Jean Baptiste Habimfura) — Led the school community during 2020.',
      rw: 'Padiri Jean Baptiste Habimfura — Yayoboye umuryango w’ishuri mu mwaka wa 2020.',
    },
  },
  {
    period: { en: '2020 – 2026', rw: '2020 – 2026' },
    name: 'Father Jean de Dieu Ngaboyamahina',
    title: {
      en: 'Principal (Padiri Jean de Dieu Ngaboyamahina) — Oversaw the launch of MCB (2022) and transition to the 2025/2026 Learning Pathways.',
      rw: 'Padiri Jean de Dieu Ngaboyamahina — Yayoboye itangizwa rya MCB (2022) n’ishyirwa mu bikorwa rya Learning Pathways muri 2025/2026.',
    },
  },
  {
    period: { en: '2026 – Present', rw: '2026 – Kugeza ubu' },
    name: 'Father André Mbarushimana',
    title: {
      en: 'Current Head of School (Padiri André Mbarushimana) — Leading CNDC Ntarabana into its 2026/2027 chapter of science excellence and holistic education.',
      rw: 'Padiri André Mbarushimana — Umuyobozi w’ishuri muri iki gihe, ukomeza guteza imbere siyansi, discipline n’uburere bwuzuye.',
    },
    isCurrent: true,
  },
];

export const ACADEMIC_PROGRAMS: AcademicProgram[] = [
  {
    id: 'stream-one',
    badge: { en: 'Learning Pathway · S4 & S5', rw: 'Learning Pathway · S4 & S5' },
    title: {
      en: 'Maths & Science — Stream One',
      rw: 'Maths & Science — Icyiciro cya Mbere (Stream I)',
    },
    shortDesc: {
      en: 'Core natural and physical sciences pathway preparing students for medicine, engineering, biotechnology, and pure sciences.',
      rw: 'Ishami rya siyansi n’imibare ritegura abanyeshuri mu buganga, ubwubatsi bw’ikoranabuhanga, ibinyabuzima n’ubumenyi shingiro.',
    },
    subjects: {
      en: ['Mathematics', 'Physics', 'Chemistry', 'Biology'],
      rw: ['Imibare (Mathematics)', 'Ubugenge (Physics)', 'Ubutabire (Chemistry)', 'Ibinyabuzima (Biology)'],
    },
    cohortInfo: {
      en: 'Introduced under the 2025/2026 Rwanda Learning Pathways reform; active in Senior 4 and Senior 5 during 2026/2027.',
      rw: 'Ryatangijwe muri gahunda ya Learning Pathways 2025/2026; ubu riri mu mwaka wa 4 n’uwa 5 muri 2026/2027.',
    },
    feeNote: {
      en: 'Government-Aided Boarding · Contact 0783 452 932 for official term fees',
      rw: 'Ishuri rifashwa na Leta (Icumbi) · Hamagara 0783 452 932 umenye amafaranga y’igihembwe',
    },
    accent: 'emerald',
  },
  {
    id: 'stream-two',
    badge: { en: 'Learning Pathway · S4 & S5', rw: 'Learning Pathway · S4 & S5' },
    title: {
      en: 'Maths & Science — Stream Two',
      rw: 'Maths & Science — Icyiciro cya Kabiri (Stream II)',
    },
    shortDesc: {
      en: 'Applied quantitative and earth-sciences pathway combining mathematics and physics with geography and economics.',
      rw: 'Ishami rihuza imibare n’ubugenge hamwe n’ubumenyi bw’isi n’ubukungu mu gutegura abahanga mu igenamigambi n’ikoranabuhanga.',
    },
    subjects: {
      en: ['Mathematics', 'Physics', 'Geography', 'Economics'],
      rw: ['Imibare (Mathematics)', 'Ubugenge (Physics)', 'Ubumenyi bw’Isi (Geography)', 'Ubukungu (Economics)'],
    },
    cohortInfo: {
      en: 'Introduced under the 2025/2026 Rwanda Learning Pathways reform; active in Senior 4 and Senior 5 during 2026/2027.',
      rw: 'Ryatangijwe muri gahunda ya Learning Pathways 2025/2026; ubu riri mu mwaka wa 4 n’uwa 5 muri 2026/2027.',
    },
    feeNote: {
      en: 'Government-Aided Boarding · Contact 0783 452 932 for official term fees',
      rw: 'Ishuri rifashwa na Leta (Icumbi) · Hamagara 0783 452 932 umenye amafaranga y’igihembwe',
    },
    accent: 'navy',
  },
  {
    id: 'legacy-s6',
    badge: { en: 'Legacy Combinations · S6 (2026/2027)', rw: 'Amashami Asoza · S6 (2026/2027)' },
    title: {
      en: 'MPG · MEG · MCB Senior 6 Cohort',
      rw: 'MPG · MEG · MCB (Umwaka wa Gatandatu)',
    },
    shortDesc: {
      en: 'Our founding and established combinations—MPG (2009), MEG (2018), and MCB (2022)—completing Senior 6 in 2026/2027.',
      rw: 'Amashami yakurikiranye mu mateka y’ishuri—MPG (2009), MEG (2018), na MCB (2022)—asoza umwaka wa 6 muri 2026/2027.',
    },
    subjects: {
      en: [
        'MPG: Maths · Physics · Geography (Est. 2009)',
        'MEG: Maths · Economics · Geography (Est. 2018)',
        'MCB: Maths · Chemistry · Biology (Est. 2022)',
      ],
      rw: [
        'MPG: Imibare · Ubugenge · Ubumenyi bw’Isi (2009)',
        'MEG: Imibare · Ubukungu · Ubumenyi bw’Isi (2018)',
        'MCB: Imibare · Ubutabire · Ibinyabuzima (2022)',
      ],
    },
    cohortInfo: {
      en: 'Completing the final Senior 6 national examination cycle before full Learning Pathways transition.',
      rw: 'Abanyeshuri basoza icyiciro cya gatandatu (S6) muri izi combinations mbere y’uko Learning Pathways zihariye imyaka yose.',
    },
    feeNote: {
      en: 'Government-Aided Boarding · Contact 0783 452 932 for official term fees',
      rw: 'Ishuri rifashwa na Leta (Icumbi) · Hamagara 0783 452 932 umenye amafaranga y’igihembwe',
    },
    accent: 'gold',
  },
];

export const HISTORY_SECTIONS = {
  introTitle: {
    en: 'Founding & Partnership (2009–2010)',
    rw: 'Intangiriro n’Ubufatanye na Leta (2009–2010)',
  },
  introParagraphs: {
    en: [
      'CNDC Ntarabana (Collège Notre Dame Consolatrice de Ntarabana) is a Catholic school belonging to the Diocese of Kabgayi, operating in partnership with the Government of Rwanda under a formal agreement. Its vision is to provide sound upbringing and solid knowledge, driven by the goal that the school shines and illuminates in learning, character formation, and holistic development.',
      'The school officially began operations on February 2, 2009. At its founding, it was led and supported by the Diocese of Kabgayi with the mission of offering education that helps young people grow in knowledge, moral upbringing, and Christian values.',
      'On February 3, 2010, CNDC Ntarabana became a Government-Aided school by agreement, strengthening educational quality and expanding institutional capacity.',
    ],
    rw: [
      'CNDC Ntarabana ni ishuri rya Diyosezi ya Kabgayi rifatanya na Leta ku bw’amasezerano. Rifite icyerekezo cyo gutanga uburere n’ubumenyi buhamye n’intego yo guharanira ko ishuri ribengerana kandi rikamurika mu bijyanye n’ubumenyi, uburere n’iterambere.',
      'Ishuri rya CNDC Ntarabana ryatangiye gukora ku mugaragaro ku itariki ya 2 Gashyantare 2009. Mu ntangiriro, ryari ishuri riyobowe kandi rishyigikiwe na Diyosezi ya Kabgayi, hagamijwe gutanga uburezi bufasha urubyiruko gukura mu bumenyi, uburere no mu ndangagaciro za gikirisitu.',
      'Ku itariki ya 3 Gashyantare 2010, CNDC Ntarabana ryabaye ishuri rifashwa na Leta ku bw’amasezerano, hagamijwe guteza imbere ireme ry’uburezi no kongera ubushobozi bw’ishuri.',
    ],
  },
  academicEvolutionTitle: {
    en: 'Academic Structure & Growth (120 to 476 Students)',
    rw: 'Imiterere y’Ishuri mu Gutanga Ubumenyi (Kuva kuri 120 kugeza kuri 476)',
  },
  academicEvolutionParagraphs: {
    en: [
      'From its very beginning, Collège Notre Dame Consolatrice de Ntarabana opened as an Upper Secondary (Advanced Level) school, and it continues to focus exclusively on S4, S5, and S6 today. Its academic combinations evolved across three milestones: MPG (2009), MEG (2018), and MCB (2022).',
      'Following Rwanda’s 2025/2026 national education reform introducing Learning Pathways, CNDC Ntarabana adopted Maths and Science: Stream One (Mathematics, Physics, Chemistry, and Biology) and Stream Two (Mathematics, Physics, Geography, and Economics).',
      'In the 2026/2027 academic year, students enrolled in MPG, MEG, and MCB are in Senior 6, while students in the Learning Pathways (Maths & Science — Stream I and Stream II) have reached Senior 5 alongside incoming Senior 4 cohorts.',
      'Having opened its doors with 120 students in 2009, the school now serves 476 boarding students—comprising 252 girls and 224 boys.',
    ],
    rw: [
      'Collège Notre Dame Consolatrice de Ntarabana ku ikubitiro yatangiye ifite icyiciro cya kabiri cy’amashuri yisumbuye (S4–S6), kandi kugeza na n’ubu ni ko bikimeze. Amashami yabanje yagiye akurikirana atya: MPG (2009), MEG (2018), na MCB (2022).',
      'Mu mpinduka zabaye mu burezi mu mwaka wa 2025/2026 hashyizweho uburyo bwa Learning Pathways mu burezi bw’u Rwanda. Muri CNDC Ntarabana hahise hatangira Maths and Science: Stream One (Mathematics, Physics, Chemistry and Biology) na Stream Two (Maths, Physics, Geography and Economics).',
      'Muri uyu mwaka wa 2026/2027, abanyeshuri biga muri combinations zavuzwe haruguru (MPG–MEG–MCB) bageze mu mwaka wa gatandatu (S6), naho abiga mu buryo bwa Learning Pathways (Maths and Science — Stream I and II) bageze mu mwaka wa gatanu (S5).',
      'Iri shuri ryatangiye rifite abana 120, ubu rifite abanyeshuri 476 barimo abakobwa 252 n’abahungu 224.',
    ],
  },
  conclusionTitle: {
    en: 'Legacy, Mission & Holistic Formation',
    rw: 'Umwanzuro & Umurage w’Uburere Bwuzuye',
  },
  conclusionParagraphs: {
    en: [
      'Since its founding in 2009, CNDC Ntarabana has spent more than seventeen years fulfilling its mission of educating and raising young people. Being founded by the Diocese of Kabgayi and partnering with the Government since 2010 has enabled the school to sustain quality education and steady growth.',
      'Every priest appointed to lead CNDC Ntarabana has contributed to advancing teaching and learning, upholding discipline, nurturing Christian values, strengthening collaboration among school, parents, alumni, and partners, and expanding campus infrastructure.',
      'The history of CNDC Ntarabana is an ongoing journey shared by the Diocese, the State, school leaders, teachers and staff, current students and alumni, parents, and partners—preserving a noble heritage that forms students with knowledge, discipline, good character, faith, and readiness to serve the Church and the Nation.',
    ],
    rw: [
      'Kuva ryashingwa mu mwaka wa 2009, ishuri rya CNDC Ntarabana rimaze imyaka isaga cumi n’irindwi rikora umurimo w’uburezi no kurera abana. Kuba ryarashinzwe na Diyosezi ya Kabgayi kandi rikagira ubufatanye na Leta kuva mu 2010 byafashije ishuri gukomeza inshingano yaryo yo gutanga uburezi bufite ireme.',
      'Buri muyobozi yagize uruhare mu iterambere rya CNDC Ntarabana, haba mu guteza imbere imyigire n’imyigishirize, kwimakaza discipline, kurera abanyeshuri mu ndangagaciro za gikirisitu, guteza imbere imikoranire n’ababyeyi n’abafatanyabikorwa, no kwagura inyubako.',
      'Ni umurage n’umuco mwiza ukwiye kubungabungwa kugira ngo CNDC Ntarabana ikomeze kuba ishuri ryubaka umunyeshuri ufite ubumenyi, discipline, indangagaciro nziza, ukwemera n’ubushobozi bwo gutanga umusanzu mu iterambere ry’igihugu—umwana unogeye Imana n’abantu, ushoboye kandi ushobotse Kiliziya n’igihugu bifuza.',
    ],
  },
};

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    slug: 'learning-pathways-2026-2027-academic-year',
    category: { en: 'Academics', rw: 'Amasomo' },
    date: { en: 'Academic Year 2026/2027', rw: 'Umwaka wa 2026/2027' },
    title: {
      en: 'Maths & Science Learning Pathways Advance to Senior 5 Alongside Final S6 Cohort',
      rw: 'Gahunda ya Maths & Science Learning Pathways Yageze mu wa Gatanu Hamwe na S6 ya MPG, MEG na MCB',
    },
    excerpt: {
      en: 'Following Rwanda’s 2025/2026 Learning Pathways reform, Stream I and Stream II students progress into S5 while S6 completes MPG, MEG, and MCB.',
      rw: 'Nyuma y’impinduka za Learning Pathways zo mu 2025/2026, abanyeshuri ba Stream I na II bageze mu wa 5 mu gihe abo muri S6 basoza MPG, MEG na MCB.',
    },
    body: {
      en: [
        'In alignment with Rwanda’s 2025/2026 curriculum reform introducing Learning Pathways across secondary education, CNDC Ntarabana transitioned its incoming Advanced Level cohorts into two focused scientific pathways: Maths & Science Stream One (Mathematics, Physics, Chemistry, and Biology) and Maths & Science Stream Two (Mathematics, Physics, Geography, and Economics).',
        'During the 2026/2027 academic year, students enrolled under the Learning Pathways model have progressed to Senior 5, joined by new Senior 4 students entering Stream I and Stream II.',
        'At the same time, our Senior 6 class represents the concluding cohort of CNDC Ntarabana’s established subject combinations: MPG (introduced in 2009), MEG (2018), and MCB (2022). Today, the school proudly educates 476 boarding students—252 girls and 224 boys.',
      ],
      rw: [
        'Mu rwego rwo gushyira mu bikorwa impinduka z’uburezi zatangiye mu mwaka wa 2025/2026 zizwi nka Learning Pathways, CNDC Ntarabana yatangije amashami abiri ya siyansi: Maths & Science Stream One (Mathematics, Physics, Chemistry and Biology) na Maths & Science Stream Two (Maths, Physics, Geography and Economics).',
        'Muri uyu mwaka w’amashuri wa 2026/2027, abanyeshuri batangiye muri iyi gahunda bageze mu mwaka wa gatanu (S5), biyongeraho abashya binjira mu mwaka wa kane (S4).',
        'Icyarimwe, abanyeshuri bacu bo mu mwaka wa gatandatu (S6) bakomeje gusoza amashami yari asanzwe: MPG (yatangiye 2009), MEG (2018), na MCB (2022). Kugeza ubu ishuri rifite abanyeshuri 476 barimo abakobwa 252 n’abahungu 224.',
      ],
    },
    mediaVariant: 'science',
    imageSrc: '/images/science-calculators.jpeg',
    imageAlt: {
      en: 'CNDC Ntarabana students using scientific calculators in mathematics and science coursework',
      rw: 'Abanyeshuri ba CNDC Ntarabana bakora imyitozo y’imibare na siyansi bakoresha za karikulatire',
    },
  },
  {
    slug: 'father-andre-mbarushimana-leadership-2026',
    category: { en: 'Leadership', rw: 'Ubuyobozi' },
    date: { en: '2026 Transition', rw: 'Umwaka wa 2026' },
    title: {
      en: 'Father André Mbarushimana Leads CNDC Ntarabana’s Next Chapter',
      rw: 'Padiri André Mbarushimana Yayoboye Icyiciro Gishya cya CNDC Ntarabana',
    },
    excerpt: {
      en: 'Continuing the Diocese of Kabgayi’s unbroken tradition of priestly leadership since 2009, Father André Mbarushimana assumes stewardship of the school.',
      rw: 'Mu gukomeza umurage w’abapadiri ba Diyosezi ya Kabgayi kuva mu 2009, Padiri André Mbarushimana yatangiye kuyobora CNDC Ntarabana.',
    },
    body: {
      en: [
        'Since its establishment by the Diocese of Kabgayi in February 2009, CNDC Ntarabana has been guided continuously by dedicated priests entrusted with nurturing academic excellence, discipline, and Christian character.',
        'In 2026, Father André Mbarushimana succeeded Father Jean de Dieu Ngaboyamahina (2020–2026) as Head of School, carrying forward a lineage of leadership that began with Father Bernard Hategekimana (2009–2011), Father Emmanuel Nzamurambaho (2011–2018), Father René Mupenzi Marie Rudahunga (2019–2020), and Father Jean Baptiste Habimfura (2020).',
        'Together with teachers, staff, parents, students, and alumni, the school remains committed to forming young women and men who excel intellectually and uphold moral integrity.',
      ],
      rw: [
        'Kuva ryashingwa na Diyosezi ya Kabgayi muri Gashyantare 2009, ishuri rya CNDC Ntarabana riyoborwa n’abapadiri bahabwa ubutumwa bwo guteza imbere ubumenyi, discipline n’indangagaciro za gikirisitu.',
        'Mu mwaka wa 2026, Padiri André Mbarushimana yasimbuye Padiri Jean de Dieu Ngaboyamahina (2020–2026) ku buyobozi bw’ishuri, akomereza ku murage w’abamubanjirije barimo Padiri Bernard Hategekimana (2009–2011), Padiri Emmanuel Nzamurambaho (2011–2018), Padiri Rudahunga René Mupenzi Marie (2019–2020), na Padiri Jean Baptiste Habimfura (2020).',
        'Hamwe n’abarezi, abakozi, ababyeyi n’abanyeshuri, ishuri rikomeje intego yo kurera umwana ushoboye mu bumenyi kandi wuje indangagaciro.',
      ],
    },
    mediaVariant: 'chapel',
    imageSrc: '/images/main-hall-study.jpeg',
    imageAlt: {
      en: 'CNDC Ntarabana students seated in the main study and assembly hall with teacher supervision',
      rw: 'Abanyeshuri ba CNDC Ntarabana mu cyumba kinini cy’imyigire n’ibizamini hamwe n’umwarimu',
    },
  },
  {
    slug: 'seventeen-years-of-growth-2009-2026',
    category: { en: 'Heritage', rw: 'Amateka' },
    date: { en: 'February 2, 2026', rw: '2 Gashyantare 2026' },
    title: {
      en: 'Seventeen Years of Faith, Science & Growth: From 120 to 476 Students',
      rw: 'Imyaka 17 y’Ukwemera, Ubumenyi n’Iterambere: Kuva ku Banyeshuri 120 kugeza kuri 476',
    },
    excerpt: {
      en: 'Marking over 17 years since CNDC Ntarabana opened in Rongi Sector in 2009 and entered its 2010 government-aided partnership.',
      rw: 'Kwizihiza imyaka isaga 17 ishuri rya CNDC Ntarabana ritangiye mu Murenge wa Rongi mu 2009 no gufatanya na Leta kuva mu 2010.',
    },
    body: {
      en: [
        'On February 2, 2009, Collège Notre Dame Consolatrice de Ntarabana welcomed its first cohort of 120 students in Rongi Sector, Muhanga District, under the sponsorship of the Diocese of Kabgayi.',
        'Exactly one year and one day later, on February 3, 2010, the school became government-aided by contract—broadening access and reinforcing academic quality.',
        'Today, more than seventeen years on, the school serves 476 boarding students (252 girls and 224 boys) across Senior 4, Senior 5, and Senior 6, continuing its mission to form citizens who honor God, serve society, and contribute meaningfully to Rwanda’s development.',
      ],
      rw: [
        'Ku wa 2 Gashyantare 2009, Collège Notre Dame Consolatrice de Ntarabana yakiriye abanyeshuri bayo ba mbere 120 mu Murenge wa Rongi, Akarere ka Muhanga, ku nkunga n’ubuyobozi bya Diyosezi ya Kabgayi.',
        'Nyuma y’umwaka umwe n’umunsi umwe, ku wa 3 Gashyantare 2010, ishuri ryabaye irifashwa na Leta ku bw’amasezerano kugira ngo ryagure ubushobozi n’ireme ry’uburezi.',
        'Nyuma y’imyaka isaga 17, ishuri rirerera abanyeshuri 476 baba mu kigo (abakobwa 252 n’abahungu 224) mu myaka ya S4, S5 na S6, rikomeza intego yo kurera umwana unogeye Imana n’abantu kandi ugira uruhare mu iterambere ry’igihugu.',
      ],
    },
    mediaVariant: 'campus',
    imageSrc: '/images/classroom-exam.jpeg',
    imageAlt: {
      en: 'CNDC Ntarabana students working diligently in a classroom under teacher supervision',
      rw: 'Abanyeshuri ba CNDC Ntarabana mu ishuri bakora imyitozo bayobowe n’umwarimu',
    },
  },
];

export const SCHOOL_DOCUMENTS: SchoolDocument[] = [
  {
    id: 'doc-pathways-2026',
    title: {
      en: '2026/2027 Academic Pathways & Combinations Guide',
      rw: 'Inyandiko Igaragaza Amashami ya 2026/2027 (Learning Pathways)',
    },
    date: { en: '2026/2027 Academic Year', rw: 'Umwaka wa 2026/2027' },
    category: { en: 'Academics', rw: 'Amasomo' },
    summary: {
      en: 'Official summary of S4–S5 Maths & Science Learning Pathways (Stream I & II) and S6 MPG, MEG, and MCB cohorts.',
      rw: 'Incamake y’amashami ya Maths & Science (Stream I & II) muri S4–S5 n’aya MPG, MEG na MCB muri S6.',
    },
    sections: {
      en: [
        {
          heading: 'Learning Pathways (S4 & S5 — Introduced 2025/2026)',
          points: [
            'Maths & Science — Stream One: Mathematics, Physics, Chemistry, and Biology.',
            'Maths & Science — Stream Two: Mathematics, Physics, Geography, and Economics.',
          ],
        },
        {
          heading: 'Concluding Legacy Combinations (S6 in 2026/2027)',
          points: [
            'MPG (Mathematics–Physics–Geography) — established in 2009.',
            'MEG (Mathematics–Economics–Geography) — established in 2018.',
            'MCB (Mathematics–Chemistry–Biology) — established in 2022.',
          ],
        },
        {
          heading: 'School Profile & Contact',
          points: [
            'Mixed Boarding Advanced Level School · Rongi Sector, Muhanga District, Southern Province.',
            'Administration Phone: 0783 452 932.',
          ],
        },
      ],
      rw: [
        {
          heading: 'Gahunda ya Learning Pathways (S4 & S5 — Yatangiye 2025/2026)',
          points: [
            'Maths & Science — Stream One: Mathematics, Physics, Chemistry na Biology.',
            'Maths & Science — Stream Two: Maths, Physics, Geography na Economics.',
          ],
        },
        {
          heading: 'Amashami Asoza Umwaka wa Gatandatu (S6 muri 2026/2027)',
          points: [
            'MPG (Imibare–Ubugenge–Ubumenyi bw’Isi) — yatangiye mu 2009.',
            'MEG (Imibare–Ubukungu–Ubumenyi bw’Isi) — yatangiye mu 2018.',
            'MCB (Imibare–Ubutabire–Ibinyabuzima) — yatangiye mu 2022.',
          ],
        },
        {
          heading: 'Umwirondoro w’Ishuri',
          points: [
            'Ishuri ry’abakobwa n’abahungu biga baba mu kigo · Umurenge wa Rongi, Akarere ka Muhanga.',
            'Telefoni y’ubuyobozi: 0783 452 932.',
          ],
        },
      ],
    },
  },
  {
    id: 'doc-admissions-guide',
    title: {
      en: 'Admissions, Boarding & Fee Inquiry Sheet',
      rw: 'Amabwiriza yo Kwiyandikisha, Icumbi & Amafaranga y’Ishuri',
    },
    date: { en: '2026 Intake', rw: 'Iyandikisha 2026' },
    category: { en: 'Admissions', rw: 'Kwiyandikisha' },
    summary: {
      en: 'Guidance for prospective S4–S6 families seeking placement, transfer details, and official government-aided boarding fees.',
      rw: 'Amakuru afasha ababyeyi n’abanyeshuri bifuza kwiga muri S4–S6, kwimura ikigo cyangwa kumenya amafaranga y’ishuri.',
    },
    sections: {
      en: [
        {
          heading: 'Eligibility & Levels',
          points: [
            'Advanced Level Secondary School (Senior 4, Senior 5, and Senior 6).',
            'Mixed school (girls and boys) operating as a full boarding campus.',
          ],
        },
        {
          heading: 'How to Inquire & Apply',
          points: [
            'Contact the School Administration directly at 0783 452 932 during working hours.',
            'State the student’s current/completed class (O-Level result slip for S4, or academic transcripts for S5/S6 transfers) and preferred Maths & Science stream.',
          ],
        },
        {
          heading: 'Fees & Government-Aided Status',
          points: [
            'CNDC Ntarabana is a Catholic Government-Aided school (contract with the Government of Rwanda since February 3, 2010).',
            'Official per-term boarding fee schedules are confirmed directly by the school Bursar/Administration at 0783 452 932.',
          ],
        },
      ],
      rw: [
        {
          heading: 'Ibyiciro Byakirwa',
          points: [
            'Icyiciro cya kabiri cy’amashuri yisumbuye (S4, S5 na S6).',
            'Abanyeshuri bose (abakobwa n’abahungu) biga baba mu kigo (Boarding).',
          ],
        },
        {
          heading: 'Uko Wakwiyandikisha Cyangwa Ugasaba Ikigo',
          points: [
            'Hamagara ubuyobozi bw’ishuri kuri 0783 452 932 mu masaha y’akazi.',
            'Tanga amakuru y’umunyeshuri (amanota y’ikizamini cya Leta gisoza O-Level kuri S4, cyangwa indangamanota ku bashaka kwimukira muri S5/S6) n’ishami yifuza (Stream I cyangwa II).',
          ],
        },
        {
          heading: 'Amafaranga y’Ishuri',
          points: [
            'CNDC Ntarabana ni ishuri rya Diyosezi ya Kabgayi rifashwa na Leta ku bw’amasezerano kuva ku wa 3 Gashyantare 2010.',
            'Umubare w’amafaranga y’igihembwe utangazwa n’ubuyobozi bw’ishuri kuri 0783 452 932.',
          ],
        },
      ],
    },
  },
  {
    id: 'doc-history-profile',
    title: {
      en: 'Historical Summary of CNDC Ntarabana (2009–2026)',
      rw: 'Incamake y’Amateka y’Ishuri rya CNDC Ntarabana (2009–2026)',
    },
    date: { en: '2026 Edition', rw: 'Inyandiko ya 2026' },
    category: { en: 'Heritage', rw: 'Amateka' },
    summary: {
      en: 'Complete bilingual history covering the 2009 founding by the Diocese of Kabgayi, 2010 state contract, academic milestones, and leadership priests.',
      rw: 'Amateka arambuye kuva mu 2009 rishingwa na Diyosezi ya Kabgayi, amasezerano na Leta mu 2010, amashami n’abapadiri bariyoboye.',
    },
    sections: {
      en: [
        {
          heading: 'Key Dates',
          points: [
            'February 2, 2009: Official opening under the Diocese of Kabgayi with 120 students and MPG combination.',
            'February 3, 2010: Became a Government-Aided school by contract.',
            '2018: Added MEG combination; 2022: Added MCB combination.',
            '2025/2026: Introduced Maths & Science Learning Pathways (Stream I & Stream II).',
          ],
        },
        {
          heading: 'Leadership Lineage',
          points: [
            '2009–2011: Father Bernard Hategekimana',
            '2011–2018: Father Emmanuel Nzamurambaho',
            '2019–2020: Father René Mupenzi Marie Rudahunga',
            '2020: Father Jean Baptiste Habimfura',
            '2020–2026: Father Jean de Dieu Ngaboyamahina',
            '2026–Present: Father André Mbarushimana',
          ],
        },
      ],
      rw: [
        {
          heading: 'Amatariki y’Ingenzi',
          points: [
            '2 Gashyantare 2009: Ishuri ryatangiye gukora rifite abanyeshuri 120 n’ishami rya MPG.',
            '3 Gashyantare 2010: Ryabaye ishuri rifashwa na Leta ku bw’amasezerano.',
            '2018: Hatangijwe ishami rya MEG; 2022: Hatangijwe ishami rya MCB.',
            '2025/2026: Hatangijwe Maths & Science Learning Pathways (Stream I & Stream II).',
          ],
        },
        {
          heading: 'Abapadiri Bayoboye Ishuri',
          points: [
            '2009–2011: Padiri Bernard Hategekimana',
            '2011–2018: Padiri Emmanuel Nzamurambaho',
            '2019–2020: Padiri Rudahunga René Mupenzi Marie',
            '2020: Padiri Jean Baptiste Habimfura',
            '2020–2026: Padiri Jean de Dieu Ngaboyamahina',
            '2026–Kugeza ubu: Padiri André Mbarushimana',
          ],
        },
      ],
    },
  },
];

export const FACILITIES_LIST: FacilityItem[] = [
  {
    id: 'science-spaces',
    title: {
      en: 'Science & Quantitative Learning Spaces',
      rw: 'Aho Bigira Siyansi n’Imibare',
    },
    category: { en: 'Academics', rw: 'Uburezi' },
    description: {
      en: 'Dedicated classrooms and practical study spaces supporting Mathematics, Physics, Chemistry, Biology, Geography, and Economics across Streams I & II and S6.',
      rw: 'Ibyumba by’amashuri n’ahakorerwa imyitozo ya siyansi bifasha abiga Imibare, Ubugenge, Ubutabire, Ibinyabuzima, Ubumenyi bw’Isi n’Ubukungu.',
    },
    highlights: {
      en: ['Supports Physics, Chemistry & Biology practicals', 'Focused S4–S6 science study environment'],
      rw: ['Biteza imbere imyitozo ngiro ya Siyansi', 'Bifasha abanyeshuri ba S4–S6 kwiga neza'],
    },
    mediaVariant: 'science',
    imageSrc: '/images/science-calculators.jpeg',
    imageAlt: {
      en: 'Students solving mathematics and science problems with scientific calculators',
      rw: 'Abanyeshuri biga imibare na siyansi bakoresha za karikulatire',
    },
  },
  {
    id: 'boarding-life',
    title: {
      en: 'Mixed Boarding Campus (Girls & Boys)',
      rw: 'Amacumbi y’Abakobwa n’Abahungu',
    },
    category: { en: 'Boarding', rw: 'Icumbi' },
    description: {
      en: 'Structured residential life in Rongi Sector accommodating 476 boarding students (252 girls and 224 boys) with attentive supervision, discipline, and daily study routines.',
      rw: 'Amacumbi yo mu Murenge wa Rongi yakira abanyeshuri 476 (abakobwa 252 n’abahungu 224) mu mutekano, discipline n’amasaha ateguye yo gusubiramo amasomo.',
    },
    highlights: {
      en: ['252 Girls & 224 Boys in structured boarding care', 'Supervised evening prep & campus discipline'],
      rw: ['Abakobwa 252 n’abahungu 224 bitabwaho neza', 'Gahunda y’amasomo ya nimugoroba na discipline'],
    },
    mediaVariant: 'boarding',
  },
  {
    id: 'chapel-formation',
    title: {
      en: 'Christian Formation & Spiritual Life',
      rw: 'Uburere bwa Gikirisitu n’Ubukristu',
    },
    category: { en: 'Faith & Values', rw: 'Ukwemera' },
    description: {
      en: 'Rooted in the Diocese of Kabgayi, campus spiritual life nurtures prayer, moral uprightness, and service—guided by priestly leadership since 2009.',
      rw: 'Ishuri rishingiye kuri Diyosezi ya Kabgayi ritoza abanyeshuri isengesho, indangagaciro nziza no kubaha Imana n’abantu kuva mu 2009.',
    },
    highlights: {
      en: ['Diocese of Kabgayi pastoral guidance', 'Moral & character education alongside academics'],
      rw: ['Ubujyanama bwa gishumba bwa Diyosezi ya Kabgayi', 'Uburere mbonerabupfura buherekeza amasomo'],
    },
    mediaVariant: 'chapel',
  },
  {
    id: 'library-study',
    title: {
      en: 'Main Study & Examination Hall',
      rw: 'Icyumba Kinini cy’Imyigire n’Ibizamini',
    },
    category: { en: 'Study Life', rw: 'Kwiga' },
    description: {
      en: 'Spacious brick hall supporting quiet study, supervised assessments, school assemblies, and collaborative revision for A-Level cohorts.',
      rw: 'Inyubako nini y’amategura ikorerwamo amasomo yo gusubiramo, ibizamini n’inama z’abanyeshuri mu ituze.',
    },
    highlights: {
      en: ['Dedicated A-Level assessment & revision hall', 'Peaceful learning environment in Rongi Sector'],
      rw: ['Gukora ibizamini no gusubiramo amasomo mu ituze', 'Umwuka mwiza mu Murenge wa Rongi'],
    },
    mediaVariant: 'library',
    imageSrc: '/images/main-hall-study.jpeg',
    imageAlt: {
      en: 'Spacious brick study and examination hall at CNDC Ntarabana',
      rw: 'Icyumba kinini cy’amategura abanyeshuri bigiramo bakanakoreramo ibizamini',
    },
  },
  {
    id: 'campus-grounds',
    title: {
      en: 'Brick Academic Classrooms',
      rw: 'Ibyumba by’Amashuri Bigezweho',
    },
    category: { en: 'Campus', rw: 'Ikigo' },
    description: {
      en: 'Well-lit brick classrooms equipped with chalkboards and wooden desks where teachers closely guide students across S4, S5, and S6.',
      rw: 'Ibyumba by’amashuri bifite urumuri ruhagije, ibibaho n’intebe bikomeye aho abarezi bakurikiranira hafi imyigire y’abanyeshuri ba S4, S5 na S6.',
    },
    highlights: {
      en: ['Expanded since the 2010 government partnership', 'Attentive classroom supervision'],
      rw: ['Zatejwe imbere kuva mu masezerano ya 2010', 'Imyigire ikurikiranwa neza n’abarezi'],
    },
    mediaVariant: 'campus',
    imageSrc: '/images/classroom-exam.jpeg',
    imageAlt: {
      en: 'CNDC Ntarabana brick classroom with students writing and a teacher supervising',
      rw: 'Icyumba cy’ishuri cya CNDC Ntarabana abanyeshuri bandika bayobowe n’umwarimu',
    },
  },
  {
    id: 'student-community',
    title: {
      en: 'Focused Student Learning Community',
      rw: 'Umuryango w’Abanyeshuri Bakorana Umwete',
    },
    category: { en: 'Student Life', rw: 'Ubuzima mu Kigo' },
    description: {
      en: 'A disciplined academic culture where girls and boys study side-by-side, building confidence, responsibility, and readiness for national examinations.',
      rw: 'Umuco w’ubwitonzi n’umwete aho abakobwa n’abahungu bigana ikinyabupfura, kwigirira icyizere no gutegura ibizamini bya Leta.',
    },
    highlights: {
      en: ['Holistic development of mind, body & spirit', 'Strong parent–school–alumni partnership'],
      rw: ['Iterambere ry’ubwenge, umubiri n’umutima', 'Ubufatanye bw’ishuri, ababyeyi n’abanyuze mu ishuri'],
    },
    mediaVariant: 'students',
    imageSrc: '/images/classroom-focus.jpeg',
    imageAlt: {
      en: 'Focused boys and girls studying in uniform at CNDC Ntarabana',
      rw: 'Abahungu n’abakobwa bigana umwete mu myenda y’ishuri muri CNDC Ntarabana',
    },
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: { en: 'Classroom Learning & Supervision', rw: 'Imyigire mu Ishuri n’Ubujyanama' },
    category: { en: 'Academics', rw: 'Amasomo' },
    caption: {
      en: 'Students in CNDC Ntarabana uniform completing written classwork under teacher supervision.',
      rw: 'Abanyeshuri ba CNDC Ntarabana mu mwambaro w’ishuri bakora imyitozo bayobowe n’umwarimu.',
    },
    mediaVariant: 'campus',
    imageSrc: '/images/classroom-exam.jpeg',
    imageAlt: {
      en: 'Students writing at wooden desks in a brick classroom with a teacher observing',
      rw: 'Abanyeshuri bandika ku ntebe z’ibiti mu ishuri ry’amategura hamwe n’umwarimu',
    },
  },
  {
    id: 'gal-2',
    title: { en: 'Main Study & Examination Hall', rw: 'Icyumba Kinini cy’Imyigire n’Ibizamini' },
    category: { en: 'Campus', rw: 'Ikigo' },
    caption: {
      en: 'Our spacious main hall hosting examinations, quiet study sessions, and school-wide assemblies.',
      rw: 'Icyumba kinini cy’ishuri gikorerwamo ibizamini, gusubiramo amasomo n’ibiganiro rusange.',
    },
    mediaVariant: 'library',
    imageSrc: '/images/main-hall-study.jpeg',
    imageAlt: {
      en: 'Students seated in the large brick main hall during an exam or study session',
      rw: 'Abanyeshuri mu cyumba kinini cy’amategura bakora ikizamini cyangwa basubiramo amasomo',
    },
  },
  {
    id: 'gal-3',
    title: { en: 'Mathematics & Science Problem-Solving', rw: 'Imyitozo y’Imibare na Siyansi' },
    category: { en: 'Academics', rw: 'Amasomo' },
    caption: {
      en: 'Quantitative practice with scientific calculators and geometry sets in our Maths & Science pathways.',
      rw: 'Abanyeshuri bakoresha za karikulatire n’ibikoresho by’imibare mu mashami ya siyansi.',
    },
    mediaVariant: 'science',
    imageSrc: '/images/science-calculators.jpeg',
    imageAlt: {
      en: 'Close-up of students using scientific calculators while solving math and science tasks',
      rw: 'Abanyeshuri bakoresha za karikulatire bakora imyitozo y’imibare na siyansi',
    },
  },
  {
    id: 'gal-4',
    title: { en: 'Focused Study Culture (Girls & Boys)', rw: 'Umwete mu Masomo (Abakobwa n’Abahungu)' },
    category: { en: 'Student Life', rw: 'Abanyeshuri' },
    caption: {
      en: 'Discipline and diligence in our mixed Advanced Level classrooms in Rongi Sector.',
      rw: 'Ikinyabupfura n’umwete mu mashuri y’icyiciro cya kabiri mu Murenge wa Rongi.',
    },
    mediaVariant: 'students',
    imageSrc: '/images/classroom-focus.jpeg',
    imageAlt: {
      en: 'Boys and girls in white school shirts writing attentively at wooden desks',
      rw: 'Abahungu n’abakobwa mu mashati y’umweru y’ishuri bandika bitonze',
    },
  },
  {
    id: 'gal-5',
    title: { en: 'Christian Formation & Chapel Life', rw: 'Ubuzima bwa Gikirisitu n’Isengesho' },
    category: { en: 'Faith & Heritage', rw: 'Ukwemera' },
    caption: {
      en: 'Spiritual growth and Diocese of Kabgayi values at the heart of campus life (photo slot ready).',
      rw: 'Indangagaciro za gikirisitu zitozwa n’ubuyobozi bwa Diyosezi ya Kabgayi.',
    },
    mediaVariant: 'chapel',
  },
  {
    id: 'gal-6',
    title: { en: 'Sports & Co-Curricular Grounds', rw: 'Siporo n’Imyidagaduro' },
    category: { en: 'Student Life', rw: 'Abanyeshuri' },
    caption: {
      en: 'Supporting physical health, teamwork, and community spirit outside the classroom (photo slot ready).',
      rw: 'Guteza imbere ubuzima bwiza, ubufatanye n’ibyishimo mu banyeshuri.',
    },
    mediaVariant: 'sports',
  },
];

export const INITIAL_COMMUNITY_VOICES: ReviewItem[] = [
  {
    id: 'voice-mission',
    name: 'Diocese of Kabgayi Stewardship',
    role: { en: 'Founding Mission (Est. 2009)', rw: 'Icyerekezo cy’Abashinze Ishuri (2009)' },
    rating: 5,
    quote: {
      en: '“Our enduring aim is that every student who passes through CNDC Ntarabana emerges pleasing to God and society—upright in every dimension of human life, capable and ready to serve the Church and the Nation.”',
      rw: '“Umwana uhanyuze wese agasohoka anogeye Imana n’abantu, agororotse mu nguni zose z’ubuzima bugize muntu, mbese ari umwana ushoboye kandi ushobotse Kiliziya n’igihugu bifuza.”',
    },
  },
  {
    id: 'voice-growth',
    name: 'Parent & Alumni Community',
    role: { en: 'Rongi, Muhanga · Community Reflection', rw: 'Umuryango w’Ababyeyi n’Abanyuze mu Ishuri' },
    rating: 5,
    quote: {
      en: '“Growing from 120 pioneers in 2009 to 476 boarding students today reflects steady trust in CNDC Ntarabana’s discipline, science focus, and partnership between the Diocese and the Government of Rwanda.”',
      rw: '“Kwiyongera kuva ku banyeshuri 120 mu 2009 kugeza kuri 476 biga baba mu kigo bigaragaza icyizere mu kinyabupfura, siyansi n’ubufatanye bwa Diyosezi na Leta.”',
    },
  },
];
