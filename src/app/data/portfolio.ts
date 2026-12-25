// ─── Types ──────────────────────────────────────────────────────────────────

export type CertificateStatus = 'Verified' | 'Pending Proof' | 'Training Exposure';

export type ActivityType =
  | 'Scholarship'
  | 'Event'
  | 'Program'
  | 'Competition'
  | 'Training'
  | 'Certification'
  | 'Community';

export type ActivityStatus =
  | 'Completed'
  | 'Ongoing'
  | 'Selected Participant'
  | 'Awardee'
  | 'Participant'
  | 'Pending';

export interface Certificate {
  id: number;
  title: string;
  issuer: string;
  date: string;
  category: string;
  status: CertificateStatus;
  credentialId?: string;
  description?: string;
  imageUrl?: string;
  pdfUrl?: string;
  iconKey: string;
}

export interface SkillItem {
  name: string;
  iconKey: string;
  description?: string;
}

export interface SkillGroup {
  title: string;
  iconKey: string;
  hoverColor: string;
  skills: SkillItem[];
}

export interface Activity {
  id: number;
  title: string;
  organizer: string;
  date: string;
  type: ActivityType;
  status: ActivityStatus;
  description: string;
  iconKey: string;
}

export interface Project {
  title: string;
  tag: string;
  status: string;
  description: string;
  stack: string[];
  iconKey: string;
}

export interface TrainingItem {
  title: string;
  description: string;
}

// ─── Certificates ───────────────────────────────────────────────────────────

export const CERTIFICATES: Certificate[] = [
  // ── Dicoding Certificates (Verified with Credential IDs) ──────────────────
  {
    id: 1,
    title: 'Memulai Dasar Pemrograman untuk Menjadi Pengembang Software',
    issuer: 'Dicoding Academy',
    date: '01 September 2023',
    category: 'Programming',
    status: 'Verified',
    credentialId: '98XWVW82JPM3',
    description: 'Foundational programming concepts for aspiring software developers, covering logic, algorithms, and basic application development according to KBJI occupation standards.',
    pdfUrl: '/certificates/sertifikat_course_237_1661765_010923094335.pdf',
    iconKey: 'code',
  },
  {
    id: 2,
    title: 'Pengenalan ke Logika Pemrograman (Programming Logic 101)',
    issuer: 'Dicoding Academy',
    date: '14 September 2023',
    category: 'Programming',
    status: 'Verified',
    credentialId: '81P2OKMJJZOY',
    description: 'Introduction to programming logic and computational thinking for beginners, covering problem-solving techniques used in software development.',
    pdfUrl: '/certificates/sertifikat_course_302_1661765_210526152514.pdf',
    iconKey: 'terminal',
  },
  {
    id: 3,
    title: 'Belajar Dasar Visualisasi Data',
    issuer: 'Dicoding Academy',
    date: '19 September 2023',
    category: 'Programming',
    status: 'Verified',
    credentialId: '53XE1M9GRZRN',
    description: 'Data visualization fundamentals using Google Sheets with industry best practices for creating effective charts and visual storytelling.',
    pdfUrl: '/certificates/sertifikat_course_177_1661765_210526152637.pdf',
    iconKey: 'chart',
  },
  {
    id: 4,
    title: 'Belajar Dasar Pemrograman Web',
    issuer: 'Dicoding Academy',
    date: '23 Juni 2025',
    category: 'Web Development',
    status: 'Verified',
    credentialId: 'N9ZON0QRDXG5',
    description: 'Comprehensive web programming basics covering HTML and CSS as the foundation for website development.',
    pdfUrl: '/certificates/sertifikat_course_123_1661765_210526152759.pdf',
    iconKey: 'code',
  },
  {
    id: 5,
    title: 'Belajar Dasar Pemrograman JavaScript',
    issuer: 'Dicoding Academy',
    date: '07 Agustus 2025',
    category: 'Programming',
    status: 'Verified',
    credentialId: 'ERZRL7N8WZYV',
    description: 'JavaScript fundamentals for web and back-end development using Node.js, validated by AWS industry standards.',
    pdfUrl: '/certificates/sertifikat_course_256_1661765_210526153025.pdf',
    iconKey: 'javascript',
  },
  {
    id: 6,
    title: 'Financial Literacy 101',
    issuer: 'Dicoding Academy (DBS Foundation Coding Camp)',
    date: '13 Oktober 2025',
    category: 'Finance',
    status: 'Verified',
    credentialId: '2VX30VM3VXYQ',
    description: 'Financial literacy fundamentals covering personal finance management, investing basics, and long-term financial planning strategies.',
    pdfUrl: '/certificates/sertifikat_course_852_1661765_210526153211.pdf',
    iconKey: 'chart',
  },
  {
    id: 7,
    title: 'Belajar Membuat Front-End Web untuk Pemula',
    issuer: 'Dicoding Academy',
    date: '14 Oktober 2025',
    category: 'Web Development',
    status: 'Verified',
    credentialId: '6RPN7O05RX2M',
    description: 'Interactive front-end web development with web storage, custom events, and modern web APIs for building functional web applications.',
    pdfUrl: '/certificates/sertifikat_course_315_1661765_210526154128.pdf',
    iconKey: 'monitor',
  },
  {
    id: 8,
    title: 'Memulai Pemrograman dengan Python',
    issuer: 'Dicoding Academy',
    date: '27 Januari 2026',
    category: 'Programming',
    status: 'Verified',
    credentialId: '98XW08YJ4XM3',
    description: 'Python programming fundamentals including data types, control flow, OOP, arrays, matrices, and unit testing using VS Code, Jupyter Notebook, and Google Colaboratory.',
    pdfUrl: '/certificates/sertifikat_course_86_1661765_210526152323.pdf',
    iconKey: 'python',
  },
  {
    id: 9,
    title: 'Belajar Machine Learning untuk Pemula',
    issuer: 'Dicoding Academy',
    date: '03 Februari 2026',
    category: 'AI',
    status: 'Verified',
    credentialId: 'MEPJOM334Z3V',
    description: 'Machine learning for beginners covering classification, regression, and clustering on tabular data following industry competency standards.',
    pdfUrl: '/certificates/sertifikat_course_184_1661765_210526152222.pdf',
    iconKey: 'brain',
  },
  {
    id: 10,
    title: 'AI Praktis untuk Produktivitas',
    issuer: 'Dicoding Academy',
    date: '22 April 2026',
    category: 'AI',
    status: 'Verified',
    credentialId: '81P2OKMMJZOY',
    description: 'Practical AI for productivity covering AI tools, prompt engineering, ethical AI usage, and strategies for adapting to the AI era. 20 hours of learning.',
    pdfUrl: '/certificates/sertifikat_course_862_1661765_210526152006.pdf',
    iconKey: 'brain',
  },
  {
    id: 11,
    title: 'Belajar Penggunaan Generative AI',
    issuer: 'Dicoding Academy',
    date: '26 April 2026',
    category: 'AI',
    status: 'Verified',
    credentialId: '2VX30VMMVXYQ',
    description: 'Generative AI usage covering LLMs, prompt engineering patterns, Gemini on Google Workspace, AI ethics, and strategic AI capability maximization. 30 hours of learning.',
    pdfUrl: '/certificates/sertifikat_course_867_1661765_210526151837.pdf',
    iconKey: 'brain',
  },

  // ── Government Training Certificate ───────────────────────────────────────
  {
    id: 12,
    title: 'Intermediate Cybersecurity — Fresh Graduate Academy',
    issuer: 'Digital Talent Scholarship 2025 (BLSDM Komdigi)',
    date: '30 Agustus – 11 Oktober 2025',
    category: 'Cybersecurity',
    status: 'Verified',
    credentialId: '19511087840-1029/FGA/BLSDM.Komdigi/2025',
    description: 'Intermediate cybersecurity training (108 hours) under the Fresh Graduate Academy program organized by Pusat Pengembangan Talenta Digital, BLSDM Komdigi.',
    pdfUrl: '/certificates/Sertifikat Pelatihan.pdf',
    iconKey: 'shield',
  },

  // ── University English Competency Test ────────────────────────────────────
  {
    id: 13,
    title: 'Uji Kompetensi Bahasa Inggris (UKBIng)',
    issuer: 'Universitas Negeri Malang — Fakultas Vokasi',
    date: '31 Agustus 2024',
    category: 'Language',
    status: 'Verified',
    credentialId: '240935705793',
    description: 'English Competency Test with Pre-Advanced level result (score 494). Covers listening, reading, writing, and speaking components.',
    pdfUrl: '/certificates/UKBing2409357057931_copy.pdf',
    iconKey: 'languages',
  },

  // ── LKP SEIZA Certificate ────────────────────────────────────────────────
  {
    id: 14,
    title: 'LKP SEIZA English Language Program',
    issuer: 'LKP SEIZA',
    date: '2019–2021',
    category: 'Language',
    status: 'Verified',
    description: 'English language learning certificate from LKP SEIZA covering reading, writing, and spoken English communication skills.',
    pdfUrl: '/certificates/SACA SETYA WARDANA.pdf',
    iconKey: 'languages',
  },
];

// ─── Certificate Filters ────────────────────────────────────────────────────

export const CERT_FILTERS = [
  'All',
  'Programming',
  'Web Development',
  'AI',
  'Cybersecurity',
  'Language',
  'Finance',
] as const;

// ─── Featured Projects ──────────────────────────────────────────────────────
// Status ditulis apa adanya (prototype / proposal / riset berjalan). Ubah bila statusnya naik.

export const PROJECTS: Project[] = [
  {
    title: 'Smart Monitoring Electrical',
    tag: 'Electrical Monitoring',
    status: 'Design & dashboard',
    description: 'Load monitor that warns of overload and cuts the load before the MCB trips, with a responsive dashboard.',
    stack: ['ESP32', 'Current sensor', 'Relay', 'Web dashboard'],
    iconKey: 'cpu',
  },
  {
    title: 'Power Monitor INA219',
    tag: 'Instrumentation',
    status: 'Prototype',
    description: 'Real-time voltage, current and power measurement with an INA219, shown on an I2C LCD and a Firebase dashboard.',
    stack: ['ESP32', 'INA219', 'I2C LCD', 'Firebase'],
    iconKey: 'sensor',
  },
  {
    title: 'Smart ROV',
    tag: 'Water Robotics',
    status: 'Silver medal, AIoTIE 2026',
    description: 'Autonomous water-monitoring robot. The paper was submitted as an extended abstract.',
    stack: ['Robotics', 'IoT', 'Water-quality sensing'],
    iconKey: 'cpu',
  },
  {
    title: 'TUBERIO AI',
    tag: 'Health AI',
    status: 'GELASTIK 2026 finalist · LKTIEN 2026 3rd place',
    description: 'Cough-sound tuberculosis screening: recording-quality gate (SNR, VAD, clipping), Wav2Vec 2.0 embeddings, risk stratification and an Android app.',
    stack: ['Wav2Vec 2.0', 'Python', 'Android'],
    iconKey: 'brain',
  },
  {
    title: 'E-Commerce Sales Potential Prediction',
    tag: 'Machine Learning',
    status: 'Gold Medal Best Paper, IC-SAET 2026',
    description: 'Co-authored paper comparing Decision Tree, Random Forest and SVM; the tuned SVM reached 95.6% mean accuracy (10-fold CV).',
    stack: ['scikit-learn', 'GridSearchCV', 'Python'],
    iconKey: 'chart',
  },
  {
    title: 'PLC-Controlled Conveyor Packaging System',
    tag: 'Industrial Automation',
    status: 'Siemens TIA Portal',
    description: 'Ladder logic for an automated conveyor packaging sequence with sensor inputs and actuator outputs.',
    stack: ['Siemens PLC', 'TIA Portal', 'Ladder logic'],
    iconKey: 'settings',
  },
  {
    title: 'Hospital Medicine-Picking Robot (NYCU)',
    tag: 'Computer Vision',
    status: 'TEEP research, ongoing',
    description: 'Vision division of an NSTC × Mackay Hospital robot project during my TEEP at NYCU. Technical details are withheld until my supervisor approves publication.',
    stack: ['Computer vision', 'Edge AI', 'ROS 2'],
    iconKey: 'brain',
  },
];

// ─── Maintenance focus (E&I) ────────────────────────────────────────────────

export const FOCUS = {
  title: 'Focus: Electrical & Instrument Maintenance',
  intro: 'I am aiming at E&I maintenance roles in industry. The base is in the projects above; the rest I am deepening on a structured study plan.',
  have: [
    'Voltage / current / power measurement (INA219) and overload-protection logic',
    'Sensor acquisition on ESP32 / STM32 with monitoring dashboards',
    'Vision-based inspection: defect and anomaly detection',
    'Technical documentation and lab reports',
  ],
  learning: [
    '4–20 mA signals, PLC scaling and low-flow alarms',
    'Electromagnetic flowmeters and transmitter configuration',
    'Motors, VFDs and conveyor interlocks',
    'Electrical safety: LOTO, double block and bleed, SMKP Minerba',
    'Maintenance indicators: MTBF, MTTR, availability',
  ],
};

// ─── Skill Groups ───────────────────────────────────────────────────────────

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Programming Languages',
    iconKey: 'terminal',
    hoverColor: 'blue',
    skills: [
      {
        name: 'Python',
        iconKey: 'python',
        description: 'Data processing, automation, scripting, basic AI/ML exploration.',
      },
      {
        name: 'MATLAB',
        iconKey: 'matlab',
        description: 'Numerical computing, simulation, engineering analysis.',
      },
      { name: 'JavaScript', iconKey: 'javascript' },
      { name: 'C/C++', iconKey: 'cplusplus' },
    ],
  },
  {
    title: 'Engineering & Simulation Tools',
    iconKey: 'settings',
    hoverColor: 'amber',
    skills: [
      { name: 'Arduino IDE', iconKey: 'arduino' },
      { name: 'MATLAB', iconKey: 'matlab' },
      { name: 'VS Code', iconKey: 'vscode' },
      { name: 'GitHub', iconKey: 'github' },
    ],
  },
  {
    title: 'Embedded Hardware',
    iconKey: 'cpu',
    hoverColor: 'emerald',
    skills: [
      { name: 'Arduino', iconKey: 'arduino' },
      { name: 'ESP32', iconKey: 'cpu' },
      { name: 'STM32', iconKey: 'stm32' },
      { name: 'Raspberry Pi', iconKey: 'raspberrypi' },
      { name: 'Orange Pi 5 Pro', iconKey: 'cpu' },
      { name: 'Sensors', iconKey: 'sensor' },
      { name: 'Soldering', iconKey: 'wrench' },
    ],
  },
  {
    title: 'Web Development',
    iconKey: 'code',
    hoverColor: 'sky',
    skills: [
      { name: 'React', iconKey: 'react' },
      { name: 'Tailwind CSS', iconKey: 'tailwind' },
      { name: 'HTML/CSS', iconKey: 'code' },
      { name: 'JavaScript', iconKey: 'javascript' },
      { name: 'Figma', iconKey: 'figma' },
    ],
  },
  {
    title: 'Design & Fabrication',
    iconKey: 'penTool',
    hoverColor: 'violet',
    skills: [
      { name: 'SolidWorks', iconKey: 'solidworks' },
      { name: 'Fusion 360', iconKey: 'cad' },
      { name: '3D Printing', iconKey: '3dprint' },
      { name: 'PCB Basics', iconKey: 'pcb' },
    ],
  },
];

// ─── Training Timeline ──────────────────────────────────────────────────────

export const TRAINING_TIMELINE: TrainingItem[] = [
  {
    title: 'Dicoding Learning Paths',
    description: 'Comprehensive technical programming coursework covering JavaScript, Web, AI, and data visualization.',
  },
  {
    title: 'AI Mini Camp',
    description: 'Artificial Intelligence practical training exposure.',
  },
  {
    title: 'Cybersecurity Intermediate',
    description: 'Network defense and security protocols learning path.',
  },
  {
    title: 'Microsoft Elevate',
    description: 'Professional development and cloud technology program.',
  },
  {
    title: 'DBS Foundation Coding Camp',
    description: 'Scholarship-based coding training via Dicoding.',
  },
  {
    title: 'Pijar / ASAH / DBN',
    description: 'Participated in continuous digital capability programs.',
  },
];

// ─── Activities (Scholarships, Events, Programs) ────────────────────────────

export const ACTIVITIES: Activity[] = [
  {
    id: 1,
    title: 'Robotics Vocational Program',
    organizer: 'Universitas Negeri Malang',
    date: '2024–ongoing',
    type: 'Program',
    status: 'Ongoing',
    description: 'Robotics and embedded systems learning program focused on practical engineering skills.',
    iconKey: 'bookOpen',
  },
  {
    id: 2,
    title: 'DBS Foundation Coding Camp',
    organizer: 'DBS Foundation / Dicoding',
    date: 'Oct 2025',
    type: 'Scholarship',
    status: 'Completed',
    description: 'Scholarship-based coding training delivered through Dicoding.',
    iconKey: 'checkCircle',
  },
  {
    id: 9,
    title: 'IDCamp',
    organizer: 'Indosat Ooredoo Hutchison / Dicoding',
    date: '2022–2024',
    type: 'Scholarship',
    status: 'Completed',
    description: 'Scholarship-based developer training delivered through Dicoding.',
    iconKey: 'checkCircle',
  },
  {
    id: 10,
    title: 'Beasiswa PT Bumi Suksesindo (Merdeka Copper Gold)',
    organizer: 'PT Bumi Suksesindo, Banyuwangi',
    date: '2024–ongoing',
    type: 'Scholarship',
    status: 'Ongoing',
    description: 'University scholarship for Banyuwangi students from the Tujuh Bukit gold mine operator.',
    iconKey: 'badgeCheck',
  },
  {
    id: 3,
    title: 'Dicoding Learning Paths',
    organizer: 'Dicoding Academy',
    date: '2023–2026',
    type: 'Training',
    status: 'Completed',
    description: 'Learning paths covering programming, web development, AI, and data visualization.',
    iconKey: 'checkCircle',
  },
  {
    id: 4,
    title: 'English Language Program',
    organizer: 'LKP SEIZA',
    date: '2019–2021',
    type: 'Program',
    status: 'Completed',
    description: 'English language learning program supporting technical reading and communication.',
    iconKey: 'languages',
  },
  {
    id: 5,
    title: 'Uji Kompetensi Bahasa Inggris (UKBIng)',
    organizer: 'Universitas Negeri Malang — Fakultas Vokasi',
    date: '31 Agustus 2024',
    type: 'Certification',
    status: 'Completed',
    description: 'English Competency Test with Pre-Advanced level result (score 494). Covers listening, reading, writing, and speaking.',
    iconKey: 'badgeCheck',
  },
  {
    id: 6,
    title: 'TEEP Research Internship — NYCU, Taiwan',
    organizer: 'National Yang Ming Chiao Tung University',
    date: '11 Sep 2026 – 24 Jan 2027',
    type: 'Program',
    status: 'Ongoing',
    description: 'Vision division of a hospital medicine-picking robot project (NSTC × Mackay Hospital).',
    iconKey: 'bookOpen',
  },
  {
    id: 7,
    title: 'AIoTIE 2026 — Silver Medal',
    organizer: 'Smart ROV (autonomous water monitoring robot)',
    date: 'Sep 2026',
    type: 'Competition',
    status: 'Awardee',
    description: 'Silver medal for the Smart ROV entry.',
    iconKey: 'badgeCheck',
  },
  {
    id: 8,
    title: 'LKTIEN 2026 — 3rd Place, Scientific Paper (KTI)',
    organizer: 'Formadiksi UM, Universitas Negeri Malang',
    date: 'Aug 2026',
    type: 'Competition',
    status: 'Completed',
    description: 'Third place in the scientific paper category with TUBERIO AI (team Kakaen), national paper and essay competition, 21–22 Aug 2026.',
    iconKey: 'badgeCheck',
  },
];

// ─── Achievements ───────────────────────────────────────────────────────────

export interface Achievement {
  label: string;
  detail: string;
  date: string;
  number?: string; // certificate / document number, written only
  proof?: string;  // path to certificate image or PDF under /public, e.g. '/achievements/ic-saet.jpg'. Leave empty until the file exists.
}

export const ACHIEVEMENTS: Achievement[] = [
  { label: 'Gold Medal, Best Paper', detail: 'IC-SAET 2026, Faculty of Vocational Studies, UM', date: 'Sep 2026', number: 'No. 23.9.1/IC-SAET/FV-UM/2026', proof: '/achievements/ic-saet-2026.jpg' },
  { label: 'Silver Medal', detail: 'AIoTIE 2026, UiTM Pulau Pinang: Smart ROV', date: 'Sep 2026', number: 'ID AIOTIE2026-199', proof: '/achievements/aiotie-2026.jpg' },
  { label: '3rd Place, Scientific Paper (KTI)', detail: 'LKTIEN 2026, Formadiksi UM, Universitas Negeri Malang: TUBERIO AI', date: 'Aug 2026', number: 'No. 21.8.5/UN32.18.2/KM/2026', proof: '/achievements/lktien-2026.jpg' },
  { label: 'University-level Finalist', detail: 'GELASTIK 2026, Universitas Negeri Malang: TUBERIO AI', date: 'Aug 2026', number: 'No. 24.8.511/UN32.18/KM/2026', proof: '/achievements/gelastik-2026.jpg' },
  { label: '1st Winner, Paper', detail: 'ISSIC 2025, Vocaspira Fest, FV UM', date: 'May 2025', proof: '/achievements/issic-2025.jpg' },
];

// ─── Experience ─────────────────────────────────────────────────────────────

export const EXPERIENCE = [
  {
    role: 'Short-Term Research Student (TEEP)',
    org: 'NYCU, Hucenrotia Lab, Hsinchu, Taiwan',
    date: 'Sep 2026 – Jan 2027',
    points: [
      'Vision work for the NSTC × Mackay Hospital medicine-picking robot under Dr. Hsien-I Lin.',
      'Trained a Faster R-CNN model for steel surface defect detection (NEU-DET, 6 classes).',
      'Trained models on a remote RTX A5000 server and optimized them for a 2 GB VRAM laptop.',
    ],
  },
  {
    role: 'Electronics Repair Technician',
    org: 'Self-employed and family repair shop, Pesanggaran',
    date: '2022 – 2024',
    points: [
      'Board-level diagnosis and repair of phones, laptops and other devices: fault tracing, soldering, component replacement.',
      '15 devices serviced (10 phones, 5 laptops/PCs).',
    ],
  },
];

// ─── Publications & papers ──────────────────────────────────────────────────
// Only list work that exists as a finished paper. Drafts (e.g. the Jurnal TEKNO article) stay out until accepted.

export interface Publication {
  title: string;
  authors: string;
  venue: string;
  year: string;
  kind: 'Journal article' | 'Extended abstract' | 'Competition paper';
  note?: string;
  url?: string;
}

export const PUBLICATIONS: Publication[] = [
  {
    title: 'Predicting the Sales Potential of E-Commerce Products Using Decision Trees, Random Forest, and Support Vector Machine',
    authors: 'Xitoyuri, S. S. Wardana, A. N. Handayani, M. Z. Wiryawan, A. T. Dewi I. P., M. Z. Daffa F., K. Kamila, R. Sabrina',
    venue: 'Indonesian Journal of Data and Science, vol. 6, no. 2',
    year: '2026',
    kind: 'Journal article',
    note: 'Gold Medal Best Paper, IC-SAET 2026',
    url: 'https://doi.org/10.56705/ijodas.v6i2.300',
  },
  {
    title: 'Smart ROV With AIoT and YOLO for Crack Monitoring and Reservoir Water Quality Analysis',
    authors: 'S. S. Wardana (corresponding), P. A. Ardiansyah, R. U. Z. Dinata, A. G. Sirait, D. Septa, S. N. Saputra',
    venue: 'AI & IoT International Innovation Expo (AIoTIE) 2026',
    year: '2026',
    kind: 'Extended abstract',
    note: 'Silver Medal',
  },
  {
    title: 'TUBERIO AI: Platform Skrining Dini Tuberkulosis Berbasis Suara Batuk dengan Kecerdasan Buatan',
    authors: 'G. R. Davasco, S. N. Saputra, S. S. Wardana, S. N. Mustika',
    venue: 'GELASTIK 2026, Universitas Negeri Malang',
    year: '2026',
    kind: 'Competition paper',
    note: 'University-level finalist',
  },
  {
    title: 'TUBERIO AI: Platform Skrining Dini Tuberkulosis Berbasis Digital Biomarker Suara Batuk Menggunakan Automatic Recording Quality Assessment dan Speech Foundation Model',
    authors: 'S. N. Saputra, G. R. Davasco, S. S. Wardana',
    venue: 'LKTIEN 2026, Formadiksi UM',
    year: '2026',
    kind: 'Competition paper',
    note: '3rd Place, scientific paper category',
  },
];

// ─── Education (from the official Rekap Hasil Studi, SIAKAD UM, 20 Nov 2026) ──
// The transcript file itself is not published (it carries the student ID and full grade list).

export const EDUCATION = {
  school: 'Universitas Negeri Malang, Faculty of Vocational Studies',
  program: 'D4 Electronic Systems Engineering Technology (Teknologi Rekayasa Sistem Elektronika)',
  period: '2024 – present',
  gpa: '3.82',
  credits: '91',
  semesters: [
    { label: 'Sem 1', term: '2024/25 odd', ip: 3.68 },
    { label: 'Sem 2', term: '2024/25 even', ip: 3.76 },
    { label: 'Sem 3', term: '2025/26 odd', ip: 3.8 },
    { label: 'Sem 4', term: '2025/26 even', ip: 3.95 },
    { label: 'Short', term: '2025/26 short term', ip: 4.0 },
  ],
  courses: [
    { name: 'Kesehatan dan Keselamatan Kerja (K3)', grade: 'A' },
    { name: 'Rangkaian Listrik 1 & 2', grade: 'A' },
    { name: 'Pengukuran Elektronika', grade: 'A' },
    { name: 'Instrumentasi Elektronika', grade: 'B+' },
    { name: 'Aplikasi Sensor dan Transduser', grade: 'A-' },
    { name: 'Sistem Kendali', grade: 'A' },
    { name: 'Sistem Mikrokontroler', grade: 'A-' },
    { name: 'Embedded System', grade: 'A' },
    { name: 'Internet of Things', grade: 'A' },
    { name: 'Elektronika Analog & Digital', grade: 'A' },
    { name: 'Bengkel Elektronik', grade: 'A' },
    { name: 'Pemeliharaan dan Perbaikan Perangkat Elektronika', grade: 'A' },
  ],
};
