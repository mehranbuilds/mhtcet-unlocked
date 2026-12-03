import logoImg from '../../assets/logo.png';

export const IMAGES = {
  logoNavbar: logoImg,
  logoHeroDesktop: logoImg,
  logoHeroMobile: logoImg,
  blogCetStrategy:
    'https://lh3.googleusercontent.com/aida/ALJJyrA3bi4-ozQ21FBcvO3gJ3fk70aQirEBHKt3kaxoCTa48Op3XtctFbOcHs8UqobTRuu5f6Zdy266nLog53q7ew0RqS5lMqBJEglXxStLkyBHfEusxP1J0M9hVXcqbflrn1v81ch5GEEMQpoZ8XvdAHB-HoGmgic-zP1y2oZJouL_aQVjbkGSdPKkWLQX_SAkwA22mVr2LImC6v7eRyv7xPg_GtR2LrokkfHd9CWPgNrJpuxIaSwNu4E07bFbtMHSfLWF',
  blogBoardsBalance:
    'https://lh3.googleusercontent.com/aida/ALJJyrAZY3cUUbX-UMyCYmI8_qLpRPBS4xrMe83OL1xDnYHMPK9l4-juicLQrLCpYDOUlZCGIZFdHIRLODzw3_6mejZkn_P-fRyO2ji882XqRVptqpA1ppD9Apa0x8cgNRZi5_4iO4f2XXj02627TfItZtZiNk8Ph97FAnZ5EL7WdB2ArvDcT2vFZcwbkZuftxn2zspQBaOaYcElumYYtNY0Fw0L9LlIkvK2gb8RfT-8Aiq9RPQod5QvdUTGKG6Icf0mO_jFLFW3',
};

export interface ChapterWeightage {
  chapter: string;
  subject: 'Physics' | 'Chemistry' | 'Mathematics' | 'Biology';
  std: 'Class 12' | 'Class 11';
  questions: string;
  priority: 'Must-Do' | 'High Yield' | 'Scoring';
}

export const PCM_CHAPTERS: ChapterWeightage[] = [
  { chapter: 'Vectors & 3D Geometry', subject: 'Mathematics', std: 'Class 12', questions: '6–7 Qs (12–14M)', priority: 'Must-Do' },
  { chapter: 'Indefinite & Definite Integration', subject: 'Mathematics', std: 'Class 12', questions: '6–8 Qs (12–16M)', priority: 'Must-Do' },
  { chapter: 'Differential Equations & Applications', subject: 'Mathematics', std: 'Class 12', questions: '5–6 Qs (10–12M)', priority: 'High Yield' },
  { chapter: 'Line, Plane & Pair of Straight Lines', subject: 'Mathematics', std: 'Class 12', questions: '4–5 Qs (8–10M)', priority: 'Scoring' },
  { chapter: 'Thermodynamics & Kinetic Theory', subject: 'Physics', std: 'Class 12', questions: '4–5 Qs', priority: 'Must-Do' },
  { chapter: 'Electrostatics & Current Electricity', subject: 'Physics', std: 'Class 12', questions: '5–6 Qs', priority: 'Must-Do' },
  { chapter: 'Rotational Dynamics & Oscillations', subject: 'Physics', std: 'Class 12', questions: '4–5 Qs', priority: 'High Yield' },
  { chapter: 'Chemical Thermodynamics & Electrochemistry', subject: 'Chemistry', std: 'Class 12', questions: '5–6 Qs', priority: 'Must-Do' },
  { chapter: 'Aldehydes, Ketones & Coordination Compounds', subject: 'Chemistry', std: 'Class 12', questions: '6–7 Qs', priority: 'High Yield' },
  { chapter: 'Laws of Motion, Optics & Hydrocarbons', subject: 'Physics', std: 'Class 11', questions: '10 Qs combined', priority: 'Scoring' },
];

export const PCB_CHAPTERS: ChapterWeightage[] = [
  { chapter: 'Molecular Basis of Inheritance', subject: 'Biology', std: 'Class 12', questions: '8–10 Qs', priority: 'Must-Do' },
  { chapter: 'Human Reproduction & Inheritance', subject: 'Biology', std: 'Class 12', questions: '8–9 Qs', priority: 'Must-Do' },
  { chapter: 'Respiration, Circulation & Control', subject: 'Biology', std: 'Class 12', questions: '9–11 Qs', priority: 'High Yield' },
  { chapter: 'Biotechnology & Ecosystems', subject: 'Biology', std: 'Class 12', questions: '7–8 Qs', priority: 'Scoring' },
  { chapter: 'Thermodynamics & Fluid Mechanics', subject: 'Physics', std: 'Class 12', questions: '5–6 Qs', priority: 'Must-Do' },
  { chapter: 'Electrostatics & Electromagnetic Induction', subject: 'Physics', std: 'Class 12', questions: '5–6 Qs', priority: 'High Yield' },
  { chapter: 'Solutions, Ionic Equilibria & Kinetics', subject: 'Chemistry', std: 'Class 12', questions: '6–7 Qs', priority: 'Must-Do' },
  { chapter: 'Biomolecules, Amines & Alcohols', subject: 'Chemistry', std: 'Class 12', questions: '6–7 Qs', priority: 'Scoring' },
  { chapter: 'Plant Kingdom & Cell Division', subject: 'Biology', std: 'Class 11', questions: '8–10 Qs', priority: 'High Yield' },
];

export interface BoardsChecklistItem {
  id: string;
  subject: 'Physics' | 'Chemistry' | 'Mathematics' | 'Biology';
  title: string;
  detail: string;
  marksImpact: string;
}

export const BOARDS_CHECKLIST: BoardsChecklistItem[] = [
  {
    id: 'phy-derivations',
    subject: 'Physics',
    title: 'Master 22 Core HSC Derivations',
    detail: 'Conical pendulum, Banking of roads, Parallel/Perpendicular axis theorems, Meter bridge & Transformer.',
    marksImpact: '24–28 Marks',
  },
  {
    id: 'phy-diagrams',
    subject: 'Physics',
    title: 'Draw Clean Labeled Ray & Circuit Diagrams',
    detail: 'Use pencil for all ray optics, AC generator, and logic gate diagrams with proper directional arrows.',
    marksImpact: '10–12 Marks',
  },
  {
    id: 'chem-named',
    subject: 'Chemistry',
    title: 'Revise All Named Organic Reactions & Mechanisms',
    detail: 'Aldol, Cannizzaro, Rosenmund, Hoffmann bromamide, and SN1/SN2 mechanisms directly from State Board text.',
    marksImpact: '18–22 Marks',
  },
  {
    id: 'chem-numericals',
    subject: 'Chemistry',
    title: 'Solve Textbook Back-Exercise Numericals (Log-Table Ready)',
    detail: 'Solid State density, Raoult’s law, Nernst equation, and first-order rate constants with units.',
    marksImpact: '14–16 Marks',
  },
  {
    id: 'math-theorems',
    subject: 'Mathematics',
    title: 'Practice All 14 Compulsory Board Theorems',
    detail: 'Chain rule, Integration by parts, Sine/Cosine rules, Vector scalar triple product, and LPP graphical setup.',
    marksImpact: '20–24 Marks',
  },
  {
    id: 'bio-diagrams',
    subject: 'Biology',
    title: 'High-Accuracy Biology Flowcharts & Diagrams',
    detail: 'T.S. of Anther, Anatropous ovule, Human heart, Nephron, and Replication fork with exact textbook labels.',
    marksImpact: '16–20 Marks',
  },
];

export interface StudyVaultItem {
  id: string;
  title: string;
  subject: 'Physics' | 'Chemistry' | 'Mathematics' | 'Biology';
  category: 'Formula Sheet' | 'Shift PYQs' | 'Revision Notes';
  std: string;
  summary: string;
  highlights: string[];
}

export const STUDY_VAULT_ITEMS: StudyVaultItem[] = [
  {
    id: 'vault-phy-rotational',
    title: 'Rotational Dynamics & Gravitation Formula Sheet',
    subject: 'Physics',
    category: 'Formula Sheet',
    std: 'Class 12 · Ch. 1',
    summary: 'All moment of inertia values, banking speed limits, rolling kinetic energy ratios, and orbital escape formulas.',
    highlights: [
      'v_max = sqrt(rg * (mu_s + tan theta) / (1 - mu_s tan theta))',
      'Rolling acceleration on incline: a = g sin(theta) / (1 + K^2 / R^2)',
      'Solid sphere I = (2/5)MR^2; Hollow sphere I = (2/3)MR^2',
    ],
  },
  {
    id: 'vault-math-vectors',
    title: 'Vectors, Line & Plane 2024–2026 Shift PYQs',
    subject: 'Mathematics',
    category: 'Shift PYQs',
    std: 'Class 12 · Ch. 5–6',
    summary: '35 curated high-frequency MHT-CET shift questions with shortcut scalar triple product & foot-of-perpendicular methods.',
    highlights: [
      'Shortest distance between skew lines: |(a2 - a1) . (b1 x b2)| / |b1 x b2|',
      'Angle between line and plane: sin(theta) = |b . n| / (|b||n|)',
      'Volume of tetrahedron = (1/6) |[a b c]|',
    ],
  },
  {
    id: 'vault-chem-electro',
    title: 'Electrochemistry & Chemical Kinetics Concise Notes',
    subject: 'Chemistry',
    category: 'Revision Notes',
    std: 'Class 12 · Ch. 5–6',
    summary: 'Kohlrausch law applications, Nernst equation shortcuts at 298 K, and half-life proportionality tricks.',
    highlights: [
      'E_cell = E0_cell - (0.0592 / n) log10(Q) at 298 K',
      'First order t_99.9% = 10 * t_50% (quick CET MCQ shortcut)',
      'Lambda_m = (1000 * kappa) / Molarity',
    ],
  },
  {
    id: 'vault-math-calculus',
    title: 'Definite Integration & Differential Equations Cheat Sheet',
    subject: 'Mathematics',
    category: 'Formula Sheet',
    std: 'Class 12 · Ch. 4 & 6',
    summary: 'King’s property, Queen’s property, Wallis reduction formulas, and linear differential equation integrating factors.',
    highlights: [
      'King property: int_a^b f(x)dx = int_a^b f(a + b - x)dx',
      'IF for dy/dx + Py = Q is e^(int P dx)',
      'Area between y^2 = 4ax and x^2 = 4by is (16ab)/3',
    ],
  },
  {
    id: 'vault-bio-genetics',
    title: 'Molecular Inheritance & Biotechnology Line-by-Line Notes',
    subject: 'Biology',
    category: 'Revision Notes',
    std: 'Class 12 · Ch. 4 & 12',
    summary: 'HSC textbook exact enzyme tables, Lac Operon regulation states, and PCR temperature step breakdown.',
    highlights: [
      'Denaturation (94°C) -> Annealing (54°C) -> Extension (72°C Taq)',
      'DNA Pol III synthesizes leading (continuous) and lagging (Okazaki)',
      'AUG codes for Methionine and serves as initiation codon',
    ],
  },
  {
    id: 'vault-phy-electro',
    title: 'Electrostatics & Current Electricity PYQ Pack',
    subject: 'Physics',
    category: 'Shift PYQs',
    std: 'Class 12 · Ch. 8–9',
    summary: '28 solved MHT-CET questions covering dielectric slab insertion, potentiometer null points, and Kirchhoff loops.',
    highlights: [
      'With battery connected: C increases K times, V constant, U = K * U0',
      'Battery disconnected: Q constant, V = V0 / K, U = U0 / K',
      'Meter bridge balance: R1 / R2 = l1 / (100 - l1)',
    ],
  },
];

export interface InstituteTier {
  name: string;
  city: string;
  cetPercentile: string;
  topBranches: string;
  code: string;
}

export const TARGET_INSTITUTES: InstituteTier[] = [
  { name: 'COEP Technological University', city: 'Pune', cetPercentile: '99.70 – 99.95%ile', topBranches: 'CSE, ECE, Mechanical, Robotics', code: '6006' },
  { name: 'VJTI Mumbai', city: 'Mumbai', cetPercentile: '99.65 – 99.94%ile', topBranches: 'Computer, IT, Electronics, Civil', code: '3012' },
  { name: 'PICT Pune', city: 'Pune', cetPercentile: '99.20 – 99.75%ile', topBranches: 'CE, IT, ENTC, AIDS', code: '6271' },
  { name: 'SPIT Mumbai', city: 'Mumbai', cetPercentile: '99.10 – 99.68%ile', topBranches: 'Computer Engg, CSE (AIML), EXTC', code: '3215' },
  { name: 'ICT Mumbai', city: 'Mumbai', cetPercentile: '98.50 – 99.60%ile', topBranches: 'Chemical, Pharma Tech, Polymer', code: '3036' },
];

export const CAP_DOCUMENTS: { id: string; doc: string; note: string }[] = [
  { id: 'doc-10-12', doc: 'SSC (10th) & HSC (12th) Marksheets', note: 'Original + Passing Certificate / Digilocker verified' },
  { id: 'doc-cet', doc: 'MHT-CET 2027 Scorecard & Admit Card', note: 'Downloaded from cetcell.mahacet.org' },
  { id: 'doc-domicile', doc: 'Maharashtra Domicile / Birth Certificate', note: 'Mandatory for Type-A / Type-B State Candidature' },
  { id: 'doc-lc', doc: 'School / Junior College Leaving Certificate (LC)', note: 'Required for final institute reporting after Freeze' },
  { id: 'doc-income', doc: 'Income Certificate & EWS / TFWS Proof', note: 'Issued by Tehsildar for fee waiver or EWS quota (< ₹8L)' },
  { id: 'doc-ncl', doc: 'Caste Validity & Non-Creamy Layer (NCL)', note: 'Valid up to March 31, 2028 for OBC/VJNT/SBC categories' },
];
