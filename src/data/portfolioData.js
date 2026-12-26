/**
 * Centralized, strictly truthful portfolio data for Vankela Keerthi.
 * Note:
 * - profilePhotoUrl is null until an actual photograph is supplied at public/profile.jpg.
 * - resumeUrl is null until an actual resume PDF is supplied.
 * - Only verified GitHub repository URLs are listed.
 */

export const PROFILE = {
  name: 'Vankela Keerthi',
  shortName: 'Keerthi',
  initials: 'VK',
  title: 'Python Full Stack Developer',
  tagline: 'Aspiring Software Developer | B.Tech CSE Graduate (2026)',
  typingRoles: [
    'Python Full Stack Developer',
    'Django & REST API Developer',
    'React.js Frontend Developer',
    'Aspiring Software Developer',
  ],
  description:
    'I build modern web applications with Python, Django, React.js and PostgreSQL. I enjoy developing practical solutions, creating responsive interfaces and turning ideas into functional applications.',
  email: 'vankelakeerthi0313@gmail.com',
  phoneDisplay: '+91 81250 68473',
  phoneRaw: '8125068473',
  phoneHref: 'tel:+918125068473',
  linkedin: 'https://www.linkedin.com/in/vankela-keerthi-888474366/',
  github: 'https://github.com/vankelakeerthi03',
  // Set to '/profile.jpg' after placing your real photo at public/profile.jpg
  profilePhotoUrl: '/profile.jpg',
  // Set to '/Vankela_Keerthi_Resume.pdf' after placing your real resume PDF in public/
  resumeUrl: null,
  location: 'Andhra Pradesh, India',
  graduationYear: '2026',
};

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const HERO_METRICS = [
  { value: '2026', label: 'B.Tech CSE' },
  { value: '3 Live', label: 'Deployed Projects' },
  { value: '78.5%', label: 'B.Tech Aggregate' },
];

export const ABOUT = {
  heading: 'Turning practical ideas into clean, working web applications',
  paragraphs: [
    "I'm Vankela Keerthi, a Computer Science and Engineering graduate (2022–2026) from Kandula Lakshumma Memorial College of Engineering for Women, JNTUA, with a strong interest in Python Full Stack Development and software engineering.",
    'My development journey revolves around connecting reliable backend APIs with responsive, thoughtfully designed user interfaces. From designing relational schemas in PostgreSQL and building REST APIs with Django REST Framework to crafting reusable React.js components, I enjoy owning the full flow of a web application.',
    'During my Full Stack Development Internship at SmartBridge Educational Services Pvt. Ltd., I sharpened my hands-on skills in HTML5, CSS3, JavaScript, React Hooks, state management, CRUD workflows, form validation, and Git/GitHub collaboration.',
    'My career goal is to join a collaborative engineering team as a Software Developer where I can contribute to real-world products, learn modern engineering practices from experienced mentors, and continue growing as a full-stack problem solver.',
  ],
  cards: [
    {
      icon: 'graduation',
      title: 'B.Tech CSE (2022–2026)',
      text: 'KLMCEW, JNTUA — 78.5% aggregate with solid CS fundamentals and project-based learning.',
    },
    {
      icon: 'layers',
      title: 'Full Stack Focus',
      text: 'Hands-on with Python, Django REST Framework, React.js, JavaScript, and PostgreSQL.',
    },
    {
      icon: 'rocket',
      title: 'Real-World Builds',
      text: 'From MedEase pharmacy ordering to Smart Contact Manager and a browser-playable 2048 game.',
    },
    {
      icon: 'target',
      title: 'Career Goal',
      text: 'Aspiring Software Developer eager to build reliable, user-centered production applications.',
    },
  ],
  journey: [
    {
      phase: '2020 – 2022',
      title: 'Academic Foundation',
      text: 'Scored 98% in SSC and completed Intermediate (MPC) at APSWREIS, building analytical and math strength.',
    },
    {
      phase: '2022 – 2024',
      title: 'CSE & Core Programming',
      text: 'Started B.Tech CSE at KLMCEW, focusing on Python, OOP, SQL, HTML5, CSS3, and JavaScript.',
    },
    {
      phase: '2025 – 2026',
      title: 'Full Stack Applications',
      text: 'Built and deployed MedEase, Smart Contact Manager, and the 2048 Puzzle Game with real features.',
    },
    {
      phase: '2026',
      title: 'SmartBridge Internship',
      text: 'Completed Full Stack Development Internship applying React components, Hooks, CRUD, and Git workflows.',
    },
    {
      phase: 'Next Step',
      title: 'Software Developer Role',
      text: 'Actively looking to contribute, learn fast, and ship impactful software with a great team.',
    },
  ],
};

/**
 * Skill indicator levels are qualitative (dots represent experience depth truthfully, NOT fake percentages):
 * 3 dots = Core Stack (used extensively in main projects)
 * 2 dots = Hands-on (used in internship/projects)
 * 1 dot  = Working Knowledge
 */
export const SKILL_CATEGORIES = [
  {
    id: 'languages',
    title: 'Programming Languages',
    icon: 'code',
    skills: [
      { name: 'Python', iconKey: 'python', level: 3, tag: 'Core' },
      { name: 'JavaScript', iconKey: 'javascript', level: 3, tag: 'Core' },
      { name: 'SQL', iconKey: 'sql', level: 2, tag: 'Hands-on' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    icon: 'server',
    skills: [
      { name: 'Django', iconKey: 'django', level: 3, tag: 'Core' },
      { name: 'Django REST Framework', iconKey: 'drf', level: 3, tag: 'Core' },
      { name: 'REST APIs', iconKey: 'api', level: 3, tag: 'Core' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    icon: 'layout',
    skills: [
      { name: 'React.js', iconKey: 'react', level: 3, tag: 'Core' },
      { name: 'HTML5', iconKey: 'html5', level: 3, tag: 'Core' },
      { name: 'CSS3', iconKey: 'css3', level: 3, tag: 'Core' },
      { name: 'Responsive Web Design', iconKey: 'responsive', level: 3, tag: 'Core' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    icon: 'database',
    skills: [
      { name: 'PostgreSQL', iconKey: 'postgresql', level: 2, tag: 'Project' },
      { name: 'SQLite', iconKey: 'sqlite', level: 2, tag: 'Project' },
    ],
  },
  {
    id: 'concepts',
    title: 'Core Concepts',
    icon: 'cpu',
    skills: [
      { name: 'OOP', iconKey: 'oop', level: 2, tag: 'Hands-on' },
      { name: 'CRUD Operations', iconKey: 'crud', level: 3, tag: 'Core' },
      { name: 'JWT Authentication', iconKey: 'jwt', level: 2, tag: 'Project' },
      { name: 'API Integration', iconKey: 'api', level: 3, tag: 'Core' },
      { name: 'Form Validation', iconKey: 'validation', level: 3, tag: 'Core' },
    ],
  },
  {
    id: 'react',
    title: 'React Concepts',
    icon: 'layers',
    skills: [
      { name: 'Components', iconKey: 'react', level: 3, tag: 'Core' },
      { name: 'React Hooks', iconKey: 'hooks', level: 3, tag: 'Core' },
      { name: 'State Management', iconKey: 'state', level: 2, tag: 'Hands-on' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    icon: 'wrench',
    skills: [
      { name: 'Git', iconKey: 'git', level: 2, tag: 'Daily' },
      { name: 'GitHub', iconKey: 'github', level: 3, tag: 'Daily' },
      { name: 'VS Code', iconKey: 'vscode', level: 3, tag: 'Daily' },
      { name: 'Postman', iconKey: 'postman', level: 2, tag: 'Testing' },
    ],
  },
];

export const EXPERIENCE = [
  {
    id: 'smartbridge',
    role: 'Full Stack Development Intern',
    company: 'SmartBridge Educational Services Pvt. Ltd.',
    period: '2026',
    type: 'Internship',
    bullets: [
      'Developed responsive web interfaces using HTML5, CSS3, JavaScript and React.js.',
      'Created reusable React components and worked with React Hooks and state management.',
      'Implemented CRUD operations, form validation and frontend functionality.',
      'Used Git and GitHub for version control and project management.',
    ],
    tech: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'React Hooks', 'State Management', 'CRUD', 'Git', 'GitHub'],
    certificateUrl:
      'https://drive.google.com/file/d/1yvFkjMa9ovuPVNTlgte376RH451GK5YU/view?usp=drivesdk',
  },
];

export const PROJECTS = [
  {
    id: 'medease',
    featured: true,
    title: 'MedEase – Full Stack Medicine Ordering Platform',
    subtitle: 'Featured Full-Stack Web Application • Customer & Pharmacy Roles',
    description:
      'A full-stack medicine ordering platform connecting customers and pharmacies with secure JWT authentication, role-based access control, inventory management, shopping cart, order processing, and customer reviews powered by Django REST Framework and PostgreSQL.',
    highlights: [
      'Customer and pharmacy functionalities',
      'JWT-based authentication & role-based access',
      'Medicine catalog & inventory management',
      'Shopping cart & order processing workflow',
      'Customer reviews & ratings',
      'REST API integration with PostgreSQL',
    ],
    tech: ['Python', 'Django REST Framework', 'React.js', 'JavaScript', 'PostgreSQL', 'SQL'],
    liveUrl: 'https://medease-frontend-zeta.vercel.app/',
    githubUrl: 'https://github.com/vankelakeerthi03/MedEase',
    previewType: 'medease',
    displayUrl: 'medease-frontend-zeta.vercel.app',
  },
  {
    id: 'smart-contact-manager',
    featured: false,
    title: 'Smart Contact Manager',
    subtitle: 'Interactive Frontend Web App • CRUD & Local Persistence',
    description:
      'A clean, responsive contact management app built with React.js that streamlines organizing personal and professional contacts with favourites, birthday reminders, recent call history, persistent browser storage, and theme switching.',
    highlights: [
      'Full contact CRUD management',
      'Favourite contacts & quick filtering',
      'Birthday reminders tracking',
      'Recent calls activity view',
      'Browser local storage persistence',
      'Theme switching support',
    ],
    tech: ['React.js', 'JavaScript', 'HTML5', 'CSS3'],
    liveUrl: 'https://vankelakeerthi03.github.io/smart-contact-manager/',
    githubUrl: null, // Verified repo URL not provided — intentionally omitted
    previewType: 'contacts',
    displayUrl: 'vankelakeerthi03.github.io/smart-contact-manager',
  },
  {
    id: 'game-2048',
    featured: false,
    title: '2048 Puzzle Game',
    subtitle: 'Python/Kivy & Browser-Playable Logic Game',
    description:
      'A classic 2048 sliding-tile puzzle game built with Python and Kivy alongside a smooth browser-playable web version featuring animated tile merging, real-time score tracking, game-over detection, and keyboard plus swipe controls.',
    highlights: [
      'Smooth tile merging logic',
      'Live score tracking',
      'Automatic game-over detection',
      'Browser-playable web version',
      'Keyboard and swipe controls',
    ],
    tech: ['Python', 'Kivy', 'HTML', 'CSS', 'JavaScript'],
    liveUrl: 'https://vankelakeerthi03.github.io/2048-Python-Game/',
    githubUrl: null, // Verified repo URL not provided — intentionally omitted
    previewType: 'game2048',
    displayUrl: 'vankelakeerthi03.github.io/2048-Python-Game',
  },
];

export const CERTIFICATIONS = [
  {
    id: 'cert-smartbridge',
    title: 'Full Stack Development Internship',
    issuer: 'SmartBridge Educational Services',
    badge: 'Verified Credential',
    description:
      'Awarded for completing the Full Stack Development Internship program focused on React.js, responsive UI engineering, CRUD workflows, and Git/GitHub practices.',
    url: 'https://drive.google.com/file/d/1yvFkjMa9ovuPVNTlgte376RH451GK5YU/view?usp=drivesdk',
  },
  {
    id: 'cert-quantum',
    title: 'Quantum Fundamentals',
    issuer: '4-Week Program',
    badge: 'Program Certificate',
    description:
      'Completed a structured 4-week program exploring foundational concepts of quantum computing and modern computational thinking.',
    url: 'https://drive.google.com/file/d/1_drkLG2uoqyIrdhvoSfSsUzAPL0w_OtR/view?usp=drivesdk',
  },
];

export const EDUCATION = [
  {
    id: 'btech',
    degree: 'B.Tech – Computer Science and Engineering',
    institution: 'Kandula Lakshumma Memorial College of Engineering for Women, JNTUA',
    period: '2022–2026',
    score: '78.5%',
    detail:
      'Undergraduate focus on computer science fundamentals, Python full-stack development, databases, and hands-on web application projects.',
  },
  {
    id: 'intermediate',
    degree: 'Intermediate – MPC',
    institution: 'APSWREIS',
    period: '2020–2022',
    score: '709 Marks / 70%',
    detail: 'Completed higher secondary education in Mathematics, Physics, and Chemistry.',
  },
  {
    id: 'ssc',
    degree: 'SSC',
    institution: 'APSWREIS',
    period: '2020',
    score: '98%',
    detail: 'Graduated with academic distinction in Secondary School Certificate examinations.',
  },
];
