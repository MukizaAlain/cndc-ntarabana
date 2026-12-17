import type { Lang } from '../i18n/LanguageContext';

export type Bilingual<T = string> = Record<Lang, T>;

export interface HeroSlide {
  src: string;
  alt: Bilingual;
  positionClass?: string;
}

export interface AdminMember {
  id: string;
  name: string;
  role: Bilingual;
  email: string;
  phoneDisplay: string;
  phoneHref: string;
  photoSrc: string;
}

export interface PriestLeader {
  period: Bilingual;
  name: string;
  roleNote: Bilingual;
  isCurrent?: boolean;
}

export interface AcademicProgram {
  id: string;
  badge: Bilingual;
  title: Bilingual;
  shortDesc: Bilingual;
  subjects: Bilingual<string[]>;
  cohortInfo: Bilingual;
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
  mediaVariant: 'campus' | 'science' | 'library' | 'boarding' | 'chapel' | 'sports' | 'students';
  imageSrc: string;
  imageAlt: Bilingual;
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
    rw: 'Abahungu n’Abakobwa · Icumbi · Icyiciro cya Kabiri (S4–S6)',
  },
  motto: 'Surge Illuminare',
  valuesLine: {
    en: 'Science · Discipline · Patriotism · Surge Illuminare',
    rw: 'Ubumenyi · Uburere · Gukunda Igihugu · Surge Illuminare',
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
    switchLabel: { en: 'Kinyarwanda', rw: 'English' },
  },
  hero: {
    titlePrefix: {
      en: 'Welcome to',
      rw: 'Ikaze muri',
    },
    titleHighlight: 'CNDC Ntarabana',
    subtitle: {
      en: 'Rise and Shine in Education and Development — forming capable young women and men in science, discipline, and Christian values.',
      rw: 'Ishuri ry’icyiciro cya kabiri rya Diyosezi ya Kabgayi rifatanya na Leta — rirera urubyiruko mu bumenyi, uburere n’indangagaciro za gikirisitu.',
    },
    ctaExplore: { en: 'Explore the School', rw: 'Menya Ishuri' },
    ctaContact: { en: 'Contact Us', rw: 'Twandikire' },
    ctaEnroll: { en: 'Admissions & Pathways', rw: 'Kwiyandikisha' },
  },
  stats: {
    students: { en: 'Students Enrolled', rw: 'Abanyeshuri Biga' },
    studentsDetail: { en: '252 Girls · 224 Boys', rw: 'Abakobwa 252 · Abahungu 224' },
    years: { en: 'Years of Service', rw: 'Imyaka y’Uburere' },
    yearsDetail: { en: 'Grown from 120 pioneers in 2009', rw: 'Kuva ku banyeshuri 120 mu 2009' },
    pathways: { en: 'Science Streams', rw: 'Amashami ya Siyansi' },
    pathwaysDetail: { en: 'Maths & Science Stream I & II', rw: 'Stream I na Stream II' },
    classes: { en: 'A-Level Classes', rw: 'Imyaka y’Icyiciro cya 2' },
    classesDetail: { en: 'Senior 4, Senior 5 & Senior 6', rw: 'Umwaka wa 4, wa 5 n’uwa 6' },
  },
  home: {
    programsEyebrow: { en: 'ACADEMIC EXCELLENCE', rw: 'IREME RY’UBUREZI' },
    programsTitle: { en: 'Advanced Level Programs & Learning Pathways', rw: 'Amashami n’Imyigire (Learning Pathways)' },
    programsSubtitle: {
      en: 'Structured around Rwanda’s Learning Pathways alongside our concluding Senior 6 subject combinations.',
      rw: 'Amashami ya Learning Pathways hamwe n’amasomo asoza umwaka wa gatandatu (S6).',
    },
    sharedFeeNote: {
      en: 'Government-aided boarding school · Contact administration at 0783 452 932 for official term fees.',
      rw: 'Ishuri rifashwa na Leta (Icumbi) · Hamagara ubuyobozi kuri 0783 452 932 umenye amafaranga y’igihembwe.',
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
    voicesTitle: { en: 'Parents, Alumni & Community Reflections', rw: 'Ijambo ry’Umuryango w’Ishuri' },
    shareReview: { en: 'Share My Review', rw: 'Tanga Igitekerezo' },
  },
  popup: {
    badge: { en: '2026/2027 Academic Notice', rw: 'Itangazo ry’Umwaka wa 2026/2027' },
    title: {
      en: 'Admissions & Learning Pathways Inquiries Open',
      rw: 'Kwakira Ibibazo ku Mashami & Kwiyandikisha 2026/2027',
    },
    body: {
      en: 'Inquire about Senior 4–6 placement, transfers, and official boarding fees in our Maths & Science Learning Pathways.',
      rw: 'Baza amakuru ajyanye no kwiyandikisha muri S4–S6, kwimura ikigo, cyangwa amafaranga y’igihembwe mu mashami ya Maths & Science.',
    },
    ctaPrimary: { en: 'View Academic Programs', rw: 'Reba Amashami' },
    ctaContact: { en: 'Call 0783 452 932', rw: 'Hamagara 0783 452 932' },
    close: { en: 'Close notice', rw: 'Funga itangazo' },
  },
  footer: {
    description: {
      en: 'Catholic, government-aided mixed boarding Advanced Level school in Rongi Sector, Muhanga District — shining in knowledge, discipline, and faith since 2009.',
      rw: 'Ishuri rya Kiliziya Gatolika rifatanya na Leta mu cyiciro cya kabiri (S4–S6), mu Murenge wa Rongi, Akarere ka Muhanga kuva mu 2009.',
    },
    quickLinks: { en: 'Quick Links', rw: 'Ibyihuse' },
    contactTitle: { en: 'Contact & Location', rw: 'Aho Duherereye' },
    copyright: {
      en: 'Collège Notre Dame Consolatrice de Ntarabana. All rights reserved.',
      rw: 'Collège Notre Dame Consolatrice de Ntarabana. Uburenganzira bwose burarinzwe.',
    },
    designedWith: {
      en: 'Designed with ♥ for CNDC Ntarabana',
      rw: 'Byateguwe n’urukundo ♥ kuri CNDC Ntarabana',
    },
  },
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    src: '/images/gallery/campus-courtyard.jpeg',
    alt: {
      en: 'CNDC Ntarabana campus courtyard, basketball court, classroom block, and Marian shrine',
      rw: 'Ikigo cya CNDC Ntarabana, ikibuga, inyubako z’amashuri n’ingoro ya Bikira Mariya',
    },
  },
  {
    src: '/images/hero/slide-2-culture.jpeg',
    alt: {
      en: 'CNDC Ntarabana students performing traditional Rwandan drums and cultural celebration',
      rw: 'Abanyeshuri ba CNDC Ntarabana mu birori by’umuco nyarwanda bavuza ingoma',
    },
    positionClass: 'object-[center_25%]',
  },
  {
    src: '/images/hero/slide-3-lab.jpeg',
    alt: {
      en: 'CNDC Ntarabana science students conducting microscope experiments in the laboratory',
      rw: 'Abanyeshuri ba CNDC Ntarabana mu mikoro ya siyansi bakoresha mikorosikopi muri laboratwari',
    },
    positionClass: 'object-[center_25%]',
  },
  {
    src: '/images/hero/slide-4-awards.jpeg',
    alt: {
      en: 'CNDC Ntarabana students and teachers celebrating academic certificates and medals',
      rw: 'Abanyeshuri n’abarezi ba CNDC Ntarabana bishimira impamyabumenyi n’imidari',
    },
    positionClass: 'object-[center_30%]',
  },
  {
    src: '/images/hero/slide-5-assembly.jpeg',
    alt: {
      en: 'Full student body gathered on the stone amphitheater steps at CNDC Ntarabana',
      rw: 'Abanyeshuri bose ba CNDC Ntarabana bateraniye hamwe mu kigo',
    },
  },
  {
    src: '/images/gallery/culture-2.jpeg',
    alt: {
      en: 'CNDC Ntarabana students performing traditional Rwandan cultural dance in white attire',
      rw: 'Abanyeshuri ba CNDC Ntarabana babyina imbyino gakondo nyarwanda mu myambaro y’umweru',
    },
    positionClass: 'object-[center_25%]',
  },
  {
    src: '/images/gallery/faith-mass.jpeg',
    alt: {
      en: 'Priests celebrating Holy Mass at CNDC Ntarabana',
      rw: 'Abapadiri batura igitambo cya Misa muri CNDC Ntarabana',
    },
    positionClass: 'object-[center_30%]',
  },
  {
    src: '/images/gallery/staff-awards1.jpeg',
    alt: {
      en: 'CNDC Ntarabana priests and teaching staff holding certificates of recognition',
      rw: 'Abapadiri n’abarezi ba CNDC Ntarabana bafite impamyabushobozi n’ishimwe',
    },
    positionClass: 'object-[center_25%]',
  },
  {
    src: '/images/gallery/culture-3.jpeg',
    alt: {
      en: 'CNDC Ntarabana students dancing in traditional white umushanana attire',
      rw: 'Abanyeshuri ba CNDC Ntarabana babyina mu myambaro gakondo y’umweru',
    },
    positionClass: 'object-[center_25%]',
  },
];

export const SCHOOL_ADMINISTRATION: AdminMember[] = [
  {
    id: 'head-teacher',
    name: 'Father Andrew MBARUSHIMANA',
    role: { en: 'Head Teacher', rw: 'Umuyobozi w’Ishuri (Head Teacher)' },
    email: 'andrewmbarushimana@gmail.com',
    phoneDisplay: '0786 195 767',
    phoneHref: 'tel:+250786195767',
    photoSrc: '/images/admin/andrew-mbarushimana.jpg',
  },
  {
    id: 'bursar',
    name: 'Uwiragiye Consolee',
    role: { en: 'Bursar', rw: 'Umucungamutungo (Bursar)' },
    email: 'consolee2019@gmail.com',
    phoneDisplay: '0784 240 007',
    phoneHref: 'tel:+250784240007',
    photoSrc: '/images/admin/uwiragiye-consolee.jpg',
  },
  {
    id: 'patron',
    name: 'MUHAYIMANA Isaac',
    role: { en: 'Patron', rw: 'Patron (Ushinzwe Abahungu)' },
    email: 'muhayimanai19@gmail.com',
    phoneDisplay: '0796 036 060',
    phoneHref: 'tel:+250796036060',
    photoSrc: '/images/admin/muhayimana-isaac.jpg',
  },
  {
    id: 'matron',
    name: 'NIYOGUSHIMWA Alice',
    role: { en: 'Matron', rw: 'Matron (Ushinzwe Abakobwa)' },
    email: 'niyogushimwaalice2@gmail.com',
    phoneDisplay: '0793 380 841',
    phoneHref: 'tel:+250793380841',
    photoSrc: '/images/admin/niyogushimwa-alice.jpg',
  },
  {
    id: 'dos',
    name: 'Dusengimana Samson',
    role: { en: 'Director of Studies (DOS)', rw: 'Ushinzwe Amasomo (DOS)' },
    email: 'dusamson37@gmail.com',
    phoneDisplay: '0786 195 767',
    phoneHref: 'tel:+250786195767',
    photoSrc: '/images/admin/dusengimana-samson.jpg',
  },
];

export const CURRENT_HEAD_LEADER: PriestLeader = {
  period: { en: '2026 – Present', rw: '2026 – Kugeza ubu' },
  name: 'Father André Mbarushimana',
  roleNote: {
    en: 'Appointed by the Diocese of Kabgayi to lead CNDC Ntarabana in academic excellence, discipline, Christian formation, and partnership with parents and the Government of Rwanda.',
    rw: 'Umuyobozi w’ishuri muri iki gihe, uteza imbere imyigire, ikinyabupfura, uburere bwa gikirisitu n’ubufatanye n’ababyeyi na Leta.',
  },
  isCurrent: true,
};

export const PAST_PRIEST_LEADERS: PriestLeader[] = [
  {
    period: { en: '2009 – 2011', rw: '2009 – 2011' },
    name: 'Father Bernard Hategekimana',
    roleNote: {
      en: 'Founding Principal — Guided the February 2009 opening and the 2010 government-aided partnership agreement.',
      rw: 'Umuyobozi wa mbere watangije ishuri muri Gashyantare 2009 n’amasezerano na Leta mu 2010.',
    },
  },
  {
    period: { en: '2011 – 2018', rw: '2011 – 2018' },
    name: 'Father Emmanuel Nzamurambaho',
    roleNote: {
      en: 'Consolidated academic standards, expanded campus infrastructure, and oversaw the launch of MEG in 2018.',
      rw: 'Yateje imbere ireme ry’imyigire, inyubako z’ishuri n’itangizwa rya MEG mu 2018.',
    },
  },
  {
    period: { en: '2019 – 2020', rw: '2019 – 2020' },
    name: 'Father René Mupenzi Marie Rudahunga',
    roleNote: {
      en: 'Strengthened student discipline, pastoral care, and Christian character formation.',
      rw: 'Yashimangiye ikinyabupfura n’uburere bwa gikirisitu mu banyeshuri.',
    },
  },
  {
    period: { en: '2020', rw: '2020' },
    name: 'Father Jean Baptiste Habimfura',
    roleNote: {
      en: 'Stewarded school operations and community continuity during 2020.',
      rw: 'Yayoboye imikorere y’ishuri n’umuryango waryo mu mwaka wa 2020.',
    },
  },
  {
    period: { en: '2020 – 2026', rw: '2020 – 2026' },
    name: 'Father Jean de Dieu Ngaboyamahina',
    roleNote: {
      en: 'Oversaw the launch of MCB (2022) and the 2025/2026 adoption of Maths & Science Learning Pathways.',
      rw: 'Yayoboye itangizwa rya MCB (2022) n’ishyirwa mu bikorwa rya Learning Pathways muri 2025/2026.',
    },
  },
];

export const ACADEMIC_PROGRAMS: AcademicProgram[] = [
  {
    id: 'stream-one',
    badge: { en: 'Learning Pathway · S4 & S5', rw: 'Learning Pathway · S4 & S5' },
    title: {
      en: 'Maths & Science — Stream One',
      rw: 'Maths & Science — Stream I',
    },
    shortDesc: {
      en: 'Natural and physical sciences pathway preparing students for medicine, engineering, biotechnology, and pure sciences.',
      rw: 'Ishami rya siyansi n’imibare ritegura abanyeshuri mu buganga, ubwubatsi bw’ikoranabuhanga n’ubumenyi shingiro.',
    },
    subjects: {
      en: ['Mathematics', 'Physics', 'Chemistry', 'Biology'],
      rw: ['Imibare (Mathematics)', 'Ubugenge (Physics)', 'Ubutabire (Chemistry)', 'Ibinyabuzima (Biology)'],
    },
    cohortInfo: {
      en: 'Active in Senior 4 and Senior 5 (2026/2027) under the 2025/2026 national Learning Pathways curriculum.',
      rw: 'Riri muri S4 na S5 mu mwaka wa 2026/2027 muri gahunda ya Learning Pathways yatangiye mu 2025/2026.',
    },
    accent: 'emerald',
  },
  {
    id: 'stream-two',
    badge: { en: 'Learning Pathway · S4 & S5', rw: 'Learning Pathway · S4 & S5' },
    title: {
      en: 'Maths & Science — Stream Two',
      rw: 'Maths & Science — Stream II',
    },
    shortDesc: {
      en: 'Quantitative and earth-sciences pathway pairing mathematics and physics with geography and economics.',
      rw: 'Ishami rihuza imibare n’ubugenge hamwe n’ubumenyi bw’isi n’ubukungu mu gutegura abahanga mu igenamigambi.',
    },
    subjects: {
      en: ['Mathematics', 'Physics', 'Geography', 'Economics'],
      rw: ['Imibare (Mathematics)', 'Ubugenge (Physics)', 'Ubumenyi bw’Isi (Geography)', 'Ubukungu (Economics)'],
    },
    cohortInfo: {
      en: 'Equips S4 and S5 learners for economics, statistics, environmental science, and engineering careers.',
      rw: 'Ritegura abanyeshuri ba S4 na S5 mu bukungu, ibarurishamibare, ubumenyi bw’ibidukikije n’ikoranabuhanga.',
    },
    accent: 'navy',
  },
  {
    id: 'legacy-s6',
    badge: { en: 'Concluding Cohort · S6', rw: 'Icyiciro Gisoza · S6' },
    title: {
      en: 'MPG · MEG · MCB (Senior 6)',
      rw: 'MPG · MEG · MCB (Umwaka wa 6)',
    },
    shortDesc: {
      en: 'Our established combinations—MPG (2009), MEG (2018), and MCB (2022)—completing Senior 6 in 2026/2027.',
      rw: 'Amashami yakurikiranye mu mateka y’ishuri—MPG (2009), MEG (2018), na MCB (2022)—asoza S6 muri 2026/2027.',
    },
    subjects: {
      en: [
        'MPG: Maths · Physics · Geography',
        'MEG: Maths · Economics · Geography',
        'MCB: Maths · Chemistry · Biology',
      ],
      rw: [
        'MPG: Imibare · Ubugenge · Ubumenyi bw’Isi',
        'MEG: Imibare · Ubukungu · Ubumenyi bw’Isi',
        'MCB: Imibare · Ubutabire · Ibinyabuzima',
      ],
    },
    cohortInfo: {
      en: 'Final Senior 6 national examination cohort as the school completes its transition to Learning Pathways.',
      rw: 'Abanyeshuri ba nyuma basoza S6 muri izi combinations mbere y’uko Learning Pathways zihariye imyaka yose.',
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
      'Collège Notre Dame Consolatrice de Ntarabana (CNDC Ntarabana) is a Catholic school belonging to the Diocese of Kabgayi, operating in partnership with the Government of Rwanda under a formal agreement. Its vision is to provide sound upbringing and solid knowledge, driven by the goal that the school shines and illuminates (“Surge Illuminare”) in learning, character formation, and development.',
      'The school officially opened on February 2, 2009 under the leadership and support of the Diocese of Kabgayi to help young people grow in knowledge, discipline, and Christian values.',
      'On February 3, 2010, CNDC Ntarabana became a Government-Aided school by contract, strengthening educational quality and expanding institutional capacity.',
    ],
    rw: [
      'CNDC Ntarabana ni ishuri rya Diyosezi ya Kabgayi rifatanya na Leta ku bw’amasezerano. Rifite icyerekezo cyo gutanga uburere n’ubumenyi buhamye n’intego yo guharanira ko ishuri ribengerana kandi rikamurika (“Surge Illuminare”) mu bijyanye n’ubumenyi, uburere n’iterambere.',
      'Ishuri rya CNDC Ntarabana ryatangiye gukora ku mugaragaro ku itariki ya 2 Gashyantare 2009 riyobowe kandi rishyigikiwe na Diyosezi ya Kabgayi, hagamijwe gutanga uburezi bufasha urubyiruko gukura mu bumenyi, uburere no mu ndangagaciro za gikirisitu.',
      'Ku itariki ya 3 Gashyantare 2010, CNDC Ntarabana ryabaye ishuri rifashwa na Leta ku bw’amasezerano, hagamijwe guteza imbere ireme ry’uburezi no kongera ubushobozi bw’ishuri.',
    ],
  },
  academicEvolutionTitle: {
    en: 'Academic Structure & Growth (120 to 476 Students)',
    rw: 'Imiterere y’Ishuri mu Gutanga Ubumenyi (120 kugeza kuri 476)',
  },
  academicEvolutionParagraphs: {
    en: [
      'From the start, CNDC Ntarabana opened as an Upper Secondary (Advanced Level) school covering S4, S5, and S6, introducing combinations progressively: MPG in 2009, MEG in 2018, and MCB in 2022.',
      'Following Rwanda’s 2025/2026 Learning Pathways reform, the school adopted Maths and Science Stream One (Mathematics, Physics, Chemistry, Biology) and Stream Two (Mathematics, Physics, Geography, Economics). In 2026/2027, MPG/MEG/MCB students are in Senior 6 while Learning Pathways cohorts study in Senior 4 and Senior 5.',
      'Beginning with 120 students in 2009, the boarding campus now serves 476 students—252 girls and 224 boys.',
    ],
    rw: [
      'Ku ikubitiro, CNDC Ntarabana yatangiye ifite icyiciro cya kabiri cy’amashuri yisumbuye (S4–S6) kandi ni ko bikimeze, amashami akurikirana gutya: MPG (2009), MEG (2018), na MCB (2022).',
      'Mu mpinduka za Learning Pathways zo mu 2025/2026, hatangijwe Maths and Science Stream One (Imibare, Ubugenge, Ubutabire, Ibinyabuzima) na Stream Two (Imibare, Ubugenge, Ubumenyi bw’Isi, Ubukungu). Muri 2026/2027, abiga MPG–MEG–MCB bageze muri S6 naho abiga muri Learning Pathways bari muri S4 na S5.',
      'Iri shuri ryatangiye rifite abana 120, ubu rifite abanyeshuri 476 barimo abakobwa 252 n’abahungu 224.',
    ],
  },
  conclusionTitle: {
    en: 'Legacy & Holistic Formation',
    rw: 'Umwanzuro & Umurage w’Uburere Bwuzuye',
  },
  conclusionParagraphs: {
    en: [
      'Over more than seventeen years, every priest appointed to lead CNDC Ntarabana has contributed to advancing teaching and learning, upholding discipline, nurturing Christian values, strengthening parent and partner collaboration, and expanding school infrastructure.',
      'The history of CNDC Ntarabana is an ongoing journey shared by the Diocese, the State, administrators, educators, staff, students, alumni, parents, and partners—forming graduates who honor God, uphold integrity, and contribute meaningfully to the Church and the Nation.',
    ],
    rw: [
      'Mu myaka isaga cumi n’irindwi, buri muyobozi wahawe ubutumwa muri CNDC Ntarabana yagize uruhare mu guteza imbere imyigire n’imyigishirize, kwimakaza discipline, kurera abanyeshuri mu ndangagaciro za gikirisitu, guteza imbere imikoranire n’ababyeyi no kwagura inyubako.',
      'Amateka ya CNDC Ntarabana ni urugendo rugikomeza ruhuriweho na Diyosezi, Leta, abayobozi, abarezi, abakozi, abanyeshuri, abahanyuze, ababyeyi n’abafatanyabikorwa—kugira ngo umwana uhanyuze wese asohoke anogeye Imana n’abantu, ushoboye kandi ushobotse Kiliziya n’igihugu bifuza.',
    ],
  },
};

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    slug: 'learning-pathways-2026-2027-academic-year',
    category: { en: 'Academics', rw: 'Amasomo' },
    date: { en: '2026/2027 Academic Year', rw: 'Umwaka wa 2026/2027' },
    title: {
      en: 'Maths & Science Learning Pathways Advance to Senior 5',
      rw: 'Gahunda ya Maths & Science Learning Pathways Yageze mu wa Gatanu',
    },
    excerpt: {
      en: 'Stream I and Stream II students progress into S5 alongside new S4 entrants while S6 completes the legacy combinations.',
      rw: 'Abanyeshuri ba Stream I na II bageze muri S5 hamwe n’abashya bo muri S4 mu gihe S6 isoza amashami yari asanzwe.',
    },
    body: {
      en: [
        'In alignment with Rwanda’s national curriculum transition to Learning Pathways, CNDC Ntarabana operates two focused scientific tracks in Senior 4 and Senior 5: Maths & Science Stream One (Mathematics, Physics, Chemistry, and Biology) and Stream Two (Mathematics, Physics, Geography, and Economics).',
        'During the 2026/2027 academic year, our pioneering Learning Pathways students advanced to Senior 5 while welcoming a new Senior 4 cohort.',
        'Concurrently, Senior 6 students are completing the school’s established MPG, MEG, and MCB combinations ahead of national examinations.',
      ],
      rw: [
        'Mu gushyira mu bikorwa gahunda y’igihugu ya Learning Pathways, CNDC Ntarabana yigisha amashami abiri ya siyansi muri S4 na S5: Stream One (Mathematics, Physics, Chemistry and Biology) na Stream Two (Maths, Physics, Geography and Economics).',
        'Muri uyu mwaka wa 2026/2027, abanyeshuri batangiye muri iyi gahunda bageze mu wa gatanu (S5) bakaba biyongeraho abashya binjiye mu wa kane (S4).',
        'Icyarimwe, abanyeshuri bo mu wa gatandatu (S6) bakomeje gusoza amashami ya MPG, MEG na MCB bitegura ibizamini bya Leta.',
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
    date: { en: '2026 Appointment', rw: 'Umwaka wa 2026' },
    title: {
      en: 'Father André Mbarushimana Leads CNDC Ntarabana’s Next Chapter',
      rw: 'Padiri André Mbarushimana Yayoboye Icyiciro Gishya cya CNDC Ntarabana',
    },
    excerpt: {
      en: 'Continuing the Diocese of Kabgayi’s unbroken tradition of priestly stewardship focused on science, discipline, and faith.',
      rw: 'Mu gukomeza umurage w’ubuyobozi bw’abapadiri ba Diyosezi ya Kabgayi, Padiri André Mbarushimana yahawe ubutumwa bwo kuyobora ishuri.',
    },
    body: {
      en: [
        'Since its establishment by the Diocese of Kabgayi, CNDC Ntarabana has been guided continuously by priests entrusted with nurturing academic quality, discipline, and Christian character.',
        'In 2026, Father André Mbarushimana assumed leadership of the school, succeeding Father Jean de Dieu Ngaboyamahina and building upon the foundations laid by all past principals since 2009.',
        'Working closely with teachers, boarding staff, parents, alumni, and government partners, the leadership team continues to prioritize student formation and campus development.',
      ],
      rw: [
        'Kuva ryashingwa na Diyosezi ya Kabgayi, ishuri rya CNDC Ntarabana riyoborwa n’abapadiri bahabwa ubutumwa bwo guteza imbere ubumenyi, discipline n’indangagaciro za gikirisitu.',
        'Mu mwaka wa 2026, Padiri André Mbarushimana yatangiye kuyobora ishuri asimbuye Padiri Jean de Dieu Ngaboyamahina, akomereza ku musingi washyizweho n’abamubanjirije kuva mu 2009.',
        'Hamwe n’abarezi, abakozi, ababyeyi, abanyuze mu ishuri na Leta, ubuyobozi bukomeje guteza imbere imyigire n’iterambere ry’ikigo.',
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
      en: 'Seventeen Years of Growth: From 120 Pioneers to 476 Students',
      rw: 'Imyaka 17 y’Iterambere: Kuva ku Banyeshuri 120 kugeza kuri 476',
    },
    excerpt: {
      en: 'Reflecting on the school’s steady expansion since opening its doors in Rongi Sector in February 2009.',
      rw: 'Uko ishuri ryagiye ryaguka mu mubare w’abanyeshuri n’inyubako kuva ritangiye mu Murenge wa Rongi muri Gashyantare 2009.',
    },
    body: {
      en: [
        'When Collège Notre Dame Consolatrice de Ntarabana opened on February 2, 2009, its founding class numbered 120 students in Rongi Sector.',
        'One year later, on February 3, 2010, the school’s government-aided partnership contract helped expand capacity and strengthen academic delivery.',
        'Today, more than seventeen years on, the mixed boarding campus educates 476 young people—252 girls and 224 boys—living out its motto, Surge Illuminare.',
      ],
      rw: [
        'Ubwo Collège Notre Dame Consolatrice de Ntarabana yatangiraga ku wa 2 Gashyantare 2009 mu Murenge wa Rongi, yakiriye abanyeshuri ba mbere 120.',
        'Nyuma y’umwaka umwe, ku wa 3 Gashyantare 2010, amasezerano y’ubufatanye na Leta yafashije ishuri kongera ubushobozi n’ireme ry’uburezi.',
        'Nyuma y’imyaka isaga 17, ikigo kirerera abanyeshuri 476 biga baba mu kigo—abakobwa 252 n’abahungu 224—bakurikiza intego y’ishuri igira iti “Surge Illuminare”.',
      ],
    },
    mediaVariant: 'campus',
    imageSrc: '/images/classroom-focus.jpeg',
    imageAlt: {
      en: 'Boys and girls studying diligently in CNDC Ntarabana classrooms',
      rw: 'Abahungu n’abakobwa bigana umwete mu mashuri ya CNDC Ntarabana',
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
      en: 'Quick reference for subject offerings across Senior 4, Senior 5, and Senior 6.',
      rw: 'Incamake y’amasomo yigishwa muri S4, S5 na S6.',
    },
    sections: {
      en: [
        {
          heading: 'Learning Pathways (S4 & S5)',
          points: [
            'Maths & Science — Stream One: Mathematics, Physics, Chemistry, and Biology.',
            'Maths & Science — Stream Two: Mathematics, Physics, Geography, and Economics.',
          ],
        },
        {
          heading: 'Concluding Combinations (S6)',
          points: [
            'MPG (Mathematics–Physics–Geography) — established 2009.',
            'MEG (Mathematics–Economics–Geography) — established 2018.',
            'MCB (Mathematics–Chemistry–Biology) — established 2022.',
          ],
        },
      ],
      rw: [
        {
          heading: 'Gahunda ya Learning Pathways (S4 & S5)',
          points: [
            'Maths & Science — Stream One: Mathematics, Physics, Chemistry na Biology.',
            'Maths & Science — Stream Two: Maths, Physics, Geography na Economics.',
          ],
        },
        {
          heading: 'Amashami Asoza (S6)',
          points: [
            'MPG (Imibare–Ubugenge–Ubumenyi bw’Isi) — 2009.',
            'MEG (Imibare–Ubukungu–Ubumenyi bw’Isi) — 2018.',
            'MCB (Imibare–Ubutabire–Ibinyabuzima) — 2022.',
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
      en: 'Steps for prospective S4–S6 families seeking placement, transfers, and official government-aided boarding fees.',
      rw: 'Uko ababyeyi n’abanyeshuri basaba imyanya muri S4–S6, kwimura ikigo cyangwa kumenya amafaranga y’ishuri.',
    },
    sections: {
      en: [
        {
          heading: 'Eligibility & Campus Format',
          points: [
            'Advanced Level Secondary School (Senior 4, Senior 5, and Senior 6).',
            'Mixed boarding campus welcoming girls and boys.',
          ],
        },
        {
          heading: 'Inquiry & Fee Verification',
          points: [
            'Prepare O-Level national exam slips (for S4) or previous transcripts (for S5/S6 transfers) and preferred stream.',
            'Confirm current official per-term boarding fees directly with the Bursar/Administration at 0783 452 932.',
          ],
        },
      ],
      rw: [
        {
          heading: 'Ibyiciro Byakirwa',
          points: [
            'Icyiciro cya kabiri cy’amashuri yisumbuye (S4, S5 na S6).',
            'Abakobwa n’abahungu biga baba mu kigo (Boarding).',
          ],
        },
        {
          heading: 'Gusaba Umwanya & Kumenya Amafaranga',
          points: [
            'Tegura amanota y’ikizamini cya Leta cya O-Level (kuri S4) cyangwa indangamanota (ku bimuka muri S5/S6) n’ishami wifuza.',
            'Vugana n’ubuyobozi kuri 0783 452 932 umenye amafaranga y’igihembwe n’imyanya ihari.',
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
      en: 'Founding dates, Diocese of Kabgayi sponsorship, 2010 state agreement, and institutional milestones.',
      rw: 'Amatariki y’ishingwa muri Diyosezi ya Kabgayi, amasezerano na Leta mu 2010 n’iterambere ry’ishuri.',
    },
    sections: {
      en: [
        {
          heading: 'Institutional Milestones',
          points: [
            'February 2, 2009: Opened under the Diocese of Kabgayi with 120 students.',
            'February 3, 2010: Entered Government-Aided partnership contract.',
            '2009–2026: Grew from 120 to 476 students across MPG, MEG, MCB, and Learning Pathways.',
          ],
        },
        {
          heading: 'Leadership Continuity',
          points: [
            'Continuously led by six Diocese of Kabgayi priests from 2009 to Father André Mbarushimana today.',
          ],
        },
      ],
      rw: [
        {
          heading: 'Ibihe by’Ingenzi',
          points: [
            '2 Gashyantare 2009: Ishuri ryatangiye rifite abanyeshuri 120 muri Diyosezi ya Kabgayi.',
            '3 Gashyantare 2010: Ryabaye ishuri rifashwa na Leta ku bw’amasezerano.',
            '2009–2026: Ryavuye ku bana 120 rigera kuri 476 mu mashami ya MPG, MEG, MCB na Learning Pathways.',
          ],
        },
        {
          heading: 'Ubuyobozi',
          points: [
            'Ishuri ryayobowe n’abapadiri batandatu ba Diyosezi ya Kabgayi kuva mu 2009 kugeza kuri Padiri André Mbarushimana.',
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
      en: 'Science & Quantitative Learning',
      rw: 'Aho Bigira Siyansi n’Imibare',
    },
    category: { en: 'Academics', rw: 'Uburezi' },
    description: {
      en: 'Hands-on quantitative work supporting Physics, Chemistry, Biology, Mathematics, Geography, and Economics.',
      rw: 'Imyitozo ngiro n’ubumenyi mu Bugenge, Ubutabire, Ibinyabuzima, Imibare, Ubumenyi bw’Isi n’Ubukungu.',
    },
    highlights: {
      en: ['Supports Stream I & II practicals', 'Scientific calculator & problem-solving focus'],
      rw: ['Biteza imbere imyitozo ya Stream I & II', 'Gukoresha ibikoresho by’imibare na siyansi'],
    },
    mediaVariant: 'science',
    imageSrc: '/images/science-calculators.jpeg',
    imageAlt: {
      en: 'Students solving mathematics and science problems with scientific calculators',
      rw: 'Abanyeshuri biga imibare na siyansi bakoresha za karikulatire',
    },
  },
  {
    id: 'library-study',
    title: {
      en: 'Main Study & Examination Hall',
      rw: 'Icyumba Kinini cy’Imyigire n’Ibizamini',
    },
    category: { en: 'Study Life', rw: 'Kwiga' },
    description: {
      en: 'Spacious brick hall hosting supervised assessments, quiet evening prep, and school-wide assemblies.',
      rw: 'Inyubako nini y’amategura ikorerwamo ibizamini, gusubiramo amasomo n’inama z’abanyeshuri mu ituze.',
    },
    highlights: {
      en: ['Dedicated A-Level assessment venue', 'Quiet individual & group revision'],
      rw: ['Aho bakorera ibizamini mu ituze', 'Umwanya wo gusubiramo amasomo'],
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
      en: 'Well-lit brick classrooms equipped with chalkboards and wooden desks where teachers closely guide learners.',
      rw: 'Ibyumba by’amashuri bifite urumuri ruhagije, ibibaho n’intebe bikomeye aho abarezi bakurikiranira hafi abanyeshuri.',
    },
    highlights: {
      en: ['Attentive teacher supervision', 'Expanded steadily since 2010'],
      rw: ['Imyigire ikurikiranwa n’abarezi', 'Inyubako zagutse kuva mu 2010'],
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
      en: 'Focused Student Learning Culture',
      rw: 'Umuco w’Ubwitonzi n’Umwete',
    },
    category: { en: 'Student Life', rw: 'Ubuzima mu Kigo' },
    description: {
      en: 'A disciplined academic community where girls and boys study side-by-side and prepare for national exams.',
      rw: 'Umuco w’ikinyabupfura aho abakobwa n’abahungu bigana umwete bitegura ibizamini bya Leta.',
    },
    highlights: {
      en: ['Holistic development of mind & character', 'Strong parent–school collaboration'],
      rw: ['Iterambere ry’ubwenge n’imyitwarire myiza', 'Ubufatanye n’ababyeyi'],
    },
    mediaVariant: 'students',
    imageSrc: '/images/classroom-focus.jpeg',
    imageAlt: {
      en: 'Focused boys and girls studying in uniform at CNDC Ntarabana',
      rw: 'Abahungu n’abakobwa bigana umwete mu myenda y’ishuri muri CNDC Ntarabana',
    },
  },
  {
    id: 'boarding-life',
    title: {
      en: 'Mixed Boarding Care',
      rw: 'Amacumbi y’Abanyeshuri',
    },
    category: { en: 'Boarding', rw: 'Icumbi' },
    description: {
      en: 'Structured residential care for boys and girls with daily study routines, safety, and attentive supervision.',
      rw: 'Amacumbi afite umutekano, gahunda y’amasomo ya buri munsi n’ubwitabire ku bakobwa n’abahungu.',
    },
    highlights: {
      en: ['Supervised evening prep & routines', 'Supportive residential staff'],
      rw: ['Gahunda y’amasomo ya nimugoroba', 'Abakozi bita ku buzima bw’abanyeshuri'],
    },
    mediaVariant: 'boarding',
    imageSrc: '/images/gallery/students-dining.jpeg',
    imageAlt: {
      en: 'Students sharing a meal inside the CNDC Ntarabana boarding dining room',
      rw: 'Abanyeshuri bafatira amafunguro mu nzu y’uburiro ya CNDC Ntarabana',
    },
  },
  {
    id: 'chapel-formation',
    title: {
      en: 'Christian & Pastoral Formation',
      rw: 'Uburere bwa Gikirisitu',
    },
    category: { en: 'Faith & Values', rw: 'Ukwemera' },
    description: {
      en: 'Campus spiritual life nurtures prayer, moral integrity, and service under Diocese of Kabgayi pastoral guidance.',
      rw: 'Ubuzima bwa gikirisitu butoza isengesho, ukuri no gukorera abandi mu buyobozi bwa Diyosezi ya Kabgayi.',
    },
    highlights: {
      en: ['Pastoral & spiritual accompaniment', 'Character formation alongside academics'],
      rw: ['Ubujyanama bwa gishumba', 'Uburere mbonerabupfura'],
    },
    mediaVariant: 'chapel',
    imageSrc: '/images/gallery/campus-chapel.jpeg',
    imageAlt: {
      en: 'Brick school chapel with yellow cross alongside classroom blocks at CNDC Ntarabana',
      rw: 'Kiliziya y’ishuri ifite umusaraba n’inyubako z’amashuri muri CNDC Ntarabana',
    },
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: { en: 'Campus Courtyard', rw: 'Ikigo cya CNDC' },
    category: { en: 'Campus', rw: 'Ikigo' },
    mediaVariant: 'campus',
    imageSrc: '/images/gallery/campus-courtyard.jpeg',
    imageAlt: { en: 'CNDC Ntarabana courtyard and Marian grotto', rw: 'Ikigo cya CNDC Ntarabana n’ingoro ya Bikira Mariya' },
  },
  {
    id: 'gal-2',
    title: { en: 'Cultural Acrobatics', rw: 'Imikino Ngororamubiri' },
    category: { en: 'Culture', rw: 'Umuco' },
    mediaVariant: 'sports',
    imageSrc: '/images/gallery/culture-6.jpeg',
    imageAlt: { en: 'Students performing an acrobatic pyramid', rw: 'Abanyeshuri bakora imikino ngororamubiri' },
  },
  {
    id: 'gal-3',
    title: { en: 'Microscope Practicals', rw: 'Imikoro ya Siyansi' },
    category: { en: 'Academics', rw: 'Amasomo' },
    mediaVariant: 'science',
    imageSrc: '/images/gallery/lab-microscope.jpeg',
    imageAlt: { en: 'Students inspecting specimens under a microscope', rw: 'Abanyeshuri bakoresha mikorosikopi' },
  },
  {
    id: 'gal-4',
    title: { en: 'Holy Mass', rw: 'Misa Ntagatifu' },
    category: { en: 'Faith', rw: 'Ukwemera' },
    mediaVariant: 'chapel',
    imageSrc: '/images/gallery/faith-mass.jpeg',
    imageAlt: { en: 'Priests celebrating Holy Mass on campus', rw: 'Abapadiri batura igitambo cya Misa' },
  },
  {
    id: 'gal-5',
    title: { en: 'Bishop’s Blessing', rw: 'Umugisha wa Musenyeri' },
    category: { en: 'Faith', rw: 'Ukwemera' },
    mediaVariant: 'chapel',
    imageSrc: '/images/gallery/faith-bishop1.jpeg',
    imageAlt: { en: 'Bishop blessing a student during celebration', rw: 'Umwepiskopi aha umugisha umunyeshuri' },
  },
  {
    id: 'gal-6',
    title: { en: 'Boys Volleyball', rw: 'Volleyball y’Abahungu' },
    category: { en: 'Sports', rw: 'Siporo' },
    mediaVariant: 'sports',
    imageSrc: '/images/gallery/sports-volleyball-boys.jpeg',
    imageAlt: { en: 'Boys volleyball team at CNDC Ntarabana', rw: 'Ikipe ya volleyball y’abahungu' },
  },
  {
    id: 'gal-7',
    title: { en: 'Girls Volleyball', rw: 'Volleyball y’Abakobwa' },
    category: { en: 'Sports', rw: 'Siporo' },
    mediaVariant: 'sports',
    imageSrc: '/images/gallery/sports-volleyball-girls.jpeg',
    imageAlt: { en: 'Girls volleyball team at CNDC Ntarabana', rw: 'Ikipe ya volleyball y’abakobwa' },
  },
  {
    id: 'gal-8',
    title: { en: 'Traditional Drummers', rw: 'Abavuza Ingoma' },
    category: { en: 'Culture', rw: 'Umuco' },
    mediaVariant: 'students',
    imageSrc: '/images/hero/slide-2-culture.jpeg',
    imageAlt: { en: 'Students playing traditional Rwandan drums', rw: 'Abanyeshuri bavuza ingoma' },
  },
  {
    id: 'gal-9',
    title: { en: 'School Identification', rw: 'Ikimenyetso cy’Ishuri' },
    category: { en: 'Campus', rw: 'Ikigo' },
    mediaVariant: 'campus',
    imageSrc: '/images/gallery/campus-plaque.jpeg',
    imageAlt: { en: 'CNDC Ntarabana school identification wall plaque', rw: 'Inyandiko igaragaza umwirondoro w’ishuri' },
  },
  {
    id: 'gal-10',
    title: { en: 'Chemistry Lab', rw: 'Laboratwari y’Ubutabire' },
    category: { en: 'Academics', rw: 'Amasomo' },
    mediaVariant: 'science',
    imageSrc: '/images/gallery/lab-chem1.jpeg',
    imageAlt: { en: 'Students conducting chemistry experiments', rw: 'Abanyeshuri bakora ubushakashatsi mu butabire' },
  },
  {
    id: 'gal-11',
    title: { en: 'School Gate', rw: 'Irembo ry’Ishuri' },
    category: { en: 'Campus', rw: 'Ikigo' },
    mediaVariant: 'campus',
    imageSrc: '/images/gallery/campus-gate-students.jpeg',
    imageAlt: { en: 'Students entering through the CNDC gate', rw: 'Abanyeshuri binjira ku irembo rya CNDC' },
  },
  {
    id: 'gal-12',
    title: { en: 'Cultural Dancers', rw: 'Intore n’Imbyino' },
    category: { en: 'Culture', rw: 'Umuco' },
    mediaVariant: 'students',
    imageSrc: '/images/gallery/culture-4.jpeg',
    imageAlt: { en: 'Traditional Rwandan cultural dance performance', rw: 'Imbyino gakondo nyarwanda' },
  },
  {
    id: 'gal-13',
    title: { en: 'Dining Hall', rw: 'Inzu y’Uburiro' },
    category: { en: 'Student Life', rw: 'Abanyeshuri' },
    mediaVariant: 'boarding',
    imageSrc: '/images/gallery/students-dining.jpeg',
    imageAlt: { en: 'Students sharing a meal in the dining hall', rw: 'Abanyeshuri bafatira amafunguro' },
  },
  {
    id: 'gal-14',
    title: { en: 'Classroom Work', rw: 'Imyitozo mu Ishuri' },
    category: { en: 'Academics', rw: 'Amasomo' },
    mediaVariant: 'campus',
    imageSrc: '/images/classroom-exam.jpeg',
    imageAlt: { en: 'Students writing in class under supervision', rw: 'Abanyeshuri bandika mu ishuri' },
  },
  {
    id: 'gal-15',
    title: { en: 'Main Chapel', rw: 'Kiliziya y’Ishuri' },
    category: { en: 'Faith', rw: 'Ukwemera' },
    mediaVariant: 'chapel',
    imageSrc: '/images/gallery/campus-chapel.jpeg',
    imageAlt: { en: 'CNDC Ntarabana school chapel and classrooms', rw: 'Kiliziya ya CNDC Ntarabana' },
  },
  {
    id: 'gal-16',
    title: { en: 'Agaseke Presentation', rw: 'Umuco w’Agaseke' },
    category: { en: 'Culture', rw: 'Umuco' },
    mediaVariant: 'students',
    imageSrc: '/images/gallery/culture-7.jpeg',
    imageAlt: { en: 'Student carrying traditional woven basket', rw: 'Umunyeshuri ufite agaseke' },
  },
  {
    id: 'gal-17',
    title: { en: 'Science Apparatus', rw: 'Ibikoresho bya Siyansi' },
    category: { en: 'Academics', rw: 'Amasomo' },
    mediaVariant: 'science',
    imageSrc: '/images/gallery/lab-room.jpeg',
    imageAlt: { en: 'Laboratory glassware and workbenches', rw: 'Ibikoresho byo muri laboratwari' },
  },
  {
    id: 'gal-18',
    title: { en: 'Student Assembly', rw: 'Inama y’Abanyeshuri' },
    category: { en: 'Student Life', rw: 'Abanyeshuri' },
    mediaVariant: 'students',
    imageSrc: '/images/gallery/students-assembly-white.jpeg',
    imageAlt: { en: 'Student body assembled in white uniforms', rw: 'Abanyeshuri bateraniye mu kigo' },
  },
  {
    id: 'gal-19',
    title: { en: 'Priests & Staff', rw: 'Abayobozi n’Abarezi' },
    category: { en: 'Faith', rw: 'Ukwemera' },
    mediaVariant: 'chapel',
    imageSrc: '/images/gallery/staff-awards1.jpeg',
    imageAlt: { en: 'Priests and teachers holding certificates', rw: 'Abapadiri n’abarezi bafite ibyemezo' },
  },
  {
    id: 'gal-20',
    title: { en: 'Marian Shrine', rw: 'Ingoro ya Bikira Mariya' },
    category: { en: 'Faith', rw: 'Ukwemera' },
    mediaVariant: 'chapel',
    imageSrc: '/images/gallery/campus-grotto.jpeg',
    imageAlt: { en: 'Marian grotto on campus', rw: 'Ingoro ya Bikira Mariya mu kigo' },
  },
  {
    id: 'gal-21',
    title: { en: 'Lab Experiment', rw: 'Ubushakashatsi' },
    category: { en: 'Academics', rw: 'Amasomo' },
    mediaVariant: 'science',
    imageSrc: '/images/gallery/lab-chem2.jpeg',
    imageAlt: { en: 'Students measuring liquids in the science lab', rw: 'Abanyeshuri mu mikoro ya siyansi' },
  },
  {
    id: 'gal-22',
    title: { en: 'White Umushanana', rw: 'Imbyino Gakondo' },
    category: { en: 'Culture', rw: 'Umuco' },
    mediaVariant: 'students',
    imageSrc: '/images/gallery/culture-3.jpeg',
    imageAlt: { en: 'Students dancing in white traditional attire', rw: 'Abanyeshuri babyina mu myambaro y’umweru' },
  },
  {
    id: 'gal-23',
    title: { en: 'Maths Practice', rw: 'Imyitozo y’Imibare' },
    category: { en: 'Academics', rw: 'Amasomo' },
    mediaVariant: 'science',
    imageSrc: '/images/science-calculators.jpeg',
    imageAlt: { en: 'Students working with scientific calculators', rw: 'Abanyeshuri bakoresha za karikulatire' },
  },
  {
    id: 'gal-24',
    title: { en: 'Main Study Hall', rw: 'Icyumba cy’Ibizamini' },
    category: { en: 'Campus', rw: 'Ikigo' },
    mediaVariant: 'library',
    imageSrc: '/images/main-hall-study.jpeg',
    imageAlt: { en: 'Main study and examination hall', rw: 'Icyumba kinini cy’ibizamini' },
  },
  {
    id: 'gal-25',
    title: { en: 'Diocesan Visit', rw: 'Uruzinduko rwa Diyosezi' },
    category: { en: 'Faith', rw: 'Ukwemera' },
    mediaVariant: 'chapel',
    imageSrc: '/images/gallery/faith-bishop3.jpeg',
    imageAlt: { en: 'Bishop and school representative portrait', rw: 'Umwepiskopi n’umuyobozi' },
  },
  {
    id: 'gal-26',
    title: { en: 'Classroom Blocks', rw: 'Inyubako z’Amashuri' },
    category: { en: 'Campus', rw: 'Ikigo' },
    mediaVariant: 'campus',
    imageSrc: '/images/gallery/campus-blocks.jpeg',
    imageAlt: { en: 'Red-roofed brick classroom block', rw: 'Inyubako y’amashuri y’amategura' },
  },
  {
    id: 'gal-27',
    title: { en: 'Music & Choir', rw: 'Umuziki n’Indirimbo' },
    category: { en: 'Student Life', rw: 'Abanyeshuri' },
    mediaVariant: 'students',
    imageSrc: '/images/gallery/students-music.jpeg',
    imageAlt: { en: 'Students practicing music with keyboard', rw: 'Abanyeshuri mu bikorwa by’umuziki' },
  },
  {
    id: 'gal-28',
    title: { en: 'CNDC Main Entrance', rw: 'Irembo Rikuru' },
    category: { en: 'Campus', rw: 'Ikigo' },
    mediaVariant: 'campus',
    imageSrc: '/images/gallery/campus-gate.jpeg',
    imageAlt: { en: 'CNDC Ntarabana main gate', rw: 'Irembo rikuru rya CNDC Ntarabana' },
  },
  {
    id: 'gal-29',
    title: { en: 'School Theme', rw: 'Insanganyamatsiko' },
    category: { en: 'Campus', rw: 'Ikigo' },
    mediaVariant: 'campus',
    imageSrc: '/images/gallery/campus-banner.jpeg',
    imageAlt: { en: 'CNDC Ntarabana 2025/2026 theme banner', rw: 'Insanganyamatsiko ya CNDC Ntarabana 2025/2026' },
  },
  {
    id: 'gal-30',
    title: { en: 'Stage Performance', rw: 'Ibirori by’Abanyeshuri' },
    category: { en: 'Culture', rw: 'Umuco' },
    mediaVariant: 'students',
    imageSrc: '/images/gallery/culture-5.jpeg',
    imageAlt: { en: 'Students singing on stage', rw: 'Abanyeshuri baririmba mu birori' },
  },
  {
    id: 'gal-31',
    title: { en: 'Indoor Gathering', rw: 'Abanyeshuri mu Nzu' },
    category: { en: 'Student Life', rw: 'Abanyeshuri' },
    mediaVariant: 'students',
    imageSrc: '/images/gallery/students-indoor.jpeg',
    imageAlt: { en: 'Students seated indoors in school sweaters', rw: 'Abanyeshuri mu ikoraniro' },
  },
  {
    id: 'gal-32',
    title: { en: 'Focused Learners', rw: 'Umwete mu Masomo' },
    category: { en: 'Academics', rw: 'Amasomo' },
    mediaVariant: 'students',
    imageSrc: '/images/classroom-focus.jpeg',
    imageAlt: { en: 'Students focused at their desks', rw: 'Abanyeshuri bigana umwete' },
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
    id: 'voice-community',
    name: 'Parent & Alumni Community',
    role: { en: 'Rongi, Muhanga · Community Reflection', rw: 'Umuryango w’Ababyeyi n’Abanyuze mu Ishuri' },
    rating: 5,
    quote: {
      en: '“Consistent discipline, attentive teachers, and a calm rural setting in Rongi Sector make CNDC Ntarabana a place where young people focus on their studies and grow in character.”',
      rw: '“Ikinyabupfura, ubwitange bw’abarezi n’ituze ryo mu Murenge wa Rongi bituma abanyeshuri bo muri CNDC Ntarabana bashyira umutima ku masomo kandi bagakura mu ndangagaciro nziza.”',
    },
  },
];
