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
  fileUrl?: string;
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
  /** Name of the project. */
  name: string;
  /** What it does or achieved, in one line. Shown as the headline. */
  title: string;
  tag: string;
  /** Written as it is: prototype, design, competition result, ongoing research. */
  status: string;
  description: string;
  stack: string[];
  /** true = full case study, false = compact card. Keep three to four case studies. */
  featured?: boolean;
  role?: string;
  objective?: string;
  results?: string[];
  /** What is not proven yet, or what went wrong. */
  open?: string;
  /** Signal path from input to output, drawn as an icon row. Icon names are listed in Work.tsx. */
  chain?: { icon: string; label: string; part: string }[];
  images?: { src: string; alt: string; caption: string; bg?: string }[];
  /** Public source code. */
  url?: string;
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
    fileUrl: '/certificates/dicoding-dasar-pemrograman.jpg',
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
    fileUrl: '/certificates/dicoding-logika-pemrograman.jpg',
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
    fileUrl: '/certificates/dicoding-visualisasi-data.jpg',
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
    fileUrl: '/certificates/dicoding-pemrograman-web.jpg',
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
    fileUrl: '/certificates/dicoding-javascript.jpg',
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
    fileUrl: '/certificates/dicoding-financial-literacy.jpg',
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
    fileUrl: '/certificates/dicoding-front-end-web.jpg',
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
    fileUrl: '/certificates/dicoding-python.jpg',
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
    fileUrl: '/certificates/dicoding-machine-learning.jpg',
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
    fileUrl: '/certificates/dicoding-ai-praktis.jpg',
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
    fileUrl: '/certificates/dicoding-generative-ai.jpg',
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
    fileUrl: '/certificates/komdigi-cybersecurity.jpg',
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
    credentialId: '31.8.1/UN32.33/KM/2024',
    description: 'English Competency Test with Pre-Advanced level result (score 494). Covers listening, reading, writing, and speaking components.',
    fileUrl: '/certificates/ukbing-um.jpg',
    iconKey: 'languages',
  },

  // ── BNSP competency certificate ──────────────────────────────────────────
  {
    id: 14,
    title: 'AI-Based Digital Marketing, Certificate of Competence',
    issuer: 'BNSP, LSP Digital Marketing Indonesia',
    date: '15 April 2026',
    category: 'AI',
    status: 'Verified',
    credentialId: '73100 2431 3 0019103 2026',
    description: 'National competency certificate in advertising, covering AI business goals, audience and consumer data, and campaign strategy. Valid for three years.',
    fileUrl: '/certificates/bnsp-ai-digital-marketing.jpg',
    iconKey: 'chart',
  },

  // ── Industry training ────────────────────────────────────────────────────
  {
    id: 15,
    title: 'LG ES CAC EDUCARE: LATS Software Training',
    issuer: 'LG HVAC Academy, PT LG Electronics Indonesia',
    date: '11–12 Mei 2026',
    category: 'HVAC',
    status: 'Verified',
    credentialId: 'LGEEC2026050068',
    description: 'Two-day industry training on LATS, the LG software for selecting and sizing commercial air-conditioning systems, held at Universitas Negeri Malang.',
    fileUrl: '/certificates/lg-hvac-educare-2026.jpg',
    iconKey: 'settings',
  },

  // ── Data visualization ────────────────────────────────────────────────────
  {
    id: 16,
    title: 'Data Visualization using Microsoft Power BI',
    issuer: 'iBLU Academy',
    date: '17 April 2026',
    category: 'Data',
    status: 'Verified',
    credentialId: '29GN-Ubip',
    description: 'Professional competency training and assessment in data visualization with Microsoft Power BI.',
    fileUrl: '/certificates/iblu-power-bi.jpg',
    iconKey: 'code',
  },
];

// ─── Certificate Filters ────────────────────────────────────────────────────

export const CERT_FILTERS = [
  'All',
  'Programming',
  'Web Development',
  'AI',
  'Cybersecurity',
  'HVAC',
  'Data',
  'Language',
  'Finance',
] as const;

// ─── Featured Projects ──────────────────────────────────────────────────────
// Status ditulis apa adanya (prototype / proposal / riset berjalan). Ubah bila statusnya naik.

export const PROJECTS: Project[] = [
  {
    name: 'Smart ROV',
    chain: [
      { icon: 'Camera', label: 'See', part: 'camera and YOLO' },
      { icon: 'Waves', label: 'Measure', part: 'pH, turbidity, TDS' },
      { icon: 'Cpu', label: 'Compute', part: 'Raspberry Pi' },
      { icon: 'Fan', label: 'Steer', part: 'Pixhawk, six thrusters' },
      { icon: 'LayoutDashboard', label: 'Report', part: 'one dashboard' },
    ],
    title: 'Inspects a dam wall for cracks and samples the water in one dive',
    tag: 'Underwater robotics',
    status: 'Silver Medal, AIoTIE 2026',
    featured: true,
    description: 'A tethered, remotely operated vehicle with a YOLO crack-detection camera and pH, turbidity, temperature and TDS sensors, reporting to one dashboard.',
    role: 'Team leader of six, first and corresponding author.',
    objective: 'Replace confined-space entry and separate water sampling in reservoirs with a single, low-cost deployment.',
    results: [
      '35 × 35 × 20 cm open frame with six T200-class thrusters, 8.5 kg estimated mass, front gripper and camera.',
      'Raspberry Pi talks to a Pixhawk over MAVLink; the tether carries video to the surface station.',
      'Leak detection disconnects the battery to limit short circuits under water.',
    ],
    open: 'Presented as a product design. No field-trial data from a reservoir yet.',
    stack: ['Raspberry Pi', 'Pixhawk', 'ESP32', 'YOLO', 'Random Forest', 'Firebase'],
    images: [
      { src: '/projects/rov-cad-warm.jpg', alt: 'CAD model of the Smart ROV with thrusters, camera dome and gripper', caption: 'CAD model', bg: '#e7d1b4' },
      { src: '/projects/rov-pcb.jpg', alt: 'Render of the Smart ROV control board with an ESP32', caption: 'Control board' },
      { src: '/projects/rov-architecture.jpg', alt: 'Smart ROV system architecture from sensors to cloud dashboard', caption: 'System architecture' },
    ],
  },
  {
    name: 'Kitchen Gas and Fire Alarm',
    chain: [
      { icon: 'Wind', label: 'Smell', part: 'MQ-2 gas sensor' },
      { icon: 'Flame', label: 'See', part: 'KY-026 flame sensor' },
      { icon: 'Cpu', label: 'Decide', part: 'ESP32' },
      { icon: 'BellRing', label: 'Warn', part: 'buzzer and OLED' },
      { icon: 'Send', label: 'Message', part: 'Telegram' },
    ],
    title: 'Messages your phone when the kitchen leaks gas or catches fire',
    tag: 'IoT and safety',
    status: 'Prototype built and tested, May 2026',
    featured: true,
    description: 'An ESP32 watches for LPG leaks and flames. When one appears, the buzzer sounds, the screen names the danger and a Telegram message goes out.',
    role: 'Team of three. I made the 3D-printed case, circuit, PCB and ESP32 program, ran the tests and worked on the report.',
    objective: 'Warn people early, also when nobody is in the kitchen.',
    results: [
      'Gas was detected in 10 of 10 tests and flame in 9 of 10.',
      'The Telegram message arrived about 2 to 4 seconds after detection.',
      'Averaging 20 gas readings and confirming the flame several times in a row keeps short disturbances from raising the alarm.',
    ],
    open: 'The gas test used an unlit lighter, not a measured LPG concentration, and the alarm limit is a raw sensor value. It still needs calibration and a longer test in a real kitchen.',
    stack: ['ESP32', 'MQ-2', 'KY-026', 'OLED SSD1306', '18650 cell with XL6009', 'Arduino C++', 'Telegram Bot API', 'Fusion'],
    images: [
      { src: '/projects/flame-case-warm.jpg', alt: 'CAD model of the alarm case with flame sensor, OLED and buzzer set into the lid', caption: 'Case design with sensor, OLED and buzzer in the lid', bg: '#fba687' },
      { src: '/projects/kitchen-oled.jpg', alt: 'Prototype on the bench, its small screen reads BAHAYA GAS, gas level 100%', caption: 'Prototype during the gas test. The screen says "gas danger"', bg: '#17100e' },
      { src: '/projects/kitchen-telegram.jpg', alt: 'Telegram chat with fire and gas leak warnings from the alarm bot', caption: 'Fire and gas warnings on Telegram' },
    ],
  },
  {
    name: 'Hydro-Twin',
    chain: [
      { icon: 'Activity', label: 'Read', part: 'six simulated sensors' },
      { icon: 'ListChecks', label: 'Check', part: 'is the data valid?' },
      { icon: 'Timer', label: 'Wait', part: 'longer than 30 s' },
      { icon: 'BellRing', label: 'Warn', part: 'alarm with a reason' },
      { icon: 'LayoutDashboard', label: 'Act', part: 'inspection note' },
    ],
    title: 'Tells a hydro plant operator which alarms are real',
    tag: 'Web application',
    status: 'Working demo with simulated data',
    featured: true,
    description: 'A dashboard for a micro-hydro power plant: plant status, sensor quality, condition prediction, alarms and inspection notes in one place.',
    role: 'Individual project. I built it with an AI coding agent, from written requirements, a data contract and a test plan.',
    objective: 'Give one operator a clear picture of the plant, without false alarms from short spikes or a faulty sensor.',
    results: [
      'Ten pages, from the live overview to a 2D digital twin, history and reports.',
      'An alarm needs valid sensor data and a deviation longer than 30 seconds.',
      '16 automated tests pass, including the alarm rule and the audit log.',
    ],
    open: 'No real plant is connected. The model-evaluation page stays empty until experiment data exists.',
    stack: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS 4', 'Zustand', 'Recharts', 'Vitest'],
    url: 'https://github.com/Saca2346/Hydro-Twin',
    images: [
      { src: '/projects/hydro-overview.jpg', alt: 'Hydro-Twin overview page with pressure, flow, turbine speed and power cards, all marked as simulated', caption: 'Overview, simulated data' },
      { src: '/projects/hydro-twin.jpg', alt: '2D digital twin page with reservoir, turbine and generator', caption: '2D digital twin' },
      { src: '/projects/hydro-alarms.jpg', alt: 'Alarm list with level, reason, duration and status', caption: 'Alarms with reason and duration' },
    ],
  },
  {
    name: 'Spaghetti Guard',
    chain: [
      { icon: 'Camera', label: 'See', part: 'USB camera, 1 frame/s' },
      { icon: 'BrainCircuit', label: 'Classify', part: 'INT8 MobileNetV2' },
      { icon: 'ListChecks', label: 'Vote', part: 'K frames in a row' },
      { icon: 'Cpu', label: 'Decide', part: 'ESP32-S3 board' },
      { icon: 'Power', label: 'Cut power', part: 'two relays' },
    ],
    title: 'Cuts the heaters when a 3D print turns into spaghetti',
    tag: 'Edge AI and safety interlock',
    status: 'Simulation and hardware design, not bench-tested',
    featured: true,
    description: 'A camera watches an Ender 3 Pro. A small neural network flags a failed print, and a separate relay board removes power from the bed and hotend heaters.',
    role: 'Individual research project: model, circuit, PCB, enclosure and test method.',
    objective: 'Stop a detached print from feeding filament for hours next to a 24 V heated bed, without adding a new way for the heaters to stay on.',
    results: [
      'The INT8 model averages 92.9% accuracy over three training runs on 2,000 synthetic test images, with no measurable loss from quantization.',
      'Interlock is de-energize-to-trip: a power loss, a watchdog reset or an open E-stop loop switches the heat off.',
      '120 × 90 mm interface board routed in KiCad with zero DRC errors; enclosure parts fit a 220 mm print bed.',
    ],
    open: 'All tests use synthetic images. In simulated video, a five-frame vote still stopped healthy prints about 2.4 times per hour, so the stopping rule has to improve before bench tests.',
    stack: ['MobileNetV2 INT8', 'ESP32-S3', 'Orange Pi 5 Pro', 'KiCad', 'Parametric CAD'],
    url: 'https://github.com/Saca2346/spaghetti-guard',
    images: [
      { src: '/projects/spaghetti-enclosure-warm.jpg', alt: 'Exploded view of the Spaghetti Guard enclosure with the interface board and Orange Pi', caption: 'Enclosure, exploded view', bg: '#f8dca9' },
      { src: '/projects/spaghetti-pcb.jpg', alt: 'Top side of the SGIB rev C interface board', caption: 'Interface board, rev C' },
      { src: '/projects/spaghetti-drawing.jpg', alt: 'First-angle orthographic drawing of the enclosure base', caption: 'Enclosure base, first-angle drawing' },
    ],
  },
  {
    name: 'E-Commerce Sales Prediction',
    title: 'Sorts products by sales potential with 95.6% accuracy',
    tag: 'Machine learning',
    status: 'Gold Medal, Best Paper, IC-SAET 2026',
    description: 'Co-authored study comparing Decision Tree, Random Forest and SVM. The tuned SVM reached 95.6% mean accuracy in 10-fold cross-validation.',
    stack: ['Python', 'scikit-learn', 'GridSearchCV'],
    images: [{ src: '/projects/ecommerce-svm.jpg', alt: 'Confusion matrix of the tuned SVM in scenario 3', caption: 'Tuned SVM, scenario 3' }],
  },
  {
    name: 'TUBERIO AI',
    title: 'Screens for tuberculosis from the sound of a cough',
    tag: 'Health AI',
    status: 'Concept and app design · 3rd place, LKTIEN 2026',
    description: 'Design of an Android screening app: a recording-quality gate, Wav2Vec 2.0 features and a risk score with advice. Team of three. The concept has not been validated clinically.',
    stack: ['Wav2Vec 2.0', 'Android', 'Cloud API'],
    images: [{ src: '/projects/tuberio-app.jpg', alt: 'Three TUBERIO AI app screens: dashboard, cough recording and screening history', caption: 'App screens', bg: '#000' }],
  },
  {
    name: 'Flame-Suppression Turret',
    title: 'Aims a water jet at a flame with two servos and one ESP32',
    tag: 'Embedded hardware and PCB',
    status: 'Circuit and PCB designed, not tested yet',
    description: 'Sensing, aiming, pumping and alarm on one single-layer board of about 103 × 54 mm. A MOSFET switches the 5 V pump, and a flyback diode protects the ESP32 supply.',
    stack: ['ESP32', 'KY-026', 'IRLZ44N', 'MG995 ×2', 'EasyEDA'],
    images: [{ src: '/projects/flame-pcb.jpg', alt: 'Single-layer PCB layout of the flame-suppression turret in EasyEDA', caption: 'Single-layer PCB layout', bg: '#000' }],
  },
  {
    name: 'UGV Sprayer',
    chain: [
      { icon: 'Camera', label: 'Look', part: 'pan-tilt camera' },
      { icon: 'Cpu', label: 'Plan', part: 'Raspberry Pi 5' },
      { icon: 'Route', label: 'Track', part: 'LQR path control' },
      { icon: 'Truck', label: 'Drive', part: 'four-wheel rover' },
      { icon: 'Droplets', label: 'Spray', part: 'pump, two sprayers' },
    ],
    title: 'Turns an open-source rover into a sprayer for mustard greens',
    tag: 'Agricultural robotics',
    status: 'Design and grant proposal, no confirmed prototype',
    description: 'A four-wheel rover carries a tank, a pump and two rear sprayers, with a pan-tilt camera at the front.',
    role: 'Fusion assembly and mechanism write-up: tank, sprayer mounts and camera on top of the existing rover.',
    objective: 'Spray mustard greens before harvest with a mobile robot.',
    results: [
      'Overall size 681 × 667 × 584 mm, documented in a two-sheet drawing with a parts list.',
      'Two sprayer mounts work together at the rear, fed by an on-board tank and pump.',
      'Control concept uses a Raspberry Pi 5, an ESP32 and an LQR path controller.',
    ],
    open: 'The rover chassis is UGV DDSM 03, an open-source project by others. Spray coverage and path tracking have not been tested.',
    stack: ['Fusion', 'Raspberry Pi 5', 'ESP32', 'LQR'],
    images: [
      { src: '/projects/ugv-sprayer-warm.jpg', alt: 'Render of the UGV sprayer with two rear sprayers and a pan-tilt camera on an open-source rover chassis', caption: 'Sprayer assembly on the open-source chassis', bg: '#eebc67' },
      { src: '/projects/ugv-drawing.jpg', alt: 'Top, front and side views of the UGV sprayer with overall dimensions in millimetres', caption: 'Orthographic views, dimensions in mm' },
    ],
  },
  {
    name: 'Sumo Arunika',
    title: 'Sumo robot chassis with a sloped blade and clamped motors',
    tag: 'Mechanical design',
    status: '3D design, August 2026',
    description: 'Chassis for the Arunika division at Robotic Vokasi. Six parts in Fusion: base, front blade, two motor clamps, electronics deck and cover.',
    stack: ['Fusion', '3D printing'],
    images: [{ src: '/projects/sumo-arunika-warm.jpg', alt: 'Front and rear views of the Sumo Arunika chassis', caption: 'Front blade and rear motor clamps', bg: '#f3c9a4' }],
  },
  {
    name: 'Conveyor Packaging Line',
    title: 'Counts products into each box on a three-conveyor line',
    tag: 'Industrial automation',
    status: 'Course project, 2026',
    description: 'Ladder logic with a start/stop latch, sensor inputs, product counters and motor outputs.',
    stack: ['OMRON PLC', 'CX-Programmer', 'Ladder logic'],
  },
];

// ─── Current research at NYCU ───────────────────────────────────────────────
// Roles only. Methods, numbers, images and the industry partner of the AOI project
// stay out until the supervisor approves publication.

export interface CurrentWork {
  name: string;
  tag: string;
  title: string;
  description: string;
  role: string;
  chain: { icon: string; label: string; part: string }[];
}

export const CURRENT: CurrentWork[] = [
  {
    name: 'Cardiac Stent Box Robot',
    tag: 'NSTC × Mackay Hospital',
    title: 'Finds the exact stent box a heart procedure needs',
    description: 'A robot takes one requested box of stents or balloon catheters from a hospital shelf. The boxes look almost the same, so taking the wrong one is the main risk.',
    role: 'Visual detection: finding the requested box and verifying it before the arm moves.',
    chain: [
      { icon: 'ClipboardList', label: 'Request', part: 'product and size' },
      { icon: 'ScanSearch', label: 'Find', part: 'boxes on the shelf' },
      { icon: 'ShieldCheck', label: 'Verify', part: 'right box, or no pick' },
      { icon: 'Grab', label: 'Hand over', part: 'to the grasping team' },
    ],
  },
  {
    name: 'Automated Optical Inspection',
    tag: 'Industry project',
    title: 'Teaches a camera to spot surface defects on finished parts',
    description: 'A robot moves a camera around each part, and a model looks for cosmetic defects. The model is only as good as the photos and labels it learns from.',
    role: 'Image capture on the robot, camera calibration, defect labelling and ground-truth measurement. A teammate trains the model.',
    chain: [
      { icon: 'Camera', label: 'Capture', part: 'camera on a robot' },
      { icon: 'Crosshair', label: 'Calibrate', part: 'lens and position' },
      { icon: 'Tags', label: 'Label', part: 'defects in the photos' },
      { icon: 'Ruler', label: 'Measure', part: 'the real defect' },
    ],
  },
];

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
      { name: 'Rust', iconKey: 'rust', description: 'Learned in my first semester: language basics.' },
    ],
  },
  {
    title: 'Engineering & Simulation Tools',
    iconKey: 'settings',
    hoverColor: 'amber',
    skills: [
      { name: 'OMRON CX-Programmer', iconKey: 'settings', description: 'Ladder-logic basics: one conveyor packing line.' },
      { name: 'Arduino IDE', iconKey: 'arduino' },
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
      { name: 'TypeScript', iconKey: 'code' },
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
      { name: 'KiCad', iconKey: 'pcb' },
      { name: 'EasyEDA', iconKey: 'pcb' },
    ],
  },
];

// ─── Training Timeline ──────────────────────────────────────────────────────

export const TRAINING_TIMELINE: TrainingItem[] = [
  {
    title: 'LG HVAC Academy',
    description: 'LATS software training for commercial air-conditioning design, May 2026.',
  },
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
    description: 'Two projects: a robot that picks cardiac stent boxes (NSTC × Mackay Hospital), and automated optical inspection of product surfaces.',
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

export interface ExperienceItem {
  role: string;
  org: string;
  date: string;
  points: string[];
  /** Evidence. Keep the credit; add the link when the photo comes from a public post. `wide` = landscape. */
  evidence?: { src: string; title: string; credit: string; url?: string; wide?: boolean }[];
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Short-Term Research Student (TEEP)',
    org: 'NYCU, Hucenrotia Lab, Hsinchu, Taiwan',
    date: 'Sep 2026 – Jan 2027',
    points: [
      'Research student under Dr. Hsien-I Lin, on two projects.',
      'Cardiac stent box robot (NSTC × Mackay Hospital): visual detection that finds and verifies the requested box.',
      'Automated optical inspection: image capture with a robot-mounted camera, defect labelling and ground-truth measurement.',
    ],
    evidence: [
      { src: '/evidence/nycu-teep.jpg', title: 'At NYCU, Taiwan, during my TEEP internship', credit: 'Personal photo, 2026', wide: true },
    ],
  },
  {
    role: 'Staff, Research & Development (Arunika)',
    org: 'Robotic Vokasi, Universitas Negeri Malang',
    date: '2025/2026 term',
    points: [
      'Member of the mechanical subdivision in the research and development division of the vocational robotics team.',
      'Represented the team at LKTIEN 2026 with two division colleagues and took 3rd place in the scientific paper category.',
    ],
    evidence: [
      { src: '/evidence/robotic-vokasi-arunika.jpg', title: 'Arunika mechanical subdivision, 2025/2026', credit: 'Robotic Vokasi UM, Instagram, 2 Sep 2026', url: 'https://www.instagram.com/p/DcyOuRWD0CU/' },
      { src: '/evidence/robotic-vokasi-lktien.jpg', title: '3rd place, LKTIEN 2026', credit: 'Robotic Vokasi UM, Instagram, 23 Aug 2026', url: 'https://www.instagram.com/p/DcX9j9xvPVG/' },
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
