export const PROFILE = {
  fullName: "Janba Narayan Gholase",
  displayName: "Janba Gholase",
  title: "Software Engineer",
  secondaryTitles: "Full-Stack Developer | Android Developer",
  location: "Navi Mumbai, India",
  email: "surajgholase41@gmail.com",
  linkedin: "https://www.linkedin.com/in/janba-gholase5/",
  github: "https://github.com/Surajgholase",
  resumePath: "/Janba_Gholase_Resume.pdf",
  availability: "Available for Opportunities",
  heroTagline:
    "Building meaningful digital experiences through clean code and modern engineering.",
  heroSupporting:
    "I build modern web and mobile applications, combining thoughtful engineering, scalable backend systems, and intuitive user experiences.",
  introShort:
    "I'm a Software Engineer with over a year of internship experience building modern web and mobile applications. I enjoy developing scalable backend systems, responsive frontend experiences, and reliable Android applications using modern technologies.",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
] as const;

export const HERO_HIGHLIGHTS = [
  {
    value: "1+",
    unit: "Year",
    label: "Internship Experience across Web & Android",
  },
  {
    value: "Full-Stack",
    unit: "& Mobile",
    label: "APIs, Databases, React & Android Studio",
  },
  {
    value: "Navi Mumbai",
    unit: "India",
    label: "Open to Software Engineering Roles",
  },
] as const;

export const HERO_COUNTERS = [
  {
    target: 1,
    suffix: "+",
    unit: "Year",
    label: "Internship experience across web & Android",
  },
  {
    target: 2,
    suffix: "",
    unit: "Internships",
    label: "Next Innovations & AIValytics engineering teams",
  },
  {
    target: 9,
    suffix: "+",
    unit: "Projects",
    label: "Shipped web platforms & Android applications",
  },
] as const;

export interface CapabilityCard {
  index: string;
  title: string;
  description: string;
  tags: string[];
}

export const CAPABILITY_CARDS: CapabilityCard[] = [
  {
    index: "01",
    title: "Frontend Engineering",
    description:
      "Responsive, accessible interfaces built with React.js, Next.js, TypeScript, Tailwind CSS, and modern state patterns.",
    tags: ["React.js", "Next.js", "TypeScript"],
  },
  {
    index: "02",
    title: "Backend & REST APIs",
    description:
      "Structured server logic, session authentication, protected routes, and microservices-friendly REST endpoints.",
    tags: ["Node.js", "Express.js", "REST"],
  },
  {
    index: "03",
    title: "Database Design",
    description:
      "Schema modeling, indexing, and caching across SQL and NoSQL stores to keep query latency low under real load.",
    tags: ["PostgreSQL", "MongoDB", "SQLite"],
  },
  {
    index: "04",
    title: "Android Applications",
    description:
      "Native mobile experiences engineered in Java and Android Studio with clean navigation and real-time sync.",
    tags: ["Java", "Android Studio", "XML"],
  },
  {
    index: "05",
    title: "Firebase & Real-Time",
    description:
      "Authentication flows, Cloud Firestore queries, and Socket.io messaging pipelines tuned for low-latency updates.",
    tags: ["Firebase", "Firestore", "Socket.io"],
  },
  {
    index: "06",
    title: "Testing & Delivery",
    description:
      "API validation in Postman, unit and integration testing, Git workflows, Docker basics, and Agile collaboration.",
    tags: ["Postman", "GitHub Actions", "Docker"],
  },
];

export const FAQ_ITEMS = [
  {
    question: "What kind of roles are you currently looking for?",
    answer:
      "I am open to Software Engineer, Full-Stack Developer, Backend Developer, and Android Developer opportunities—both full-time roles and high-impact engineering internships.",
  },
  {
    question: "Where are you based, and are you open to relocation or remote work?",
    answer:
      "I am based in Navi Mumbai, India, and I am open to on-site, hybrid, and remote engineering teams.",
  },
  {
    question: "What is your strongest day-to-day technical stack?",
    answer:
      "On the web side, I primarily build with React.js, Next.js, TypeScript, Tailwind CSS, Node.js, and Express.js. For data and backend services, I work with SQLite, PostgreSQL, MySQL, MongoDB, Redis, and Firebase/Cloud Firestore. For mobile, I build native Android apps using Java and Android Studio.",
  },
  {
    question: "How much hands-on industry experience do you have?",
    answer:
      "I have over a year of combined internship experience—currently working as a Software Engineer Intern at Next Innovations Pvt. Ltd. (building web and Android client projects with Firebase) and previously as a Full Stack Developer Intern at AIValytics (building React/Node/TypeScript modules and RESTful APIs).",
  },
  {
    question: "How do you approach performance and API reliability?",
    answer:
      "During my internships, I improved real-time Firestore retrieval performance by 25% and reduced API response latency by roughly 25% through schema design, indexing, and caching. I also validate endpoints systematically with Postman, unit tests, and peer code reviews.",
  },
  {
    question: "What is the best way to reach you?",
    answer:
      "Use the contact form below or email me directly at surajgholase41@gmail.com. You can also connect with me on LinkedIn or explore my code repositories on GitHub.",
  },
] as const;

export const MARQUEE_DISCIPLINES = [
  "Software Engineering",
  "Full-Stack Web Development",
  "Android Development",
  "RESTful APIs",
  "React.js & Next.js",
  "Node.js & Express.js",
  "Firebase & Cloud Firestore",
  "SQL & NoSQL Databases",
  "Clean Architecture",
] as const;

export const ABOUT_PARAGRAPHS = [
  "I'm Janba Gholase, a Software Engineer with over a year of internship experience across full-stack web and Android application development.",
  "I enjoy transforming ideas into functional software through clean architecture, efficient backend systems, responsive interfaces, and reliable integrations.",
  "My experience includes building web modules, developing RESTful APIs, integrating Firebase services, optimizing application performance, and collaborating with Agile development teams.",
  "I continuously explore modern technologies and enjoy solving real-world engineering problems.",
] as const;

export const ABOUT_FACTS = [
  { label: "Full Name", value: "Janba Narayan Gholase" },
  { label: "Specialization", value: "Full-Stack & Android" },
  { label: "Base", value: "Navi Mumbai, India" },
  { label: "Degree", value: "BCA · 8.7 / 10 (2023–2026)" },
] as const;

export interface ExperienceItem {
  index: string;
  role: string;
  company: string;
  location: string;
  period: string;
  status?: string;
  highlights: string[];
  metrics: { value: string; label: string }[];
  technologies: string[];
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    index: "01",
    role: "Software Engineer Intern",
    company: "Next Innovations Pvt. Ltd.",
    location: "Kolhapur, Maharashtra, India",
    period: "April 2026 – Present",
    status: "Current",
    highlights: [
      "Built mobile and web applications using Java, Android Studio, HTML, CSS and JavaScript across 3+ client projects.",
      "Integrated Firebase Authentication and Firestore database, improving real-time data retrieval performance by 25%.",
      "Collaborated in a 4-member Agile team to design, develop and deploy responsive solutions on schedule.",
    ],
    metrics: [
      { value: "3+", label: "Client Projects" },
      { value: "25%", label: "Faster Data Retrieval" },
      { value: "4", label: "Member Agile Team" },
    ],
    technologies: [
      "Java",
      "Android Studio",
      "HTML",
      "CSS",
      "JavaScript",
      "Firebase Auth",
      "Cloud Firestore",
      "Agile",
    ],
  },
  {
    index: "02",
    role: "Full Stack Developer Intern",
    company: "AIValytics",
    location: "Kolhapur, Maharashtra, India",
    period: "November 2025 – March 2026",
    highlights: [
      "Built and maintained 5+ responsive web modules using React.js, Node.js and TypeScript.",
      "Designed, tested and integrated RESTful APIs for 4+ backend services following microservices principles.",
      "Validated API endpoints using Postman and unit tests.",
      "Reduced API response latency by approximately 25% through database schema design, indexing and caching.",
      "Participated in Agile development and code reviews.",
    ],
    metrics: [
      { value: "5+", label: "Web Modules" },
      { value: "4+", label: "Backend Services" },
      { value: "~25%", label: "Lower API Latency" },
    ],
    technologies: [
      "React.js",
      "Node.js",
      "TypeScript",
      "RESTful APIs",
      "Microservices",
      "Postman",
      "Unit Testing",
      "Indexing & Caching",
    ],
  },
];

export const EDUCATION = [
  {
    index: "01",
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Sanjay Ghodawat University, Kolhapur",
    period: "2023 – 2026",
    scoreLabel: "Academic Score",
    score: "8.7 / 10",
  },
  {
    index: "02",
    degree: "Higher Secondary Certificate (HSC)",
    institution: "R.K. Junior College, Gadhinglaj",
    period: "March 2023",
    scoreLabel: "Percentage",
    score: "72%",
  },
] as const;

export type ProjectCategory = "all" | "featured" | "web" | "mobile";

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: "featured" | "web" | "mobile";
  categoryLabel: string;
  description: string;
  features: string[];
  stack: string[];
  image?: string;
  imageAlt?: string;
  previewType?: "real-image" | "udaan-schematic";
  github?: string;
  liveUrl?: string;
  year?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "real-estate-admin",
    index: "01",
    title: "Real Estate Website with Admin Panel",
    subtitle: "Full-Stack Platform & Live Content Management",
    category: "featured",
    categoryLabel: "Featured · Full-Stack",
    description:
      "A full-stack, responsive real estate platform featuring dynamic property content, amenities, FAQs, construction timelines, connectivity information, and enquiry functionality.",
    features: [
      "Dynamic content loaded through REST APIs",
      "Database integration with SQLite",
      "Validated enquiry forms",
      "Secure admin dashboard",
      "Session-based authentication",
      "Protected API routes",
      "Live content management",
      "Add, edit and delete functionality",
    ],
    stack: ["React.js", "Tailwind CSS", "Node.js", "Express.js", "SQLite"],
    image: "/real-estate.png",
    imageAlt: "Real Estate Website interface screenshot showing LuxeVilla Heights",
    previewType: "real-image",
    github: "https://github.com/Surajgholase/Real-Estate-Website",
  },
  {
    id: "udaan-jobs",
    index: "02",
    title: "Udaan Jobs — Job Portal",
    subtitle: "Five-Page Responsive Job Discovery Portal",
    category: "featured",
    categoryLabel: "Featured · Frontend",
    description:
      "A five-page responsive job portal featuring dynamically rendered job listings across eight categories.",
    features: [
      "Dynamic job cards across eight categories",
      "Bookmark functionality using localStorage",
      "Sticky navigation",
      "Scroll-reveal animations",
      "Animated counters",
      "Testimonial slider",
      "Client-side form validation",
    ],
    stack: ["HTML5", "CSS3", "Bootstrap 5", "JavaScript ES6"],
    previewType: "udaan-schematic",
  },
  {
    id: "ai-classroom",
    index: "03",
    title: "AI Classroom",
    subtitle: "AI-Powered Virtual Learning Platform",
    category: "web",
    categoryLabel: "Web App · AI",
    description:
      "Intelligent virtual classroom powered by OpenAI featuring interactive Q&A, automated content generation, and personalized study paths.",
    features: [
      "Interactive AI Q&A assistant",
      "Auto-generated learning content",
      "Personalized study paths",
      "Modern authentication flow",
    ],
    stack: ["React", "OpenAI API", "Node.js", "MongoDB"],
    image: "/ai-classroom.png",
    imageAlt: "AI Classroom web application login screen screenshot",
    previewType: "real-image",
    github: "https://github.com/Surajgholase/Ai-Classroom",
    year: "2024",
  },
  {
    id: "chat-portal",
    index: "04",
    title: "Chat Portal",
    subtitle: "Real-Time Messaging Platform",
    category: "web",
    categoryLabel: "Web App · Real-Time",
    description:
      "Real-time messaging web application with public and private channels, instant updates via Socket.io, and a clean conversational interface.",
    features: [
      "Public and private messaging channels",
      "Instant message delivery via Socket.io",
      "Clean dark conversational interface",
      "Full-stack Node.js and MongoDB persistence",
    ],
    stack: ["React", "Socket.io", "Node.js", "MongoDB"],
    image: "/chat-portal.png",
    imageAlt: "Chat Portal conversational interface screenshot",
    previewType: "real-image",
    github: "https://github.com/Surajgholase/Chat-portal",
    year: "2024",
  },
  {
    id: "blood-bank-system",
    index: "05",
    title: "Blood Bank System",
    subtitle: "Donor & Inventory Management Dashboard",
    category: "web",
    categoryLabel: "Web App · Management",
    description:
      "Management dashboard for blood banks covering donor registration, unit inventory tracking across blood groups, and hospital request workflows.",
    features: [
      "Donor eligibility and registration tracking",
      "Blood group inventory overview",
      "Hospital and individual request workflows",
      "Admin dashboard reporting",
    ],
    stack: ["PHP", "MySQL"],
    image: "/blood_bank.png",
    imageAlt: "Blood Bank management system dashboard screenshot",
    previewType: "real-image",
    year: "2023",
  },
];

export const MOBILE_PROJECTS: ProjectItem[] = [
  {
    id: "talking-buddy",
    index: "01",
    title: "Talking Buddy",
    subtitle: "AI Mobile Assistant",
    category: "mobile",
    categoryLabel: "Android · AI",
    description:
      "Android mobile assistant built in Java and XML with OpenAI integration and Firebase backend support.",
    features: ["Conversational AI chat", "Conversation history", "Firebase backend"],
    stack: ["Java", "XML", "OpenAI", "Firebase"],
    image: "/1.jpg",
    imageAlt: "Talking Buddy Android application screens",
    previewType: "real-image",
  },
  {
    id: "capital-guide",
    index: "02",
    title: "Capital Guide",
    subtitle: "Finance Companion App",
    category: "mobile",
    categoryLabel: "Mobile · Finance",
    description:
      "Cross-platform finance application built with Flutter and Dart featuring risk assessment and market tracking views.",
    features: ["Risk assessment flow", "Market tracking UI", "Guided advisor chat"],
    stack: ["Flutter", "Dart"],
    image: "/2.jpg",
    imageAlt: "Capital Guide Flutter application screens",
    previewType: "real-image",
  },
  {
    id: "quick-notes",
    index: "03",
    title: "Quick Notes",
    subtitle: "Personal Notes App",
    category: "mobile",
    categoryLabel: "Android · Productivity",
    description:
      "Lightweight Android note-taking application built with Java, XML, and Firebase for quick capture and retrieval.",
    features: ["Create and view notes", "Clean distraction-free editor", "Firebase storage"],
    stack: ["Java", "XML", "Firebase"],
    image: "/3.jpg",
    imageAlt: "Quick Notes Android application screens",
    previewType: "real-image",
  },
  {
    id: "chattie",
    index: "04",
    title: "Chattie",
    subtitle: "Private Messaging App",
    category: "mobile",
    categoryLabel: "Android · Messaging",
    description:
      "Real-time Android messaging app for private room-based conversations using Java, XML, and Firebase.",
    features: ["Room code authentication", "Private conversations", "Firebase real-time sync"],
    stack: ["Java", "Firebase", "XML"],
    image: "/4.jpg",
    imageAlt: "Chattie Android messaging application screens",
    previewType: "real-image",
  },
];

export interface SkillGroup {
  index: string;
  title: string;
  description: string;
  skills: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    index: "01",
    title: "Programming Languages",
    description: "Core typed, scripting, and query languages used across backend, web, and mobile work.",
    skills: ["Java", "Python", "JavaScript ES6+", "TypeScript", "C#", "SQL", "PHP"],
  },
  {
    index: "02",
    title: "Frontend Development",
    description: "Accessible, responsive user interfaces crafted with modern component architectures.",
    skills: [
      "React.js",
      "Next.js",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Bootstrap",
      "Responsive Design",
    ],
  },
  {
    index: "03",
    title: "Backend Development",
    description: "Structured API services, authentication flows, and server-side business logic.",
    skills: ["Node.js", "Express.js", "RESTful APIs"],
  },
  {
    index: "04",
    title: "Databases",
    description: "Relational, document, embedded, caching, and cloud-hosted data stores.",
    skills: [
      "MySQL",
      "PostgreSQL",
      "MongoDB",
      "SQLite",
      "Redis",
      "Firebase",
      "Cloud Firestore",
    ],
  },
  {
    index: "05",
    title: "Android Development",
    description: "Native Android applications built for real-time reliability and smooth UI performance.",
    skills: ["Java", "Android Studio"],
  },
  {
    index: "06",
    title: "Tools & DevOps",
    description: "Version control, automation workflows, containerization, and API verification tools.",
    skills: [
      "Git",
      "GitHub",
      "GitHub Actions",
      "Docker",
      "Postman",
      "Azure Fundamentals",
    ],
  },
  {
    index: "07",
    title: "Engineering Practices",
    description: "Collaborative workflows and testing discipline that keep codebases maintainable.",
    skills: [
      "Agile Development",
      "Code Reviews",
      "Unit Testing",
      "Integration Testing",
      "API Testing",
      "Debugging",
      "Technical Documentation",
    ],
  },
];

export const PROCESS_STEPS = [
  {
    number: "01",
    title: "Discover",
    description:
      "Understand the problem, business requirements, and user needs.",
  },
  {
    number: "02",
    title: "Plan",
    description:
      "Define the architecture, technology stack, and development strategy.",
  },
  {
    number: "03",
    title: "Build",
    description:
      "Develop responsive interfaces, backend systems, and reliable integrations.",
  },
  {
    number: "04",
    title: "Optimize",
    description:
      "Test, debug, improve performance, and refine the application.",
  },
  {
    number: "05",
    title: "Deliver",
    description:
      "Deploy reliable solutions and continuously improve the experience.",
  },
] as const;
