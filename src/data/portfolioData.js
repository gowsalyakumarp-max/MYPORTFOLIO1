export const PROFILE = {
  brand: 'Gowsalya',
  fullName: 'Gowsalya Kumar',
  firstName: 'Gowsalya',
  lastName: 'Kumar',
  role: 'Python Full Stack Developer',
  badge: 'Welcome to my Portfolio',
  tagline:
    'Building modern, responsive and user-friendly web applications with passion.',
  location: 'Sankarankovil, Tamilnadu',
  degree: 'B.Sc. Physics',
  trait: 'Tech Enthusiast',
  email: 'gowsalayakumarp@gmail.com',
  phone: '6374338202',
  heroMottoTop: 'Dream Big',
  heroMottoBottom: 'Code Bigger',
  heroPortrait: '/images/hero-portrait.png',
  aboutPortrait: '/images/about-portrait.png',
  contactIllustration: '/images/contact-desk.png',
  socials: {
    github: 'https://github.com/gowsalyapranav',
    linkedin: 'https://www.linkedin.com/in/gowsalya-kumar-b11760454/',
    email: 'mailto:gowsalayakumarp@gmail.com',
  },
};

export const SKILL_CATEGORIES = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    description:
      'Crafting responsive, accessible, and interactive user interfaces with semantic markup and modern React architecture.',
    skills: [
      {
        name: 'HTML5',
        key: 'html5',
        level: 95,
        detail: 'Semantic structures, accessibility, SEO-friendly layouts',
      },
      {
        name: 'CSS3',
        key: 'css3',
        level: 92,
        detail: 'Flexbox, Grid, animations, responsive styling & Tailwind CSS',
      },
      {
        name: 'JavaScript',
        key: 'javascript',
        level: 88,
        detail: 'ES6+, async/await, DOM manipulation, Fetch API',
      },
      {
        name: 'React',
        key: 'react',
        level: 90,
        detail: 'Hooks, React Router, state management, reusable components',
      },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    description:
      'Building secure, scalable server-side logic, authentication systems, and RESTful APIs powered by Python and Django.',
    skills: [
      {
        name: 'Python',
        key: 'python',
        level: 92,
        detail: 'OOP, data structures, scripting, AI integration fundamentals',
      },
      {
        name: 'Django',
        key: 'django',
        level: 90,
        detail: 'MVT architecture, ORM, auth, admin customization, templates',
      },
      {
        name: 'DRF',
        key: 'drf',
        level: 86,
        detail: 'Serializers, viewsets, JWT auth, REST API endpoints',
      },
    ],
  },
  {
    id: 'database',
    title: 'Database & Tools',
    description:
      'Managing relational data schemas, version control workflows, and developer productivity tooling.',
    skills: [
      {
        name: 'MySQL',
        key: 'mysql',
        level: 85,
        detail: 'Relational schema design, joins, queries, indexing',
      },
      {
        name: 'Git',
        key: 'git',
        level: 88,
        detail: 'Branching, merging, commit hygiene, collaborative workflows',
      },
      {
        name: 'GitHub',
        key: 'github',
        level: 90,
        detail: 'Pull requests, repositories, project tracking, CI basics',
      },
      {
        name: 'VS Code',
        key: 'vscode',
        level: 94,
        detail: 'Debugging, extensions, productivity snippets, integrated terminal',
      },
    ],
  },
];

export const PROJECTS = [
  {
    id: 'blink-unisex-saloon',
    title: 'Blink Unisex Saloon',
    shortDesc: 'Django Python Full Stack Salon & Booking Web App',
    fullDesc:
      'A full-stack Django and Python web application for Blink Unisex Saloon, featuring service catalogs, appointment booking, customer inquiry handling, and dynamic backend management.',
    category: 'Full Stack',
    image: '/images/project-blink-saloon.jpg',
    tech: ['Python', 'Django', 'HTML5', 'CSS3', 'JavaScript'],
    highlights: [
      'Full-stack Django MVT architecture with database-backed views',
      'Salon services showcase and online appointment workflow',
      'Live hosted on PythonAnywhere',
    ],
    demoUrl: 'https://gowsalyakumar22.pythonanywhere.com/',
    isNew: true,
  },
  {
    id: 'aruvi-lands',
    title: 'Aruvi Lands',
    shortDesc: 'Real Estate & Land Plots Showcase Web Application',
    fullDesc:
      'A full-stack Python & Django real estate web platform for Aruvi Lands, presenting residential plots, land listings, project details, and customer contact inquiries.',
    category: 'Full Stack',
    image: '/images/project-dreamhaven.svg',
    tech: ['Python', 'Django', 'HTML5', 'CSS3', 'Responsive UI'],
    highlights: [
      'Structured land & property listings with clear details',
      'Responsive layout with inquiry and contact integration',
      'Live hosted on PythonAnywhere',
    ],
    demoUrl: 'https://gowsalyakumar27.pythonanywhere.com/',
    isNew: true,
  },
  {
    id: 'dhanalakshmi-enterprises',
    title: 'Dhanalakshmi Enterprises',
    shortDesc: 'Business Storefront & Enterprise Web Application',
    fullDesc:
      'A full-stack Django & Python business website for Dhanalakshmi Enterprises, showcasing products, company services, and direct customer inquiry management.',
    category: 'Full Stack',
    image: '/images/project-dhanalakshmi.png',
    tech: ['Python', 'Django', 'HTML5', 'CSS3', 'JavaScript'],
    highlights: [
      'Clean enterprise product and service showcase',
      'Backend-powered inquiry & business details management',
      'Live hosted on PythonAnywhere',
    ],
    demoUrl: 'https://gowsalyakumar26.pythonanywhere.com/',
    isNew: true,
  },
  {
    id: 'freshcart',
    title: 'FreshCart Website',
    shortDesc: 'Fresh Grocery & Deals E-Commerce Website',
    fullDesc:
      'A vibrant, responsive grocery and daily deals e-commerce web application featuring curated product sections, promotional deal cards, clean category navigation, and a user-friendly storefront layout.',
    category: 'Web',
    image: '/images/project-luxecart.png',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI'],
    highlights: [
      'Clean deals & grocery product showcase layout',
      'Mobile-friendly responsive cards and navigation',
      'Live hosted storefront on GitHub Pages',
    ],
    demoUrl: 'https://gowsalyapranav.github.io/Fresh-cart-website/PROJECT%202/deals.html',
    githubUrl: 'https://github.com/gowsalyapranav/Fresh-cart-website',
    isNew: false,
  },
  {
    id: 'coffee-shop',
    title: 'Coffee Shop Website',
    shortDesc: 'Artisan Cafe & Coffee Store Website',
    fullDesc:
      'A warm, inviting cafe and coffee shop website showcasing specialty brews, menu highlights, smooth section navigation, and an interactive contact section for orders and cafe inquiries.',
    category: 'Web',
    image: '/images/project-coffeeshop.svg',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'UI/UX'],
    highlights: [
      'Aesthetic cafe storefront with specialty coffee showcase',
      'Direct contact & inquiry section integration',
      'Live hosted cafe website on GitHub Pages',
    ],
    demoUrl: 'https://gowsalyapranav.github.io/CAFE-SHOP-/COFEE%20SHOP/#contact',
    githubUrl: 'https://github.com/gowsalyapranav/CAFE-SHOP-',
    isNew: false,
  },
];

export const EDUCATION_TIMELINE = [
  {
    id: 'hsc',
    title: '12th – Government Girls Higher Secondary School, Sankarankovil',
    shortTitle: 'Higher Secondary (12th)',
    institution: 'Government Girls Higher Secondary School, Sankarankovil',
    year: '2019',
    badge: 'Schooling',
    summary:
      'Completed Higher Secondary education with strong analytical foundations in Mathematics and Physics, sparking curiosity in problem-solving and computing.',
    highlights: ['Mathematics & Science Stream', 'Strong academic discipline'],
  },
  {
    id: 'bsc',
    title: 'B.Sc. Physics – Government Arts College for Women, Nilakottai',
    shortTitle: 'B.Sc. Physics',
    institution: 'Government Arts College for Women, Nilakottai',
    year: '2022',
    badge: 'Undergraduate Degree',
    summary:
      'Graduated with a Bachelor of Science in Physics, strengthening logical reasoning, quantitative modeling, and scientific inquiry skills that naturally translate into software engineering.',
    highlights: [
      'Analytical & quantitative problem solving',
      'Computational & laboratory experimentation',
    ],
  },
  {
    id: 'fullstack',
    title:
      'AI Python Full Stack Developer – VETRI IT SYSTEMS PRIVATE LIMITED, Surandai',
    shortTitle: 'AI Python Full Stack Developer',
    institution: 'VETRI IT SYSTEMS PRIVATE LIMITED, Surandai',
    year: '2026',
    badge: 'Professional Training',
    summary:
      'Intensive hands-on full-stack software engineering training covering end-to-end web development with Python, Django, Django REST Framework, React, MySQL, Git, and modern AI-assisted development workflows.',
    highlights: [
      'Built production-style Django + React full-stack applications',
      'RESTful API architecture, database design & deployment practices',
      'Modern UI/UX design systems & Git/GitHub collaboration',
    ],
  },
];
