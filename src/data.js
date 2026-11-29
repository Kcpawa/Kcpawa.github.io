export const profile = {
  name: 'Pawan K C',
  role: 'Full Stack Developer',
  tagline: 'Python · React JS · Django · FastAPI · REST APIs',
  location: 'Chennai, India',
  email: 'kcpawan213@gmail.com',
  linkedin: 'https://www.linkedin.com/in/k-c-pawan-210301kcp',
  github: 'https://github.com/Kcpawa',
  summary:
    'Results-driven Full Stack Developer with 3+ years of professional experience designing, developing, and maintaining scalable web applications and robust backend systems. Strong expertise in Python, Django, FastAPI, RESTful API development and PostgreSQL, with hands-on experience in end-to-end application development, database optimization and AWS cloud integration.',
  summary2:
    'I build secure, API-driven architectures, automate document-processing workflows, integrate third-party services, and deliver reliable, maintainable software in Agile environments.',
}

export const stats = [
  { value: '3+', label: 'Years experience' },
  { value: '4', label: 'Production projects' },
  { value: '20+', label: 'Technologies' },
]

export const skills = [
  { group: 'Frontend', items: ['React JS', 'JavaScript', 'HTML', 'CSS'] },
  { group: 'Styling', items: ['Tailwind CSS', 'Styled Components', 'Bootstrap', 'Responsive Design'] },
  { group: 'Backend', items: ['Python', 'Django', 'FastAPI', 'REST APIs'] },
  { group: 'Database', items: ['PostgreSQL', 'MySQL', 'Schema Design', 'Query Optimization', 'Migrations'] },
  { group: 'Cloud', items: ['AWS', 'Lambda', 'S3', 'CloudFront'] },
  { group: 'Integrations', items: ['Razorpay', 'Stripe', 'PayPal', 'Arduino'] },
  { group: 'Automation', items: ['RPA', 'UiPath', 'n8n'] },
  { group: 'Tools & Practices', items: ['Git', 'GitHub', 'NumPy', 'Agile/Scrum', 'CI/CD', 'Code Review', 'Accessibility'] },
]

export const experience = {
  title: 'Software Developer',
  company: 'Lentera Technologies Pvt. Ltd',
  period: 'Sep 2023 — Nov 2026',
  work: [
    {
      name: 'LSC CRM',
      points: [
        'Built and maintained an end-to-end CRM for student admission workflows and institutional operations.',
        'Designed backend services and RESTful APIs with Python, Django and FastAPI.',
        'Delivered role-based dashboards and access control for Admins, Reviewers, Marketing Managers, Agents and Partners.',
        'Integrated AWS S3, CloudFront and Lambda; optimized PostgreSQL queries for performance and scale.',
      ],
    },
    {
      name: 'IMPEX-EXTRACTIFY',
      points: [
        'Automated identification of OOC and LEO import/export customs PDFs.',
        'Extracted data from complex multi-table documents and stored it in structured form.',
        'Generated customized Excel reports from the extracted data.',
      ],
    },
    {
      name: 'PMS — Propeller Monitoring System',
      points: [
        'Integrated Arduino hardware with a custom executable and backend services.',
        'Built FastAPI endpoints to ingest motor performance data.',
        'Shipped real-time dashboards for live motor efficiency metrics.',
      ],
    },
    {
      name: 'RPA — CargoWise → Sentinel',
      points: [
        'Automated shipment and vendor-invoice transfer from CargoWise XML/Excel into Sentinel.',
        'Implemented validation, JOBNO-based grouping, batch processing and error handling.',
        'Integrated Sentinel REST APIs with execution logs and failure reporting.',
      ],
    },
  ],
}

export const projects = [
  {
    title: 'LSC CRM',
    subtitle: 'Customer Relationship Management',
    description:
      'End-to-end CRM with role-based access, dynamic dashboards and a full student admission pipeline — applications, interviews, assessments, document reviews, registration and deferrals.',
    stack: ['Python', 'Django', 'FastAPI', 'PostgreSQL', 'AWS', 'REST APIs'],
    accent: '#7c5cff',
  },
  {
    title: 'IMPEX-EXTRACTIFY',
    subtitle: 'Import/Export Document Processing',
    description:
      'Identifies OOC and LEO customs PDFs and extracts structured data from complex tables, storing results and generating custom Excel reports.',
    stack: ['Python', 'Django REST Framework', 'JavaScript', 'HTML', 'CSS'],
    accent: '#22d3ee',
  },
  {
    title: 'PMS',
    subtitle: 'Propeller Monitoring System',
    description:
      'Real-time motor monitoring: Arduino hardware streams data through a custom executable into FastAPI endpoints and a live efficiency dashboard.',
    stack: ['Python', 'FastAPI', 'Arduino', 'REST APIs', 'JavaScript'],
    accent: '#f472b6',
  },
  {
    title: 'CargoWise → Sentinel RPA',
    subtitle: 'Logistics Automation',
    description:
      'Automates shipment and vendor-invoice processing: XML/Excel extraction, invoice validation, batch processing and REST updates of milestones and charges.',
    stack: ['UiPath', 'Python', 'REST APIs', 'XML', 'Excel', 'JSON'],
    accent: '#34d399',
  },
]

export const education = [
  { degree: 'Master of Computer Applications', school: 'SRM University', year: 'Apr 2023' },
  { degree: 'Bachelor of Computer Applications', school: 'SRM University', year: 'May 2021' },
]

export const strengths = ['Problem Solving', 'Analytical Thinking', 'Agile Mindset', 'Collaboration', 'Time Management']
export const languages = ['English', 'Tamil', 'Marathi']
