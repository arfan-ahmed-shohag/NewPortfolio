export const site = {
  name: "Arfan Ahmed",
  title: "Full Stack Developer",
  tagline: "Full Stack Developer | MERN | WordPress & Webflow",
  location: "Dhaka, Bangladesh",
  availability: "Open to remote roles and freelance work",
  // static on purpose: Date during render is not allowed with cacheComponents
  copyrightYear: 2026,
  photo: "/images/arfan.webp",
  // null hides every "Download CV" button. Put the PDF in public/resume/ and set its path here,
  // e.g. "/resume/arfan-ahmed-resume.pdf"
  resume: null as string | null,
  bio: {
    short:
      "I'm Arfan. I build full stack web apps with React, Next.js, Node.js and PostgreSQL, and business websites in WordPress and Webflow.",
    long:
      "I started as a remote full stack developer at the Centre for Data Science Research (CDSER), and now work on-site as a web developer at Exprovia.",
    more:
      "Most of my work sits between the database and the screen: planning the data, building the API and finishing the interface. For businesses that want to edit their own site, I build in WordPress and Webflow.",
  },
  contact: {
    email: "arfan.exprovia@gmail.com",
    phone: "01762915294",
    whatsapp: "8801615391684",
  },
  social: {
    github: "https://github.com/arfan-ahmed-shohag",
    linkedin: "https://www.linkedin.com/in/arfan-ahmed-shohag/",
    facebook: "https://www.facebook.com/arfan.arfanahmed.73",
  },
} as const;

export type Experience = {
  company: string;
  role: string;
  type: "Remote" | "On-site";
  start: string; // YYYY-MM-DD
  end: string | null; // null = Present
  summary: string;
  highlights: string[];
  stack: string[];
};

export const experience: Experience[] = [
  {
    company: "Exprovia",
    role: "Web Developer",
    type: "On-site",
    start: "2026-02-14",
    end: null,
    summary:
      "Full stack and CMS work across educational platforms, real estate and e-commerce businesses.",
    highlights: [
      "Built full stack projects with Next.js and NestJS (TypeScript on both sides), plus Express and Supabase.",
      "Developed an e-learning platform and Zero Olympiad, an educational website.",
      "Built a real estate website.",
      "Delivered WordPress and Webflow sites for different businesses: car repair, face beauty products, e-commerce and real estate.",
      "Handled product quality assurance (QC) work.",
    ],
    stack: ["Next.js", "NestJS", "Express", "Supabase", "TypeScript", "WordPress", "Webflow"],
  },
  {
    company: "Centre for Data Science Research (CDSER)",
    role: "Full Stack Developer",
    type: "Remote",
    start: "2025-06-01",
    end: "2026-02-10",
    // describes the role; the Met Club project itself is a case study (data/caseStudies.ts)
    summary:
      "Worked across the whole stack in a remote team, from the interface and API to the servers the products run on.",
    highlights: [
      "Built responsive interfaces with React, TypeScript and Tailwind CSS.",
      "Developed REST APIs with Express, with data models in Prisma and PostgreSQL.",
      "Set up CI/CD pipelines and Dockerized applications for production.",
      "Maintained the VPS servers and improved page load speed.",
      "Tested products before release as part of quality assurance (QC).",
    ],
    stack: ["React", "Tailwind CSS", "Express", "Prisma", "PostgreSQL", "TypeScript", "Docker", "CI/CD", "VPS"],
  },
];

export type SkillGroup = {
  id: "frontend" | "databases" | "backend" | "cloud" | "cms";
  title: string;
  tagline: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    title: "Frontend",
    tagline: "Building sleek, responsive and accessible user interfaces.",
    items: [
      "React",
      "Next.js (App Router)",
      "TypeScript",
      "JavaScript (ES6+)",
      "Redux Toolkit",
      "TanStack Query",
      "Tailwind CSS",
      "HTML5 / CSS3",
      "Framer Motion",
      "Shadcn UI",
      "Ant Design",
      "Bootstrap",
    ],
  },
  {
    id: "databases",
    title: "Databases",
    tagline: "Modelling structured and unstructured data with reliability.",
    items: ["MongoDB", "PostgreSQL", "Mongoose", "Prisma ORM", "Supabase", "Firebase"],
  },
  {
    id: "backend",
    title: "Backend",
    tagline: "Creating APIs and server-side logic that scale.",
    items: ["Node.js", "Express.js", "NestJS", "REST APIs"],
  },
  {
    id: "cloud",
    title: "Cloud & DevOps",
    tagline: "Shipping and running apps reliably in production.",
    items: ["Docker", "GitHub Actions (CI/CD)", "VPS Deployment (Linux)", "Vercel / Netlify", "Git / GitHub"],
  },
  {
    id: "cms",
    title: "CMS & No-code",
    tagline: "Fast, easy-to-manage business sites and stores.",
    items: [
      "WordPress (Custom Dev)",
      "Custom Theme & Plugin Dev",
      "WooCommerce",
      "Elementor Pro",
      "Webflow",
      "ACF",
      "JetEngine",
      "JetSmartFilters",
      "Headless WP",
      "SEO & Speed Optimization",
    ],
  },
];

export const education = [
  {
    degree: "B.Sc. Engg. in Computer Science and Engineering (CSE)",
    short: "B.Sc. in CSE",
    school: "Patuakhali Science and Technology University",
    start: "2022-02-12",
    end: "2026-11-08",
  },
];

/** direct chat link used by every "Let's Talk" button */
export const whatsappUrl = `https://wa.me/${site.contact.whatsapp}`;

export const navLinks = [
  { label: "About", href: "/about" },
  { label: "Experience", href: "/about#experience" },
  { label: "Case studies", href: "/projects" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
] as const;

export type TrackRecordItem = {
  value?: string;
  title: string;
  /** italic teal words after the title */
  accent?: string;
  text: string;
  areas?: { name: string; tools: string }[];
  link: { label: string; href: string };
};

// Numbers confirmed by the owner. Static on purpose: Date during render is not allowed
// with cacheComponents.
export const trackRecord: TrackRecordItem[] = [
  {
    value: "50+",
    title: "Client projects",
    text: "From a full stack learning platform to booking, club and business websites.",
    areas: [
      { name: "Full stack", tools: "React, Next.js, NestJS" },
      { name: "WordPress", tools: "WooCommerce, Elementor Pro" },
      { name: "Webflow", tools: "Sites clients can edit" },
    ],
    link: { label: "Read the case studies", href: "/projects" },
  },
  {
    value: "1+",
    title: "Years of experience",
    text: "In a remote team at CDSER first, now on-site at Exprovia.",
    link: { label: "See my experience", href: "/about#experience" },
  },
  {
    title: "The whole stack,",
    accent: "one developer",
    text: "I plan the data, build the API and finish the interface, then set up the server it runs on.",
    link: { label: "Read the Met Club case", href: "/projects/met-club-e-learning-platform" },
  },
  {
    title: "Sites that clients",
    accent: "run themselves",
    text: "WordPress and Webflow builds where your team changes the content without a developer.",
    link: { label: "Read the St Patrick's GFC case", href: "/projects/st-patricks-gfc" },
  },
];

export type Service = {
  id: "fullstack" | "wordpress" | "webflow" | "performance";
  title: string;
  description: string;
  /** what the client gets */
  includes: string[];
  /** ends the sentence "A good fit when" (Services page) */
  fit: string;
  tools: string[];
  /** slug of a project that shows this service (data/caseStudies.ts) */
  caseStudy: string | null;
};

export const services: Service[] = [
  {
    id: "fullstack",
    title: "Full Stack Development",
    description:
      "End-to-end web apps, from the database and APIs to a polished, responsive UI.",
    includes: [
      "React, Next.js and TypeScript frontends",
      "REST APIs with Node.js, Express and NestJS",
      "PostgreSQL, MongoDB and Prisma",
      "Docker, CI/CD and VPS deployment",
    ],
    fit: "you need a product with its own data, logins or dashboard, or one more developer on a team that builds one.",
    tools: ["React", "Next.js", "TypeScript", "Node.js", "Express", "NestJS", "PostgreSQL", "MongoDB", "Prisma", "Docker"],
    caseStudy: "met-club-e-learning-platform",
  },
  {
    id: "wordpress",
    title: "Custom WordPress",
    description: "Fast, easy-to-manage business websites and online stores.",
    includes: [
      "Custom themes and plugins",
      "WooCommerce stores",
      "Elementor Pro, ACF and JetEngine builds",
      "Headless WordPress with REST API",
    ],
    fit: "your team wants to edit pages, news and products itself, or the site has to work with another service.",
    tools: ["WordPress", "WooCommerce", "Elementor Pro", "ACF", "JetEngine", "JetSmartFilters"],
    caseStudy: "st-patricks-gfc",
  },
  {
    id: "webflow",
    title: "Webflow Sites",
    description: "Pixel-perfect marketing sites that you can edit yourself.",
    includes: [
      "Responsive, custom-designed layouts",
      "CMS collections for easy updates",
      "SEO-ready structure",
      "Clean handoff so you stay in control",
    ],
    fit: "you need a marketing site with its own design and want to change the text and images yourself.",
    tools: ["Webflow", "Webflow CMS"],
    caseStudy: null,
  },
  {
    id: "performance",
    title: "Performance & SEO",
    description: "Faster load times, better search visibility and fewer surprises.",
    includes: [
      "Speed and Core Web Vitals optimization",
      "Technical SEO set-up",
      "Quality checks before every release",
      "Ongoing site maintenance",
    ],
    fit: "your site is slow, awkward on phones or hard to find in search, and you want it improved.",
    tools: ["Core Web Vitals", "Technical SEO", "WordPress", "Next.js"],
    caseStudy: "nature-sunnah",
  },
];

export const processSteps = [
  {
    title: "Discover",
    description:
      "We talk through your goals, users and constraints so the project starts with a clear scope.",
  },
  {
    title: "Design",
    description:
      "I plan the structure, data and interface so everything is agreed before code is written.",
  },
  {
    title: "Build",
    description:
      "Clean, maintainable code with regular check-ins, plus careful testing before anything ships.",
  },
  {
    title: "Launch & support",
    description:
      "Deployment, speed checks and follow-up support so the site keeps running smoothly.",
  },
] as const;

/** Contact page FAQ. TODO(owner): confirm or adjust these answers. */
export const faqs = [
  {
    question: "What kind of projects do you take on?",
    answer:
      "Full stack web apps, custom WordPress websites and WooCommerce stores, Webflow sites, and performance and SEO improvements.",
  },
  {
    question: "Which technologies do you work with?",
    answer:
      "React, Next.js, TypeScript, Node.js, Express, NestJS, PostgreSQL and MongoDB, along with WordPress and Webflow. I also handle Docker, CI/CD and VPS deployment.",
  },
  {
    question: "How long does a project take?",
    answer:
      "It depends on the scope. Once we have talked through what you need, I share a realistic timeline before any work starts.",
  },
  {
    question: "Are you available for remote roles or freelance work?",
    answer:
      "Yes. I am open to freelance projects and remote opportunities, and I have worked with a team remotely before.",
  },
  {
    question: "How do pricing and payment work?",
    answer:
      "Every project is different, so I send a quote after understanding the scope. We agree on the price and payment terms before starting.",
  },
  {
    question: "Do you offer support after launch?",
    answer:
      "Yes. I can help with fixes, updates and speed checks after launch. We agree on the details for each project.",
  },
] as const;
