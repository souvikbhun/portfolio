export const NAV_ITEMS = [
    { section: 'about', label: 'About', hash: '#about' },
    { section: 'services', label: 'Services', hash: '#services' },
    { section: 'skills', label: 'Skills', hash: '#skills' },
    { section: 'works', label: 'Works', hash: '#works' },
    { section: 'education', label: 'Education', hash: '#education' },
    { section: 'contact', label: 'Contact', hash: '#contact' },
];

export const MOBILE_NAV_ITEMS = [
    { num: '00', section: 'top', label: 'Home', toHome: true },
    { num: '01', section: 'about', label: 'About', hash: '#about' },
    { num: '02', section: 'services', label: 'Services', hash: '#services' },
    { num: '03', section: 'skills', label: 'Skills', hash: '#skills' },
    { num: '04', section: 'works', label: 'All Projects', toProjects: true },
    { num: '05', section: 'education', label: 'Education', hash: '#education' },
    { num: '06', section: 'contact', label: 'Contact', hash: '#contact' },
];

export const SOCIAL_LINKS = [
    { label: 'LinkedIn', href: 'https://linkedin.com', iconClass: 'fa-brands fa-linkedin-in' },
    { label: 'Dribbble', href: 'https://dribbble.com/souvikbhunia', iconClass: 'fa-brands fa-dribbble' },
    { label: 'Behance', href: 'https://www.behance.net/souvikbhunia4', iconClass: 'fa-brands fa-behance' },
    { label: 'Instagram', href: 'https://instagram.com', iconClass: 'fa-brands fa-instagram' },
];

export const CONTACT_SOCIAL_LINKS = [
    ...SOCIAL_LINKS.map(({ label, href }) => ({ label, href })),
    { label: 'X / Twitter', href: 'https://x.com' },
];

export const DISCIPLINE_MARQUEE_WORDS = [
    'Product UI/UX',
    'Design Systems',
    'Webflow Builds',
    'Mobile Interfaces',
    'Brand Direction',
    'Motion & GSAP',
];

export const SERVICES_DATA = [
    {
        id: 'One',
        index: '01',
        name: 'UX / UI DESIGN',
        description:
            'Human-centered product architecture from early wireframes to high-fidelity interfaces. I simplify complex workflows into calm, intuitive web applications and mobile products with clear hierarchy and WCAG-conscious contrast.',
        specs: [
            'User Flows & Information Architecture',
            'High-Fidelity Web & Mobile UI',
            'Design Systems & Component Tokens',
            'Interactive Figma Prototypes',
        ],
    },
    {
        id: 'Two',
        index: '02',
        name: 'FRONT-END DESIGN',
        description:
            'Translating visual direction into responsive, production-clean front-end code and Webflow builds. Every breakpoint from ultra-wide monitors to small phones is tuned for crisp typography and effortless reading.',
        specs: [
            'Responsive HTML5 & CSS3 Architecture',
            'Webflow Development & CMS',
            'Custom Templates & Bootstrap Grids',
            'Cross-Device Visual QA',
        ],
    },
    {
        id: 'Three',
        index: '03',
        name: 'BRANDS & ANIMATION',
        description:
            'Cohesive visual identity systems paired with restrained, purposeful motion. Using GSAP and smooth scrolling thoughtfully to guide user focus and elevate editorial storytelling without visual noise.',
        specs: [
            'Visual Identity & Typography Direction',
            'GSAP Scroll Choreography',
            'Micro-Interactions & State Transitions',
            'Brand & Social Collateral',
        ],
    },
];

export const SKILL_FILTERS = [
    { key: 'all', label: 'All' },
    { key: 'design', label: 'Design' },
    { key: 'frontend', label: 'Front-End' },
    { key: 'motion', label: 'Systems & Motion' },
];

export const SKILLS_DATA = [
    {
        id: 'figma',
        categories: 'design motion',
        title: 'Figma',
        description: 'Auto-layout systems, tokens, and interactive prototypes',
        scope: 'UI Architecture',
        iconType: 'figma',
        hasBottomBorder: false,
    },
    {
        id: 'webflow',
        categories: 'frontend design',
        title: 'Webflow',
        description: 'Responsive CMS builds and production visual layouts',
        scope: 'No-Code & CMS',
        iconType: 'webflow',
        hasBottomBorder: false,
    },
    {
        id: 'html-css',
        categories: 'frontend',
        title: 'HTML5 & CSS3',
        description: 'Semantic markup, Grid/Flexbox, and Bootstrap 5 systems',
        scope: 'Front-End Core',
        iconType: 'remix',
        iconClass: 'ri-code-s-slash-line',
        hasBottomBorder: false,
    },
    {
        id: 'js-gsap',
        categories: 'frontend motion',
        title: 'JavaScript & GSAP',
        description: 'ScrollTrigger storytelling, Lenis, and interactive states',
        scope: 'Interaction',
        iconType: 'image',
        imageSrc: 'img/gsap-icon.png',
        imageAlt: 'GSAP',
        hasBottomBorder: false,
    },
    {
        id: 'design-systems',
        categories: 'design motion',
        title: 'Design Systems',
        description: 'Scalable component primitives, typography, and WCAG AA',
        scope: 'Systems',
        iconType: 'remix',
        iconClass: 'ri-layout-masonry-line',
        hasBottomBorder: false,
    },
    {
        id: 'mobile-ui',
        categories: 'design',
        title: 'Mobile App UI',
        description: 'iOS & Android interaction patterns and clean user flows',
        scope: 'Product UI',
        iconType: 'remix',
        iconClass: 'ri-smartphone-line',
        hasBottomBorder: false,
    },
    {
        id: 'canva-brand',
        categories: 'design',
        title: 'Canva & Brand',
        description: 'Editorial brand assets, pitch decks, and visual direction',
        scope: 'Brand Collateral',
        iconType: 'canva',
        hasBottomBorder: false,
    },
    {
        id: 'photoshop',
        categories: 'design',
        title: 'Adobe Photoshop',
        description: 'Photo retouching, visual compositing, mockups, and UI assets',
        scope: 'Visual Editing',
        iconType: 'photoshop',
        hasBottomBorder: false,
    },
    {
        id: 'custom-templates',
        categories: 'frontend',
        title: 'Custom Templates',
        description: 'Modular PHP & bespoke front-end web implementations',
        scope: 'Web Engineering',
        iconType: 'remix',
        iconClass: 'ri-terminal-window-line',
        hasBottomBorder: true,
    },
    {
        id: 'responsive-design',
        categories: 'design frontend',
        title: 'Responsive Design',
        description: 'Fluid, adaptive interfaces tailored for desktop, tablet, and mobile',
        scope: 'All Environments',
        iconType: 'responsive',
        hasBottomBorder: true,
    },
];

export const EDUCATION_TIMELINE = [
    {
        period: '2022 \u2013 2024',
        institution: 'Haldia Institute of Technology',
        degree: 'Master of Computer Applications (MCA)',
    },
    {
        period: '2019 \u2013 2022',
        institution: 'Prabhat Kumar College',
        degree: 'Bachelor of Computer Applications (BCA)',
    },
    {
        period: '2017 \u2013 2019',
        institution: 'Higher Secondary Education',
        degree: 'Pure Science with Computer Science',
    },
];

export const CONTACT_SERVICE_OPTIONS = [
    { value: 'UI/UX Design', label: 'UI/UX Product Design' },
    { value: 'Front-End & Webflow', label: 'Front-End Design & Webflow' },
    { value: 'Design System', label: 'Design System & Component Library' },
    { value: 'Brand & Motion', label: 'Brand Identity & Motion' },
    { value: 'General Inquiry', label: 'Full-Time Role / General Inquiry' },
];

