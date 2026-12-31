// Central content file. Edit here — every component reads from this,
// so you only ever update facts in one place.
//
// TODO before you publish:
// 1. Confirm LINKEDIN url below
// 2. Confirm every certificate title/issuer against the original records
// 3. Fill in [[DATASET]] for the CNN project if you want more specific wording

export const profile = {
  name: 'Vipin Bhardwaj',
  role: 'Aspiring AI Software Engineer',
  tagline: 'Transforming data into decisions that matter.',
  status: 'Open to Data Analytics, AI/ML & Software Engineering internships',
  email: 'vipinbhardwaj0827@gmail.com',
  phone: '+91 8816984926',
  github: 'https://github.com/Vipin-07',
  githubHandle: 'github.com/Vipin-07',
  linkedin: 'https://linkedin.com/in/vipin-bhardwaj-55a5a93a9',
  linkedinHandle: 'linkedin.com/in/vipin-bhardwaj-55a5a93a9',
  algoverse: 'https://algoverseweb.xyz/',
  resume: 'resume.pdf',
  avatar: 'profile.webp',
  university: 'Sanskaram University',
  degree: 'B.Tech, Computer Science Engineering (Artificial Intelligence)',
  eduYears: '2024 – 2028 (Expected)',
}

export const summary =
  "Computer Science (AI) undergraduate building practical software across data analytics, machine learning and web development. My work spans a role-based Campus ERP, an interactive DSA platform, a bilingual voice-assistant prototype, synthetic-data sales analysis and a CNN experiment. I am strengthening Python, Java, JavaScript and SQL while seeking an internship."

export const currentlyList = [
  { icon: 'grad', text: 'Studying B.Tech CSE (AI) at Sanskaram University' },
  { icon: 'laptop', text: 'Completed a Web Development internship at Codomax Digital Solutions' },
  { icon: 'laptop', text: 'Developed Campus ERP for university evaluation, with student, faculty and admin workspaces' },
  { icon: 'rocket', text: 'Building & maintaining AlgoVerse, live on Vercel' },
  { icon: 'award', text: 'Completed the IBM SkillsBuild Data Analytics with AI Internship (Aug–Sep 2026)' },
  { icon: 'target', text: 'Actively seeking Data Analytics, AI/ML, and Software Engineering internships' },
]

export const stats = [
  { value: 1000, suffix: '', label: 'synthetic sales records analyzed' },
  { value: 8, suffix: '', label: 'credentials and programmes' },
  { value: 5, suffix: '', label: 'featured projects' },
  { value: 2028, suffix: '', label: 'expected graduation' },
]

export const skillGroups = [
  {
    title: 'Data & Analytics',
    blurb: 'Where most of my hands-on time goes — cleaning, validating, and exploring data before any model touches it.',
    items: [
      { name: 'Python', icon: 'python' },
      { name: 'Pandas', icon: 'pandas' },
      { name: 'NumPy', icon: 'numpy' },
      { name: 'SQL', icon: 'sql' },
      { name: 'Statistical Analysis', icon: 'stats' },
      { name: 'Data Cleaning & Validation', icon: 'clean' },
      { name: 'Exploratory Data Analysis', icon: 'eda' },
    ],
  },
  {
    title: 'Machine Learning',
    blurb: 'Hands-on work with CNN training and validation, regression baselines, and K-means clustering.',
    items: [
      { name: 'TensorFlow', icon: 'tensorflow' },
      { name: 'Keras', icon: 'keras' },
      { name: 'Scikit-learn', icon: 'sklearn' },
      { name: 'Deep Learning', icon: 'deep' },
      { name: 'Generative AI', icon: 'genai' },
      { name: 'Model Evaluation', icon: 'eval' },
    ],
  },
  {
    title: 'Visualization & Reporting',
    blurb: 'Turning analysis into something a non-technical reader can act on — documented in the NASSCOM & IBM internship report.',
    items: [
      { name: 'Matplotlib', icon: 'chart' },
      { name: 'Research & Report Writing', icon: 'report' },
      { name: 'Dashboarding Concepts', icon: 'dashboard' },
    ],
  },
  {
    title: 'Core CS & Tools',
    blurb: 'The fundamentals underneath everything else — coursework plus daily-driver tooling.',
    items: [
      { name: 'Data Structures & Algorithms', icon: 'dsa' },
      { name: 'OOP', icon: 'oop' },
      { name: 'DBMS', icon: 'dbms' },
      { name: 'Operating Systems', icon: 'os' },
      { name: 'Computer Networks', icon: 'network' },
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
      { name: 'VS Code', icon: 'vscode' },
    ],
  },
  {
    title: 'Full-stack & Cloud',
    blurb: 'Applied in Campus ERP: role-based academic workflows, a Java backend, relational database and cloud deployment.',
    items: [{ name: 'Java', icon: 'oop' }, { name: 'Spring Boot', icon: 'server' }, { name: 'React', icon: 'react' }, { name: 'PostgreSQL', icon: 'sql' }, { name: 'REST APIs', icon: 'network' }, { name: 'Docker', icon: 'box' }, { name: 'Role-based access', icon: 'clean' }],
  },
  {
    title: 'Web & Product',
    blurb: 'Built and shipped through AlgoVerse (live on Vercel) and the Codomax Digital Solutions internship.',
    items: [
      { name: 'HTML5', icon: 'html' },
      { name: 'CSS3', icon: 'css' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'Node.js', icon: 'nodejs' },
      { name: 'Responsive UI Design', icon: 'ui' },
      { name: 'Product & Pricing Flows', icon: 'pricing' },
      { name: 'Vercel Deployment', icon: 'vercel' },
    ],
  },
]

export const projects = [
  {
    id: 'algoverse', flag: 'full-stack · learning', title: 'AlgoVerse',
    subtitle: 'Interactive data structures and algorithms',
    tagline: 'Learn, practice, and check understanding in one place.',
    image: 'projects/algoverse-showcase.svg',
    repoUrl: 'https://github.com/Vipin-07/AlgoVerse',
    liveUrl: 'https://algoverseweb.xyz/',
    description: 'A multi-page DSA learning platform with core, graph and dynamic programming lessons, structured exercises, quizzes and optional AI study assistance.',
    problem: 'Students often read algorithm pseudocode without enough examples or feedback.',
    approach: 'Combine course pages with diagrams, hints, solutions, immediate quiz feedback and an optional Node/Express study-assistant API.',
    result: 'A deployed learning prototype. Lesson completion is session-based; browser accounts and checkout are demonstrations rather than production identity or entitlement systems.',
    highlights: ['Three course tracks and a DSA guide collection', 'Interactive exercises and quiz feedback', 'Optional Vera study assistant'],
    tags: ['JavaScript', 'Node.js', 'Express', 'Vercel'],
    metric: { value: '3', label: 'course tracks' },
  },
  {
    id: 'aria', flag: 'AI · browser prototype', title: 'Aria — AI Voice Sales Bot',
    subtitle: 'Bilingual voice and text interaction',
    tagline: 'A sales-assistant prototype with a text fallback.',
    image: 'projects/aria-showcase.svg',
    repoUrl: 'https://github.com/Vipin-07/ai-voice-sales-bot',
    liveUrl: 'https://ai-voice-sales-bot-mu.vercel.app/',
    description: 'A JavaScript prototype supporting English and Hindi conversations, transcripts, call summaries and browser-local history.',
    problem: 'Voice-only interfaces can become unusable when speech recognition is unavailable.',
    approach: 'Use browser speech recognition and synthesis with a typed-input fallback, a server-side Groq request and local call-record management.',
    result: 'A deployed prototype for demonstrating AI-assisted conversations with fictional product data. Browser support and external API availability affect results.',
    highlights: ['English and Hindi voice options', 'Typed fallback and transcripts', 'Optional recording and CSV export'],
    tags: ['JavaScript', 'Groq API', 'Vercel'],
    metric: { value: '2', label: 'language options' },
  },
  {
    id: 'sales', flag: 'data analytics · IBM SkillsBuild', title: 'Supermarket Sales Analysis',
    subtitle: 'Exploratory analysis and invoice-level segmentation',
    tagline: 'A reproducible analytics workflow on synthetic sales data.',
    image: 'projects/sales-showcase.svg',
    repoUrl: 'https://github.com/Vipin-07/Supermarket-Sales-Analysis',
    description: 'Clean and analyze 1,000 synthetic transactions with Python, visualize sales trends and group transactions using K-means.',
    problem: 'A business dataset is only useful after its structure, values and assumptions are understood.',
    approach: 'Generate synthetic data, clean records, explore product and branch patterns, and use clustering to demonstrate segmentation.',
    result: 'A learning project showing descriptive analysis, visualization and segmentation. The results are not evidence of real-world business performance.',
    highlights: ['1,000 synthetic transactions', 'Pandas analysis and exploratory charts', 'K-means transaction segmentation'],
    tags: ['Python', 'Pandas', 'Scikit-learn', 'Jupyter'],
    metric: { value: '1,000', label: 'synthetic rows' },
  },
  {
    id: 'cnn', flag: 'computer vision · experiment', title: 'Cat vs Dog Classifier',
    subtitle: 'Convolutional neural network workflow',
    tagline: 'Practice preprocessing, training and image prediction.',
    image: 'projects/cnn-showcase.svg',
    repoUrl: 'https://github.com/Vipin-07/CNN-Image-Classification',
    description: 'A TensorFlow/Keras binary image-classification experiment with preprocessing, CNN training, predictions and accuracy/loss visualization.',
    problem: 'Image classification requires consistent preprocessing and careful model evaluation.',
    approach: 'Train a convolutional network on labelled local images, export learning curves and classify new images with a saved model. A synthetic smoke test runs without the original dataset.',
    result: 'The portable training and prediction workflow passed a synthetic end-to-end smoke test. Real cat/dog performance requires a separate dataset and independent test set.',
    highlights: ['Image preprocessing and normalization', 'Convolutional model training', 'Saved learning curves and custom-image prediction'],
    tags: ['Python', 'TensorFlow', 'Keras'],
    metric: { value: '2', label: 'image classes' },
  },
]

export const experience = [
  {
    id: 'ibm-skillsbuild-data-analytics',
    date: '17 Aug – 30 Sep 2026',
    title: 'Data Analytics with AI Internship',
    issuer: 'IBM SkillsBuild · AICTE · BharatCares',
    image: 'ibm-skillsbuild-data-analytics.webp',
    points: [
      'Successfully completed a six-week internship programme, confirmed by the Certificate of Training.',
      'Applied Python-based analysis and visualization in a supermarket sales project using synthetic records.',
      'Public copy of certificate has the credential ID withheld.'
    ],
  },
  {
    id: 'codomax',
    date: 'Jul 2026 · completed',
    title: 'Web Development Intern',
    issuer: 'Codomax Digital Solutions',
    image: 'codomax-completion-certificate.png',
    points: [
      '2-week remote internship, completed 27 Jul 2026, via Tegnocet Incubation Foundation',
      'Completed all assigned web development tasks — Certificate ID CDM/CERT/55233092',
      'First experience shipping inside an external team\'s workflow rather than a solo project',
    ],
  },
  {
    id: 'ibm',
    date: 'Jul – Aug 2025',
    title: 'Artificial Intelligence Virtual Internship',
    issuer: 'NASSCOM & IBM',
    image: 'ibm-internship.png',
    points: [
      'Built and validated a machine learning model, applying statistical analysis to evaluate performance',
      'Explored model training and evaluation as part of the virtual internship',
      'Documented methodology and findings in a structured project report',
    ],
  },
  {
    id: 'guvi',
    date: '2025',
    title: 'Python Programming',
    issuer: 'GUVI',
    image: 'guvi-python.png',
    points: [
      'Python programming coursework for data extraction, cleaning, and analysis',
      'Built a foundation for querying and structuring datasets used in analytics workflows',
    ],
  },
  {
    id: 'infosys',
    date: '2025',
    title: 'Essentials of Cloud Computing',
    issuer: 'Infosys Springboard',
    image: 'infosys-cloude.png',
    points: [
      'Cloud-based data storage and processing fundamentals',
      'Relevant to handling structured and unstructured data at scale for reporting and dashboarding',
    ],
  },
  {
    id: 'nasscom-genai',
    date: '2025',
    title: 'Generative AI Program',
    issuer: 'NASSCOM SJF',
    image: 'nasscom-genai.png',
    points: [
      'Evaluated and optimized AI-generated outputs for accuracy and consistency',
      'Applied critical thinking and attention to detail to improve output reliability',
    ],
  },
  {
    id: 'tcs',
    date: '2024',
    title: 'Artificial Intelligence',
    issuer: 'TCS iON',
    image: 'tcs-ion-ai.png',
    points: ['Foundational coursework in AI concepts and applications'],
  },
  {
    id: 'simplilearn',
    date: '2024',
    title: 'Data Structures & Algorithms',
    issuer: 'SimpliLearn',
    image: 'simplelearner-dsa.png',
    points: ['Core DSA coursework underpinning algorithmic problem-solving'],
  },
]

export const achievements = []

// Rule-based FAQ assistant — no external API key needed, works the moment
// this is deployed to GitHub Pages.
export const faq = [
  { k: ['erp', 'gate pass', 'campus'], a: 'Campus ERP is a private full-stack academic-management project for Sanskaram University evaluation. It includes role-based student, faculty and admin workspaces, academic modules and HOD gate-pass approvals. See the featured project for an illustrative workflow preview; contact Vipin for a walkthrough.' },
  { k: ['skill', 'stack', 'tech', 'language', 'tool'], a: "Vipin's core stack: Python (Pandas, NumPy, Matplotlib), SQL, TensorFlow/Keras, and statistical analysis for EDA and model evaluation. Full breakdown in the Skills section." },
  { k: ['cnn', 'classifier', 'cat vs dog', 'computer vision', 'vision', 'accuracy'], a: 'The CNN project includes preprocessing, TensorFlow/Keras training, saved curves and custom-image prediction, with a verified synthetic smoke test. Real cat/dog accuracy is not claimed without an independent test set.' },
  { k: ['algoverse'], a: 'AlgoVerse is a live DSA learning prototype at https://algoverseweb.xyz/ with course lessons, exercises, quizzes and optional study assistance.' },
  { k: ['certificat', 'certification', 'internship', 'ibm', 'tcs', 'infosys', 'nasscom', 'guvi'], a: 'Certifications include the six-week IBM SkillsBuild Data Analytics with AI Internship (17 Aug–30 Sep 2026), an AI Virtual Internship with NASSCOM & IBM, Python Programming (GUVI), Cloud Computing (Infosys Springboard), Generative AI (NASSCOM SJF), plus TCS iON and SimpliLearn coursework. See the Experience timeline.' },
  { k: ['contact', 'email', 'hire', 'reach', 'availab'], a: `Best way to reach Vipin: ${profile.email} or through GitHub/LinkedIn linked in the Contact section.` },
  { k: ['resume', 'cv'], a: "You can download Vipin's résumé from the nav bar or the résumé section — same PDF either way." },
  { k: ['educat', 'university', 'degree', 'college'], a: `${profile.degree} at ${profile.university}, ${profile.eduYears}.` },
  { k: ['who are you', 'about you', 'tell me about', 'summary'], a: summary },
  { k: ['achievement', 'award', 'prize', 'codomax', 'current internship'], a: "Completed a Web Development internship at Codomax Digital Solutions (remote, Jul–Aug 2026) — see the Experience section for details." },
]
