import weddingLanding from "../assets/wedding-landing.png";
import slipHome from "../assets/slip-home.png";
import portfolioLanding from "../assets/portfolio-landing.png";
import {
  FaCode,
  FaMobileAlt,
  FaServer,
  FaDatabase,
  FaCloud,
  FaShieldAlt,
} from "react-icons/fa";
import {
  SiReact,
  SiNodedotjs,
  SiMongodb,
  SiTailwindcss,
  SiTypescript,
  SiExpress,
} from "react-icons/si";
import contactInfo from "../data/contactInfo";

// ─── HERO ───────────────────────────────────────────────────────────────────
export const heroData = {
  greeting: "Hi, I am",
  name: "Tochukwu Solomon Frank",
  titles: ["Full-Stack Developer", "MERN Specialist", "UI/UX Enthusiast"],
  bio: "I build performant, scalable web applications from pixel-perfect frontends to robust backend APIs. Let's turn your ideas into digital reality.",
  cta: "Hire Me",
  cvLink: "/CV.pdf",
  socials: [
    { icon: "FaGithub",    url: contactInfo.socials.github,    label: "GitHub" },
    { icon: "FaTwitter",   url: contactInfo.socials.twitter,   label: "Twitter" },
    { icon: "FaLinkedin",  url: contactInfo.socials.linkedin,  label: "LinkedIn" },
  ],
};

// ─── ABOUT ───────────────────────────────────────────────────────────────────
export const aboutData = {
  bio: "I'm a passionate Full-Stack Developer with expertise in the MERN stack. With a deep love for clean code and intuitive design, I craft web experiences that are both visually compelling and technically robust. I thrive at the intersection of engineering precision and creative expression.",
  stats: [
    { value: "3+", label: "Years Experience" },
    { value: "10+", label: "Projects Done" },
    { value: "8+", label: "Happy Clients" },
    { value: "5★", label: "Average Rating" },
  ],
  skills: [
    { name: "React.js", level: 92, icon: SiReact },
    { name: "Node.js", level: 85, icon: SiNodedotjs },
    { name: "MongoDB", level: 80, icon: SiMongodb },
    { name: "TypeScript", level: 78, icon: SiTypescript },
    { name: "Tailwind CSS", level: 90, icon: SiTailwindcss },
    { name: "Express.js", level: 83, icon: SiExpress },
  ],
};

// ─── SERVICES ─────────────────────────────────────────────────────────────────
export const servicesData = [
  {
    id: 1,
    icon: FaCode,
    title: "Frontend Development",
    description:
      "Pixel-perfect, responsive UIs built with React and Tailwind CSS. Fast, accessible, and SEO-optimised by default.",
    tags: ["React", "Tailwind", "Next.js"],
  },
  {
    id: 2,
    icon: FaServer,
    title: "Backend Development",
    description:
      "Scalable REST and GraphQL APIs using Node.js and Express, engineered for reliability and performance.",
    tags: ["Node.js", "Express", "GraphQL"],
  },
  {
    id: 3,
    icon: FaMobileAlt,
    title: "Mobile-First Design",
    description:
      "Interfaces that look and feel flawless across every screen size, from widescreen monitors to small mobile devices.",
    tags: ["Responsive", "PWA", "React Native"],
  },
  {
    id: 4,
    icon: FaDatabase,
    title: "Database Architecture",
    description:
      "Efficient data modelling and query optimisation with MongoDB and PostgreSQL for maximum performance.",
    tags: ["MongoDB", "PostgreSQL", "Redis"],
  },
  {
    id: 5,
    icon: FaCloud,
    title: "Cloud Deployment",
    description:
      "Full CI/CD pipelines and cloud deployments on AWS, Vercel, and Railway so your app is always live and fast.",
    tags: ["AWS", "Vercel", "Docker"],
  },
  {
    id: 6,
    icon: FaShieldAlt,
    title: "Auth & Security",
    description:
      "Secure authentication systems with JWT, OAuth 2.0, and role-based access control baked into every project.",
    tags: ["JWT", "OAuth", "RBAC"],
  },
];

// ─── PROJECTS ─────────────────────────────────────────────────────────────────
export const projectCategories = ["All", "Mobile", "Frontend", "Full-Stack"];

export const projectsData = [
  {
    id: "wedding",
    title: "Ugochi & Uchenna — Wedding RSVP",
    category: "Full-Stack",
    description: "A wedding invitation and RSVP platform with digital guest passes, QR check-in and a private manager dashboard for tracking responses.",
    preview: "wedding",
    image: weddingLanding,
    tech: ["React", "Vite", "Tailwind CSS", "Express", "MongoDB"],
    githubUrl: "https://github.com/Tochisolo/ugochi-weds-uchenna",
  },
  {
    id: "slip",
    title: "Slip — Vendor Receipt",
    category: "Mobile",
    status: "In development",
    description: "An Android-first invoice and receipt app for chat-based vendors. Create documents, track payments and share invoices or receipts as PNG or PDF files.",
    preview: "slip",
    image: slipHome,
    tech: ["React Native", "Expo", "JavaScript", "AsyncStorage"],
  },
  {
    id: "portfolio",
    title: "Developer Portfolio",
    category: "Frontend",
    status: "In development",
    description: "A responsive developer portfolio with project filtering, an about section, a contact form and a blog interface.",
    preview: "portfolio",
    image: portfolioLanding,
    tech: ["React", "Vite", "Tailwind CSS", "React Router"],
    githubUrl: "https://github.com/Tochisolo/myPortfolio",
  },
];

// ─── TESTIMONIALS ─────────────────────────────────────────────────────────────
export const testimonialsData = [
  {
    id: 1,
    name: "Sarah Mitchell",
    role: "CEO, LaunchPad",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    text: "Francisco delivered our platform two weeks ahead of schedule. The code quality was exceptional and the UI exceeded every expectation we had. Highly recommended.",
  },
  {
    id: 2,
    name: "David Okafor",
    role: "CTO, FinTrack",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    text: "Working with Francisco was effortless. He understood our complex requirements immediately and translated them into a clean, scalable architecture we're still proud of.",
  },
  {
    id: 3,
    name: "Amara Diallo",
    role: "Founder, CreativeHub",
    avatar: "https://randomuser.me/api/portraits/women/68.jpg",
    text: "From the first call to final deployment, Francisco was professional, communicative, and technically brilliant. Our conversion rate improved by 40% after the redesign.",
  },
];

// ─── BLOG POSTS ───────────────────────────────────────────────────────────────
export const blogPosts = [
  {
    id: 1,
    slug: "mastering-react-performance",
    title: "Mastering React Performance Optimisation",
    excerpt: "Deep dive into useMemo, useCallback, lazy loading, and code splitting to make your React apps blazing fast.",
    category: "React",
    date: "April 20, 2025",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=700&q=80",
    tags: ["React", "Performance", "JavaScript"],
  },
  {
    id: 2,
    slug: "node-api-security",
    title: "Securing Your Node.js API in 2025",
    excerpt: "JWT, rate limiting, input sanitisation, CORS, and Helmet.js — everything you need to lock down your backend.",
    category: "Backend",
    date: "March 14, 2025",
    readTime: "9 min read",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=700&q=80",
    tags: ["Node.js", "Security", "API"],
  },
  {
    id: 3,
    slug: "tailwind-design-system",
    title: "Building a Design System with Tailwind CSS",
    excerpt: "How to structure tokens, components, and themes in Tailwind for a consistent, scalable design system.",
    category: "CSS",
    date: "February 28, 2025",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=700&q=80",
    tags: ["Tailwind", "Design System", "CSS"],
  },
  {
    id: 4,
    slug: "mongodb-aggregation-pipelines",
    title: "MongoDB Aggregation Pipelines Explained",
    excerpt: "Master the aggregation framework to handle complex data transformations and analytics queries with ease.",
    category: "Database",
    date: "January 10, 2025",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=700&q=80",
    tags: ["MongoDB", "Database", "Backend"],
  },
];