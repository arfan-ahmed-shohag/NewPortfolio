export type ProjectCategory = "Full Stack" | "WordPress" | "Webflow";

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  /** one or two sentences for the card */
  summary: string;
  /** who the project was built for */
  client: string;
  /** role and employer, e.g. "Full Stack Developer at CDSER" */
  role: string;
  stack: string[];
  /**
   * TALL full-page screenshot: a Cloudinary URL or a path under /public;
   * it scrolls on card hover. A placeholder page is shown when missing.
   */
  image?: string;
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;

  /* ---- detail page (/projects/[slug]); a block is hidden when its field is missing ---- */
  overview?: string;
  challenge?: string;
  solution?: string;
  /** short ticked points: what was built or handled */
  features?: string[];
  /** TALL screenshots of several pages; shown as tabs in the browser window */
  gallery?: { label: string; image: string }[];
};

/**
 * Source: arfanahmed.tech/projects.
 * Cover screenshots are hosted on the owner's Cloudinary.
 */
export const projects: Project[] = [
  {
    slug: "met-club-e-learning-platform",
    client: "Save the Children",
    image: "https://res.cloudinary.com/dwduymu1l/image/upload/v1796222558/met-club-e-learning-platform-home.webp",
    title: "Met Club E-Learning Platform — Gamified Disaster Preparedness Learning App",
    category: "Full Stack",
    summary: "A full-stack, story-driven e-learning web platform commissioned under Save the Children, built to teach children weather, climate, and disaster-preparedness concepts through interactive stories, animated illustrations, and gamified quizzes. The platform is now featured on the Bangladesh Meteorological Department (BMD) website as an official learning resource.",
    role: "Full Stack Developer at CDSER",
    stack: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "Prisma",
      "PostgreSQL",
      "Framer Motion",
      "Tailwind CSS",
      "Docker"
    ],
    liveUrl: "https://www.meteorologyclub.com/",
    featured: true,
    overview: "A full-stack, story-driven e-learning web platform commissioned under Save the Children, built to teach children weather, climate, and disaster-preparedness concepts through interactive stories, animated illustrations, and gamified quizzes. The platform is now featured on the Bangladesh Meteorological Department (BMD) website as an official learning resource.",
    challenge: "Save the Children needed a structured, engaging way to teach children a large, technical disaster-risk-reduction curriculum (36 topics across weather, hydrology, geology, and disaster response) without it feeling like a dry textbook. The content needed to translate story-based, illustration-heavy source material into an interactive digital experience with quizzes, drag-and-drop activities, hotspot clicks, and sequencing games — built to a standard credible enough to be featured on a government meteorological agency's website.",
    solution: "Built a full-stack learning platform from scratch under Save the Children, with a React + TypeScript frontend using Framer Motion (and other animation libraries) to bring the story characters and scenes to life, and a Node.js/Express backend with Prisma ORM on PostgreSQL to handle structured content delivery, module/session sequencing, and quiz-result data. Converted the source curriculum (36 sub-topics grouped into 9 core modules — weather & climate, water systems, ecosystems, earth structure, water/weather disasters, geo/fire disasters, risk mapping, climate change, preparedness & post-disaster response) into interactive lessons, implementing multiple gamified question types (hotspot click, true/false, fill-in-the-blank, drag-and-drop matching, sequence arrangement, and multiple choice) matching the original instructional design. Shipped a live, fully functional gamified learning platform (meteorologyclub.com) that delivers the entire 3-month, 15-session disaster-preparedness curriculum through interactive stories and mini-games. The project was adopted by the Bangladesh Meteorological Department (BMD) and is now linked/featured on the official BMD website as a recognized disaster-education resource, with a type-safe React frontend and a scalable Express/Prisma/PostgreSQL backend supporting ongoing curriculum expansion.",
    features: [
      "Commissioned under Save the Children as part of a child-focused disaster-risk-reduction education initiative.",
      "Now featured/linked on the official Bangladesh Meteorological Department (BMD) website as a recognized learning resource.",
      "Converted a 36-topic, 9-module disaster-preparedness curriculum into interactive digital lessons.",
      "Implemented six gamified question formats: hotspot click, true/false, fill-in-the-blank, drag-and-drop matching, sequence arrangement, and multiple choice.",
      "Story-driven lesson design with animated character illustrations for each topic (e.g. weather vs. climate, floods, cyclones, storm surge, earthquakes, landslides).",
      "Type-safe full-stack architecture using TypeScript across the React frontend.",
      "Prisma + PostgreSQL schema for structured storage of modules, sessions, topics, and quiz content.",
      "Express REST API layer connecting the frontend to curriculum and assessment data.",
      "Dockerized app with a CI/CD pipeline on a VPS, with a significant page-speed improvement."
    ]
  },
  {
    slug: "omli-trading",
    client: "OMLI Trading",
    image: "https://res.cloudinary.com/dwduymu1l/image/upload/v1796220768/omli-trading.webp",
    title: "OMLI Trading — Global Minerals Trading Website",
    category: "WordPress",
    summary: "A corporate B2B website built for a U.S.-based international minerals trading company, designed to establish credibility, showcase global scale, and communicate their rock salt, rock phosphate, and sulfur trade operations to industrial buyers.",
    role: "Web Developer at Exprovia",
    stack: [
      "WordPress",
      "Elementor",
      "Elementor Pro",
      "Hello Elementor"
    ],
    liveUrl: "https://omlitrading.com/",
    featured: true,
    overview: "A corporate B2B website built for a U.S.-based international minerals trading company, designed to establish credibility, showcase global scale, and communicate their rock salt, rock phosphate, and sulfur trade operations to industrial buyers.",
    challenge: "The client, an international commodity trading company, needed a website that immediately communicated scale and trust to industrial buyers, but lacked a clear value proposition on the homepage, had no company statistics or global operations visibility, weak product presentation, and a thin page structure that made the business feel smaller than it actually was.",
    solution: "Designed and built a full multi-page corporate site (Home, About Us, Products, Operations, Logistics, Growth Strategy, Vision & Mission, Contact Us) on WordPress with Elementor Pro. Added a strong hero headline with a clear one-line company positioning, key trust-building statistics (600,000+ MT exported annually, 15+ years in trade, 4 major markets, founding year), a dedicated products section for Rock Salt, Rock Phosphate, and Sulfur with industrial applications, an interactive global supply network map connecting Egypt operations to U.S./Canada/Brazil/India markets, a logistics & supply chain section, and a sustainability section — all refined across multiple revision rounds based on direct client feedback on copy accuracy, imagery, and layout. Delivered a professional, scale-communicating corporate website that positions the client as a credible global minerals supplier, with accurate company data, leadership profiles, a functioning contact/quote request flow, and a fully responsive layout across devices.",
    features: [
      "Homepage rebuilt around a clear one-sentence value proposition and strong CTAs (Request a Supply Quote, Download Company Profile).",
      "Key company statistics section (600,000+ MT exported, 15+ years, 4 major markets, founded 2008) for instant credibility.",
      "Dedicated product pages for Rock Salt, Rock Phosphate, and Sulfur with industrial use-case breakdowns.",
      "Global supply network map visualizing Egypt-to-USA/Canada/Brazil/India trade routes.",
      "Expanded site structure (About, Products, Operations, Logistics, Growth Strategy, Vision & Mission, Contact) to reflect true company scale.",
      "Multiple client revision rounds addressing copy accuracy, product imagery, leadership bios, and layout refinement.",
      "Company profile download alongside supply quote requests."
    ]
  },
  {
    slug: "amilli-financial",
    client: "Amilli Financial",
    image: "https://res.cloudinary.com/dwduymu1l/image/upload/v1796220749/amilli-financial.webp",
    title: "Amilli Financial — Insurance Agency Website",
    category: "WordPress",
    summary: "An 8-page independent insurance agency website built from a client-provided reference site, covering health, life, and annuity products, with lead forms integrated directly into GoHighLevel and Google Reviews for social proof.",
    role: "Web Developer at Exprovia",
    stack: [
      "WordPress",
      "Elementor",
      "GoHighLevel"
    ],
    liveUrl: "https://amillifinancial.com/",
    featured: true,
    overview: "An 8-page independent insurance agency website built from a client-provided reference site, covering health, life, and annuity products, with lead forms integrated directly into GoHighLevel and Google Reviews for social proof.",
    challenge: "The client's existing site was hosted on a platform they had no access to, and they needed a fully owned, modern, professional insurance agency website modeled after an industry reference site — with reliable lead capture routed into their GoHighLevel CRM, a dedicated recruiting page for new agents, and trust signals like Google Reviews.",
    solution: "Built a fresh 8-page WordPress site on Elementor (Home, About, Our Carriers, Health Insurance, Life Insurance, Annuities, Join Our Team, Contact), matching and improving on the client's reference design. Carried over the existing brand logo and color palette, embedded quote-request forms integrated with GoHighLevel for automatic lead routing, added a dedicated 'Join Our Team' recruiting page outlining the agent onboarding process, displayed carrier logos and Google Reviews for credibility, and refined layout and spacing across desktop, tablet, and mobile through multiple QC and client revision rounds. Delivered a fully responsive, professional insurance agency website with working CRM-connected lead forms, a clear service breakdown across three insurance products, and a functioning agent-recruitment funnel, replacing a site the client previously couldn't access or control.",
    features: [
      "8-page site structure covering Home, About, Our Carriers, three Service pages, Join Our Team, and Contact.",
      "Lead capture forms integrated directly with GoHighLevel (GHL) CRM for automatic routing.",
      "Dedicated 'Join Our Team' recruiting page with a step-by-step agent onboarding process table.",
      "Google Reviews and client testimonials displayed for trust and credibility.",
      "Carrier logo showcase including Aetna, UnitedHealthcare, Mutual of Omaha, Transamerica, and others.",
      "Multiple QC and revision rounds fixing responsive spacing issues across mobile, tablet, and desktop."
    ]
  },
  {
    slug: "st-patricks-gfc",
    client: "St Patrick's GFC",
    image: "https://res.cloudinary.com/dwduymu1l/image/upload/v1796220772/st-patricks-gfc.webp",
    title: "St Patrick's GFC GAA Club Website with Live Fixtures Integration",
    category: "WordPress",
    summary: "A full multi page WordPress website built from scratch for an Irish GAA (Gaelic football) club, integrating live fixtures/results, online membership, club lotto, merchandise, and sponsorship management into one platform for club officials and the local community.",
    role: "Web Developer at Exprovia",
    stack: [
      "WordPress",
      "Elementor",
      "Elementor Pro",
      "Foireann API",
      "WooCommerce",
      "Stripe",
      "Clubforce"
    ],
    liveUrl: "https://stpatricksgfclordship.ie/",
    featured: true,
    overview: "A full multi page WordPress website built from scratch for an Irish GAA (Gaelic football) club, integrating live fixtures/results, online membership, club lotto, merchandise, and sponsorship management into one platform for club officials and the local community.",
    challenge: "The client, a GAA club committee, needed a website built from a reference design with no existing site, covering fixtures & results, news, club shop, sponsorship, membership, and history. Key challenges included pulling live fixtures/results automatically from the county GAA and LGFA (ladies) websites instead of manual entry, integrating Clubforce for online lotto, Foireann for membership sign-up, Stripe for recurring corporate sponsorship payments, and building an editable structure the club's own admins could manage without developer help going forward.",
    solution: "Built a multi page GAA club site (Home, Fixtures & Results, News, Club Shop, Teams, History, Photo Gallery, Sponsorship, Contact) on WordPress with Elementor, matched to club branding and colors. Implemented a live fixtures and results feed using the official Foireann Open Data API, filtered by age group and gender (Senior/Junior/Minor/Juvenile for men's and ladies football) with correct GAA style scoring format, replacing manual updates. Integrated Clubforce for the weekly club lotto (jackpot and numbers display), Foireann for membership sign-up and player registration, and Stripe payment links for monthly/annual corporate sponsorship subscriptions with a dedicated landing page. Built a sponsorship showcase with auto-scrolling logos linked to sponsor websites, an injury claim section (GAA/LGFA side-by-side with QR codes), a photo gallery page, and a news section the club can update. Iterated through 11+ rounds of revisions covering layout, hover/color states, mobile-specific responsive fixes (fixtures on one line, header sizing), font matching to a reference GAA site, contact page redesign, and ongoing sponsor list updates. Delivered a fully responsive GAA club website with live updating fixtures/results pulled via API, integrated online lotto, membership, and sponsorship payment flows, and an easily manageable content structure for the club completed across 11+ rounds of client and committee revisions from initial build through ongoing refinement.",
    features: [
      "Multi page GAA club site: Home, Fixtures & Results, News, Club Shop, Teams, History, Photo Gallery, Sponsorship, Membership, Contact.",
      "Live fixtures and results via the Foireann Open Data API, filtered by age group and gender, with GAA format scoring corrected to match official display conventions.",
      "Clubforce integration for the weekly club lotto (jackpot amount and last week's numbers).",
      "Foireann integration for membership registration and sign in.",
      "Stripe payment links for monthly and annual corporate sponsorship subscriptions, with a dedicated landing page.",
      "Sponsorship showcase with auto scrolling sponsor logos, each linked to the sponsor's own website.",
      "Injury claim section with side by side GAA and LGFA claim processes and QR codes.",
      "Photo gallery page structured like the news section, linking to event photo slideshows.",
      "Mobile specific fixes: single line fixture/result cards, header sizing, font matching to a reference club site.",
      "Social media integration (Facebook, Instagram, X) and club contact details."
    ]
  },
  {
    slug: "calm-aba-therapy",
    client: "CALM ABA Therapy",
    image: "https://res.cloudinary.com/dwduymu1l/image/upload/v1796220752/calm-aba-therapy.webp",
    title: "CALM ABA Therapy — Healthcare Website Redesign",
    category: "WordPress",
    summary: "A full homepage redesign and layout modernization for a Maryland-based ABA (Applied Behavior Analysis) therapy center, built to feel modern, trustworthy, and healthcare-grade while keeping the existing content intact.",
    role: "Web Developer at Exprovia",
    stack: [
      "WordPress",
      "Elementor",
      "Elementor Pro",
      "Google Forms"
    ],
    liveUrl: "https://calmllc.org/",
    featured: false,
    overview: "A full homepage redesign and layout modernization for a Maryland-based ABA (Applied Behavior Analysis) therapy center, built to feel modern, trustworthy, and healthcare-grade while keeping the existing content intact.",
    challenge: "The client's existing WordPress site had an outdated, cluttered layout that didn't reflect a professional healthcare brand, lacked clear conversion paths for parents seeking therapy, and had no structured services or local SEO presence for ABA therapy searches in Maryland.",
    solution: "Redesigned the entire homepage and core page structure (Home, Services, About, Career, Contact) using Elementor Pro on the Hello Elementor theme, modeled after a healthcare-grade reference design. Rebuilt the layout with improved spacing, typography, and imagery, added clear CTA sections (Schedule Consultation / Begin Your Journey), an insurance-aware services breakdown across five distinct service pages (In-Home ABA, Center-Based ABA, Behavior & Education Consultation, School Consultations, Respite Care, Transition & Life Skills), an intake form integrated with Google Forms, and on-page SEO (meta titles, descriptions, heading structure) targeting local ABA therapy searches. Delivered a fully responsive, professionally designed healthcare website with a clear service catalog, working lead-capture intake flow, and locally-optimized SEO structure, passing multi-round QC covering responsiveness, functional testing, and SEO best practices before client handover.",
    features: [
      "Full homepage and site-wide layout redesign following a modern, healthcare-grade reference style.",
      "Clear CTA sections (Schedule Consultation / Begin Your Journey) placed across key pages.",
      "Six-service breakdown structure with individual dedicated service pages.",
      "Google Forms-based intake inquiry integration for lead capture.",
      "Local SEO optimization — meta titles, descriptions, and heading structure for Maryland-based ABA therapy search.",
      "Fully responsive design refined across desktop, tablet, and mobile through multiple QC rounds."
    ]
  },
  {
    slug: "nature-sunnah",
    client: "Nature Sunnah",
    image: "https://res.cloudinary.com/dwduymu1l/image/upload/v1796220767/nature-sunnah.webp",
    title: "Nature Sunnah — Holistic Wellness & Adventure Booking Platform",
    category: "WordPress",
    summary: "A complete redesign of a Dutch holistic wellness e-commerce site, combining a WooCommerce webshop for raw honey, black seed oil, and natural supplements with a dynamic adventure-booking system for ice bath workshops, Morocco horse-riding trips, and Ardennes camping experiences.",
    role: "Web Developer at Exprovia",
    stack: [
      "WordPress",
      "Elementor",
      "WooCommerce",
      "Kit.com"
    ],
    liveUrl: "https://naturesunnah.nl/",
    featured: false,
    overview: "A complete redesign of a Dutch holistic wellness e-commerce site, combining a WooCommerce webshop for raw honey, black seed oil, and natural supplements with a dynamic adventure-booking system for ice bath workshops, Morocco horse-riding trips, and Ardennes camping experiences.",
    challenge: "The client's existing site was slow, converting poorly, and structurally confusing — the product grid only displayed two products, the mobile homepage buttons didn't work, and there was no system for managing adventure trips with or without confirmed dates. The client also wanted their WhatsApp-only support replaced with an AI chatbot and needed a dedicated, on-site charity donation page instead of redirecting elsewhere.",
    solution: "Restructured the entire navigation into five focused menus (Adventure, Webshop, Honey, About Us, Contact) and rebuilt the homepage around a 7-category adventure grid. Built dynamic pricing and date fields for each trip, and integrated Kit.com so trips without a confirmed date automatically show a 'Join Waitlist' form instead of 'Book Now.' Fixed the WooCommerce product grid bug limiting visible products, added 9 new webshop categories, and implemented an order-bump feature at checkout (e.g., suggesting a wooden honey spoon with honey purchases). Created a dedicated TIPS-model (Tempt, Influence, Persuade, Sell) sales page for the ice bath workshop with direct checkout, replaced the WhatsApp button with an AI chatbot, and resolved mobile responsiveness and site-speed issues so core ordering worked reliably on phones on day one. Delivered a fully responsive, high-converting wellness and adventure platform where customers can browse and purchase natural products or book adventure experiences seamlessly, with an automated waitlist-to-booking flow, a working multi-product shop grid, and restored critical mobile ordering functionality within the client's first-day deadline.",
    features: [
      "Menu restructured from category-heavy navigation to 5 focused sections: Adventure, Webshop, Honey, About Us, Contact.",
      "7-category adventure grid on homepage (ice bath, Morocco horse riding, Ardennes camping, Thailand trip, etc.) with dynamic price/date fields.",
      "Kit.com-powered waitlist/registration logic: undated trips show 'Join Waitlist' instead of 'Book Now.'",
      "Dedicated TIPS-model sales page for ice bath workshops with direct checkout.",
      "9 new webshop categories added; fixed a bug limiting the product grid to only 2 visible products.",
      "Order Bump feature at checkout (e.g., wooden honey spoon suggested with honey purchases).",
      "WhatsApp button replaced with an AI chatbot; on-site charity/donation page added.",
      "Mobile homepage button fixes and site-speed optimization to restore core ordering on phones.",
      "Entire site content and UX built exclusively in Dutch per client requirement."
    ]
  },
  {
    slug: "storage-shelter-solutions",
    client: "Storage Shelter Solutions",
    image: "https://res.cloudinary.com/dwduymu1l/image/upload/v1796220773/storage-shelter-solutions.webp",
    title: "Storage Shelter Solutions — Industrial Storage Website Rebuild",
    category: "WordPress",
    summary: "A phased WordPress rebuild for a UK-based industrial storage shelter company, recreating their existing site with a purchased premium theme (Industrie) matched to a client-approved demo, expanding from four core pages into a full multi-category product and project showcase.",
    role: "Web Developer at Exprovia",
    stack: [
      "WordPress",
      "Elementor",
      "Industrie Theme"
    ],
    liveUrl: "https://storagesheltersolutions.com/",
    featured: false,
    overview: "A phased WordPress rebuild for a UK-based industrial storage shelter company, recreating their existing site with a purchased premium theme (Industrie) matched to a client-approved demo, expanding from four core pages into a full multi-category product and project showcase.",
    challenge: "The client had already purchased the Industrie theme from ThemeForest and wanted their existing site — covering tents, carports, container canopies, and steel buildings — rebuilt on it to match a specific reference demo, without losing their existing branding, content, or SEO structure. They preferred a phased rollout, starting with 4 priority pages before expanding to the rest of the site, and needed a safe staging-to-production workflow so their team could review changes before going live.",
    solution: "Delivered Phase 1 with 4 core pages (Home, About Us, Container Canopies, Contact Us) built on the Industrie theme and matched to the client's chosen demo reference. Iterated through multiple rounds of client feedback — simplifying the homepage back toward the original video-hero layout, removing unwanted hover effects, adjusting the About Us typography hierarchy, and swapping header/product photos to match each shelter type. Restructured the navigation into a mega-menu with nested Temporary Buildings (Container Canopies, Storage Tents, Carports, Livestock Shelters) and Steel Buildings (Insulated, Non-Insulated, Round Storage) categories, plus Projects, Industries, and Portfolio sections. Set up a staging environment so the client could review and approve changes before pushing to production, and expanded the build well beyond the original 4 pages into a full product catalog, project case studies, and blog. Delivered a fully rebuilt, phased WordPress site that preserved the client's existing content and SEO value while modernizing the design on their purchased theme, with a nested mega-menu for easy product navigation, a working staging-to-production workflow, and a growing library of project case studies and blog content the client can manage independently.",
    features: [
      "Phase 1 delivery of 4 priority pages (Home, About Us, Container Canopies, Contact Us) matched to a client-provided theme demo.",
      "Multi-round revision cycles covering homepage simplification, hover-effect removal, and About Us typography adjustments.",
      "Mega-menu navigation with nested Temporary Buildings and Steel Buildings product categories.",
      "Staging environment set up for client review before production deployment.",
      "Header and product photos matched individually to each shelter type per client request.",
      "Expanded scope beyond initial 4 pages into a full product catalog, Projects/Portfolio section, Industries page, and blog.",
      "Content and SEO structure carried over from the client's original site to preserve existing rankings."
    ]
  },
  {
    slug: "kimoto-nyc",
    client: "Kimoto NYC",
    image: "https://res.cloudinary.com/dwduymu1l/image/upload/v1796220759/kimoto-nyc.webp",
    title: "Kimoto NYC — Southeast Asian Rooftop Restaurant Website",
    category: "WordPress",
    summary: "A full website redesign for Kimoto, a Southeast Asian-inspired rooftop restaurant and bar in Brooklyn, built from a Figma design and reference-site animations, including a custom off-canvas menu, animated hero and reserve interactions, and a branded 'Coming Soon' email-capture landing page for the pre-launch phase.",
    role: "Web Developer at Exprovia",
    stack: [
      "WordPress",
      "Elementor"
    ],
    liveUrl: "https://kimotonyc.com/",
    featured: false,
    overview: "A full website redesign for Kimoto, a Southeast Asian-inspired rooftop restaurant and bar in Brooklyn, built from a Figma design and reference-site animations, including a custom off-canvas menu, animated hero and reserve interactions, and a branded 'Coming Soon' email-capture landing page for the pre-launch phase.",
    challenge: "The client needed their existing Figma design translated into a fully functioning WordPress/Elementor site with a distinct Southeast Asian visual identity, custom typography (Montserrat/Lato, later Cridea headings), and specific interaction patterns copied from a reference restaurant site (Monkey Bar) — including hero animations, an off-canvas mobile menu, a zoom-in menu page, and an animated reserve button. The project went through several rounds of design pivots (multiple Lovable design links, evolving mood boards and font choices) and revision rounds based on detailed client documents, screenshots, and voice/video notes, while the site also needed a temporary 'Coming Soon' page live for early email signups during the rebuild.",
    solution: "Converted the Figma design (Kimoto-Website-Design) into a responsive WordPress site built on Elementor, matching brand fonts and a brown/woody color palette pulled directly from client photography. Rebuilt the header into an off-canvas hamburger menu, added a centered-logo hero animation that shifts to the header on scroll, replicated a zoom-in menu-page animation and an animated 'Reserve a Table' button from the Monkey Bar reference site, removed a repeated CTA/newsletter block across pages, redesigned the footer layout after removing a redundant menu column, and built a standalone About page following the reference site's layout and color theme. Delivered and iterated a separate 'Coming Soon' landing page (with Kimoto branding, a full-image cover carousel from client-supplied restaurant photos, and an email subscribe form) to run live on kimotonyc.com ahead of the full site launch, fixing caching issues and responsive section-height problems flagged in later revision rounds. Launched a live 'Coming Soon' page on kimotonyc.com capturing early email signups for the Fall 2026 opening, while the full Southeast Asian-themed restaurant site — with custom animations, a rebuilt off-canvas menu, matching typography, and a client-reference-matched About page — moved through multiple QC and revision cycles toward final delivery.",
    features: [
      "Figma design (Kimoto Website Design) translated into a responsive multi-page WordPress/Elementor build.",
      "Off-canvas hamburger navigation replacing the standard header menu, modeled on a reference restaurant site.",
      "Hero section animation: centered logo that animates to the header's corner on scroll.",
      "Zoom-in animation on the menu page and animated 'Reserve a Table' CTA, matched to client reference site.",
      "Custom About page built to match reference-site layout and color theme.",
      "Footer redesigned after removing a duplicate menu column, cleaned up for visual balance.",
      "Standalone 'Coming Soon' page with full-image cover carousel and email subscribe form for early access.",
      "Multiple design pivots (Figma → Lovable prototypes) and revision rounds driven by detailed client documents, screenshots, and video notes.",
      "Cache and responsive-height bug fixes across laptop, tablet, and mobile breakpoints."
    ]
  },
  {
    slug: "africa-rising-conference",
    client: "Kingdom Business Leadership Global",
    image: "https://res.cloudinary.com/dwduymu1l/image/upload/v1796220743/africa-rising-conference.webp",
    title: "Africa Rising Conference — Event Landing Page & Website",
    category: "WordPress",
    summary: "A multi-tab conference website built for Kingdom Business Leadership Global, centered around 'Africa Rising — Igniting Innovation in the Marketplace,' a flagship leadership event in Kenya, with paid registration, sponsor/donate flows, speaker profiles, and book promotion.",
    role: "Web Developer at Exprovia",
    stack: [
      "WordPress",
      "Elementor",
      "Elementor Pro"
    ],
    liveUrl: "https://transforminnovateafrica.ai/",
    featured: false,
    overview: "A multi-tab conference website built for Kingdom Business Leadership Global, centered around 'Africa Rising — Igniting Innovation in the Marketplace,' a flagship leadership event in Kenya, with paid registration, sponsor/donate flows, speaker profiles, and book promotion.",
    challenge: "The client needed a single site with multiple tabs that could handle paid event registration and book promotion, modeled after an existing reference conference site. Midway through the build, the scope expanded: a dedicated landing page was needed for a new December event (Africa Rising) — including its own overview, schedule, speaker roster, and registration — to be added as a new tab on the existing site rather than built as a separate property.",
    solution: "Built the site on WordPress with Elementor, structuring it around Home, About, Speakers, Schedule, Events, Hotels, and Contact tabs, then added Africa Rising as its own dedicated section with hero banner, event dates, Core Objectives, Vision, Collaboration & Opportunity, Actionable Plan (Symposiums and Executive Roundtables), Strategic Impact, and a Partner With Us call-to-action. Integrated a speaker/leader grid with individual profile popups pulling in bios and LinkedIn links for each partner (Bruno Roche, Neal Arnold, Diane Arnold, Marshall Belcher, Dr. Tim Kiruhi, Dr. Brook Bello, Dr. Leah Miracho, Demontae Edmonds, Stacey Campbell, and others), added header-level Sponsor, Donate, and Register Now actions, and wired up external registration (Eventbrite, Piksel) and sponsorship links. Went through several structured revision rounds based on client feedback: swapping the theme color from green to blue, fixing header hierarchy and button/border styling, replacing dummy content with final copy, removing outdated speakers/photos, correcting the conference name to 'AI & Business Development Conference,' and repositioning the event host and donate/books buttons in the header. Delivered a fully responsive, multi-tab conference website live at transforminnovateafrica.ai, with a dedicated Africa Rising event section, working paid-registration and donation pathways, a complete speaker/partner directory with clickable profiles and social links, and sponsor logos — passing multiple QC rounds (QC1–QC3) against a formal scorecard covering requirement match, responsiveness, SEO, and working links before client handover.",
    features: [
      "Multi-tab site (Home, About, Speakers, Schedule, Events, Hotels, Contact) with header-level Sponsor, Donate, and Register Now actions.",
      "Dedicated Africa Rising event landing section added mid-project as a new tab, covering overview, vision, actionable plan, and partner CTA.",
      "Speaker/leader directory with clickable profile popups and verified LinkedIn links for each founder and partner.",
      "Paid registration and donation flows connected to Eventbrite and Piksel.",
      "Multiple structured client revision rounds — theme color change, header/button styling fixes, content corrections, speaker removals/updates, and conference renaming.",
      "Passed multi-round internal QC (QC1–QC3) against a formal requirement/responsiveness/SEO scorecard before handover."
    ]
  },
  {
    slug: "igb-entertainment",
    client: "I.G.B. Entertainment",
    image: "https://res.cloudinary.com/dwduymu1l/image/upload/v1796220758/igb-entertainment.webp",
    title: "I.G.B. Entertainment — Wedding DJ Website SEO & Performance Optimization",
    category: "WordPress",
    summary: "An ongoing SEO, performance, and accessibility overhaul for a Northern Virginia-based wedding DJ company's existing WordPress/Elementor site, focused on fixing technical debt, restructuring heading hierarchy, and building out local SEO foundations across multiple client revision cycles.",
    role: "Web Developer at Exprovia",
    stack: [
      "WordPress",
      "Elementor",
      "Elementor Pro",
      "WP Rocket"
    ],
    liveUrl: "https://igbentertainment.com/",
    featured: false,
    overview: "An ongoing SEO, performance, and accessibility overhaul for a Northern Virginia-based wedding DJ company's existing WordPress/Elementor site, focused on fixing technical debt, restructuring heading hierarchy, and building out local SEO foundations across multiple client revision cycles.",
    challenge: "The client's live WordPress site had broken internal links and 404 errors flagged by Semrush, duplicate navigation markup hurting crawl efficiency, incorrect heading hierarchy (headings used as styled text boxes instead of proper H1–H3 tags), missing image alt text/titles/captions, no structured data (schema) for local business or FAQs, no dedicated location/service pages, form spam and email deliverability issues, Google Site Health critical warnings (plugin auto-updates, background updates), and social share previews not pulling an image when the link was shared.",
    solution: "Ran a full on-page and technical SEO audit and resolved it in phases: corrected heading hierarchy (single H1, structured H2/H3 across services and FAQ sections), rewrote meta titles/descriptions, added image alt text and captions, fixed sitemap and robots.txt configuration, resolved 404s and broken internal links, removed the duplicate header/navigation code, configured SMTP with the client's Google Workspace to stop spam and fix form email delivery, set up an Open Graph share image so social links preview correctly, addressed Google PageSpeed accessibility issues (frame titles, discernible link names, sequential heading order), resolved WordPress Site Health critical issues, and restructured service offerings into dedicated pages (Bilingual DJ, Wedding DJ Package, Special Events/Budget-Friendly DJ) with FAQ accordions and a service-area map section — all delivered through several rounds of client-driven revisions and QC. Delivered a cleaner, better-indexed WordPress site with corrected heading structure, a spam-free and reliably delivering contact form, fixed 404s/broken links, working social share previews, a 90+ Google PageSpeed accessibility score, resolved Site Health critical issues, and a structured local SEO foundation (schema-ready service pages, optimized metadata, service-area targeting for Northern Virginia, DC, and Maryland) — maintained through ongoing client revision rounds and ready to scale with future blog and location-page content.",
    features: [
      "On-page SEO: meta titles/descriptions, image alt text, corrected H1–H3 heading hierarchy.",
      "Technical SEO: sitemap & robots.txt correction, 404/broken-link fixes, duplicate navigation menu removal.",
      "Structured data: Local Business and FAQ schema markup for rich search results.",
      "Accessibility fixes: frame titles, discernible link names, sequential heading order (PageSpeed 90+).",
      "Spam & security: SMTP setup via Google Workspace, form email delivery fix, WordPress Site Health cleanup.",
      "Social sharing: configured Open Graph image so links preview correctly on Facebook/social platforms.",
      "Delivered through multiple structured client revision rounds and internal QC passes."
    ]
  },
  {
    slug: "swiftride",
    client: "SwiftRide",
    image: "https://res.cloudinary.com/dwduymu1l/image/upload/v1796220774/swiftride.webp",
    title: "SwiftRide — Executive Chauffeur & Airport Transfer Website",
    category: "WordPress",
    summary: "A 5-page WordPress website for a Woking, Surrey-based executive chauffeur and airport transfer business, built with dedicated service, coverage-area and contact pages, an instant quote/booking system, and a floating WhatsApp button.",
    role: "Web Developer at Exprovia",
    stack: [
      "WordPress",
      "Elementor"
    ],
    liveUrl: "https://swift-ride.co.uk/",
    featured: false,
    overview: "A 5-page WordPress website for a Woking, Surrey-based executive chauffeur and airport transfer business, built with dedicated service, coverage-area and contact pages, an instant quote/booking system, and a floating WhatsApp button.",
    challenge: "The client, a new chauffeuring and airport transport business, needed a clean, bold, mobile-friendly website from scratch — with no existing web presence — that could clearly present three vehicle types (Saloon, Estate, MPV), let visitors get an instant quote, book directly via WhatsApp, and rank on Google for airport transfer and executive chauffeur searches across Woking and Surrey.",
    solution: "Built a 5-page WordPress site (Home, Airport Transfers, Executive Chauffeur Service, Areas We Cover, Contact Us) using Elementor on a dark blue and silver theme inspired by the client's reference sites. The Home page features a hero quote widget, a three-vehicle fleet section (Saloon, Estate, MPV) with capacity details, a trust-badge grid and a full booking form with date/time pickers and an optional return-journey toggle. Dedicated landing pages were added for Airport Transfers (with per-airport routes and FAQs) and the Executive Chauffeur Service (with a Woking-focused service breakdown and FAQs), plus an Areas We Cover page listing served towns and airports, and a Contact Us page. A floating WhatsApp chat button connected to the client's business number was added site-wide. Coverage areas and form fields were refined through multiple rounds of client revisions. Delivered a fully responsive, 5-page executive chauffeur website with keyword-targeted service pages, a working instant-quote and booking-request flow, floating WhatsApp lead capture, SMTP-based email delivery of bookings, and a locally-optimized SEO structure targeting Woking, Surrey and major UK airports — refined across three rounds of client revisions before final handover.",
    features: [
      "5-page site structure: Home, Airport Transfers, Executive Chauffeur Service Woking, Areas We Cover, Contact Us.",
      "Three-vehicle booking flow — Saloon, Estate, MPV — with capacity details and per-vehicle 'Book Now' CTAs.",
      "Dedicated Airport Transfers page with per-airport route cards (Heathrow, Gatwick, Luton, Stansted, London City) and FAQ section.",
      "Dedicated Executive Chauffeur Service page targeting Woking with a full service breakdown and FAQ section.",
      "Floating WhatsApp button for instant chat-based bookings, connected to the client's business number.",
      "Multi-field booking form with date/time selection and an optional 'Add Return Journey' toggle.",
      "On-screen confirmation popup after booking submission, plus SMTP email delivery to the client.",
      "Editable, client-refined 'Areas We Cover' page spanning Woking, Surrey towns and major UK airports.",
      "On-page SEO (meta titles, descriptions, keyword-targeted copy) across service pages for local search rankings."
    ]
  },
  {
    slug: "blink-ess",
    client: "Blink ESS",
    image: "https://res.cloudinary.com/dwduymu1l/image/upload/v1796220751/blink-ess.webp",
    title: "Blink ESS — Energy Storage Company Website Redesign",
    category: "Webflow",
    summary: "A full structural and content redesign for a Canadian commercial & industrial Battery Energy Storage Systems (BESS) company, transforming a basic corporate site into a multi-page platform with a dedicated media/press hub, an interactive lease-finance calculator, and a certified contractor directory.",
    role: "Web Developer at Exprovia",
    stack: [
      "Webflow"
    ],
    liveUrl: "https://www.blinkess.com/old-home-3",
    featured: false,
    overview: "A full structural and content redesign for a Canadian commercial & industrial Battery Energy Storage Systems (BESS) company, transforming a basic corporate site into a multi-page platform with a dedicated media/press hub, an interactive lease-finance calculator, and a certified contractor directory.",
    challenge: "The client's existing Webflow site had a shallow structure with no dedicated space for press/media content, no way to showcase their certified installer network, a thin partner section, and content that didn't clearly communicate their turnkey financing model. The site also needed to be fully responsive and required updated brand/company copy across pages.",
    solution: "Rebuilt the site architecture on Webflow with new dedicated pages — Media Room (press releases, image library, company milestones, downloadable media kit), Contractor Directory (searchable installer network with a Silver/Gold/Platinum certification tier system), and an expanded Partners page — alongside a redesigned homepage featuring a custom-built Lease/Finance/Cash payment calculator widget. Integrated the client-provided About copy, updated contact details, and added the three global office locations (Mississauga HQ, Las Vegas USA office, Shenzhen R&D hub) to the Company page. Restructured content across all pages for clearer readability and rebuilt navigation and layouts for full mobile responsiveness, using placeholder media blocks in sections awaiting final client assets. Delivered a fully responsive, multi-page corporate website with three new major sections (Media, Contractor Directory, expanded Partners), an interactive finance calculator for lease/finance/cash options, and a clearer information architecture — giving the client a scalable platform to publish press content, showcase their 122+ installer network, and support lead generation for their B2B storage business.",
    features: [
      "New dedicated Media Room page: press releases, image library, company milestones timeline, and downloadable media/press kit.",
      "New Contractor Directory page with Silver/Gold/Platinum certified-installer tier system and application flow.",
      "Expanded Partners page showcasing the global partner/EPC network.",
      "Custom interactive Lease / Finance / Cash payment calculator on the homepage.",
      "Sitewide content and copy updates (About section, phone number, global office locations: Mississauga, Las Vegas, Shenzhen).",
      "Full responsive rebuild across desktop, tablet, and mobile with placeholder media blocks for pending client assets."
    ]
  },
  {
    slug: "liva-stays",
    client: "LIVA Stays",
    image: "https://res.cloudinary.com/dwduymu1l/image/upload/v1796220760/liva-stays.webp",
    title: "LIVA Stays — Short-Term Rental Booking Platform with Guesty Integration",
    category: "WordPress",
    summary: "A conversion-focused, mobile-first WordPress + Elementor website for LIVA Stays, a German serviced-apartment and short-term rental brand, built around a clear booking funnel and a live Guesty PMS integration for real-time availability and direct bookings.",
    role: "Web Developer at Exprovia",
    stack: [
      "WordPress",
      "Elementor",
      "Elementor Pro",
      "Guesty API"
    ],
    liveUrl: "https://mustafa.pronizam.com/",
    featured: false,
    overview: "A conversion-focused, mobile-first WordPress + Elementor website for LIVA Stays, a German serviced-apartment and short-term rental brand, built around a clear booking funnel and a live Guesty PMS integration for real-time availability and direct bookings.",
    challenge: "The client, operating serviced apartments across five German cities, needed a modern direct-booking website to replace reliance on third-party portals. The site had to follow a strict Homepage → Listing → Detail → Booking funnel, embed the Guesty Booking Engine for live calendar/availability, present an interactive map of their actual locations, and feel like a professional, trustworthy hybrid hotel/apartment brand rather than a generic holiday-rental template — all while matching a specific external reference design.",
    solution: "Built the full site in WordPress with Elementor from an existing client wireframe, embedding the Guesty Search Bar Widget and Guesty Booking Engine (via Guesty's Open API using OAuth client credentials) so guests can search availability and book directly. Developed an interactive Germany map that filters and auto-scrolls to location-specific listings (Hamburg, Henstedt-Ulzburg, Schwerin, Norderstedt, Bremerhaven) pulled dynamically from Guesty, plus a dedicated long-term rental section, a bottom-sticky mobile booking bar, a tabbed Booking.com/Airbnb reviews widget, an FAQ section, and a full rebrand from the client's placeholder domain to the LIVA Stays identity. Iterated through nine rounds of client revisions covering layout density, mobile image grids, review consolidation, and UI polish based on ongoing feedback. Delivered a fully responsive, SEO-structured booking website with a working end-to-end direct-booking flow through Guesty, live multi-city listings, and a trust-building reviews and FAQ layer — taking the project from wireframe through multiple QC rounds and nine client revision cycles to a production site actively used for direct bookings.",
    features: [
      "Live Guesty Booking Engine embed (calendar, availability, direct booking flow) via Guesty's Open API with OAuth client credentials.",
      "Interactive Germany map with click-to-filter, auto-scroll-to-listings behavior for five real operating locations.",
      "Bottom-sticky mobile booking bar with shadowed, premium-styled UI matching the client's brand refresh.",
      "Dedicated long-term rental (Langzeitmiete) listings section separate from the short-stay booking funnel.",
      "Tabbed guest reviews section pulling in both Booking.com and Airbnb ratings for trust-building.",
      "FAQ section covering check-in, payment, invoicing, parking, cancellation, and corporate bookings.",
      "Full rebrand (naming, logo, color system) from the client's original placeholder brand to LIVA Stays.",
      "Nine rounds of iterative client revisions on layout density, mobile responsiveness, and conversion-focused copy."
    ]
  },
  {
    slug: "fresh-start-awareness",
    client: "Fresh Start Awareness",
    image: "https://res.cloudinary.com/dwduymu1l/image/upload/v1796220757/fresh-start-awareness.webp",
    title: "Fresh Start Awareness — Nonprofit HTML to WordPress Conversion",
    category: "WordPress",
    summary: "Converted a static HTML site for a student-led (HOSA/West Boca Raton High School) hygiene-awareness nonprofit into a fully editable WordPress site, connecting live donation and contact channels and structuring content into distinct, client-manageable pages.",
    role: "Web Developer at Exprovia",
    stack: [
      "WordPress",
      "Elementor",
      "GoFundMe"
    ],
    liveUrl: "https://freshstartboca.org/",
    featured: false,
    overview: "Converted a static HTML site for a student-led (HOSA/West Boca Raton High School) hygiene-awareness nonprofit into a fully editable WordPress site, connecting live donation and contact channels and structuring content into distinct, client-manageable pages.",
    challenge: "The client had a static HTML prototype hosted on Vercel with no CMS, meaning no way to edit content, swap images, or manage sections without a developer. The site also lacked a working donation flow, a way for partners to reach out, and any real page structure — everything lived on one page with placeholder content and no clear information architecture.",
    solution: "Rebuilt the static HTML site as a fully editable WordPress site on Hostinger, replacing the display fonts with more readable classic typography, and restructuring content into dedicated pages: Home, About, Our Work (Activities), Global Impact, Team, Updates (blog), and Contact. Connected the donation call-to-actions site-wide to the client's live GoFundMe campaign, and built a Contact page with a working inquiry form routed to the client's email along with a direct partners & collaborations mailto link. Replaced placeholder imagery with the client-supplied images from their shared drive, kept the original waterdrop logo mark, and added an Instagram link in the footer. Through a follow-up revision round, added an extra \"coming soon\" activity card to both the Home and Our Work activity grids, an additional highlight box on the Updates page, and swapped image positions under \"Our Work\" per client feedback. Delivered a live, fully client-editable WordPress site at freshstartboca.org with working donation and contact flows, structured multi-page navigation, impact stats (lives impacted, funds raised, campaigns run), and a activities/campaign feed — replacing a static single-page prototype with a maintainable site the student team can update on their own.",
    features: [
      "Converted a static HTML/Vercel prototype into a fully editable multi-page WordPress site.",
      "Replaced display fonts with readable classic typography across the site.",
      "Connected all donation CTAs to the client's live GoFundMe campaign.",
      "Built a Contact Us page with a working inquiry form plus a direct partners/collaboration email link.",
      "Swapped in client-supplied imagery from their shared drive in place of placeholder assets, preserving the original waterdrop logo mark.",
      "Added Instagram link, an extra 'more activities coming soon' card on Home and Our Work, and an additional highlight box on the Updates page in a follow-up revision round."
    ]
  },
  {
    slug: "ontario-live-scan",
    client: "Ontario Live Scan",
    image: "https://res.cloudinary.com/dwduymu1l/image/upload/v1796220769/ontario-live-scan.webp",
    title: "Ontario Live Scan — Fingerprinting & Background Check Website",
    category: "WordPress",
    summary: "A 5-page WordPress website for a DOJ & FBI certified Live Scan fingerprinting facility in Ontario, California, built with dedicated services, process, about and contact pages targeting local biometric and background-check searches.",
    role: "Web Developer at Exprovia",
    stack: [
      "WordPress",
      "Elementor",
      "Hello Elementor"
    ],
    liveUrl: "https://ontariolivescan.com/",
    featured: false,
    overview: "A 5-page WordPress website for a DOJ & FBI certified Live Scan fingerprinting facility in Ontario, California, built with dedicated services, process, about and contact pages targeting local biometric and background-check searches.",
    challenge: "The client, a DOJ and FBI certified Live Scan fingerprinting facility serving the Inland Empire, needed a professional, trust-building website that could clearly explain their certified services, walk visitors through the fingerprinting process, present transparent pricing, and convert local searches into booked appointments.",
    solution: "Built a 5-page WordPress site (Home, Services, How It Works, About, Contact) using Elementor. The Home page leads with a DOJ & FBI Certified trust badge, a benefits grid (Same-Day Results, Professional Staff, Digital Live Scan, Walk-Ins Welcome, Convenient Location), transparent pricing, and a served-cities section covering Ontario, Rancho Cucamonga, Upland, Eastvale, Fontana, Chino, Pomona and Montclair. A dedicated Services page breaks down the four core offerings — DOJ Live Scan, FBI Channeling & Backgrounds, Ink Card Fingerprinting, and Notary Public Services — each with its own feature list and CTA. The How It Works page walks visitors through a 3-step process (Schedule Visit, Professional Digital Scan, Secure Results Transfer with ATI tracking) to reduce first-visit anxiety. The About page builds credibility with the facility's DOJ/FBI certification, technician expertise and local Ontario presence, and the Contact page provides a booking-oriented contact form, business hours, and an embedded Google Map. Delivered a fully responsive, 5-page biometric services website with clear service breakdowns, an easy-to-follow process explainer, transparent pricing, and a booking-focused contact flow — positioning the facility as a certified, trustworthy local provider for individuals, employers and government agencies across the Inland Empire.",
    features: [
      "5-page site structure: Home, Services, How It Works, About, Contact.",
      "DOJ & FBI certification trust badges and credibility signals placed across Home and About pages.",
      "Dedicated Services page covering DOJ Live Scan, FBI Channeling & Backgrounds, Ink Card Fingerprinting, and Notary Public Services.",
      "3-step 'How It Works' process page explaining scheduling, digital scanning, and secure results transfer with ATI tracking.",
      "Transparent pricing section on the Home page ($36 rolling/processing fee) with clear disclosure on separate government fees.",
      "Served-area section listing Ontario, Rancho Cucamonga, Upland, Eastvale, Fontana, Chino, Pomona and Montclair.",
      "Contact page with inquiry form, phone, email, business hours, and an embedded Google Map for the facility location.",
      "On-page SEO (meta titles, descriptions) targeting local Live Scan and fingerprinting searches in the Inland Empire.",
      "Contact page with business hours, address, map and enquiry form."
    ]
  },
  {
    slug: "clear-progress-aba",
    client: "Clear Progress ABA",
    image: "https://res.cloudinary.com/dwduymu1l/image/upload/v1796220753/clear-progress-aba.webp",
    title: "Clear Progress ABA WordPress Website Build",
    category: "WordPress",
    summary: "A full 8 page WordPress website built from scratch for a New Jersey based ABA (Applied Behavior Analysis) therapy provider, designed to feel trustworthy, healthcare grade, and conversion focused for parents seeking therapy services for their children.",
    role: "Web Developer at Exprovia",
    stack: [
      "WordPress",
      "Elementor",
      "Elementor Pro"
    ],
    liveUrl: "https://clearprogressaba.com/",
    featured: false,
    overview: "A full 8 page WordPress website built from scratch for a New Jersey based ABA (Applied Behavior Analysis) therapy provider, designed to feel trustworthy, healthcare grade, and conversion focused for parents seeking therapy services for their children.",
    challenge: "The client, a BCBA owned ABA therapy practice, needed a brand new website built from a reference design with no existing site to work from. Requirements included a working contact form that delivered to the client's email, a job application form with resume upload for recruiting, HIPAA compliant privacy and policy documentation, insurance provider transparency, and a fully responsive experience across desktop and mobile.",
    solution: "Built an 8 page site (Home, Our Approach, Services, About Us, Insurance, Contact, Jobs, Resources) on WordPress with Elementor, modeled after a reference design and matched to the client's brand colors and logo. Implemented SMTP-based email delivery for the contact form, a multi-question job application form with resume upload for the Careers page, an insurance provider showcase with expandable plan listings, a rewritten FAQ section explaining ABA therapy in client approved language, and HIPAA compliant Privacy Policy, Terms & Conditions, and Notice of Privacy Practices pages built from client supplied legal documents. Iterated through 8 rounds of client revisions covering copy changes, logo/image treatment (removing human faces per client preference), footer and navigation fixes, mobile-specific rendering issues, and social media link corrections. Delivered a fully responsive, HIPAA conscious healthcare website with working lead capture and job application forms, accurate insurance and FAQ content, and a polished BCBA owned brand presencecompleted across 8 rounds of client revisions from initial build through final QC and handover.",
    features: [
      "8 page site built from a reference design: Home, Our Approach, Services, About Us, Insurance, Contact, Jobs, and Resources.",
      "SMTP based contact form with verified email delivery to the client's inbox.",
      "Job application form with screening questions and resume upload for recruiting.",
      "Insurance provider showcase with expandable list of accepted plans and a fallback message for unlisted plans.",
      "Client supplied FAQ, Privacy Policy, Terms & Conditions, and HIPAA Notice of Privacy Practices content integrated as dedicated pages.",
      "Logo and imagery treatment (no human faces, translucent logo fix) per client brand guidelines.",
      "Mobile specific bug fixes for navigation, homepage image caching, and footer/copyright display.",
      "Social media integration (Instagram, LinkedIn, Facebook, TikTok) and corrected office address formatting."
    ]
  },
  {
    slug: "ppfs",
    client: "PPFS",
    image: "https://res.cloudinary.com/dwduymu1l/image/upload/v1796220770/ppfs.webp",
    title: "PPFS — Financial Advisory Website Redesign & Client Portal Integration",
    category: "WordPress",
    summary: "A complete WordPress website redesign and hosting migration for an Irish financial advisory firm, featuring interactive seven-tier Personal and Business planning pages, an embedded client portal, adviser booking links, and consultation forms connected to authenticated email delivery.",
    role: "Web Developer at Exprovia",
    stack: [
      "WordPress",
      "Elementor",
      "Elementor Pro",
      "BIS Client Portal",
      "Calendly",
      "SMTP2GO",
      "Cloudways"
    ],
    liveUrl: "https://ppfs.ie/",
    featured: false,
    overview: "A complete WordPress website redesign and hosting migration for an Irish financial advisory firm, featuring interactive seven-tier Personal and Business planning pages, an embedded client portal, adviser booking links, and consultation forms connected to authenticated email delivery.",
    challenge: "The client needed a fully working replacement for an existing financial services website, using an approved reference design and updated company copy under a tight launch deadline. The main challenge was presenting detailed Personal and Business financial planning content through a clear seven-tier interface that worked on both desktop and mobile. The site also needed client portal access, adviser booking, consultation enquiries, community videos, and updated legal documents. Launch and follow-up work introduced further requirements around hosting migration, SSL, preserving legal URLs used in QR codes, mandatory privacy consent, and resolving form emails that were not reaching the sales mailbox.",
    solution: "Rebuilt the site on WordPress with Elementor and Elementor Pro, following the supplied reference while updating the copy and layouts across Home, Personal, Business, Our Approach, Meet Our Team, Community Support, Client Services, Contact, consultation forms, and legal pages. Created interactive seven-tier planning sections with selectable tiers, previous/next navigation, mobile-centred selectors, contextual information panels, financial warnings, and links to the Family and Corporate Advisory Brief PDFs. Embedded the externally hosted BIS client portal, connected adviser booking buttons to Calendly, and added community videos and links from homepage cards to the corresponding community sections. Required privacy consent before enquiry form submission, retained submissions in the WordPress dashboard, and configured WP Mail SMTP with SMTP2GO to route form notifications to the sales mailbox. Migrated the site to Cloudways, coordinated DNS and SSL setup, retained existing legal URLs used in printed QR codes, and refined mobile PDF display, headshot cropping, card alignment, typography, and a reusable footer banner through repeated client reviews. Delivered a live financial advisory website with clear Personal and Business planning journeys, client portal access, adviser booking links, downloadable advisory documents, and form submissions reaching the sales mailbox. The completed work brought the approved company content into a manageable WordPress structure and addressed repeated desktop, tablet, and mobile feedback, including tier navigation, consent validation, legal document display, layout consistency, and post-migration email delivery.",
    features: [
      "Multi-page WordPress rebuild covering company information, Personal and Business planning, adviser profiles, community support, client services, consultation enquiries, and legal content.",
      "Interactive seven-tier Personal and Business planning sections with tier selectors, previous/next controls, and mobile-centred navigation.",
      "Responsive planning panels with contextual information, financial warnings, and links to Family and Corporate Advisory Brief PDFs.",
      "BIS client portal embedded on the Client Services page through an externally hosted iframe.",
      "Calendly booking links for individual advisers alongside a dedicated contact and meeting page.",
      "Enquiry forms with required Privacy Notice consent and submission records available in the WordPress dashboard.",
      "Authenticated form notification delivery through WP Mail SMTP and SMTP2GO, routed to the client's sales mailbox.",
      "Client-provided legal documents integrated into the site, with mobile PDF display fixes and existing QR-linked legal URLs preserved.",
      "Community support cards with embedded videos, partner links, and navigation from homepage cards to the relevant community sections.",
      "Reusable footer banner and consistent card alignment, headshot cropping, typography, and spacing across desktop, tablet, and mobile.",
      "Cloudways hosting migration with coordinated DNS changes, SSL setup, and follow-up checks on links and form delivery."
    ]
  },
  {
    slug: "dockbridge-logistics",
    client: "Dockbridge Logistics",
    image: "https://res.cloudinary.com/dwduymu1l/image/upload/v1796220756/dockbridge-logistics.webp",
    title: "Dockbridge Logistics — Truck Dispatch Website Redesign & Lead Generation",
    category: "WordPress",
    summary: "A WordPress website redesign for a US truck dispatch company, bringing equipment-specific services, percentage-based pricing, driver testimonials, and carrier enquiry forms into a clear customer journey, with optional SMS consent and dedicated privacy and terms pages.",
    role: "Web Developer at Exprovia",
    stack: [
      "WordPress",
      "Elementor"
    ],
    liveUrl: "https://dockbridgelogistics.com/",
    featured: false,
    overview: "A WordPress website redesign for a US truck dispatch company, bringing equipment-specific services, percentage-based pricing, driver testimonials, and carrier enquiry forms into a clear customer journey, with optional SMS consent and dedicated privacy and terms pages.",
    challenge: "The client needed to modernise an existing logistics website using an approved reference and mockup while clearly presenting the company's dispatch services, equipment coverage, pricing, and contact options. Prospective carriers needed a straightforward way to explore the services and submit an enquiry, supported by company information and client-supplied driver feedback. A later requirement added website changes for the client's SMS registration process: phone-collecting forms needed a separate, optional SMS opt-in choice, and the privacy and terms pages needed matching messaging disclosures and visible links.",
    solution: "Redesigned the site in WordPress with Elementor, following the client's approved mockup, typography, imagery, and requested background colours. Organised the content across the homepage, Dispatch, Prices, About, equipment service sections, Contact Us, Privacy Policy, and Terms & Conditions. Added equipment-specific service descriptions, percentage-based dispatch pricing, driver testimonials, FAQs, and enquiry calls to action throughout the site. Built a dedicated contact form collecting names, email, operating status, mobile number, and a message. Updated the website-side SMS consent flow with a separate opt-in checkbox and links to the privacy and terms pages, alongside the personal-data consent field. Expanded the policy content to explain information collection, usage, SMS data sharing restrictions, message frequency, potential charges, and STOP/HELP instructions, following the client's supplied checklist and feedback. Delivered a branded dispatch services website that gives owner-operators and small fleets clear routes from service and pricing information to a carrier enquiry. The site brings company content, equipment coverage, testimonials, and contact details into a consistent WordPress presentation, with dedicated legal pages and SMS consent information supporting the client's messaging registration requirements.",
    features: [
      "WordPress redesign based on the client's approved reference and mockup, including requested brand colours, typography, and imagery.",
      "Structured Dispatch, Prices, About, equipment service, and Contact Us content with prominent carrier enquiry calls to action.",
      "Equipment-specific dispatch service descriptions and percentage-based pricing tables for comparing service options.",
      "Client-supplied driver testimonials and FAQ sections supporting the service presentation.",
      "Contact form collecting names, email, operating status, mobile number, and an enquiry message.",
      "Separate SMS opt-in and personal-data consent controls, with links to the Privacy Policy and Terms & Conditions.",
      "Privacy content covering information collection, usage, and restrictions on sharing SMS consent and mobile numbers for marketing.",
      "SMS terms covering communication purposes, message frequency, possible charges, opt-in, STOP opt-out, and HELP instructions.",
      "Visible legal links and business contact details in the site navigation and footer.",
      "Responsive layouts for dispatch information, equipment cards, pricing, and enquiry forms across device sizes."
    ]
  },
  {
    slug: "seraphin-solutions-group",
    client: "Seraphin Solutions Group",
    image: "https://res.cloudinary.com/dwduymu1l/image/upload/v1796220772/seraphin-solutions-group.webp",
    title: "Seraphin Solutions Group — Construction & Real Estate Advisory Website Redesign",
    category: "WordPress",
    summary: "A complete WordPress redesign for a real estate, construction, and facilities advisory firm, translating an approved design mockup into editable Elementor layouts with dedicated service pages, an Insights section, portfolio experience highlights, and business enquiry forms.",
    role: "Web Developer at Exprovia",
    stack: [
      "WordPress",
      "Elementor",
      "Elementor Pro",
      "Hello Elementor"
    ],
    liveUrl: "https://seraphinsolutions.com/",
    featured: false,
    overview: "A complete WordPress redesign for a real estate, construction, and facilities advisory firm, translating an approved design mockup into editable Elementor layouts with dedicated service pages, an Insights section, portfolio experience highlights, and business enquiry forms.",
    challenge: "The client's existing website did not meet the visual quality expected of a professional construction and real estate advisory firm, and key navigation items led to sections of the homepage rather than separate pages. The replacement needed to closely follow an approved design mockup while using the client's supplied company copy and relevant stock photography. A key requirement was to build the design with native Elementor widgets so the client could maintain the site, rather than rely on an automated mockup export made up of large HTML blocks.",
    solution: "Rebuilt the website in WordPress on the Hello Elementor theme, using Elementor and Elementor Pro to turn the approved visual direction into editable page layouts. Structured the homepage around the firm's audiences, capabilities, value proposition, experience, and engagement models, with service navigation leading to dedicated pages. Created detailed pages for Due Diligence & Property Assessments, Owner's Representation, Construction Program Optimization, Consulting & Advisory, Facilities Strategy & Optimization, and Procurement & Strategic Sourcing, alongside About, Insights, and Contact. Used native headings, text, images, icon boxes, counters, tabs, and form widgets for the core presentation. Added enquiry forms on the homepage and Contact page to collect the visitor's name, company, role, email, phone, area of interest, and project message. Refined the content hierarchy, imagery, section spacing, and responsive layouts around the supplied content and client feedback. Delivered a complete WordPress website preview with a consistent corporate identity, distinct service pages, clear navigation, and enquiry paths for owners, operators, and investors. The core layouts remain editable through Elementor, giving the client a practical way to maintain company content and service information while presenting the firm's construction, real estate, facilities, and capital-program expertise.",
    features: [
      "Full WordPress redesign based on the client's approved mockup, company content, and requested visual direction.",
      "Core layouts built with native Elementor widgets to support ongoing editing in the page builder.",
      "Dedicated About, service, Insights, and Contact pages replacing the previous reliance on homepage section links for key navigation.",
      "Six service pages covering due diligence, owner's representation, construction program optimisation, consulting, facilities strategy, and procurement.",
      "Homepage sections presenting the firm's audiences, capabilities, value proposition, experience, and engagement models.",
      "Service dropdown navigation and clear links from capability sections to the relevant service pages.",
      "Portfolio experience counters and structured engagement sections using Elementor counter, icon-box, and tab widgets.",
      "Business enquiry forms collecting names, organisation, role, contact details, area of interest, and a project message.",
      "Insights section introducing the firm's real estate, construction, facilities, and procurement perspectives.",
      "Relevant project and industry imagery with responsive typography, spacing, and layouts for desktop, tablet, and mobile."
    ]
  },
  {
    slug: "martel",
    client: "MARTEL",
    image: "https://res.cloudinary.com/dwduymu1l/image/upload/v1796220765/martel.webp",
    title: "MARTEL — Experience Packages & Venue Discovery Platform",
    category: "WordPress",
    summary: "A dynamic WordPress experience discovery platform for curated London, Paris, and holiday packages, connecting searchable package listings with detailed venue information, budget and category filters, and concierge enquiries for tailored experiences.",
    role: "Web Developer at Exprovia",
    stack: [
      "WordPress",
      "Elementor Pro",
      "JetEngine",
      "JetSmartFilters"
    ],
    liveUrl: "https://alldone.fun/",
    featured: false,
    overview: "A dynamic WordPress experience discovery platform for curated London, Paris, and holiday packages, connecting searchable package listings with detailed venue information, budget and category filters, and concierge enquiries for tailored experiences.",
    challenge: "The client had a growing collection of experience packages and supplier information spread across PDFs and documents, covering restaurants, activities, spas, hotels, and limousine services. The website needed to turn that material into a clear catalogue where visitors could discover packages by budget, destination, or interest and inspect the venues included in each experience. Package prices needed to remain distinct from individual venue prices, while addresses, descriptions, imagery, and related venue details had to stay manageable as the catalogue changed. The scope also evolved through venue substitutions, revised package combinations, and a brand change from The Social Club to MARTEL.",
    solution: "Built the platform in WordPress with Elementor Pro, JetEngine, and JetSmartFilters on Hello Elementor. Created separate package and venue content types with relationships linking each package to its constituent venues. Developed dynamic listing cards, package detail templates, and a dedicated venue archive, showing package titles, reference labels, estimated prices, related venues, descriptions, and addresses. Added keyword search and filters for price bands, destination, package category, and venue type, alongside venue sorting and load-more pagination. Organised the supplied content into curated experience combinations and refined venue details, images, and nearby restaurant pairings through repeated client feedback. Applied the MARTEL branding and added a shared custom-package enquiry banner, email and telephone contact links, and the client's weekday call hours, allowing visitors to request changes to an existing package or discuss a new one with the concierge. Delivered a searchable experience catalogue with separate package and venue journeys, connected venue information, and clear concierge enquiry options. The WordPress content structure gives the client a way to maintain suppliers and package combinations without rebuilding the page layouts, while visitors can compare experiences by budget and interest before requesting a tailored arrangement.",
    features: [
      "Separate package and venue content types linked through JetEngine relationships.",
      "Dynamic package cards displaying titles, reference labels, estimated prices, and the names of included venues.",
      "Package detail pages connecting visitors to venue descriptions, addresses, pricing information, and individual venue pages.",
      "Keyword search and filters for budget, destination, package category, and venue type through JetSmartFilters.",
      "Dedicated venue archive with category filtering, alphabetical and date sorting, and load-more pagination.",
      "Curated restaurant, activity, spa, hotel, and transport content drawn from the client's supplied package and supplier documents.",
      "Featured package collections and updated imagery, descriptions, and venue combinations based on client feedback.",
      "Shared enquiry banner inviting visitors to customise an existing package or request a new experience.",
      "MARTEL branding, concierge email and telephone links, and a visible weekday call-hours notice.",
      "Editable Elementor templates and responsive package, venue, and filter layouts across device sizes."
    ]
  },
  {
    slug: "rollz-for-days",
    client: "Rollz For Days",
    image: "https://res.cloudinary.com/dwduymu1l/image/upload/v1796220771/rollz-for-days.webp",
    title: "Rollz For Days — Toilet Roll Subscription Store with Local Delivery",
    category: "WordPress",
    summary: "A WordPress and WooCommerce subscription storefront for monthly toilet roll deliveries, offering two plans for 20 or 25 rolls, Stripe payment gateway integration, a defined local delivery area, and a local pickup option supported by clear pricing and subscription guidance.",
    role: "Web Developer at Exprovia",
    stack: [
      "WordPress",
      "Elementor Pro",
      "WooCommerce",
      "Stripe"
    ],
    liveUrl: "https://rollzfordays.com/",
    featured: false,
    overview: "A WordPress and WooCommerce subscription storefront for monthly toilet roll deliveries, offering two plans for 20 or 25 rolls, Stripe payment gateway integration, a defined local delivery area, and a local pickup option supported by clear pricing and subscription guidance.",
    challenge: "The client needed a simple online business selling toilet paper through monthly subscriptions rather than one-off product enquiries. Customers had to understand how many rolls each plan included, the recurring price, and how delivery worked before subscribing. Delivery coverage was limited to selected North London postcode areas, later expanded at the client's request, so the storefront also needed to explain the service area and offer a practical collection alternative. The design needed to follow an approved reference while keeping the plan selection and purchase journey clear on mobile.",
    solution: "Built the storefront in WordPress with Elementor Pro and WooCommerce on Hello Elementor. Set up two monthly subscription products for 20 and 25 rolls, with the current shop displaying GBP 5.50 and GBP 6.50 per month respectively, and integrated the WooCommerce Stripe payment gateway. Created a homepage explaining the subscription process, plan quantities, monthly delivery, and the route into the product catalogue and checkout. Defined the local delivery scope around the client's selected postcode areas and presented a local pickup alternative at Wood Green station with its address and a map link. Added a contact section, social links, and the client's community-support message, and refined the Rollz branding and product quantity labels through client feedback. Delivered a live subscription storefront with two clearly labelled monthly plans, a WooCommerce shopping journey, and visible guidance for local delivery and collection. The site presents the recurring offer in a compact format that customers can browse on mobile, while the WordPress and WooCommerce setup lets the business maintain product information, pricing, and store operations.",
    features: [
      "WordPress and WooCommerce storefront built around a recurring monthly toilet roll subscription offer.",
      "Two subscription products for 20 and 25 rolls, with explicit quantities and monthly GBP pricing.",
      "WooCommerce Stripe payment gateway integration for the subscription purchase flow.",
      "Local delivery scope based on the client's requested North London postcode areas: N4, N8, N15, N22, N6, N19, and N7.",
      "Local pickup information for Wood Green station, including the collection postcode and a map link.",
      "Homepage guidance explaining plan selection, monthly dispatch, and the subscription process.",
      "Connected shop and product pages, cart access, and clear subscription calls to action.",
      "Contact section, social links, and messaging about supporting local children's clubs and youth activities.",
      "Rollz branding and corrected roll-count labels following client feedback.",
      "Responsive storefront layouts for browsing plans and continuing to checkout on desktop, tablet, and mobile."
    ]
  },
  {
    slug: "designa",
    client: "Designa",
    image: "https://res.cloudinary.com/dwduymu1l/image/upload/v1796220754/designa.webp",
    title: "Designa — Live Website Clone & Dynamic Agency Portfolio",
    category: "WordPress",
    summary: "A Lithuanian digital agency website recreated from an existing live reference and adapted into a dynamic WordPress platform, with reusable project listings, category-based portfolio browsing, animated visual sections, and project enquiry forms with service selection and file attachments.",
    role: "Web Developer at Exprovia",
    stack: [
      "WordPress",
      "Elementor Pro",
      "JetEngine",
      "JetSmartFilters",
      "GSAP",
      "Three.js"
    ],
    liveUrl: "https://designa.lt/",
    featured: false,
    overview: "A Lithuanian digital agency website recreated from an existing live reference and adapted into a dynamic WordPress platform, with reusable project listings, category-based portfolio browsing, animated visual sections, and project enquiry forms with service selection and file attachments.",
    challenge: "The client needed an existing live website cloned and then customised into a dynamic platform for their own digital agency. The work required retaining the reference's visual presentation while adapting the content, navigation, portfolio, and enquiry flows to the client's requirements. Project content needed to be managed as reusable records that could appear in different homepage collections and portfolio categories, while prospective clients needed clear ways to describe a project, select a service, and attach supporting material.",
    solution: "Recreated the live reference in WordPress with Elementor Pro and Hello Elementor, adapting the design to Designa's Lithuanian content and agency branding. Used custom ElementsKit widgets alongside Elementor sections, with GSAP animation and Three.js visual elements supporting the presentation. Organised the site into Home, About, Services, Projects, and Contact pages. Built a JetEngine Projects content type with separate taxonomy structures for homepage collections and the portfolio archive, then connected reusable listing grids and dynamic fields to those records. Added category filters and pagination through JetSmartFilters, allowing the portfolio to group projects, insights, SEO content, and solution stories. Created project enquiry forms in page sections and a shared popup, collecting contact details, company, service interest, a project description, and optional file attachments with required privacy consent. Added a shorter callback form and reused navigation, contact, and footer sections across the site. Delivered a live agency website that carries the reference design into a client-specific WordPress implementation with structured portfolio content and multiple enquiry paths. Project records can be maintained centrally and displayed through reusable layouts, while visitors can explore services, browse portfolio categories, and submit a project brief. The result supports ongoing content updates through the CMS while retaining the animated presentation and visual character of the cloned reference.",
    features: [
      "Existing live website cloned and customised to the client's agency branding, Lithuanian content, and dynamic content requirements.",
      "Separate Home, About, Services, Projects, and Contact pages with shared navigation and footer sections.",
      "JetEngine Projects custom post type for managing portfolio records through WordPress.",
      "Separate homepage and portfolio taxonomy structures for grouping projects into reusable content collections.",
      "Dynamic project cards and listing grids reused across homepage showcases, service pages, and the portfolio archive.",
      "JetSmartFilters category controls and pagination for browsing projects, insights, SEO content, and solution stories.",
      "Custom ElementsKit widgets, GSAP animation, and Three.js visual elements supporting the reference-based presentation.",
      "Tabbed experience sections and service presentations adapted to the agency's own content.",
      "Shared project enquiry popup and inline forms collecting contact details, company, service interest, and a project description.",
      "Optional project file attachments and required privacy-consent checkboxes in the main enquiry forms.",
      "Short callback form and dedicated Contact page with telephone, email, office details, and working hours.",
      "Reusable Elementor templates and responsive layouts supporting ongoing portfolio and content updates."
    ]
  },
  {
    slug: "livingston-pro-wash",
    client: "Livingston Pro Wash",
    image: "https://res.cloudinary.com/dwduymu1l/image/upload/v1796220763/livingston-pro-wash.webp",
    title: "Livingston Pro Wash — Multifamily Cleaning Website & Property Quote Forms",
    category: "WordPress",
    summary: "A WordPress rebrand for a multifamily exterior cleaning business, combining dedicated service and state coverage pages, property-specific quote enquiries, before-and-after comparisons, and downloadable preparation resources for property managers.",
    role: "Web Developer at Exprovia",
    stack: [
      "WordPress",
      "Elementor Pro",
      "ElementsKit",
      "Hello Elementor"
    ],
    liveUrl: "https://steaffon.pronizam.com/",
    featured: false,
    overview: "A WordPress rebrand for a multifamily exterior cleaning business, combining dedicated service and state coverage pages, property-specific quote enquiries, before-and-after comparisons, and downloadable preparation resources for property managers.",
    challenge: "The client was rebranding an existing exterior cleaning business as Livingston Pro Wash and needed an informational website focused specifically on apartment communities. The supplied mockups had to become a coherent site with separate navigation for cleaning services and geographic coverage, while property managers, ownership groups, and portfolio clients needed content relevant to their responsibilities. The enquiry process also needed to collect meaningful property information rather than just a name and message, and the extensive desktop layouts needed to be adapted to the client's mobile designs.",
    solution: "Built the website in WordPress with Elementor Pro and Hello Elementor, applying the Livingston Pro Wash branding and the client's supplied layouts. Created dedicated pages for building washing, breezeways and stairwells, sidewalks and curbs, pool decks, parking garages, and dumpster pads, alongside coverage pages for Georgia, Alabama, Tennessee, North Carolina, and South Carolina. Added content for property managers, ownership groups, portfolio programmes, and annual cleaning plans. Developed a quote form collecting the community and management company, contact role, property address, state and ZIP code, building count, approximate area, preferred timing, and selected services. Integrated before-and-after image comparisons, testimonial sections, FAQs, and downloadable resident notices, preparation checklists, signage, and resident guidance. Refined the mobile hero sections, off-canvas navigation, image treatment, and footer structure through the client's review rounds. Delivered a branded multifamily cleaning website preview with detailed service coverage, property-specific quote intake, and practical resources for preparing a community for cleaning. Property managers can review the relevant service and location information before making an enquiry, while the business can maintain the service, resource, and company content through WordPress.",
    features: [
      "Website rebrand from the client's existing business to Livingston Pro Wash, focused on multifamily exterior cleaning.",
      "Six dedicated cleaning service pages covering buildings, breezeways, sidewalks, pool decks, parking garages, and dumpster pads.",
      "Separate geographic coverage pages for Georgia, Alabama, Tennessee, North Carolina, and South Carolina.",
      "Content tailored to property managers, ownership groups, portfolio clients, and annual cleaning programmes.",
      "Detailed quote intake collecting property and management information, location, building count, approximate area, timing, and service selections.",
      "Before-and-after image comparison sliders using the client's cleaning imagery, supported by testimonial and FAQ sections.",
      "Downloadable resident notices, property manager checklist, sample signage, and resident FAQ resources.",
      "Clear quote and property-walk enquiry calls to action throughout the service and audience pages.",
      "Desktop and mobile layouts adapted from client mockups, including off-canvas navigation and revised hero treatments.",
      "Shared footer, company details, social links, privacy, terms, and sitemap navigation.",
      "Service area map showing the multi-state coverage."
    ]
  },
  {
    slug: "livingston-pro-seal",
    client: "Livingston Pro Seal",
    image: "https://res.cloudinary.com/dwduymu1l/image/upload/v1796220762/livingston-pro-seal.webp",
    title: "Livingston Pro Seal — Surface Care Website & Photo Estimate Enquiries",
    category: "WordPress",
    summary: "A dedicated WordPress website for residential and commercial surface cleaning and sealing, presenting material-specific services, property audience pages, an illustrative before-and-after comparison, and detailed estimate enquiries with optional project photos.",
    role: "Web Developer at Exprovia",
    stack: [
      "WordPress",
      "Elementor Pro",
      "ElementsKit"
    ],
    liveUrl: "https://site2.steaffon.pronizam.com/wp/",
    featured: false,
    overview: "A dedicated WordPress website for residential and commercial surface cleaning and sealing, presenting material-specific services, property audience pages, an illustrative before-and-after comparison, and detailed estimate enquiries with optional project photos.",
    challenge: "The client needed a separate website for Livingston Pro Seal, with its own branding, navigation, and cleaning-and-sealing content under the wider Livingston Property Pros business. Visitors needed to understand the differences between caring for concrete, pavers, brick, and pool decks, as well as the preparation and assessment required before sealing. The site also needed to serve homeowners, communities, commercial properties, and builders while collecting enough surface and project information to begin an estimate review.",
    solution: "Built the site in WordPress with Elementor Pro on Hello Elementor, following the client's desktop and mobile mockups and keeping Pro Seal's content distinct from the Pro Wash site. Organised services around concrete driveways, paver patios, pool decks, and brick walkways, with audience pages for homeowners, apartments and HOAs, commercial properties, builders and developers, and community driveways. Added process and preparation guidance, finish considerations, realistic surface-care expectations, FAQs, and an illustrative before-and-after image comparison. Created estimate layouts collecting property type, surfaces, location, approximate area, service needs, previous sealing, timing, contact preferences, and optional photographs, with contact consent. Connected service and audience calls to action to the estimate route and explained the review and assessment steps before work is booked. Delivered a dedicated Pro Seal website preview with clear surface-care information and a detailed estimate enquiry flow. Visitors can identify the relevant service and property type, understand what information helps an assessment, and send project details and photographs for review. The WordPress setup keeps the business content and page layouts manageable as the service offering develops.",
    features: [
      "Separate Livingston Pro Seal website with brand-specific content and navigation under Livingston Property Pros.",
      "Service information for concrete driveways, paver patios, pool decks, and brick walkways.",
      "Audience pages for homeowners, apartments and HOAs, commercial properties, builders and developers, and community driveways.",
      "Process, preparation, finish, and curing guidance with FAQs explaining surface-specific considerations.",
      "Illustrative before-and-after image comparison demonstrating the cleaning and sealing presentation.",
      "Detailed estimate form covering property type, surface selections, location, approximate area, treatment needs, and timing.",
      "Optional project photo uploads, contact preferences, and required contact-consent controls in the estimate forms.",
      "Clear explanation of estimate review and assessment before the scope, timing, and service booking are agreed.",
      "Connected service and audience calls to action leading to the dedicated estimate page.",
      "Editable Elementor layouts with separate desktop and mobile treatments based on the client's mockups."
    ]
  },
  {
    slug: "livingston-junk-pros",
    client: "Livingston Junk Pros",
    image: "https://res.cloudinary.com/dwduymu1l/image/upload/v1796220761/livingston-junk-pros.webp",
    title: "Livingston Junk Pros — Commercial Cleanout Website & Pickup Estimates",
    category: "WordPress",
    summary: "A WordPress junk removal and cleanout website for multifamily, commercial, and construction properties, with dedicated service pages, an item pickup guide, and detailed estimate enquiries covering photos, access, timing, and one-time or recurring needs.",
    role: "Web Developer at Exprovia",
    stack: [
      "WordPress",
      "Elementor Pro"
    ],
    liveUrl: "https://steaffon3.pronizam.com/",
    featured: false,
    overview: "A WordPress junk removal and cleanout website for multifamily, commercial, and construction properties, with dedicated service pages, an item pickup guide, and detailed estimate enquiries covering photos, access, timing, and one-time or recurring needs.",
    challenge: "The client needed Livingston Junk Pros presented as a distinct service brand with a clear sitemap and desktop and mobile layouts. Property managers, businesses, and contractors needed to find the right cleanout service, understand which items could be considered for pickup, and provide enough information for an estimate. Enquiries needed to capture the property, item details, access requirements, timing, and pickup frequency rather than treat every removal request as the same type of job.",
    solution: "Built the website in WordPress with Elementor Pro and Hello Elementor, using the client's supplied branding, sitemap, and page references. Created individual pages for apartment cleanouts, bulk item pickup, office and retail cleanouts, construction debris, property cleanups, and recurring pickup programmes, supported by About, Contact, Service Areas, FAQ, and legal pages. Added an item guide grouping common pickup items, items requiring confirmation, and materials excluded from standard collection. Developed estimate forms collecting service and property type, project address, item and access details, preferred timing, one-time or recurring needs, contact information, and optional photographs, with privacy and terms acknowledgement. Included photo and access guidance, review steps, and clear messaging that an estimate request starts a discussion before a booking is confirmed. Adapted hero sections, service cards, navigation, and footer layouts to the client's mobile references. Delivered a dedicated junk removal website preview with clear service categories, item guidance, and a structured estimate enquiry route. Visitors can describe the scope and practical requirements of a pickup before the team follows up, while the business can manage its service, company, FAQ, and guidance content through WordPress.",
    features: [
      "Dedicated Livingston Junk Pros website built from the client's branding, sitemap, and desktop and mobile page references.",
      "Six service pages covering apartment cleanouts, bulk pickup, office and retail cleanouts, construction debris, property cleanups, and recurring programmes.",
      "Item pickup guide distinguishing common items, items requiring confirmation, and materials excluded from standard collection.",
      "Estimate intake collecting service type, property type, project address, item details, and contact information.",
      "Preferred timing and one-time or recurring pickup selections for different property requirements.",
      "Optional photo uploads with guidance on showing items, access routes, stairs, and parking or loading areas.",
      "Privacy and terms acknowledgement controls in the estimate enquiry layouts.",
      "Clear estimate review steps and messaging explaining that a request does not itself confirm a service booking.",
      "Supporting About, Contact, Service Areas, FAQ, privacy, terms, and sitemap pages.",
      "Brand-specific imagery and responsive hero, service-card, off-canvas menu, and footer layouts."
    ]
  }
];

export const projectCategories = Array.from(new Set(projects.map((p) => p.category)));

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export const featuredProjects = projects.filter((p) => p.featured).slice(0, 4);
