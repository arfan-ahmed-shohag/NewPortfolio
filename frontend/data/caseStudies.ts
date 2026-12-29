/** The few main projects shown on this site, in display order. */

export type CaseStudy = {
  slug: string;
  /** starts with the project's name: it is what people search for */
  title: string;
  /** e.g. "Full stack · E-learning" */
  category: string;
  client: string;
  company: string;
  role: string;
  workType: "Remote" | "On-site";
  /** one or two sentences for the list and search results */
  summary: string;
  problem: string;
  /** what was built, one step per line */
  work: string[];
  result: string;
  stack: string[];
  /** TALL full-page screenshot on Cloudinary */
  image: string;
  /**
   * where the two pictures start, in pixels from the top when it is 1600 wide: the first one, then
   * the one shown on hover
   */
  views: [number, number];
  liveUrl: string | null;
};

const screenshots = "https://res.cloudinary.com/dwduymu1l/image/upload";

export const caseStudies: CaseStudy[] = [
  {
    slug: "met-club-e-learning-platform",
    title: "Met Club, a disaster-preparedness learning platform",
    category: "Full stack · E-learning",
    client: "Save the Children",
    company: "CDSER",
    role: "Full Stack Developer",
    workType: "Remote",
    summary:
      "A 36-topic curriculum on weather and disasters, turned into interactive stories and quizzes for children.",
    problem:
      "Save the Children had a large, technical curriculum on weather, hydrology, geology and disaster response. Children had to want to use it, and it had to meet the standard of a government agency's website.",
    work: [
      "Built the React and TypeScript frontend, with Framer Motion bringing the story characters and scenes to life.",
      "Built the Express API and the Prisma and PostgreSQL data model for modules, sessions, topics and quiz results.",
      "Turned 36 topics in 9 modules into lessons with six question types, from drag and drop to sequencing.",
      "Dockerized the app, set up CI/CD on a VPS and improved page speed.",
    ],
    result:
      "The platform is live, and the Bangladesh Meteorological Department features it on its official website as a learning resource.",
    stack: ["React", "TypeScript", "Node.js", "Express", "Prisma", "PostgreSQL", "Framer Motion", "Tailwind CSS", "Docker"],
    image: `${screenshots}/v1796222558/met-club-e-learning-platform-home.webp`,
    views: [0, 754],
    liveUrl: "https://www.meteorologyclub.com/",
  },
  {
    slug: "st-patricks-gfc",
    title: "St Patrick's GFC, a club website with live fixtures",
    category: "WordPress · API integration",
    client: "St Patrick's GFC",
    company: "Exprovia",
    role: "Frontend Developer",
    workType: "On-site",
    summary:
      "An Irish Gaelic football club runs its fixtures, membership, lotto and sponsorship from one website.",
    problem:
      "The club had no website. The committee wanted fixtures and results to update without manual entry, online membership, lotto and sponsorship payments, and pages its own admins could edit.",
    work: [
      "Connected the Foireann Open Data API for live fixtures and results, filtered by age group and gender.",
      "Corrected the score format to match how Gaelic games are officially displayed.",
      "Integrated Clubforce for the weekly lotto and Stripe payment links for monthly and annual sponsorship.",
      "Built news, gallery and sponsor sections that the club can update.",
    ],
    result:
      "Fixtures and results now come from the official source, and the club manages its own content.",
    stack: ["WordPress", "Elementor Pro", "Foireann API", "WooCommerce", "Stripe", "Clubforce"],
    image: `${screenshots}/v1796220772/st-patricks-gfc.webp`,
    views: [0, 1411],
    liveUrl: "https://stpatricksgfclordship.ie/",
  },
  {
    slug: "liva-stays",
    title: "LIVA Stays, direct booking for serviced apartments",
    category: "WordPress · Booking",
    client: "LIVA Stays",
    company: "Exprovia",
    role: "Frontend Developer",
    workType: "On-site",
    summary:
      "Guests in five German cities can check live availability and book directly with the apartment brand.",
    problem:
      "The client depended on third-party portals for bookings. They needed their own site with live availability and a clear path from the homepage to a listing to a booking.",
    work: [
      "Embedded the Guesty search bar and booking engine through Guesty's Open API.",
      "Built an interactive map of Germany that filters the listings by location.",
      "Added a separate section for long-term rentals and a booking bar that stays in reach on phones.",
      "Refined the site with the client over nine rounds of revisions.",
    ],
    result: "Guests can go from search to a confirmed booking on the client's own website.",
    stack: ["WordPress", "Elementor Pro", "Guesty API"],
    image: `${screenshots}/v1796220760/liva-stays.webp`,
    views: [27, 1788],
    // the address on file is a staging domain
    liveUrl: null,
  },
  {
    slug: "nature-sunnah",
    title: "Nature Sunnah, a webshop with trip booking",
    category: "WooCommerce · Redesign",
    client: "Nature Sunnah",
    company: "Exprovia",
    role: "Frontend Developer",
    workType: "On-site",
    summary:
      "A Dutch wellness brand sells its products and takes bookings for its trips in one redesigned site.",
    problem:
      "The old site was slow and hard to navigate. The product grid showed only two products, the homepage buttons did not work on phones, and trips without a confirmed date could not be managed.",
    work: [
      "Reorganised the navigation into five clear sections and rebuilt the homepage around seven trip categories.",
      "Fixed the product grid and the mobile buttons, and improved page speed.",
      "Connected Kit.com so a trip without a date offers a waitlist instead of a booking.",
      "Added nine webshop categories, an order bump at checkout and an on-site donation page.",
    ],
    result: "Ordering works on phones again, and every trip leads to either a booking or a waitlist.",
    stack: ["WordPress", "Elementor", "WooCommerce", "Kit.com"],
    image: `${screenshots}/v1796220767/nature-sunnah.webp`,
    views: [0, 475],
    liveUrl: "https://naturesunnah.nl/",
  },
];

export const getCaseStudy = (slug: string) => caseStudies.find((study) => study.slug === slug);
