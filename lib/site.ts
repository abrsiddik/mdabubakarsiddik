export const site = {
  name: "AB Siddik",
  role:
    "Creative Frontend Developer • Digital Storyteller • Travel Creator from Bangladesh",
  tagline:
    "I build immersive digital experiences inspired by storytelling, motion, and modern web technology.",
  subheadline:
    "Creative Frontend Developer and Digital Storyteller from Bangladesh.",
  about:
    "AB Siddik is a creative frontend developer and travel storyteller passionate about building modern web experiences, cinematic interfaces, and meaningful digital products.",
  footerQuote:
    "I create digital experiences inspired by technology, travel, and human stories.",
  links: {
    email: "mailto:absiddik@gmail.com",
    github: "https://github.com/abrsiddik",
    youtube:
      "https://m.youtube.com/@Waytoadventureofficial?ra=m",
    linkedin:
      "https://www.linkedin.com/me?trk=p_mwlite_feed-secondary_nav",
    twitter: "https://twitter.com/",
  },
  cvPath: "/cv.pdf",
  /** Served from `public/` — update the file or path when you change your headshot. */
  aboutProfileImage: "/images/profile.jpg",
} as const;

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#journey", label: "Journey" },
  { href: "#academic", label: "Academic" },
  { href: "#certificates", label: "Certificates" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
] as const;

export type Certificate = {
  id: string;
  title: string;
  issuer: string;
  issued: string;
  /** Preview / lightbox image under `public/` */
  image: string;
  /** Optional PDF or credential URL */
  credentialUrl?: string;
  accent: "cyan" | "violet" | "emerald" | "amber";
};

export type SkillCategory = {
  title: string;
  description: string;
  skills: { name: string; level: number }[];
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Frontend Development",
    description: "Interfaces engineered for clarity, speed, and delight.",
    skills: [
      { name: "React", level: 92 },
      { name: "Next.js", level: 90 },
      { name: "JavaScript", level: 88 },
      { name: "TypeScript", level: 85 },
      { name: "Tailwind CSS", level: 93 },
    ],
  },
  {
    title: "UI/UX Design",
    description: "Systems, motion, and micro-interactions that feel intentional.",
    skills: [
      { name: "Figma", level: 86 },
      { name: "Design Systems", level: 80 },
      { name: "Prototyping", level: 82 },
      { name: "Accessibility", level: 78 },
    ],
  },
  {
    title: "Motion & Animation",
    description: "Cinematic rhythm—ease, depth, and narrative in every transition.",
    skills: [
      { name: "Framer Motion", level: 88 },
      { name: "CSS Motion", level: 90 },
      { name: "Scroll Storytelling", level: 84 },
    ],
  },
  {
    title: "Creative Storytelling",
    description: "Travel, film, and narrative craft translated into digital worlds.",
    skills: [
      { name: "Visual Storytelling", level: 90 },
      { name: "Brand Voice", level: 82 },
      { name: "Content Direction", level: 80 },
    ],
  },
  {
    title: "Tools & Deployment",
    description: "Shipping reliably—from Git workflows to edge-ready deploys.",
    skills: [
      { name: "GitHub", level: 88 },
      { name: "Vercel", level: 86 },
      { name: "Netlify", level: 80 },
    ],
  },
];

const githubProfile = "https://github.com/abrsiddik";

export const projects = [
  {
    slug: "airbridge",
    title: "AirBridge",
    description:
      "Modern web-based file sharing platform inspired by AirDrop—fast, focused, and quietly magical.",
    tech: ["Next.js", "WebRTC", "Tailwind CSS", "Edge APIs"],
    liveUrl: "https://airbridge-bice.vercel.app",
    repoUrl: githubProfile,
    accent: "from-sky-500/25 via-cyan-400/15 to-emerald-500/10",
  },
  {
    slug: "qr-toolkit",
    title: "QR Toolkit Pro",
    description:
      "Advanced QR utility platform with generation, scanning, and polished utility-first UX.",
    tech: ["React", "TypeScript", "Tailwind CSS", "Canvas"],
    liveUrl: "https://qrtoolkitpro.netlify.app",
    repoUrl: githubProfile,
    accent: "from-fuchsia-500/20 via-violet-500/15 to-cyan-500/10",
  },
  {
    slug: "getway-generator",
    title: "Getway Generator",
    description:
      "Web utility for generating and managing gateways—streamlined flows and a clean, focused interface.",
    tech: ["React", "Netlify", "Tailwind CSS"],
    liveUrl: "https://getwaygenerator.netlify.app",
    repoUrl: githubProfile,
    accent: "from-amber-500/20 via-orange-500/15 to-rose-500/10",
  },
  {
    slug: "way-to-adventure",
    title: "Way to Adventure Official",
    description:
      "Cinematic travel storytelling and adventure platform—built to feel like a film you can explore.",
    tech: ["Next.js", "Framer Motion", "Content Layer"],
    liveUrl: "https://waytoadventureofficial.netlify.app",
    repoUrl: githubProfile,
    accent: "from-emerald-500/25 via-teal-400/15 to-cyan-500/10",
  },
] as const;

export const developerJourney = [
  {
    title: "CSE student",
    body: "Foundations in algorithms, systems thinking, and disciplined problem solving.",
  },
  {
    title: "Frontend projects",
    body: "Shipping interfaces where performance and aesthetics meet—component by component.",
  },
  {
    title: "UI/UX growth",
    body: "Designing flows that breathe: hierarchy, motion, and human-centered detail.",
  },
  {
    title: "GitHub development",
    body: "Open iteration—clean commits, reusable patterns, and craft in public.",
  },
] as const;

export const creatorJourney = [
  {
    title: "Way to Adventure",
    body: "A home for cinematic journeys—where frames, sound, and story become a brand.",
  },
  {
    title: "Travel filmmaking",
    body: "Chasing light and meaning across landscapes—then translating it into digital rhythm.",
  },
  {
    title: "Tourism collaboration",
    body: "Partnering with tourism voices to tell authentic stories that invite exploration.",
  },
  {
    title: "Visual storytelling",
    body: "Every cut, color grade, and caption becomes part of a larger emotional arc.",
  },
] as const;

export const certificates: Certificate[] = [
  {
    id: "ibm-python",
    title: "Python for Data Science, AI & Development",
    issuer: "IBM",
    issued: "2024",
    image: "/certificates/ibm-python.jpg",
    credentialUrl: "/certificates/ibm-python.pdf",
    accent: "cyan",
  },
];

export const experiences = [
  {
    role: "Web Representative & Digital Content Associate",
    company: "Hilsha Tourism",
    companyUrl: "http://hilshatourism.com/",
    responsibilities: [
      "Website management",
      "Branding",
      "Promotional content",
      "Tourism storytelling",
    ],
    accent: "cyan" as const,
  },
  {
    role: "Founder & Travel Content Creator",
    company: "Way to Adventure",
    companyUrl: "https://waytoadventureofficial.netlify.app/",
    responsibilities: [
      "Cinematic storytelling",
      "Content creation",
      "Visual branding",
      "Digital storytelling",
    ],
    accent: "violet" as const,
  },
] as const;
