export const site = {
  name: "Hugo Basurto",
  brand: "Raíces Hogar Feliz",
  url: "https://www.raiceshogarfeliz.com",
  phone: "+525534775471",
  phoneLabel: "55 3477 5471",
  whatsapp: "525534775471",
  inventoryUrl: "https://www.pincali.com/inmobiliarios/hugob_17",
  privacyPath: "/Aviso_de_Privacidad_%20Hugo_Basurtoc.pdf",
  googleVerification: "CwoKgBSN0NXpAXMim72X5LoO7FBWJ4B-9QaQTLRUoB4",
} as const;

export type NavLink = { label: string; href: string };

const inventory = { label: "Inventario", href: site.inventoryUrl };
const blog = { label: "Blog", href: "/blog/" };

export const homeSections: NavLink[] = [
  { label: "Acerca de", href: "/#sobre-hugo" },
  { label: "Servicios", href: "/#servicios" },
  { label: "FAQ", href: "/#faq" },
];

export const mainNav: NavLink[] = [
  { label: "Inicio", href: "/" },
  inventory,
  blog,
  { label: "Únete al equipo", href: "/unete-equipo/" },
  ...homeSections,
];

export const footerNav: NavLink[] = [{ label: "Inicio", href: "/" }, inventory, blog, ...homeSections];

export const teamFooterNav: NavLink[] = [
  { label: "Inicio", href: "/" },
  inventory,
  blog,
  { label: "Por qué unirte", href: "#porque-unirte" },
  { label: "FAQ", href: "#faq" },
  { label: "Contacto", href: "#contacto" },
];
