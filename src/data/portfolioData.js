// Central content file. Edit here — every component reads from this,
// so you only ever update facts in one place.
//
// TODO before you publish:
// 1. Confirm LINKEDIN url below
// 2. Confirm every certificate title/issuer against the real certificate images
// 3. Fill in [[DATASET]] for the CNN project if you want more specific wording

export const profile = {
  name: 'Vipin Bhardwaj',
  role: 'Data Analytics & AI Engineer',
  tagline: 'Transforming data into decisions that matter.',
  status: 'Open to Data Analytics, AI/ML & Software Engineering internships',
  email: 'vipinbhardwaj0827@gmail.com',
  phone: '+91 8816984926',
  github: 'https://github.com/VipinBhardwaj-07',
  githubHandle: 'github.com/VipinBhardwaj-07',
  linkedin: 'https://linkedin.com/in/vipin-bhardwaj-55a5a93a9',
  linkedinHandle: 'linkedin.com/in/vipin-bhardwaj-55a5a93a9',
  algoverse: 'https://algoverseweb.vercel.app/',
  resume: 'resume.pdf',
  avatar: 'profile.png',
  university: 'Sanskaram University',
  degree: 'B.Tech, Computer Science Engineering (Artificial Intelligence)',
  eduYears: '2024 – 2028 (Expected)',
}

export const summary =
  "Data-focused Computer Science (AI) student turning raw datasets into decisions — cleaned, analyzed, and modeled data across multiple projects using Python and SQL, with hands-on exposure to statistical validation, model evaluation, and reporting. Seeking a Data Analytics internship to apply analytical and problem-solving skills toward evidence-based decision making."

export const currentlyList = [
  { icon: 'grad', text: 'Studying B.Tech CSE (AI) at Sanskaram University' },
  { icon: 'laptop', text: 'Completed a Web Development internship at Codomax Digital Solutions' },
  { icon: 'rocket', text: 'Building & maintaining AlgoVerse, live on Vercel' },
  { icon: 'award', text: 'Holding 7 certifications — IBM, TCS, Infosys, NASSCOM, GUVI, SimpliLearn, Codomax' },
  { icon: 'target', text: 'Actively seeking Data Analytics, AI/ML, and Software Engineering internships' },
]

export const stats = [
  { value: 95, suffix: '%', label: 'CNN validation accuracy' },
  { value: 7, suffix: '', label: 'industry certifications' },
  { value: 4, suffix: '', label: 'shipped projects' },
  { value: 1, suffix: '', label: 'internship completed' },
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
    blurb: 'Applied on the CNN classifier — architecture tuning, augmentation, and validation, not just training a default model.',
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
    id: 'cnn',
    flag: 'computer vision · flagship result',
    title: 'Image Classification & Data Analysis Pipeline',
    subtitle: 'Cat vs Dog Classifier',
    tagline: 'A tuned CNN that tells cats from dogs at 95% validation accuracy — the whole pipeline, not just the model.',
    image: 'cnn-image-classification.png',
    description:
      'End-to-end pipeline: cleaned and preprocessed an image dataset with Pandas and NumPy, ran exploratory data analysis to catch class imbalance before it wrecked training, then built and tuned a CNN in TensorFlow/Keras.',
    problem:
      'Raw image data is never clean. Before any modeling, the dataset needed auditing — mismatched class sizes, inconsistent image dimensions, and a handful of corrupt files that would silently break a training loop if left unchecked.',
    approach:
      'Ran exploratory data analysis first, not last — surfacing the class imbalance before it could quietly bias the model. Built a preprocessing pipeline in Pandas/NumPy to standardize inputs, then iterated on a CNN architecture in TensorFlow/Keras, tuning layers and augmentation until validation accuracy stopped improving.',
    result:
      '95% validation accuracy on held-out data — but the more transferable outcome was the discipline of validating data quality before touching architecture, which is the same instinct behind good data-analytics work generally.',
    highlights: [
      'Exploratory data analysis surfaced class imbalance early',
      'Custom CNN architecture tuned through iterative experiments',
      '95% validation accuracy on held-out data',
    ],
    tags: ['Python', 'Pandas', 'NumPy', 'TensorFlow', 'Keras'],
    metric: { value: '95%', label: 'validation accuracy' },
  },
  {
    id: 'algoverse',
    flag: 'full-stack build · flagship',
    title: 'AlgoVerse',
    subtitle: 'DSA learning platform, built end-to-end',
    tagline: 'A live, deployed DSA platform — courses, visualizer, pricing, and an AI assistant, built solo.',
    image: 'algoverse.png',
    liveUrl: 'https://algoverseweb.vercel.app/',
    description:
      'A full DSA learning platform built solo, end to end: landing page, course catalog, a step-by-step algorithm visualizer, a pricing/checkout flow, and an in-product AI assistant ("Vera") for learner questions.',
    problem:
      'Algorithms are usually taught as static pseudocode. Most learners (myself included, early on) can trace the logic on paper but still can\'t picture what the data structure is actually doing at each step — and most free resources stop at "here\'s the theory," with no path from lesson to practice to progress-tracking.',
    approach:
      'Designed and built the product as a whole, not just the algorithm engine: structured course tracks (Data Structures, Graph Algorithms, Dynamic Programming), a step-execution visual tracer with synced multi-language code, a pricing/plan structure, and an embedded AI assistant for in-context help. Handled the frontend build, layout, and interaction design myself.',
    result:
      'A deployed, functioning product covering the full loop — marketing site, course content, visualizer, and a monetization flow — currently a solo/personal project still being iterated on, not a company with verified users. That distinction matters to me: I\'d rather be upfront about scope than overstate traction.',
    highlights: [
      'End-to-end build: landing page, course structure, pricing, and product UI',
      'Step-execution algorithm visualizer with synced multi-language code views',
      'In-product AI assistant for learner Q&A',
    ],
    tags: ['JavaScript', 'Node.js', 'Full-Stack', 'Product Design'],
    metric: { value: 'Live', label: 'deployed on Vercel' },
  },
  {
    id: 'quiz',
    flag: 'desktop app',
    title: 'Python Quiz Application',
    subtitle: 'Timer-based scoring engine',
    tagline: 'A desktop quiz app that validates and scores answers in real time, under a timer.',
    image: 'profile.png',
    description:
      'A timer-based desktop quiz application with automated score tracking, built in Python with Tkinter — structuring and validating user response data in real time.',
    problem:
      'Manually graded quizzes don\'t scale and are prone to human error in scoring — especially under a timer, where response order and timing matter.',
    approach:
      'Built a Tkinter desktop app that validates each response against the answer key the moment it\'s submitted, tracks elapsed time per question, and tallies a running score without any manual intervention.',
    result:
      'A reliable, real-time scoring engine — small in scope, but a clean example of structuring and validating user input under time constraints.',
    highlights: [
      'Real-time response validation',
      'Automated, tamper-resistant score tracking',
      'Timer-driven session structure',
    ],
    tags: ['Python', 'Tkinter'],
    metric: { value: 'Real-time', label: 'scoring' },
  },
  {
    id: 'prompt-research',
    flag: 'applied research',
    title: 'AI Prompt Research & Testing',
    subtitle: 'Output reliability evaluation',
    tagline: 'Structured testing to tell whether an AI output is actually reliable, not just plausible.',
    image: 'nasscom-genai.png',
    description:
      'Evaluated and optimized AI-generated outputs for accuracy and consistency, applying critical thinking and structured testing to improve reliability of results.',
    problem:
      'Generative AI output is inconsistent by nature — the same prompt can produce noticeably different quality results across runs, which makes ad hoc judgment an unreliable way to evaluate it.',
    approach:
      'Set explicit evaluation criteria before testing, then ran repeated trials against the same prompts to check for consistency rather than judging any single output in isolation.',
    result:
      'A structured process for spotting where and why outputs drifted — the kind of applied-research rigor that carries over directly into evaluating any model\'s outputs, not just generative AI.',
    highlights: [
      'Structured evaluation criteria for output quality',
      'Iterative prompt refinement',
      'Consistency checks across repeated runs',
    ],
    tags: ['Generative AI', 'Prompt Engineering', 'QA'],
    metric: { value: 'Reliability', label: 'focused testing' },
  },
]

export const experience = [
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
      'Achieved 95% model accuracy via validation testing, iteratively tuning parameters and data inputs',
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
      'Hands-on coursework in Python and SQL for data extraction, cleaning, and analysis',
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
  { k: ['skill', 'stack', 'tech', 'language', 'tool'], a: "Vipin's core stack: Python (Pandas, NumPy, Matplotlib), SQL, TensorFlow/Keras, and statistical analysis for EDA and model evaluation. Full breakdown in the Skills section." },
  { k: ['cnn', 'classifier', 'cat vs dog', 'computer vision', 'vision', 'accuracy'], a: 'The flagship project is a Cat vs Dog CNN classifier — full pipeline from EDA and preprocessing to a tuned TensorFlow/Keras model, reaching 95% validation accuracy.' },
  { k: ['algoverse'], a: 'AlgoVerse is an interactive data-visualization tool that turns algorithms — sorting, searching, graph and tree traversal — into clear visual explanations. Currently in development.' },
  { k: ['certificat', 'certification', 'internship', 'ibm', 'tcs', 'infosys', 'nasscom', 'guvi'], a: 'Certifications include an AI Virtual Internship with NASSCOM & IBM, Python Programming (GUVI), Cloud Computing (Infosys Springboard), Generative AI (NASSCOM SJF), plus TCS iON and SimpliLearn coursework. See the Experience timeline.' },
  { k: ['contact', 'email', 'hire', 'reach', 'availab'], a: `Best way to reach Vipin: ${profile.email} or through GitHub/LinkedIn linked in the Contact section.` },
  { k: ['resume', 'cv'], a: "You can download Vipin's résumé from the nav bar or the résumé section — same PDF either way." },
  { k: ['educat', 'university', 'degree', 'college'], a: `${profile.degree} at ${profile.university}, ${profile.eduYears}.` },
  { k: ['who are you', 'about you', 'tell me about', 'summary'], a: summary },
  { k: ['achievement', 'award', 'prize', 'codomax', 'current internship'], a: "Completed a Web Development internship at Codomax Digital Solutions (remote, Jul–Aug 2026) — see the Experience section for details." },
]
