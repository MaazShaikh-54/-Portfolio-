// =============================================================
//  SITE CONTENT
//  All text, links and lists shown on the portfolio live here.
//  Change something here and every component that uses it updates.
// =============================================================

import camporiaRecording from "./recordings/camporia.json";

export const site = {
  name: "Mohammad Maaz Shaikh",
  fullName: "Mohammad Maaz Shaikh",
  role: "Software Developer",
  url: "https://mohdmaaz.netlify.app",
  shortName: "Maaz Shaikh",
  alternateNames: ["Mohd. Maaz Shaikh", "Maaz Shaikh", "Mohammad Maaz A. Shaikh"],
  location: { city: "Mumbai", region: "Maharashtra", country: "IN" },
  // Search result title + description (keep the description around 150-160 characters)
  seoTitle: "Mohammad Maaz Shaikh | Software Developer in Mumbai (React, Next.js, Node.js)",
  description:
    "Mohammad Maaz Shaikh is a Mumbai-based software developer building fast, reliable web and mobile apps with React, Next.js, React Native and Node.js.",
  keywords: [
    "Mohammad Maaz Shaikh",
    "Maaz Shaikh",
    "software developer Mumbai",
    "full stack developer",
    "React developer",
    "Next.js developer",
    "React Native developer",
    "Node.js developer",
    "portfolio",
  ],
};

export const links = {
  linkedin: "https://www.linkedin.com/in/mohd-maaz-shaikh/",
  github: "https://github.com/MaazShaikh-54",
  resume: "/resume/Mohammad_Maaz_A_Shaikh.pdf",
};

// Sections shown in the top navigation (must match the section ids below)
export const navItems = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "work", label: "Work" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

// Facts printed on the hanging ID card in the hero (front + back)
export const idCard = {
  idNumber: "MMS-IT-2024",
  location: "Mumbai, MH",
  facts: [
    { label: "Based in", value: "Mumbai, India" },
    { label: "Currently", value: "Software Developer @ RABS Net Solutions" },
    { label: "Studied", value: "B.E. Information Technology, 2024" },
    { label: "Exploring", value: "DevOps · Security · AI automation" },
  ],
};

export const about =
  "I’m a software developer who enjoys turning ideas into reliable, user-friendly products, across web and mobile. I care about writing clean code, making things run smoothly, and keeping the experience simple for everyone. I'm always looking for ways to build better, more thoughtful solutions.";

// Shown in the Skills.json editor. Add "learning: true" to show an item dimmed as "currently learning".
export const skills = [
  { key: "languages", items: ["JavaScript", "TypeScript", "Python"] },
  { key: "frontend", items: ["React.js", "Next.js", "React Native", "Tailwind CSS"] },
  { key: "backend", items: ["Node.js", "Express.js", "REST APIs", "Firebase (push notifications)"] },
  { key: "databases", items: ["MySQL", "MongoDB", { name: "PostgreSQL", learning: true }] },
  { key: "devops", items: ["AWS", "Linux (Ubuntu)", "aaPanel server", { name: "Docker", learning: true }, "CI/CD (GitHub Actions)"] },
  { key: "security", items: ["JWT auth", "Role-based access", "OWASP Top 10"] },
  { key: "aiAutomation", items: ["LLM concepts", "Prompt engineering", "Workflow automation"] },
  { key: "tools", items: ["Git", "GitHub", "Postman"] },
];

// Comic tool icons under the Skills heading (names must exist in the "simple-icons" package, e.g. "siReact").
// Use { text: "AWS" } for tools that have no icon there.
export const toolIcons = [
  { icon: "siJavascript", name: "JavaScript" },
  { icon: "siTypescript", name: "TypeScript" },
  { icon: "siPython", name: "Python" },
  { icon: "siReact", name: "React" },
  { icon: "siNextdotjs", name: "Next.js" },
  { icon: "siTailwindcss", name: "Tailwind CSS" },
  { icon: "siNodedotjs", name: "Node.js" },
  { icon: "siExpress", name: "Express" },
  { icon: "siMysql", name: "MySQL" },
  { icon: "siMongodb", name: "MongoDB" },
  { icon: "siPostgresql", name: "PostgreSQL" },
  { icon: "siFirebase", name: "Firebase" },
  { text: "AWS", name: "AWS" },
  { icon: "siUbuntu", name: "Ubuntu" },
  { icon: "siDocker", name: "Docker" },
  { icon: "siGit", name: "Git" },
  { icon: "siGithub", name: "GitHub" },
  { icon: "siPostman", name: "Postman" },
];

// Education + certifications (shown as a pinned "vision board")
export const education = {
  degree: "B.E. in Information Technology",
  school: "M. H. Saboo Siddik College of Engineering",
  place: "Mumbai, MH",
  date: "May 2024",
  cgpa: 8.33,
  scale: 10,
  result: "Pass",
  remark: "Keeps learning: DevOps, Security & AI next!",
};

export const certifications = [
  {
    name: "AWS Academy Graduate",
    issuer: "Amazon Web Services",
    detail: "Cloud Foundations",
    date: "Apr 2024",
    url: "https://www.credly.com/users/mohd-maaz-shaikh",
  },
  {
    name: "Oracle Certified Foundations Associate",
    issuer: "Oracle",
    detail: "Java",
    date: "Aug 2023",
    url: "https://drive.google.com/file/d/1-MnAjHDaxlA0ES-ZyDAAycaK6jXk3cEC/view?usp=sharing",
  },
  {
    name: "React JS Development",
    issuer: "Lernx.io",
    detail: "React JS",
    date: "Aug 2023",
    url: "https://drive.google.com/file/d/1XCYxoZ4ev90P2M5mCeMLxL-Nmpg-ggp7/view?usp=sharing",
  },
];

export const publication = {
  title: "Chat Kanoon: a multilingual GenAI legal assistant",
  venue: "Published research paper",
  url: "https://doi.org/10.52783/jes.3000",
};

// Sticky note on the board: what you're learning right now
export const learningNow = ["DevOps", "Security", "AI automation"];

// Jobs, newest first. Each highlight = a product you worked on + what you did.
export const experience = [
  {
    title: "Software Developer",
    date: "Apr 2025 – Present",
    company: { name: "RABS Net Solutions Pvt. Ltd.", url: "https://rabsnetsolutions.com/" },
    location: "Jogeshwari, Mumbai",
    // Big numbers shown as sticker cards beside the timeline
    stats: [
      { value: "200+", label: "domains tracked in RABS Workspace" },
      { value: "12+", label: "CRM modules with production issues fixed" },
      { value: "4", label: "products built & shipped" },
      { value: "Apr '25", label: "full-time since" },
    ],
    stack: ["React.js", "Next.js", "React Native (CLI)", "Node.js", "Express.js", "MySQL", "aaPanel", "MUI", "Bootstrap", "Firebase"],
    highlights: [
      {
        project: "LeadBoat CRM",
        text: "Contributed to the redevelopment of this client-facing CRM platform by building loan management, Help Center, dashboard, and Firebase-based notification modules, resolving critical production issues across 12+ modules.",
      },
      {
        project: "LeadBoat - Lead Management",
        text: "Enhanced this integrated lead management system by implementing automated data migration and ticket lifecycle workflows, improving client communication and operational tracking via Git/GitHub workflows.",
      },
      {
        project: "RABS Workspace",
        text: "Built a full-stack React Native (CLI) app to streamline domain and server management, enabling centralized tracking of 200+ domains, expiry timelines, and website health with RBAC, real-time alerts, and one-click client communication.",
      },
      {
        project: "ZiBoard",
        text: "Developed a multi-quiz business assessment platform, structuring backend workflows for distinct quiz instructions and scoring logic alongside auto-save session handling and real-time admin monitoring dashboards.",
      },
    ],
  },
];

export const projects = [
  {
    name: "Camporia",
    url: "https://camporia-38xz.onrender.com/",
    description:
      "A campsite booking platform for India. Explore destinations, compare verified camps, and book a trip in a few clicks, from search to checkout.",
    stack: ["MongoDB", "Express.js", "React", "Node.js"],
    // Optional line under the description (leave it out for projects that don't need it)
    note: "This is just the booking flow. Sign up for free on the live site to explore everything else Camporia has to offer.",
    // Screenshots + click positions made by `npm run record:camporia`
    recording: camporiaRecording.steps,
  },
];

// Contact form is sent to Formspree (https://formspree.io)
export const contactFormEndpoint = "https://formspree.io/f/xqalpvwl";
