export const site = {
  name: "Hugo Basurto",
  brand: "Raíces Hogar Feliz",
  url: "https://www.raiceshogarfeliz.com",
  phone: "+525534775471",
  email: "raiceshogarfeliz@gmail.com",
  phoneLabel: "55 3477 5471",
  whatsapp: "525534775471",
  inventoryUrl: "https://www.pincali.com/inmobiliarios/hugob_17",
  profiles: [
    "https://hugobasurtoraiceshogarfeliz.expmexico.mx",
    "https://www.linkedin.com/in/hugo-basurto-545361133/",
    "https://www.facebook.com/hugo.basurto.5",
    "https://www.youtube.com/@hugobasurto9057",
  ],
  privacyPath: "/Aviso_de_Privacidad_%20Hugo_Basurtoc.pdf",
  googleVerification: "CwoKgBSN0NXpAXMim72X5LoO7FBWJ4B-9QaQTLRUoB4",
} as const;

export type NavLink = { label: string; href: string };
