export const assetUrl = (path) => {
  const cleanPath = path.replace(/^\/+/, "");
  const base =
    import.meta.env.BASE_URL === "./" ? "/" : import.meta.env.BASE_URL;
  const normalizedBase = base.endsWith("/") ? base : `${base}/`;

  return `${normalizedBase}${cleanPath}`;
};

export const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#credentials", label: "Resume" },
  { href: "#contact", label: "Contact" },
];

export const services = [
  {
    icon: "</>",
    name: "MERN Stack Web Development",
    desc: "Responsive full-stack applications with React, Node.js, Express, and MongoDB.",
  },
  {
    icon: "API",
    name: "Backend APIs & Authentication",
    desc: "CRUD systems, REST APIs, secure auth, authorization, and server-side validation.",
  },
  {
    icon: "UI",
    name: "Frontend Interfaces",
    desc: "Clean dashboards, clone UIs, and reusable component-based React screens.",
  },
];

export const education = [
  "Diploma, Information Technology - Government Polytechnic Ghaziabad - Expected 2026",
  "Class XII (Science) - Janta College, Bakewar (Etawah) - 2023",
  "Class X - Janta College, Bakewar (Etawah) - 2021",
];

export const languages = [
  "Hindi: Native / First Language",
  "English: Intermediate (B1)",
];

export const defaultSkills = [
  { id: 1, name: "HTML5", category: "Frontend", proficiency: 95, is_featured: true },
  { id: 2, name: "CSS3", category: "Frontend", proficiency: 90, is_featured: true },
  { id: 3, name: "JavaScript ES6+", category: "Frontend", proficiency: 90, is_featured: true },
  { id: 4, name: "React", category: "Frontend", proficiency: 88, is_featured: true },
  { id: 5, name: "Tailwind CSS", category: "Frontend", proficiency: 92, is_featured: true },
  { id: 6, name: "Node.js", category: "Backend", proficiency: 85, is_featured: true },
  { id: 7, name: "Express.js", category: "Backend", proficiency: 85, is_featured: true },
  { id: 8, name: "MongoDB", category: "Backend", proficiency: 80, is_featured: true },
  { id: 9, name: "MySQL", category: "Backend", proficiency: 85, is_featured: true },
  { id: 10, name: "Git & GitHub", category: "Tools", proficiency: 88, is_featured: true },
  { id: 11, name: "Socket.io", category: "Backend", proficiency: 80, is_featured: true },
  { id: 12, name: "WebRTC", category: "Backend", proficiency: 75, is_featured: true },
];

export const defaultProjects = [
  {
    id: 9,
    name: "VRPS Handicrafts",
    subtitle: "Handcrafted Potli Bags & Jewellery Store",
    tags: ["E-commerce", "UI/UX", "Handcrafted Bags", "Responsive"],
    desc: "Built a luxury handcrafted bags and jewellery storefront featuring suede, raw silk, and beadwork potli collections, ready-stock/pre-order flows, and responsive shopping.",
    image: "/vrpshandicrafts.jpg",
    liveLink: "https://vrpshandicrafts.in/",
    githubLink: "",
    likes: 21,
  },
  {
    id: 7,
    name: "Chique Bags",
    subtitle: "Luxury Handbags & Potli Store",
    tags: ["E-commerce", "UI/UX", "Fashion", "Responsive"],
    desc: "Crafted a boutique fashion storefront for luxury clutches, potlis, and metal bags with curated style collections, wishlist support, and responsive product grids.",
    image: "/chiquebags.jpg",
    liveLink: "https://chiquebags.com/",
    githubLink: "",
    likes: 15,
  },
  {
    id: 6,
    name: "BoxUp Luxury Gifting",
    subtitle: "Personalized & Corporate Gifting Store",
    tags: ["E-commerce", "UI/UX", "Custom Hampers", "Responsive"],
    desc: "Built an elegant luxury gifting e-commerce storefront featuring personalized and corporate gift categories, custom hamper flows, and smooth responsive browsing.",
    image: "/boxupgifting.jpg",
    liveLink: "https://www.boxupgifting.com/",
    githubLink: "",
    likes: 16,
  },
  {
    id: 8,
    name: "Juicy Chemistry",
    subtitle: "Organic Skincare & Personal Care E-commerce",
    tags: ["E-commerce", "UI/UX", "Product Catalog", "Responsive"],
    desc: "Developed a clean organic skincare e-commerce storefront featuring concern-based navigation, product ratings, ritual collections, and seamless cart interactions.",
    image: "/juicychemistry.jpg",
    liveLink: "https://juicychemistry.com/",
    githubLink: "",
    likes: 19,
  },
  {
    id: 1,
    name: "PackagingBazaar",
    subtitle: "Packaging Products Marketplace",
    tags: ["React", "Tailwind CSS", "E-commerce", "UI/UX", "Responsive"],
    desc: "Created a polished packaging marketplace with product browsing, category navigation, and responsive layouts for seamless buyer engagement.",
    image: "/packagingbazaar.png",
    liveLink: "https://packagingbazaar.co.in/",
    githubLink: "https://github.com/amandeep954/PackagingBazaar",
    likes: 12,
  },
  {
    id: 3,
    name: "WebRTC Video Call Application",
    subtitle: "Real-Time P2P Communication",
    tags: ["MERN", "WebRTC", "Socket.io", "Node.js", "React"],
    desc: "Built a real-time peer-to-peer video calling app using WebRTC and Socket.io signaling, with optimized media streams, connection states, and stable low-latency audio-video communication.",
    image: "/webrtc-video-call.png",
    liveLink: "https://webrtc-frontend-9scg.onrender.com/",
    githubLink: "https://github.com/amandeep954/MERN-WebRTC-Call",
    likes: 15,
  },
  {
    id: 5,
    name: "TaskFlow",
    subtitle: "Task Management Dashboard",
    tags: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB", "JWT"],
    desc: "Launched a secure task management dashboard with user authentication, responsive workflows, CRUD task boards, and polished UI for organizing work and tracking progress.",
    image: "/TaskFlow.png",
    liveLink: "https://taskflow-client-0400.onrender.com/",
    githubLink: "https://github.com/amandeep954/taskflow",
    likes: 14,
  },
  {
    id: 2,
    name: "Airbnb Clone",
    subtitle: "Full-Stack Web Application",
    tags: ["MongoDB", "Express.js", "Node.js", "EJS", "MVC", "Authentication"],
    desc: "Engineered a full-stack listings and reviews application with complete CRUD flows, secure user authentication, role-based authorization, MVC architecture, responsive pages, and robust server-side validation.",
    image: "/airbnb-clone.png",
    liveLink: "https://airbnb-n49p.onrender.com/listings",
    githubLink: "https://github.com/amandeep954/airbnb-fullstack-clone",
    likes: 18,
  },
  {
    id: 4,
    name: "Zerodha Clone",
    subtitle: "Trading Platform UI",
    tags: ["React", "CSS", "State Management", "Component Architecture"],
    desc: "Developed an interactive React frontend clone of the Zerodha trading dashboard, recreating financial layouts with clean UI patterns, reusable components, and efficient rendering.",
    image: "/zerodha-clone.png",
    liveLink: "https://zerodha-frontend-gfs1.onrender.com/",
    githubLink: "https://github.com/amandeep954/amandeep954-zerodha-clone",
    likes: 10,
  },
];


