import cert01 from '../assets/certificates/cert-01.svg'
import cert02 from '../assets/certificates/cert-02.svg'
import cert03 from '../assets/certificates/cert-03.svg'
import cert04 from '../assets/certificates/cert-04.svg'

/**
 * CENTRALIZED PORTFOLIO DATA
 * Edit this single file to update all personal info, experience, skills,
 * certificates, education, and contact/email-service configuration.
 */
export const portfolioData = {
  identity: {
    firstName: 'Rasendrya',
    middleName: 'Fawwaz',
    lastName: 'Besar Widiyanto',
    fullName: 'Rasendrya Fawwaz Besar Widiyanto',
    monogram: 'RFBW',
    // Editable placeholders
    title: 'Creative Frontend Engineer & Motion Designer',
    rotatingDescriptors: [
      'Interactive Systems',
      'Digital Brutalism',
      'Motion Architecture',
      'Editorial Interfaces',
    ],
    introduction:
      'Architecting high-craft web experiences where Swiss editorial precision meets kinetic motion graphics and resilient frontend engineering.',
    location: 'Jakarta, Indonesia — UTC+7',
    availability: 'Available for Select Collaborations',
    availabilityOpen: true,
    // Drop an imported photo or public image path here (e.g., '/profile.jpg').
    // Leave null to display the interactive generative Swiss monolith graphic.
    profileImage: null,
    coordinates: '6.2088° S, 106.8456° E',
  },

  navigation: [
    { id: 'about', label: 'About', code: '01' },
    { id: 'experience', label: 'Experience', code: '02' },
    { id: 'skills', label: 'Skills', code: '03' },
    { id: 'certificates', label: 'Certificates', code: '04' },
    { id: 'education', label: 'Education', code: '05' },
    { id: 'contact', label: 'Contact', code: '06' },
  ],

  experience: [
    {
      id: 'exp-01',
      company: 'Studio Kinetic Digital [Placeholder]',
      role: 'Senior Creative Frontend Developer',
      period: '2024 — Present',
      location: 'Jakarta, Indonesia · Hybrid',
      description:
        'Leading interactive frontend architecture and motion systems for editorial brand launches, design-driven SaaS flagships, and experimental web campaigns.',
      responsibilities: [
        'Architected modular React + GSAP ScrollTrigger animation pipelines with strict 60fps frame budgets.',
        'Partnered with art directors to translate Swiss typographic grids into responsive Fluid CSS systems.',
        'Established accessibility and reduced-motion standards across high-motion interactive pages.',
      ],
      achievements: [
        'Cut average bundle footprint by 38% while introducing WebGL/Canvas ambient shaders and Lenis smooth scroll.',
        'Shipped 6 flagship product microsites with sub-1.2s Largest Contentful Paint.',
      ],
      stack: ['React', 'GSAP', 'Tailwind CSS', 'Motion', 'Lenis'],
    },
    {
      id: 'exp-02',
      company: 'Monolith Interactive Labs [Placeholder]',
      role: 'Frontend Engineer & UI/UX Technologist',
      period: '2022 — 2024',
      location: 'Bandung, Indonesia · Remote',
      description:
        'Engineered component libraries, interactive dashboards, and brand storytelling platforms bridging engineering rigor with expressive visual craft.',
      responsibilities: [
        'Built multi-brand token-driven design systems in React and Tailwind CSS.',
        'Implemented micro-interactions, magnetic controls, and real-time data visualizations.',
        'Collaborated with backend teams on REST/GraphQL schema design and caching strategies.',
      ],
      achievements: [
        'Unified 40+ UI primitives into an internal documented toolkit adopted across 5 client squads.',
        'Improved mobile interaction responsiveness and lighthouse accessibility scores from 78 to 99.',
      ],
      stack: ['JavaScript ES6+', 'React', 'Node.js', 'Figma', 'REST APIs'],
    },
    {
      id: 'exp-03',
      company: 'Independent Creative Practice [Placeholder]',
      role: 'Web Designer & Full-Stack Freelancer',
      period: '2020 — 2022',
      location: 'Indonesia · Remote',
      description:
        'Designed and shipped custom portfolios, digital lookbooks, and lightweight web applications for founders, studios, and independent creators.',
      responsibilities: [
        'Directed end-to-end discovery, wireframing, editorial typography pairing, and frontend implementation.',
        'Integrated headless CMS workflows, contact pipelines, and SEO metadata foundations.',
      ],
      achievements: [
        'Delivered 12+ bespoke websites with 100% on-time milestone delivery.',
        'Maintained long-term creative retainers with returning studio clients.',
      ],
      stack: ['HTML5', 'CSS3', 'JavaScript', 'React', 'After Effects'],
    },
  ],

  skills: [
    {
      id: 'frontend',
      category: 'Frontend Development',
      code: 'CAT // 01',
      summary: 'Component ecosystems, smooth motion choreography, and responsive spatial layouts.',
      items: [
        {
          name: 'React.js',
          tier: 'Core Architecture',
          detail: 'Hooks, concurrent rendering patterns, custom abstractions, and state orchestration.',
        },
        {
          name: 'Tailwind CSS',
          tier: 'Design Tokens',
          detail: 'Editorial grids, custom themes, fluid clamp typography, and zero-runtime utility craft.',
        },
        {
          name: 'GSAP & ScrollTrigger',
          tier: 'Motion Engine',
          detail: 'Timeline choreography, scrubbed parallax, pinned sequences, and clean context disposal.',
        },
        {
          name: 'Framer Motion',
          tier: 'UI Transitions',
          detail: 'Spring physics, AnimatePresence modals, layout transitions, and gesture interactions.',
        },
        {
          name: 'Lenis Smooth Scroll',
          tier: 'Scroll Feel',
          detail: 'Inertia-tuned scroll synchronization locked cleanly to GSAP ticker frames.',
        },
        {
          name: 'Vite & Modern Bundling',
          tier: 'Build Pipeline',
          detail: 'Code splitting, asset optimization, and fast ES-module development workflows.',
        },
      ],
    },
    {
      id: 'backend',
      category: 'Backend Development',
      code: 'CAT // 02',
      summary: 'Resilient APIs, authentication boundaries, and pragmatic data modeling.',
      items: [
        {
          name: 'Node.js & Express',
          tier: 'API Runtime',
          detail: 'RESTful service design, middleware pipelines, validation, and rate-limiting.',
        },
        {
          name: 'PostgreSQL / SQL',
          tier: 'Relational Data',
          detail: 'Schema normalization, indexing fundamentals, and query optimization.',
        },
        {
          name: 'MongoDB',
          tier: 'Document Store',
          detail: 'Flexible content schemas, aggregation pipelines, and rapid prototyping.',
        },
        {
          name: 'REST & GraphQL',
          tier: 'Data Contracts',
          detail: 'Typed payloads, predictable error handling, and clean client caching.',
        },
        {
          name: 'Auth & Serverless',
          tier: 'Edge & Security',
          detail: 'JWT/session flows, webhook handlers, and serverless edge endpoints.',
        },
      ],
    },
    {
      id: 'languages',
      category: 'Programming Languages',
      code: 'CAT // 03',
      summary: 'Expressive multi-paradigm fluency across web, scripting, and systems fundamentals.',
      items: [
        {
          name: 'JavaScript (ES6+)',
          tier: 'Primary Fluency',
          detail: 'Async generators, closures, Web APIs, Canvas/Animation loops, and clean functional patterns.',
        },
        {
          name: 'TypeScript',
          tier: 'Type Safety',
          detail: 'Strict interfaces, discriminated unions, and maintainable shared contracts.',
        },
        {
          name: 'Python',
          tier: 'Automation & Data',
          detail: 'Scripting, lightweight backends, and algorithmic problem solving.',
        },
        {
          name: 'HTML5 / CSS3',
          tier: 'Semantic Web',
          detail: 'Accessible landmarks, ARIA patterns, CSS Grid, and hardware-accelerated transforms.',
        },
        {
          name: 'SQL',
          tier: 'Querying',
          detail: 'Joins, CTEs, and analytical aggregations.',
        },
      ],
    },
    {
      id: 'uiux',
      category: 'UI/UX Design',
      code: 'CAT // 04',
      summary: 'Editorial hierarchy, Swiss grid systems, and intentional interaction rhythm.',
      items: [
        {
          name: 'Editorial Typography',
          tier: 'Visual Voice',
          detail: 'Scale contrast, optical kerning, baseline alignment, and expressive type pairing.',
        },
        {
          name: 'Design Systems',
          tier: 'Scalability',
          detail: 'Tokenized color palettes, spacing rhythms, and reusable interface specs.',
        },
        {
          name: 'Interactive Prototyping',
          tier: 'Validation',
          detail: 'High-fidelity motion prototypes and micro-interaction timing studies.',
        },
        {
          name: 'Wireframing & Flows',
          tier: 'Information Arch',
          detail: 'Clear user journeys, progressive disclosure, and conversion clarity.',
        },
        {
          name: 'Accessibility (WCAG)',
          tier: 'Inclusive Craft',
          detail: 'Contrast discipline, keyboard navigation, focus states, and reduced-motion support.',
        },
      ],
    },
    {
      id: 'creative',
      category: 'Creative Tools',
      code: 'CAT // 05',
      summary: 'Visual direction, motion graphics, and spatial experimentation tools.',
      items: [
        {
          name: 'Figma',
          tier: 'Primary Canvas',
          detail: 'Auto-layout systems, variable tokens, editorial grids, and dev handoff.',
        },
        {
          name: 'After Effects',
          tier: 'Motion Graphics',
          detail: 'Kinetic typography, easing curves, and narrative motion pre-visualization.',
        },
        {
          name: 'Blender',
          tier: '3D & Lighting',
          detail: 'Abstract geometric forms, procedural materials, and art-directed renders.',
        },
        {
          name: 'Photoshop & Illustrator',
          tier: 'Asset Craft',
          detail: 'Texture synthesis, vector mark construction, and editorial image grading.',
        },
        {
          name: 'Canvas / GLSL Basics',
          tier: 'Generative Art',
          detail: 'Particle fields, procedural noise textures, and mouse-reactive shaders.',
        },
      ],
    },
    {
      id: 'other',
      category: 'Other Technical Skills',
      code: 'CAT // 06',
      summary: 'Tooling, performance auditing, and collaborative engineering workflows.',
      items: [
        {
          name: 'Git & GitHub Workflows',
          tier: 'Version Control',
          detail: 'Clean commit histories, branching strategies, and peer code reviews.',
        },
        {
          name: 'Web Performance Auditing',
          tier: 'Optimization',
          detail: 'Core Web Vitals profiling, lazy loading, and main-thread budget discipline.',
        },
        {
          name: 'Technical SEO & Meta',
          tier: 'Discoverability',
          detail: 'Structured semantic markup, OpenGraph setups, and crawl hygiene.',
        },
        {
          name: 'CI/CD & Cloud Deploy',
          tier: 'Delivery',
          detail: 'Automated preview builds on Vercel, Netlify, and Cloudflare Pages.',
        },
        {
          name: 'Technical Documentation',
          tier: 'Communication',
          detail: 'Architecture notes, component usage specs, and maintainable handoffs.',
        },
      ],
    },
  ],

  certificates: [
    {
      id: 'cert-01',
      title: 'Advanced Frontend Systems & Motion Engineering',
      issuer: 'Meta / Coursera Specialization [Placeholder]',
      issueDate: 'November 2025',
      credentialId: 'RFBW-FE-2025-01',
      image: cert01,
      verificationUrl: 'https://example.com/verify/rfbw-fe-2025-01',
      focus: 'Frontend Architecture',
      summary:
        'Comprehensive specialization covering scalable React architecture, rendering performance profiling, accessibility engineering, and interactive UI motion.',
    },
    {
      id: 'cert-02',
      title: 'UI/UX Design Systems & Editorial Typography',
      issuer: 'Google UX Design Certificate [Placeholder]',
      issueDate: 'August 2024',
      credentialId: 'RFBW-UX-2024-08',
      image: cert02,
      verificationUrl: 'https://example.com/verify/rfbw-ux-2024-08',
      focus: 'Product & Visual Design',
      summary:
        'End-to-end UX research, wireframing, design token systems, typographic hierarchy, and interactive prototyping in Figma.',
    },
    {
      id: 'cert-03',
      title: 'Creative Coding & Interactive Graphics Lab',
      issuer: 'Interactive Motion Institute [Placeholder]',
      issueDate: 'November 2024',
      credentialId: 'RFBW-CC-2024-11',
      image: cert03,
      verificationUrl: 'https://example.com/verify/rfbw-cc-2024-11',
      focus: 'Creative Technology',
      summary:
        'Exploration of procedural animation, GSAP timelines, Canvas 2D particle physics, and kinetic typographic compositions for the web.',
    },
    {
      id: 'cert-04',
      title: 'Full-Stack API & Cloud Foundations',
      issuer: 'Cloud Native Academy [Placeholder]',
      issueDate: 'May 2023',
      credentialId: 'RFBW-CL-2023-05',
      image: cert04,
      verificationUrl: '',
      focus: 'Backend & Cloud',
      summary:
        'Foundational engineering in Node.js API design, authentication boundaries, database modeling, and automated CI/CD deployment.',
    },
  ],

  education: [
    {
      id: 'edu-01',
      yearStart: '2021',
      yearEnd: '2025',
      institution: 'Universitas / Institut Teknologi [Placeholder]',
      degree: 'Bachelor of Science in Computer Science / Informatics',
      period: '2021 — 2025',
      location: 'Indonesia',
      description:
        'Focused on human-computer interaction, software engineering architecture, computer graphics fundamentals, and modern web systems.',
      highlights: [
        'Capstone research on expressive web motion & perceived latency.',
        'Lead frontend developer for campus digital design collective.',
      ],
    },
    {
      id: 'edu-02',
      yearStart: '2018',
      yearEnd: '2021',
      institution: 'SMA / Vocational High School [Placeholder]',
      degree: 'Mathematics, Science & Creative Media Track',
      period: '2018 — 2021',
      location: 'Indonesia',
      description:
        'Built early foundations in algorithmic thinking, graphic layout composition, and interactive web experimentation.',
      highlights: [
        'Produced digital event identities and interactive web portals.',
      ],
    },
  ],

  contact: {
    headline: "Let's build something unforgettable.",
    subcopy:
      'Open to creative engineering roles, interactive product launches, design-system partnerships, and experimental digital commissions.',
    email: 'besarwidi24@gmail.com',
    socials: [
      {
        label: 'GitHub',
        handle: '@rasendrya-dev',
        url: 'https://github.com/rasendrya-placeholder',
      },
      {
        label: 'LinkedIn',
        handle: 'in/rasendrya-fawwaz',
        url: 'https://linkedin.com/in/rasendrya-placeholder',
      },
      {
        label: 'Instagram',
        handle: '@rasendrya.studio',
        url: 'https://instagram.com/rasendrya-placeholder',
      },
      {
        label: 'Read.cv / Archive',
        handle: 'rasendrya.dev',
        url: 'https://example.com/rasendrya-archive',
      },
    ],
    /**
     * EMAIL INTEGRATION CONFIG
     * To enable live form submissions:
     * 1. Formspree: Create a form at https://formspree.io and paste its endpoint URL below,
     *    e.g. 'https://formspree.io/f/yourFormId'
     * 2. Or EmailJS: Set provider to 'emailjs' and fill serviceId, templateId, publicKey.
     * While left empty, the form validates inputs cleanly and informs the user that
     * live delivery is not configured yet, offering a direct mailto: handoff instead.
     */
    emailService: {
      provider: 'formspree', // 'formspree' | 'emailjs'
      formspreeEndpoint: '',
      emailjs: {
        serviceId: '',
        templateId: '',
        publicKey: '',
      },
    },
  },
}
