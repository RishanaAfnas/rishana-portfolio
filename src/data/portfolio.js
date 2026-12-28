import { Code2, Server, Database, Wrench } from 'lucide-react';

export const PROFILE = {
  name: 'Rishana M',
  title: 'Senior Full-Stack Developer',
  location: 'Abu Dhabi, UAE',
  experienceSummary:
    'Around 4 years of experience in software development, specializing in PHP and Laravel.',
  tagline:
    'Building scalable web applications, enterprise management platforms, and clean API-driven systems.',
  resumeUrl: '#resume-placeholder',
  email: 'mailto:rishana.placeholder@example.com',
  emailDisplay: 'rishana.placeholder@example.com',
  linkedin: 'https://linkedin.com/in/your-profile',
  github: 'https://github.com/your-username',
  about: [
    'I am a Senior Full-Stack Developer based in Abu Dhabi, UAE, with around 4 years of hands-on experience designing, developing, and maintaining web applications.',
    'My core expertise lies in PHP and Laravel for backend architecture, paired with modern frontend technologies to deliver reliable, user-friendly business platforms across telecom, real estate, B2B supply chains, travel, ERP/CRM, and e-commerce.',
    'I focus on writing clean, maintainable code and continuously expanding my skill set—currently building EventPro using React, Laravel, and a Python API.'
  ]
};

export const SKILL_GROUPS = [
  {
    id: 'backend',
    title: 'Backend',
    icon: Server,
    skills: ['PHP', 'Laravel', 'RESTful APIs', 'MVC Architecture', 'Python (Learning)']
  },
  {
    id: 'frontend',
    title: 'Frontend',
    icon: Code2,
    skills: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'React (JSX)', 'Tailwind CSS', 'Bootstrap']
  },
  {
    id: 'databases',
    title: 'Databases',
    icon: Database,
    skills: ['MySQL', 'PostgreSQL', 'Database Design', 'Eloquent ORM', 'Query Optimization']
  },
  {
    id: 'tools',
    title: 'Development Tools',
    icon: Wrench,
    skills: ['Git & GitHub', 'Composer', 'Vite & npm', 'Postman', 'VS Code', 'Linux / cPanel']
  }
];

export const EXPERIENCE = [
  {
    id: 1,
    role: 'Senior Full-Stack Developer',
    company: 'Company Name Placeholder',
    location: 'Abu Dhabi, UAE',
    period: '2024 – Present',
    description:
      'Replace with your actual role summary, focusing on your responsibilities in PHP, Laravel, and full-stack delivery.',
    highlights: [
      'Architect and maintain Laravel-based web applications and RESTful APIs.',
      'Collaborate with cross-functional teams to deliver scalable business features.',
      'Optimize database queries and improve overall application maintainability.'
    ]
  },
  {
    id: 2,
    role: 'Full-Stack Developer',
    company: 'Previous Company Placeholder',
    location: 'Location Placeholder',
    period: '2022 – 2024',
    description:
      'Replace with your actual responsibilities, systems worked on, and technologies used.',
    highlights: [
      'Developed custom ERP, CRM, and management platforms using PHP and Laravel.',
      'Built responsive frontend interfaces integrated with backend APIs.',
      'Handled debugging, testing, deployment, and ongoing feature enhancements.'
    ]
  }
];

export const PROJECTS = [
  {
    id: 'telecom-retail',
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
    title: 'Real Estate SaaS Platform',
    category: 'SaaS Application',
    description:
      'Multi-feature software platform for real estate agencies to manage listings, client inquiries, and agent workflows.',
    details:
      'Engineered with scalable architecture to support property portfolios and streamlined lead management.',
    technologies: ['Laravel', 'PHP', 'MySQL', 'Bootstrap']
  },
  {
    id: 'property-management',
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
    id: 'ecommerce',
    title: 'E-commerce Platform',
    category: 'Web Commerce',
    description:
      'Full-featured online store platform with product management, shopping cart functionality, order processing, and admin controls.',
    details:
      'Focused on reliable checkout flows, clean product browsing, and straightforward inventory administration.',
    technologies: ['PHP', 'Laravel', 'MySQL', 'Tailwind CSS']
  },
  {
    id: 'job-portal',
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
    degree: 'Degree Name Placeholder (e.g., B.Tech / B.Sc in Computer Science)',
    institution: 'University / Institution Name Placeholder',
    period: 'Year – Year',
    details: 'Add your graduation details, location, or relevant coursework here.'
  }
];

export const CERTIFICATIONS = [
  {
    id: 1,
    title: 'Certification Title Placeholder',
    issuer: 'Issuing Organization',
    year: 'Year'
  },
  {
    id: 2,
    title: 'Additional Certification Placeholder',
    issuer: 'Issuing Organization',
    year: 'Year'
  }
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
