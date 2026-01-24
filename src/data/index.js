import * as Containers from "../containers"

export const MENUS = [
  {
    id: 1,
    label: "menu.home",
    path: "/",
    component: Containers.Home,
    atHeader: true
  },
  {
    id: 2,
    label: "Projects",
    path: "/project",
    component: Containers.Project,
    atHeader: true,
    requireAuth: true
  },
  {
    id: 3,
    label: "About",
    path: "/about",
    component: Containers.About,
    atHeader: true
  },
  {
    id: 4,
    label: "Contact",
    path: "/contact",
    component: Containers.Contact,
    atHeader: true
  },
  {
    id: 5,
    label: "Admin",
    path: "/admin",
    component: Containers.Admin,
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