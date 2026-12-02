import {
  FaCode,
  FaServer,
  FaDatabase,
  FaMobileAlt,
  FaReact,
  FaTools,
  FaNodeJs,
  FaCloudUploadAlt,
  FaGamepad,
  FaBookOpen,
  FaFutbol,
} from "react-icons/fa";
import { FaRocket } from "react-icons/fa6";
import {
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiShadcnui,
  SiBootstrap,
  SiNodedotjs,
  SiExpress,
  SiSocketdotio,
  SiJsonwebtokens,
  SiPostgresql,
  SiMongodb,
  SiPrisma,
  SiMongoose,
  SiRedis,
  SiGit,
  SiGithub,
  SiVercel,
  SiRender,
} from "react-icons/si";
import { RiTailwindCssFill } from "react-icons/ri";

export const profileInfo = {
  name: "Md. Mahinur Rahman Milon",
  shortName: "Mahinur Milon",
  designation: "Full Stack Developer",
  tagline:
    "I design and engineer fast, scalable, and human-centered full-stack web applications using Next.js, React, TypeScript, Node.js, and PostgreSQL.",
  resumeSummary:
    "Full-Stack Developer with a solid foundation in Computer Science and strong hands-on expertise across modern web technologies. Proficient in building scalable, production-ready applications using TypeScript, Next.js, React, Node.js, PostgreSQL, and Prisma, alongside the core MERN stack. Adept at designing clean RESTful APIs, type-safe database schemas, and responsive, user-focused web interfaces. Passionate about writing clean, maintainable code, optimizing system performance, and solving real-world engineering challenges.",
  email: "milonmondolmd33@gmail.com",
  phone: "01723398707",
  whatsapp: "01723398707",
  whatsappAppLink:
    "whatsapp://send?phone=8801723398707&text=Hi%20Mahinur%2C%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20connect!",
  whatsappLink:
    "https://wa.me/8801723398707?text=Hi%20Mahinur%2C%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20connect!",
  location: "Dhaka, Bangladesh",
  resumeUrl: "/Mahinur_Milon_Resume.pdf",
  socials: {
    github: "https://github.com/milon1000000",
    linkedin: "https://www.linkedin.com/in/md-mahinur-rahman-milon-a70748317",
    facebook: "https://www.facebook.com/share/1KombUH9QW",
  },
};

export const aboutDetails = {
  journey:
    "My programming journey began with a deep curiosity about how websites work under the hood. Starting from HTML, CSS, and vanilla JavaScript, I quickly fell in love with solving real-world problems through code. Over time, I progressed into full-stack engineering—mastering React, Next.js, TypeScript, Node.js, Express, and relational/NoSQL databases like PostgreSQL (with Prisma ORM) and MongoDB.",
  workStyle:
    "I genuinely enjoy building complete, end-to-end products—from crafting clean, responsive, accessible interfaces with Tailwind CSS and shadcn/ui to architecting secure REST APIs, role-based access control, payment integrations, and Redis-cached backend services.",
  personality:
    "Outside of coding, I am a curious learner who enjoys collaborating with people, staying active through sports, and exploring new ideas and everyday problem-solving.",
  hobbies: [
    { label: "Cricket & Football", icon: FaFutbol },
    { label: "Tech Reading", icon: FaBookOpen },
    { label: "Strategy Gaming", icon: FaGamepad },
  ],
};

export const aboutInfo = [
  {
    icon: FaCode,
    title: "Full Stack Development",
    description:
      "Building end-to-end, scalable web applications with Next.js, React, TypeScript, and Node.js.",
  },
  {
    icon: FaServer,
    title: "Backend & REST APIs",
    description:
      "Designing secure and robust backend systems with Express.js, JWT authentication, and Socket.io.",
  },
  {
    icon: FaDatabase,
    title: "Database & ORM",
    description:
      "Architecting relational & NoSQL databases using PostgreSQL, MongoDB, and Prisma ORM.",
  },
  {
    icon: FaRocket,
    title: "Caching & Performance",
    description:
      "Optimizing speed and scalability using Redis caching, SSR/ISR in Next.js, and efficient queries.",
  },
  {
    icon: FaMobileAlt,
    title: "Modern UI/UX Design",
    description:
      "Crafting responsive, accessible, and elegant user interfaces with Tailwind CSS and shadcn/ui.",
  },
  {
    icon: FaCloudUploadAlt,
    title: "Deployment",
    description:
      "Managing version control via Git/GitHub and deploying reliable full-stack apps on Vercel & Render.",
  },
];

export const skills = [
  {
    title: "Frontend Development",
    icon: FaReact,
    description:
      "Building responsive, accessible, and interactive user interfaces with modern frameworks.",
    tags: [
      {
        name: "JavaScript",
        level: 92,
        link: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
        icon: SiJavascript,
      },
      {
        name: "TypeScript",
        level: 85,
        link: "https://www.typescriptlang.org",
        icon: SiTypescript,
      },
      {
        name: "React",
        level: 92,
        link: "https://react.dev",
        icon: SiReact,
      },
      {
        name: "Next.js",
        level: 88,
        link: "https://nextjs.org",
        icon: SiNextdotjs,
      },
      {
        name: "Tailwind CSS",
        level: 94,
        link: "https://tailwindcss.com",
        icon: SiTailwindcss,
      },
      {
        name: "shadcn/ui",
        level: 86,
        link: "https://ui.shadcn.com",
        icon: SiShadcnui,
      },
      {
        name: "Bootstrap",
        level: 80,
        link: "https://getbootstrap.com",
        icon: SiBootstrap,
      },
    ],
  },
  {
    title: "Backend Development",
    icon: FaServer,
    description:
      "Creating secure, maintainable server-side applications and RESTful APIs.",
    tags: [
      {
        name: "Node.js",
        level: 88,
        link: "https://nodejs.org",
        icon: SiNodedotjs,
      },
      {
        name: "Express.js",
        level: 90,
        link: "https://expressjs.com",
        icon: SiExpress,
      },
      {
        name: "Socket.io",
        level: 80,
        link: "https://socket.io",
        icon: SiSocketdotio,
      },
      {
        name: "JWT Authentication",
        level: 88,
        link: "https://jwt.io",
        icon: SiJsonwebtokens,
      },
    ],
  },
  {
    title: "Database Management",
    icon: FaDatabase,
    description:
      "Designing and optimizing relational and NoSQL databases for performance and scale.",
    tags: [
      {
        name: "PostgreSQL",
        level: 85,
        link: "https://www.postgresql.org",
        icon: SiPostgresql,
      },
      {
        name: "MongoDB",
        level: 88,
        link: "https://www.mongodb.com",
        icon: SiMongodb,
      },
      {
        name: "Prisma",
        level: 86,
        link: "https://www.prisma.io",
        icon: SiPrisma,
      },
      {
        name: "Mongoose",
        level: 85,
        link: "https://mongoosejs.com",
        icon: SiMongoose,
      },
      {
        name: "Redis",
        level: 78,
        link: "https://redis.io",
        icon: SiRedis,
      },
    ],
  },
  {
    title: "Tools & Deployment",
    icon: FaTools,
    description:
      "Managing version control, API testing, and deploying production apps to cloud platforms.",
    tags: [
      {
        name: "Git",
        level: 90,
        link: "https://git-scm.com",
        icon: SiGit,
      },
      {
        name: "GitHub",
        level: 90,
        link: "https://github.com",
        icon: SiGithub,
      },
      {
        name: "Vercel",
        level: 92,
        link: "https://vercel.com",
        icon: SiVercel,
      },
      {
        name: "Render",
        level: 85,
        link: "https://render.com",
        icon: SiRender,
      },
    ],
  },
];

export const resumeSkills = [
  { label: "Languages", value: "JavaScript (ES6+), TypeScript, HTML5, CSS3" },
  { label: "Frontend", value: "React.js, Next.js, Tailwind CSS, shadcn/ui, Bootstrap" },
  { label: "Backend", value: "Node.js, Express.js, REST API design, Authentication (JWT)" },
  { label: "Database", value: "MongoDB, Mongoose, MySQL, PostgreSQL, Prisma" },
  { label: "Tools & Platforms", value: "Git & GitHub, Postman, Vercel, Cloudinary, VS Code" },
  { label: "Currently Learning", value: "Docker" },
];

export const educationList = [
  {
    degree: "Diploma in Engineering",
    institution: "Computer Science and Technology",
    duration: "2022 – 2026",
    status: "Diploma Engineering",
    description:
      "Focused on core computer science foundations including programming, Data Structures, Algorithms, Database Management Systems, Software Engineering, and Web Technologies.",
    highlights: [
      "Computer Science and Technology",
      "Built multiple full-stack academic and personal web applications",
    ],
  },
];

export const certificationsList = [
  {
    title: "Complete Web Development Course",
    issuer: "Programming Hero",
    description:
      "Comprehensive hands-on full-stack training covering HTML, CSS, JavaScript, React, Node.js, Express, MongoDB, and modern web deployment.",
  },
];


export const projects = [
  {
    slug: "devassess-pro",
    title: "DevAssess Pro — Developer Assessment Platform",
    shortDescription:
      "A technical screening and live coding assessment platform with isolated Node.js VM grading, coding & MCQ question banks, tokenized invites, and real-time anti-cheat proctoring.",
    description:
      "DevAssess Pro is a full-stack technical screening and developer assessment platform built for engineering teams and candidates. It combines curated Coding & MCQ question banks, tokenized email invitations, isolated Node.js VM code execution with hidden test-case grading, dedicated Candidate & Admin portals, and a live Anti-Cheat & Proctor Monitor that logs suspicious activity.",
    image: "/devassess-1.jpg",
    images: [
      "/devassess-1.jpg",
      "/devassess-2.jpg",
      "/devassess-3.jpg",
      "/devassess-4.jpg",
    ],
    tech: [
      { name: "Next.js", link: "https://nextjs.org", icon: SiNextdotjs },
      { name: "TypeScript", link: "https://www.typescriptlang.org", icon: SiTypescript },
      { name: "Tailwind", link: "https://tailwindcss.com", icon: RiTailwindCssFill },
      { name: "shadcn/ui", link: "https://ui.shadcn.com", icon: SiShadcnui },
      { name: "Node.js", link: "https://nodejs.org", icon: FaNodeJs },
      { name: "Express.js", link: "https://expressjs.com", icon: SiExpress },
      { name: "PostgreSQL", link: "https://www.postgresql.org", icon: SiPostgresql },
      { name: "Prisma", link: "https://www.prisma.io", icon: SiPrisma },
    ],
    icons: [SiNextdotjs, SiTypescript, RiTailwindCssFill, SiShadcnui, FaNodeJs, SiExpress, SiPostgresql, SiPrisma],
    demo: "https://devassess-pro.vercel.app/",
    code: "https://github.com/milon1000000/Developer-Assessment-Platform-frontend",
    highlights: [
      "Built live coding & MCQ screening with isolated Node.js VM execution, automated hidden test-case grading, and tokenized email invites.",
      "Engineered a live Anti-Cheat & Proctor Monitor tracking candidate tab-switching, copy-paste attempts, and audit trail telemetry across Candidate and Admin portals.",
    ],
    challenges: [
      "Implementing reliable live anti-cheat telemetry—detecting when a candidate switches browser tabs or loses window focus (visibilitychange/blur events) and capturing copy-paste attempts in real time without false positives.",
      "Executing untrusted candidate JavaScript solutions safely inside an isolated Node.js VM sandbox with strict execution timeouts and hidden test-case grading.",
      "Building role-separated analytics dashboards and audit log pipelines across Candidate, Recruiter, and Super Admin portals.",
    ],
    improvements: [
      "Expand sandbox execution support to multi-language compilers including Python, C++, and Go.",
      "Add AI-assisted code quality & time-complexity review summaries for recruiters.",
      "Introduce optional webcam/screen proctoring snapshots and live collaborative pair-programming interviews.",
    ],
  },
  {
    slug: "housing-management",
    title: "Housing-Management Project",
    shortDescription:
      "A full-stack housing and rental management platform enabling tenants to discover and book rooms seamlessly with landlord dashboards and secure payments.",
    description:
      "Housing-Management is a comprehensive full-stack property and roommate rental platform built to simplify how tenants find rooms and how landlords manage properties. It supports multi-role authentication (Tenant, Landlord, Admin), room capacity and seat tracking, online booking requests, automated email notifications, and secure payment processing.",
    image: "/housing-1.jpg",
    images: [
      "/housing-1.jpg",
      "/housing-2.png",
      "/housing-3.jpg",
      "/housing-4.jpg",
    ],
    tech: [
      { name: "Next.js", link: "https://nextjs.org", icon: SiNextdotjs },
      { name: "Tailwind", link: "https://tailwindcss.com", icon: RiTailwindCssFill },
      { name: "shadcn/ui", link: "https://ui.shadcn.com", icon: SiShadcnui },
      { name: "Node.js", link: "https://nodejs.org", icon: FaNodeJs },
      { name: "Express.js", link: "https://expressjs.com", icon: SiExpress },
      { name: "PostgreSQL", link: "https://www.postgresql.org", icon: SiPostgresql },
      { name: "Prisma", link: "https://www.prisma.io", icon: SiPrisma },
    ],
    icons: [SiNextdotjs, RiTailwindCssFill, SiShadcnui, FaNodeJs, SiExpress, SiPostgresql, SiPrisma],
    demo: "https://housing-management-frontend.vercel.app/",
    code: "https://github.com/milon1000000/Housing-Management-ProjectFrontend",
    highlights: [
      "Built a multi-role rental platform (Admin, Landlord, Tenant) with JWT and Google OAuth 2.0 authentication.",
      "Integrated bKash Tokenized Checkout API for automated rent payments, verification, and revenue tracking.",
    ],
    challenges: [
      "Integrating the bKash Tokenized Checkout API reliably—handling grant/refresh token expiration with Redis caching, debugging sandbox callback redirects, and verifying payment execution and refund states safely.",
      "Managing concurrent room and seat bookings accurately so two tenants cannot overbook the same available seat.",
      "Designing clean role-based access control across Tenants, Landlords, and Admins with JWT refresh token flows.",
      "Structuring complex relational queries in Prisma ORM for multi-filter property search, capacity counts, and booking history.",
    ],
    improvements: [
      "Add real-time tenant-landlord chat and instant booking notifications using Socket.io.",
      "Introduce interactive map-based property discovery and geolocation filtering.",
      "Build automated monthly rent invoicing and downloadable PDF payment receipts.",
    ],
  },
  {
    slug: "gear-up",
    title: "Gear-Up Project",
    shortDescription:
      "A full-stack gear and equipment rental web app enabling users to discover and rent products on-demand with secure checkout and role-based controls.",
    description:
      "Gear-Up is an on-demand equipment and gear rental marketplace where customers can browse curated gear, check availability for specific rental durations, complete secure checkout, and track bookings. Admins and vendors can manage inventory, pricing tiers, and rental approvals through dedicated dashboards.",
    image: "/gearup-1.jpg",
    images: [
      "/gearup-1.jpg",
      "/gearup-2.png",
      "/gearup-3.jpg",
    ],
    tech: [
      { name: "Next.js", link: "https://nextjs.org", icon: SiNextdotjs },
      { name: "Tailwind", link: "https://tailwindcss.com", icon: RiTailwindCssFill },
      { name: "shadcn/ui", link: "https://ui.shadcn.com", icon: SiShadcnui },
      { name: "Node.js", link: "https://nodejs.org", icon: FaNodeJs },
      { name: "Express.js", link: "https://expressjs.com", icon: SiExpress },
      { name: "PostgreSQL", link: "https://www.postgresql.org", icon: SiPostgresql },
      { name: "Prisma", link: "https://www.prisma.io", icon: SiPrisma },
    ],
    icons: [SiNextdotjs, RiTailwindCssFill, SiShadcnui, FaNodeJs, SiExpress, SiPostgresql, SiPrisma],
    demo: "https://gearup-project-full-stact.vercel.app",
    code: "https://github.com/milon1000000/gearup-project-full-stact",
    highlights: [
      "Architected a multi-tier role-based access control (RBAC) architecture for Admin, Provider, and User roles, streamlining end-to-end equipment rental workflows and secure automated booking scheduling.",
      "Integrated Stripe payment processing pipeline to handle real-time transactions and webhooks, guaranteeing 100% secure checkout and instant booking confirmation state updates.",
    ],
    challenges: [
      "Implementing multi-tier Role-Based Access Control (Admin, Provider, User) alongside Stripe payment processing & webhooks, and resolving complex production deployment issues through systematic, AI-assisted debugging and iterative troubleshooting.",
      "Calculating dynamic rental pricing and checking date-range availability across overlapping customer bookings.",
      "Handling multi-step checkout and payment verification reliably without leaving orphan pending orders.",
      "Creating responsive, fast-loading product galleries and filterable catalogs in Next.js App Router.",
    ],
    improvements: [
      "Add AI-assisted gear bundle recommendations based on trip type or activity.",
      "Integrate automated return reminders and late-fee tracking.",
      "Expand analytics dashboards for equipment utilization and revenue forecasting.",
    ],
  },
  {
    slug: "linkedin-clone",
    title: "LinkedIn Clone",
    shortDescription:
      "A full-stack professional networking platform featuring direct user messaging, like & comment notifications, user search, connection requests, and profile/skills management.",
    description:
      "A full-stack social and professional networking web application inspired by LinkedIn. Users can search and connect with other members, chat directly through real-time messaging, publish posts, receive notifications when others like or comment on their posts, and customize their profile by updating bio details and adding skills.",
    image: "/linkedin-1.png",
    images: [
      "/linkedin-1.png",
      "/linkedin-2.png",
      "/linkedin-3.png",
    ],
    tech: [
      { name: "React", link: "https://react.dev", icon: FaReact },
      { name: "Tailwind", link: "https://tailwindcss.com", icon: RiTailwindCssFill },
      { name: "Node.js", link: "https://nodejs.org", icon: FaNodeJs },
      { name: "Express.js", link: "https://expressjs.com", icon: SiExpress },
      { name: "MongoDB", link: "https://www.mongodb.com", icon: SiMongodb },
      { name: "Socket.io", link: "https://socket.io", icon: SiSocketdotio },
    ],
    icons: [FaReact, RiTailwindCssFill, FaNodeJs, SiExpress, SiMongodb, SiSocketdotio],
    demo: "https://linkdinproject-1.onrender.com",
    code: "https://github.com/milon1000000/LinkdinProject",
    highlights: [
      "Built direct user-to-user messaging, user search, suggested connections, and profile editing with custom skills management.",
      "Implemented interactive posts with likes, comments, and instant notifications triggered on post engagement.",
    ],
    challenges: [
      "Building real-time direct messaging and triggering instant notifications whenever users like or comment on posts.",
      "Designing fast user search and bidirectional connection request states (pending, accepted, suggested users) in MongoDB.",
      "Managing profile updates, custom skills lists, and secure media uploads consistently across feed, chat, and profile views.",
    ],
    improvements: [
      "Add group chats, typing indicators, and file/image attachments inside direct messages.",
      "Implement a job board module with one-click applicant profile sharing.",
      "Add feed pagination, post bookmarking, and hashtag filtering for better content discovery.",
    ],
  },
  {
    slug: "ecommerce-platform",
    title: "E-Commerce Project",
    shortDescription:
      "A full-stack e-commerce platform (eKart) where users browse, search, and filter products, pay securely via SSLCommerz, and admins manage products and sales analytics.",
    description:
      "A complete full-stack online shopping platform (eKart) featuring product browsing, real-time search, and multi-criteria filtering (category, brand, and price range), persistent shopping carts, SSLCommerz online payment integration, and an Admin Portal where administrators can add products with multi-image uploads, track orders, and monitor 30-day sales analytics.",
    image: "/ecommerce-1.jpg",
    images: [
      "/ecommerce-1.jpg",
      "/ecommerce-2.jpg",
      "/ecommerce-3.png",
      "/ecommerce-4.png",
    ],
    tech: [
      { name: "React", link: "https://react.dev", icon: FaReact },
      { name: "Tailwind", link: "https://tailwindcss.com", icon: RiTailwindCssFill },
      { name: "Node.js", link: "https://nodejs.org", icon: FaNodeJs },
      { name: "Express.js", link: "https://expressjs.com", icon: SiExpress },
      { name: "MongoDB", link: "https://www.mongodb.com", icon: SiMongodb },
    ],
    icons: [FaReact, RiTailwindCssFill, FaNodeJs, SiExpress, SiMongodb],
    demo: "https://e-commerce-frontend-9dce.onrender.com",
    code: "https://github.com/milon1000000/e-commerce-frontend",
    highlights: [
      "Built user storefront with product search, category/brand/price-range filtering, shopping cart, and SSLCommerz payment integration.",
      "Created an Admin Portal featuring sales analytics charts, order/user management, and multi-image product creation.",
    ],
    challenges: [
      "Integrating the SSLCommerz payment gateway—handling session initialization, success/fail/cancel callback URLs, and server-side transaction validation reliably.",
      "Combining keyword search with simultaneous category, brand, and price-range filters cleanly in MongoDB queries.",
      "Handling multi-image product uploads in the Admin Portal alongside atomic stock updates and cart synchronization during checkout.",
    ],
    improvements: [
      "Add product reviews, verified buyer ratings, and wishlist functionality.",
      "Implement Redis caching for high-traffic product catalog queries.",
      "Add discount coupons, flash sales, and automated email order invoices.",
    ],
  },
];
