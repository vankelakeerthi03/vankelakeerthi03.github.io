/* Build-time optional asset flags injected by vite.config.js */
export const ASSETS = {
  avatarUrl: typeof __AVATAR_URL__ !== 'undefined' ? __AVATAR_URL__ : null,
  resumeUrl: typeof __RESUME_URL__ !== 'undefined' ? __RESUME_URL__ : null,
  medeaseScreenshotUrl:
    typeof __MEDEASE_SCREENSHOT_URL__ !== 'undefined' ? __MEDEASE_SCREENSHOT_URL__ : null,
}

export const PROFILE = {
  name: 'Keerthi Vankela',
  shortName: 'KV',
  title: 'Full Stack Developer',
  typingTitles: [
    'Full Stack Developer',
    'Python & Django Developer',
    'B.Tech CSE Graduate | 2026',
  ],
  subtitle: 'B.Tech Computer Science Graduate | 2026',
  heroDescription:
    'Passionate about building web applications, exploring technologies and creating meaningful digital experiences.',
  aboutParagraphs: [
    "I'm Keerthi Vankela, a 2026 B.Tech Computer Science graduate interested in full stack development and building practical web applications.",
    'I enjoy learning technologies, developing applications and improving my technical skills through hands-on projects.',
  ],
  email: 'vankelakeerthi0313@gmail.com',
  emailHref: 'mailto:vankelakeerthi0313@gmail.com',
  githubUrl: 'https://github.com/vankelakeerthi03',
  githubHandle: 'vankelakeerthi03',
  portfolioUrl: 'https://vankelakeerthi03.github.io/',
  portfolioDisplay: 'vankelakeerthi03.github.io',
}

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Me' },
  { id: 'skills', label: 'Skills' },
  { id: 'internship', label: 'Internship' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]

/* Strictly verified facts only */
export const VERIFIED_STATS = [
  { value: 2026, label: 'Graduation Year', suffix: '' },
  { value: 8, label: 'Core Technologies', suffix: '' },
  { value: 3, label: 'Skill Categories', suffix: '' },
  { value: 1, label: 'Featured Project', suffix: '' },
]

export const ABOUT_TABS = [
  {
    id: 'focus',
    label: 'Development Focus',
    title: 'Building Practical Full Stack Web Applications',
    description:
      'Focused on connecting clean frontend interfaces with reliable Python and Django REST Framework backends backed by SQL.',
    highlights: [
      'Structuring RESTful APIs with Django & Django REST Framework',
      'Designing responsive interfaces with HTML5, CSS3, JavaScript & React.js (Basic)',
      'Working with relational data through SQL',
    ],
  },
  {
    id: 'journey',
    label: 'Learning Mindset',
    title: 'Hands-On Growth Through Real Projects',
    description:
      'Committed to strengthening full stack fundamentals step by step through coursework, internship exposure, and project building.',
    highlights: [
      'Applied full stack workflow during internship at SmartBridge Educational Services',
      'Built MedEase – Online Pharmacy Platform combining Django, DRF, React & SQL',
      'Graduating in 2026 with a B.Tech in Computer Science and Engineering',
    ],
  },
  {
    id: 'stack',
    label: 'Core Toolkit',
    title: 'Confirmed Technologies I Work With',
    description:
      'A focused stack centered on Python-powered web development, structured APIs, relational databases, and modern web fundamentals.',
    highlights: [
      'Programming: Python, SQL, JavaScript',
      'Frontend: HTML5, CSS3, React.js (Basic)',
      'Backend: Django, Django REST Framework',
    ],
  },
]

export const SKILL_CATEGORIES = [
  {
    id: 'programming',
    label: 'Programming Languages',
    eyebrow: '01',
    skills: [
      {
        id: 'python',
        name: 'Python',
        tag: 'Core Language',
        accent: '#C084FC',
        secondary: '#F59E0B',
        hoverVariant: 'python',
        note: 'Backend logic, scripting & Django development',
      },
      {
        id: 'sql',
        name: 'SQL',
        tag: 'Database Queries',
        accent: '#38BDF8',
        secondary: '#9D4EDD',
        hoverVariant: 'sql',
        note: 'Relational modeling & structured querying',
      },
      {
        id: 'javascript',
        name: 'JavaScript',
        tag: 'Web Logic',
        accent: '#FACC15',
        secondary: '#EC4899',
        hoverVariant: 'javascript',
        note: 'Interactive UI behavior & frontend scripting',
      },
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    eyebrow: '02',
    skills: [
      {
        id: 'html5',
        name: 'HTML5',
        tag: 'Markup & Structure',
        accent: '#FB7185',
        secondary: '#F97316',
        hoverVariant: 'html5',
        note: 'Semantic, accessible page architecture',
      },
      {
        id: 'css3',
        name: 'CSS3',
        tag: 'Styling & Layout',
        accent: '#A855F7',
        secondary: '#38BDF8',
        hoverVariant: 'css3',
        note: 'Responsive design, flexbox, grid & animations',
      },
      {
        id: 'react',
        name: 'React.js (Basic)',
        level: 'Basic',
        tag: 'UI Components',
        accent: '#67E8F9',
        secondary: '#A855F7',
        hoverVariant: 'react',
        note: 'Component-based interfaces & basic state handling',
      },
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    eyebrow: '03',
    skills: [
      {
        id: 'django',
        name: 'Django',
        tag: 'Web Framework',
        accent: '#34D399',
        secondary: '#9D4EDD',
        hoverVariant: 'django',
        note: 'Structured Python web framework & ORM',
      },
      {
        id: 'drf',
        name: 'Django REST Framework',
        tag: 'REST APIs',
        accent: '#EC4899',
        secondary: '#9D4EDD',
        hoverVariant: 'drf',
        note: 'Serializers, endpoints & API integration',
      },
    ],
  },
]

export const INTERNSHIP = {
  company: 'SmartBridge Educational Services',
  role: 'Full Stack Development Intern',
  domain: 'Full Stack Development',
  summary:
    'Gaining hands-on exposure to full stack web development concepts, application workflows, and structured software building.',
}

export const FEATURED_PROJECT = {
  name: 'MedEase – Online Pharmacy Platform',
  shortName: 'MedEase',
  subtitle: 'Online Pharmacy Platform',
  description:
    'MedEase is an online pharmacy platform developed using Django, Django REST Framework and React.',
  repoUrl: 'https://github.com/vankelakeerthi03/MedEase',
  technologies: [
    { id: 'django', name: 'Django' },
    { id: 'drf', name: 'Django REST Framework' },
    { id: 'react', name: 'React' },
    { id: 'sql', name: 'SQL' },
  ],
}

export const EDUCATION = {
  degree: 'Bachelor of Technology',
  shortDegree: 'B.Tech',
  department: 'Computer Science and Engineering',
  graduationYear: '2026',
}
