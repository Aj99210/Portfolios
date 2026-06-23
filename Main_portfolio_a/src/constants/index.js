import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  python,
  sql,
  leetCode,
  gitHub,
  linkedIn,
  webDesign,
  reactDeveloper,
  fullstackDeveloper,
  robot,
  thinking,
  goodSalt,
  reyes,
  weatherknight,
  stoneage,
  funquiz,
  budgetbuddy,
  mezcalbook,
  stasios,
  Mike,
  Nicole,
  Danny,
  summario,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About Me",
  },
  {
    id: "works",
    title: "Portfolio",
  },
  {
    id: "resume",
    title: "Resume",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Game Developer",
    icon: robot,
  },
  {
    title: "Web & SaaS Builder",
    icon: webDesign,
  },
  {
    title: "Full Stack Developer",
    icon: fullstackDeveloper,
  },
  {
    title: "3D Artist & Creative Coder",
    icon: thinking,
  },
  {
    title: "Data Analyst",
    icon: webDesign,
  },
  {
    title: "Data Scientist",
    icon: thinking,
  },
  {
    title: "Business Intelligence Analyst",
    icon: robot,
  },
  {
    title: "AI Solutions Builder",
    icon: fullstackDeveloper,
  },
];

const technologies = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Redux Toolkit",
    icon: redux,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "SQL",
    icon: sql,
  },
  {
    name: "git",
    icon: git,
  },
  {
    name: "figma",
    icon: figma,
  },
  {
    name: "Python",
    icon: python,
  },
];

const experiences = [
  {
    title: "Hackathon Champion",
    company_name: "Multiple Competitions",
    icon: goodSalt,
    iconBg: "#B6CECE",
    date: "Present",
    points: [
      "Won multiple hackathons competing against senior students with innovative software solutions.",
      "Built EventPro — a full desktop event management system in C with GTK under extreme time pressure, featuring CRUD, file persistence, statistics, and a modern UI.",
      "Created Sonet — a large-scale C++ social networking desktop application with authentication, groups, blockchain concepts, Supabase integration, and premium UI. Hackathon winning project.",
      "Thrive under pressure — hackathons, competitions, deadlines, and impossible timelines motivate me instead of scaring me.",
    ],
  },
  {
    title: "Freelance Developer",
    company_name: "Client Projects",
    icon: reyes,
    iconBg: "#E6DEDD",
    date: "Present",
    points: [
      "Developed SadakSense AI — an AI-powered road damage detection platform utilizing computer vision for smart city infrastructure monitoring.",
      "First freelance income earned through delivering production-ready client work.",
      "Developed StoneAge Survival — a local multiplayer survival adventure game set in a stylized prehistoric world using the Godot engine.",
      "Created Zest — a development studio platform designed to help startups and students build products with simplicity and speed.",
    ],
  },
  {
    title: "Creative Technologist",
    company_name: "Personal & Creative Projects",
    icon: goodSalt,
    iconBg: "#B6CECE",
    date: "Present",
    points: [
      "Created multiple Snapchat AR lenses during school that reached millions of plays and views — first experience creating software used by large numbers of real people.",
      "Learning game development through Godot Engine with a focus on gameplay systems, world building, environmental storytelling, and immersion.",
      "Created multiple self-made 3D assets from scratch in Blender — modeling, texturing, materials, and shaders — integrated into Godot.",
      "Building The God Paradox — a psychological game where player expectations are intentionally subverted, featuring VFX, lore, environmental storytelling, and dynamic effects.",
    ],
  },
];

const testimonials = [];

const projects = [
  {
    name: "The God Paradox",
    description:
      "A psychological game where player expectations are intentionally subverted. A morality test disguised as a simple arcade game, built with Godot, Blender, VFX, lore, and environmental storytelling. One of my most ambitious creative projects.",
    tags: [
      {
        name: "Godot",
        color: "blue-text-gradient",
      },
      {
        name: "Blender",
        color: "pink-text-gradient",
      },
      {
        name: "VFX",
        color: "orange-text-gradient",
      },
    ],
    image: stasios,
    source_code_link: "https://github.com/Aj99210",
    deployed_site_link: "https://github.com/Aj99210",
  },
  {
    name: "DocuVault",
    description:
      "Blockchain-secured AI document verification platform combining OCR, AI, cryptography, blockchain, and fraud detection. Focused on solving real-world document authenticity problems with enterprise-grade security.",
    tags: [
      {
        name: "Blockchain",
        color: "blue-text-gradient",
      },
      {
        name: "AI",
        color: "pink-text-gradient",
      },
      {
        name: "OCR",
        color: "orange-text-gradient",
      },
      {
        name: "Cryptography",
        color: "green-text-gradient",
      },
    ],
    image: summario,
    source_code_link: "https://github.com/Aj99210",
    deployed_site_link: "https://github.com/Aj99210",
  },
  {
    name: "Sonet",
    description:
      "Large-scale C++ social networking desktop application featuring authentication, groups, contacts, blockchain concepts, Supabase integration, premium UI, analytics, multiple plans, and splash animations. Hackathon winning project.",
    tags: [
      {
        name: "C++",
        color: "blue-text-gradient",
      },
      {
        name: "Supabase",
        color: "pink-text-gradient",
      },
      {
        name: "Blockchain",
        color: "orange-text-gradient",
      },
    ],
    image: mezcalbook,
    source_code_link: "https://github.com/Aj99210",
    deployed_site_link: "https://github.com/Aj99210",
  },
  {
    name: "EventPro",
    description:
      "Desktop event management software built entirely in C with GTK. Features CRUD operations, file persistence, statistics, modern UI, notifications, search, and sorting. Built under intense hackathon pressure.",
    tags: [
      {
        name: "C",
        color: "blue-text-gradient",
      },
      {
        name: "GTK",
        color: "pink-text-gradient",
      },
      {
        name: "Desktop",
        color: "orange-text-gradient",
      },
    ],
    image: budgetbuddy,
    source_code_link: "https://github.com/Aj99210",
    deployed_site_link: "https://github.com/Aj99210",
  },
  {
    name: "StoneAge Survival",
    description:
      "A local multiplayer survival adventure set in a stylized prehistoric world. Gather resources, craft tools, battle wild creatures, and survive together in an evolving low-poly environment built entirely in Godot.",
    tags: [
      {
        name: "Godot",
        color: "blue-text-gradient",
      },
      {
        name: "LowPoly",
        color: "pink-text-gradient",
      },
      {
        name: "Survival",
        color: "green-text-gradient",
      },
    ],
    image: stoneage,
    source_code_link: "https://github.com/Aj99210",
    deployed_site_link: "https://github.com/Aj99210",
  },
  {
    name: "SadakSense AI",
    description:
      "An AI-powered road damage detection platform that identifies potholes and road defects from images using computer vision. Designed to assist smart cities and local authorities with faster infrastructure monitoring and maintenance.",
    tags: [
      {
        name: "MachineLearning",
        color: "blue-text-gradient",
      },
      {
        name: "OpenCV",
        color: "pink-text-gradient",
      },
      {
        name: "DeepLearning",
        color: "green-text-gradient",
      },
    ],
    image: funquiz,
    source_code_link: "https://github.com/Aj99210",
    deployed_site_link: "https://github.com/Aj99210",
  },
];

const Icons = [
  {
    name: "logo-github",
    link: "https://github.com/Aj99210",
    image: gitHub,
  },
  {
    name: "logo-linkedin",
    link: "https://www.linkedin.com/in/ajay-kumar-8b5322359/",
    image: linkedIn,
  },
];

export { services, technologies, experiences, testimonials, projects, Icons };
