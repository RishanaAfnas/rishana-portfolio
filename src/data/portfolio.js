import { Code2, Server, Database, Wrench, ShieldCheck, Plug, Cloud, Sparkles } from 'lucide-react';

export const PROFILE = {
  name: 'Rishana M',
  title: 'Senior Full-Stack Developer',
  location: 'Abu Dhabi, UAE',
  experience: 'Nearly 4 years',
  experienceSummary: 'I build web applications with PHP, Laravel, and CodeIgniter.',
  tagline: 'My work spans digital payments, telecom, e-commerce, and real estate.',
  resumeUrl: '/Rishana-M-Resume.pdf',
  email: 'rishanafp@gmail.com',
  linkedin: 'https://www.linkedin.com/in/rishanaafnas/',
  github: 'https://github.com/RishanaAfnas/',
  about: [
    'I’m a full-stack developer based in Abu Dhabi with nearly four years of experience. At Neonexis Solutions, I work on a platform that handles thousands of transactions a day for telecom, retail, and digital payments.',
    'I’m moving legacy CodeIgniter applications to Laravel and building shared services for retailers, suppliers, and administrators. I focus on keeping wallet balances accurate, controlling access to sensitive operations, and making database queries faster.',
    'Before joining Neonexis, I built real estate software for managing properties, leases, and payments, along with e-commerce sites and a job portal.'
  ]
};

export const SKILL_GROUPS = [
  {
    id: 'backend',
    title: 'Backend',
    icon: Server,
    skills: ['PHP', 'Laravel', 'CodeIgniter']
  },
  {
    id: 'frontend',
    title: 'Frontend',
    icon: Code2,
    skills: ['JavaScript', 'React.js', 'HTML5 & CSS3', 'Bootstrap', 'jQuery & AJAX']
  },
  {
    id: 'databases',
    title: 'Databases',
    icon: Database,
    skills: ['SQL & MySQL', 'Database design', 'Query optimization', 'Stored procedures']
  },
  {
    id: 'integrations',
    title: 'APIs & Integrations',
    icon: Plug,
    skills: ['REST APIs', 'Webhooks', 'Payment gateways', 'Third-party APIs']
  },
  {
    id: 'security',
    title: 'Application Security',
    icon: ShieldCheck,
    skills: ['Role-based access control (RBAC)', 'Two-factor authentication', 'API authentication']
  },
  {
    id: 'tools',
    title: 'Development Tools',
    icon: Wrench,
    skills: ['Git & GitHub', 'Composer', 'npm', 'Vite']
  },
  {
    id: 'deployment',
    title: 'Deployment',
    icon: Cloud,
    skills: ['AWS', 'Linux VPS', 'cPanel']
  },
  {
    id: 'ai',
    title: 'AI-Assisted Development',
    icon: Sparkles,
    skills: ['OpenAI Codex', 'Claude', 'Google Antigravity']
  }
];

export const EXPERIENCE = [
  {
    id: 1,
    role: 'Senior Full-Stack Developer',
    company: 'Neonexis Solutions',
    location: 'Cape Town, South Africa (Remote)',
    period: 'Nov 2025 – Present',
    description: 'I develop and maintain a telecom, payments, and retail platform that processes thousands of transactions daily.',
    highlights: [
      'Migrate legacy CodeIgniter applications to Laravel and share services across admin, retailer, and supplier portals.',
      'Build B2B ordering workflows and handle wallet transactions and commission calculations.',
      'Integrate payment gateways and third-party services using REST APIs and webhooks.',
      'Implement role-based access controls, optimize database queries, and resolve production issues.'
    ]
  },
  {
    id: 2,
    role: 'Software Developer',
    company: 'DR Computers',
    location: 'Dubai, UAE',
    period: 'Apr 2024 – Nov 2025',
    description: 'I built SaaS and standalone real estate applications for managing properties, tenants, maintenance, and finances.',
    highlights: [
      'Customized ERP, CRM, HR, project management, and accounting systems using Laravel and CodeIgniter.',
      'Integrated Mamopay for online payments and built admin panels with real-time updates using Laravel and Pusher.',
      'Deployed and maintained applications on AWS and cPanel.'
    ]
  },
  {
    id: 3,
    role: 'Software Developer',
    company: 'Ametzo Technology',
    location: 'Kochi, India',
    period: 'Mar 2023 – Mar 2024',
    description: 'I built an online store for arts, crafts, and gifts using Laravel, MySQL, and JavaScript.',
    highlights: [
      'Built a job portal from scratch to manage listings and applications.',
      'Developed company websites with custom content management systems.'
    ]
  },
  {
    id: 4,
    role: 'Web Developer Intern',
    company: 'Devbox Technology',
    location: 'India',
    period: 'Aug 2022 – Mar 2023',
    description: 'I developed web applications using PHP, MySQL, JavaScript, HTML, and CSS.',
    highlights: ['Built an online food ordering system.']
  }
];

export const PROJECTS = [
  {
    id: 'telecom-retail',
    image: '/images/projects/telecom-retail.png',
    title: 'Telecom & Retail Management Platform',
    category: 'Enterprise Platform',
    description:
      'Comprehensive platform supporting telecom and retail workflows, including inventory, sales operations, and administrative management.',
    details:
      'Built with structured backend modules and role-based access to streamline day-to-day operational tracking.',
    technologies: ['PHP', 'Laravel', 'MySQL', 'REST API']
  },
  {
    id: 'b2b-supplier',
    image: '/images/projects/b2b-supplier.png',
    title: 'B2B Supplier Order Management System',
    category: 'Supply Chain',
    description:
      'A B2B ordering platform enabling suppliers and business buyers to manage product catalogs, purchase orders, and fulfillment workflows.',
    details:
      'Designed to centralize order tracking, approvals, and supplier communication in one unified dashboard.',
    technologies: ['PHP', 'Laravel', 'MySQL', 'JavaScript']
  },
  {
    id: 'real-estate-saas',
    image: '/images/projects/real-estate-saas.png',
    title: 'Real Estate SaaS Platform',
    category: 'SaaS Application',
    status: 'Archived',
    description:
      'I built the real estate module for a multi-company SaaS platform to manage properties, tenants, leases, and maintenance.',
    details:
      'The module supported invoicing, automated lease renewals, reminders, and financial reports. The live site is offline.',
    technologies: ['Laravel', 'PHP', 'MySQL', 'JavaScript', 'jQuery', 'AJAX']
  },
  {
    id: 'property-management',
    image: '/images/projects/Property%20Management.png',
    title: 'Property Management System',
    category: 'Business System',
    description:
      'System for managing rental properties, tenants, lease agreements, and maintenance requests efficiently.',
    details:
      'Simplifies administrative tasks with organized records, status tracking, and reporting views.',
    technologies: ['PHP', 'Laravel', 'MySQL', 'HTML/CSS']
  },
  {
    id: 'travel-agency',
    image: '/images/projects/travel-agency.png',
    title: 'Travel Agency Management System',
    category: 'Travel & Hospitality',
    description:
      'Management solution tailored for travel agencies to handle bookings, itineraries, customer records, and packages.',
    details:
      'Provides staff with a clear workflow for managing trip schedules and client reservations.',
    technologies: ['PHP', 'Laravel', 'MySQL', 'JavaScript']
  },
  {
    id: 'erp-crm',
    title: 'ERP & CRM Systems',
    category: 'Enterprise Software',
    description:
      'Custom enterprise resource planning and customer relationship management modules supporting core business operations.',
    details:
      'Covers customer pipelines, internal records, task tracking, and centralized business administration.',
    technologies: ['PHP', 'Laravel', 'MySQL', 'REST API']
  },
  {
    id: 'job-portal',
    image: '/images/projects/job-portal.png',
    title: 'Job Portal',
    category: 'Web Application',
    description:
      'Online recruitment portal connecting job seekers and employers with job listings, applications, and profile management.',
    details:
      'Supports structured job posting workflows, candidate submissions, and employer review dashboards.',
    technologies: ['PHP', 'Laravel', 'MySQL', 'JavaScript']
  },
  {
    id: 'eventpro',
    title: 'EventPro',
    category: 'Personal Learning Project',
    status: 'In Progress',
    description:
      'A modern full-stack event management platform currently being built to strengthen skills in React, Laravel, and Python API integration.',
    details:
      'Combines a React frontend with a Laravel backend and a dedicated Python API service for modular architecture and hands-on learning.',
    technologies: ['React', 'Laravel', 'Python API', 'Tailwind CSS']
  }
];

export const EDUCATION = [
  {
    id: 1,
    degree: 'Bachelor of Computer Applications',
    institution: 'Manipal University',
    period: 'Jan 2023 – Mar 2026',
    details: 'Jaipur, India'
  }
];

export const CERTIFICATIONS = [
  { id: 1, title: 'Advanced React', issuer: 'Meta · Coursera', year: 'May 2026' },
  { id: 2, title: 'AI Bootcamp', issuer: 'Upcode Software Labs · Abu Dhabi, UAE', year: 'Nov 2025' },
  { id: 3, title: 'Full Stack Development', issuer: 'Avodha · Kerala, India', year: 'Dec 2022' },
  { id: 4, title: 'Web Designing & Publishing', issuer: 'Sree Sankaracharya Computer Centre · Kerala, India', year: 'May 2018' }
];

export const NAV_LINKS = [
  { id: 'home', name: 'Home' },
  { id: 'about', name: 'About' },
  { id: 'skills', name: 'Skills' },
  { id: 'experience', name: 'Experience' },
  { id: 'projects', name: 'Projects' },
  { id: 'education', name: 'Education' },
  { id: 'contact', name: 'Contact' }
];
