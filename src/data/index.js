import Home from "../containers/Home";
import Project from "../containers/Project";
import About from "../containers/About";
import Contact from "../containers/Contact";
import Admin from "../containers/Admin";

export const MENUS = [
  {
    id: 1,
    label: "menu.home",
    path: "/",
    component: Home,
    atHeader: true
  },
  {
    id: 2,
    label: "menu.projects",
    path: "/project",
    component: Project,
    atHeader: true,
  },
  {
    id: 3,
    label: "menu.about",
    path: "/about",
    component: About,
    atHeader: true
  },
  {
    id: 4,
    label: "menu.contact",
    path: "/contact",
    component: Contact,
    atHeader: true
  },
  {
    id: 5,
    label: "Admin",
    path: "/admin",
    component: Admin,
    requireAuth: true
  },
];

export const languageMenuItems = [
  {
    key: "en",
    label: "English"
  },
  {
    key: "es",
    label: "Español"
  },
];

// Property data used across pages
export const PROJECTS = [
  {
    id: 1,
    title: "The Grand Residence",
    location: "Central Ulaanbaatar",
    category: "residential",
    status: "completed",
    price: "From $320,000",
    units: 48,
    area: "85 - 240 m²",
    year: 2024,
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
    description: "A landmark residential tower offering panoramic city views with premium finishes throughout."
  },
  {
    id: 2,
    title: "Riverside Villas",
    location: "Tuul River District",
    category: "villa",
    status: "inProgress",
    price: "From $580,000",
    units: 12,
    area: "280 - 450 m²",
    year: 2025,
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
    description: "Exclusive waterfront villas combining modern luxury with natural serenity."
  },
  {
    id: 3,
    title: "Sky Gardens",
    location: "Zaisan District",
    category: "residential",
    status: "completed",
    price: "From $210,000",
    units: 96,
    area: "65 - 180 m²",
    year: 2023,
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
    description: "Green-integrated high-rise living with rooftop gardens and sustainable design."
  },
  {
    id: 4,
    title: "The Metropolitan",
    location: "Sukhbaatar Square",
    category: "commercial",
    status: "upcoming",
    price: "From $450,000",
    units: 64,
    area: "120 - 350 m²",
    year: 2026,
    image: "https://images.unsplash.com/photo-1577495508048-b635879837f1?w=800&q=80",
    description: "Premium mixed-use development in the heart of the city's business district."
  },
  {
    id: 5,
    title: "Nomad's Peak",
    location: "Bogd Khan Mountain",
    category: "villa",
    status: "inProgress",
    price: "From $750,000",
    units: 8,
    area: "350 - 600 m²",
    year: 2025,
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    description: "Ultra-luxury mountain retreat with breathtaking views and private amenities."
  },
  {
    id: 6,
    title: "Harmony Apartments",
    location: "Khan-Uul District",
    category: "residential",
    status: "completed",
    price: "From $165,000",
    units: 120,
    area: "55 - 140 m²",
    year: 2023,
    image: "https://images.unsplash.com/photo-1567684014761-b65e2e59b9eb?w=800&q=80",
    description: "Contemporary urban living designed for comfort, efficiency, and community."
  },
];

export const TEAM = [
  {
    id: 1,
    name: "Batbold S.",
    role: "CEO & Founder",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
  },
  {
    id: 2,
    name: "Oyungerel T.",
    role: "Chief Architect",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
  },
  {
    id: 3,
    name: "Enkhjin B.",
    role: "Head of Development",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
  },
];
