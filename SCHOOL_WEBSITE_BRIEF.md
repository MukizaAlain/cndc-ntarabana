# School Website Project Brief (single source of truth for the IDE)

> How to use: Section A is the TARGET school (the site to build). Section B is the DESIGN REFERENCE (École Les Pionniers). Do NOT copy Section B's content (name, fees, contacts, testimonials) into the new site. Only borrow its structure and design feel.
> Every `TODO` in Section A must be filled from the school's page on Rwanda Schools Directory before building. Never invent values.

---

## A. TARGET SCHOOL (content for the new website)

Source: https://rwandaschoolsdirectory.rw/school/69d966381ac38d2c05ec2c5e (details provided by user)

### A1. Identity
- School name: **Collège Notre Dame Consolatrice de Ntarabana (CNDC Ntarabana)**
- Type: Secondary School — Advanced Level (S4, S5, S6)
- Ownership: Government-Aided (by contract with the Government of Rwanda since 3 February 2010); School Owner: Catholic Church — Diocese of Kabgayi
- Motto / values: **"Surge Illuminare"** (Arise, Shine) — Knowledge, Discipline/Upbringing, Christian Values, Faith, and Development (*"Ubumenyi, uburere, indangagaciro za gikirisitu, ukwemera n'iterambere"* — vision of shining and illuminating in knowledge, upbringing, and development)
- Year founded / history: Founded **2 February 2009** by the Diocese of Kabgayi; became Government-Aided on **3 February 2010**
- Languages of instruction: English (curriculum instruction); website supports **English & Kinyarwanda** with language switcher
- Boarding or day: Boarding
- Gender: Mixed (Boys & Girls)

### A2. Location and contact
- Province / District / Sector / Cell: Southern Province, Muhanga District, Rongi Sector
- Address / map link: Rongi Sector, Muhanga District, Southern Province, Rwanda
- Phone(s): `0783452932` (`+250 783 452 932`)
- Email: Not provided on directory (display contact phone & inquiry form)
- Website / social links: To be configured
- Head of school: **Father André Mbarushimana** (2026–present)
  - Previous Head Priests:
    - 2009–2011: Father Bernard Hategekimana
    - 2011–2018: Father Emmanuel Nzamurambaho
    - 2019–2020: Father René Mupenzi Marie Rudahunga
    - 2020: Father Jean Baptiste Habimfura
    - 2020–2026: Father Jean de Dieu Ngaboyamahina
    - 2026–present: Father André Mbarushimana

### A3. Academics
- Levels offered: Advanced Level Secondary (S4, S5, S6)
- Combinations / Learning Pathways offered:
  - **2025/2026 Learning Pathways (currently in S4 & S5 in 2026/2027):**
    - **Maths and Science — Stream One:** Mathematics, Physics, Chemistry, and Biology
    - **Maths and Science — Stream Two:** Mathematics, Physics, Geography, and Economics
  - **Legacy Combinations (currently completing S6 in 2026/2027):**
    - **MPG** (Mathematics–Physics–Geography, started 2009)
    - **MEG** (Mathematics–Economics–Geography, started 2018)
    - **MCB** (Mathematics–Chemistry–Biology, started 2022)
- Curriculum: Rwanda National Competency-Based Curriculum / Learning Pathways (REB / NESA)
- Exam results or achievements: 17+ years of holistic academic, moral, and Christian formation

### A4. Fees and admissions
- Fees per term, per level: Government-aided boarding school; contact administration at `0783452932` for current official term fees
- How to apply / admission requirements: National placement / transfer inquiry via school administration (`0783452932`)
- Admission period: Academic year intake (S4 placement & continuing S5–S6)

### A5. Staff and students
- Number of students: **476** total (**252 girls**, **224 boys**) — grew from **120** students at founding in 2009
- Number of teachers / staff: Not specified on directory (managed under Diocese of Kabgayi & REB leadership)
- Number of classes: S4, S5, S6 (Advanced Level streams)

### A6. Facilities
- Boarding facilities, academic classrooms, science & learning spaces (placeholder visuals until real photos are provided)

### A7. Media assets
- Logo: `images/logo.jpeg` (cropped web asset at `public/images/logo.png`) — official emblem bearing "COLLEGE NOTRE DAME CONSOLATRICE · NTARABANA" and motto "Surge Illuminare"
- Photos (campus, classrooms, students, events):
  - `images/WhatsApp Image 2026-12-02 at 09.35.09.jpeg` -> `public/images/classroom-exam.jpeg` (Students in classroom with teacher supervision)
  - `images/WhatsApp Image 2026-12-02 at 09.35.13.jpeg` -> `public/images/main-hall-study.jpeg` (Main study & examination hall)
  - `images/WhatsApp Image 2026-12-02 at 09.35.17.jpeg` -> `public/images/science-calculators.jpeg` (Mathematics & science work with scientific calculators)
  - `images/WhatsApp Image 2026-12-02 at 09.35.18.jpeg` -> `public/images/classroom-focus.jpeg` (Focused classroom study)

### A8. Other directory data
- History summary provided in Kinyarwanda and translated into English for the bilingual website.

---

## B. DESIGN REFERENCE: École Les Pionniers

Source: https://ecolelespionniers.ac.rw/
Description: private Catholic school in Musanze (Kimonyi), Northern Province. Site language: French. Values line: "Intégrité · Excellence · Sagesse".

### B1. Site map (pages to replicate for the new school)
| Page | Route | Purpose |
|---|---|---|
| Home | `/` | Hero, stats, programs, news, documents, testimonials |
| About | `/about` | History, mission, values |
| Academics | `/academics` | Programs by level, with fees |
| Facilities | `/school-facilities` | Campus facilities |
| News & Events | `/news` (detail: `/news/{slug}`) | Articles with category tag and date |
| Gallery | `/gallery` | Photo gallery |
| Staff | `/staff` | Team (linked from footer) |
| Contact | `/contact` | Contact details and form |

### B2. Global layout
- **Top bar:** phone, email, location (text), social icons (Facebook, X, YouTube).
- **Header:** logo + school name in caps + values tagline; main nav (Home, About, Academics, Facilities, News & Events, Gallery, Contact); duplicated mobile menu.
- **Footer:** logo, one-line school description, quick links (Academics, Team, Gallery, News, Contact), contact block (address, two phones, email), copyright, "Designed with ♥ for [school]" line.
- **Upcoming event popup:** modal shown on load with a close button.

### B3. Home page sections (in order)
1. **Hero:** values line above the title, H1 "Welcome to [School]", one-sentence promise, three buttons: Explore the school (to About), Contact us (to Contact), Enroll now (external enrollment portal, primary CTA).
2. **Animated stats counters:** Students, Teachers, Classes, Years (counts up from 0, shown with "+").
3. **Academic programs cards:** title, one-sentence description, fee per term, "Learn more" link to Academics.
4. **Latest news:** 3 cards, each with image, category tag, date, title, 1-2 line excerpt truncated with ellipsis, "Read more".
5. **Documents & Notices:** list with title, date, "View" link to a downloadable file.
6. **Parent testimonials:** quote card, avatar initial, name, phone; plus a "Share my review" modal form (optional photo, 5-star rating, submit).

### B4. UI patterns worth reusing
- Counter animation on scroll for stats.
- Category-tag + date on news cards.
- Testimonial submission modal with image preview and star rating.
- Downloadable documents list (e.g., parent letters / newsletters).
- External enrollment CTA button.
- Fully responsive with duplicated mobile nav.

### B5. Visual style
Chosen visual design system for CNDC Ntarabana:
- Primary color: `#0F2942` (Deep Marian Navy) & `#163A5F` (Royal Navy)
- Secondary / accent color: `#C8962E` (Academic Gold) & `#1E6B52` (Science Emerald), on warm ivory `#FAF8F3` and crisp white `#FFFFFF`
- Heading font: `'Playfair Display', Georgia, serif`
- Body font: `'Plus Jakarta Sans', system-ui, sans-serif`
- Border radius, shadows, card style: `rounded-xl` / `rounded-2xl`, subtle warm slate borders (`#E2E8F0`), soft elevated shadows (`shadow-sm` / `shadow-lg`), clean top accent borders on program cards
- Hero image treatment (overlay, full-bleed): Full-bleed deep navy-to-emerald academic gradient canvas with subtle geometric/architectural motif and high-contrast ivory/gold typography

---

## C. BUILD NOTES

- Language: **English (default) + Kinyarwanda** with a live persistent language switcher (`EN | RW`).
- Stack: **Vite + React + TypeScript + Tailwind CSS + React Router + Lucide Icons**.
- Rewrite all copy for the target school. Do not reuse Section B text, testimonials, fees, phone numbers or emails.
- Use placeholder images until real school photos are provided.
- Enrollment CTA should point to the target school's own admission process (A4).
