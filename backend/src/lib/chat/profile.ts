/**
 * What the chat knows about Arfan besides the projects.
 * A copy of `frontend/data/site.ts` (the source of truth): the API is deployed
 * on its own and cannot import from the frontend. Change both together.
 */
export const profile = {
  name: 'Arfan Ahmed',
  title: 'Full Stack Developer',
  location: 'Dhaka, Bangladesh',
  contact: { email: 'arfan.exprovia@gmail.com' },
  bio: [
    "I'm Arfan, a full stack developer based in Dhaka, Bangladesh. I build fast, scalable web apps with the MERN stack and ship polished marketing sites in WordPress and Webflow.",
    "I've worked remotely as a Full Stack Developer at the Centre for Data Science Research (CDSER) and currently work on-site as a Web Developer at Exprovia. I like turning ideas into clean, responsive, production-ready products, from the database and API to the last pixel on screen.",
  ],
  experience: [
    {
      company: 'Exprovia',
      role: 'Web Developer',
      type: 'On-site',
      start: '2026-02-14',
      end: null,
      summary:
        'Full stack and CMS work across educational platforms, real estate and e-commerce businesses.',
      highlights: [
        'Built full stack projects with Next.js and NestJS (TypeScript on both sides), plus Express and Supabase.',
        'Developed an e-learning platform and Zero Olympiad, an educational website.',
        'Built a real estate website.',
        'Delivered WordPress and Webflow sites for different businesses: car repair, face beauty products, e-commerce and real estate.',
        'Handled product quality assurance (QC) work.',
      ],
      stack: [
        'Next.js',
        'NestJS',
        'Express',
        'Supabase',
        'TypeScript',
        'WordPress',
        'Webflow',
      ],
    },
    {
      company: 'Centre for Data Science Research (CDSER)',
      role: 'Full Stack Developer',
      type: 'Remote',
      start: '2025-06-01',
      end: '2026-02-10',
      summary:
        'Built the website for the Met Club under Save the Children, owning frontend, backend and server maintenance.',
      highlights: [
        'Built the frontend (React, Tailwind) and backend (Express, Prisma, PostgreSQL), TypeScript on both sides.',
        'Maintained the VPS server.',
        'Implemented CI/CD and dockerized the app for production.',
        'Significantly improved website loading speed.',
        'Handled product quality assurance (QC) work.',
      ],
      stack: [
        'React',
        'Tailwind CSS',
        'Express',
        'Prisma',
        'PostgreSQL',
        'TypeScript',
        'Docker',
        'CI/CD',
        'VPS',
      ],
    },
  ],
  skills: [
    {
      title: 'Frontend',
      items: [
        'React',
        'Next.js (App Router)',
        'TypeScript',
        'JavaScript (ES6+)',
        'Redux Toolkit',
        'TanStack Query',
        'Tailwind CSS',
        'HTML5 / CSS3',
        'Framer Motion',
        'Shadcn UI',
        'Ant Design',
        'Bootstrap',
      ],
    },
    {
      title: 'Databases',
      items: [
        'MongoDB',
        'PostgreSQL',
        'Mongoose',
        'Prisma ORM',
        'Supabase',
        'Firebase',
      ],
    },
    {
      title: 'Backend',
      items: ['Node.js', 'Express.js', 'NestJS', 'REST APIs'],
    },
    {
      title: 'Cloud & DevOps',
      items: [
        'Docker',
        'GitHub Actions (CI/CD)',
        'VPS Deployment (Linux)',
        'Vercel / Netlify',
        'Git / GitHub',
      ],
    },
    {
      title: 'CMS & No-code',
      items: [
        'WordPress (Custom Dev)',
        'Custom Theme & Plugin Dev',
        'WooCommerce',
        'Elementor Pro',
        'Webflow',
        'ACF',
        'JetEngine',
        'JetSmartFilters',
        'Headless WP',
        'SEO & Speed Optimization',
      ],
    },
  ],
  education: [
    {
      degree: 'B.Sc. Engg. in Computer Science and Engineering (CSE)',
      school: 'Patuakhali Science and Technology University',
      start: '2022-02-12',
      end: '2026-11-08',
    },
  ],
};
