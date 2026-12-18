import { landings, type Landing } from "@/content/landings";
import { valuationCopy, valuationPath } from "@/content/valuation";
import { site, type NavLink } from "./site";

export type NavItem = NavLink | { label: string; children: NavLink[] };

const pagesOf = (group: Landing["group"]) =>
  landings.filter((landing) => landing.group === group).map(({ slug, label }) => ({ label, href: `/${slug}/` }));

export const headerNav: NavItem[] = [
  { label: "Vender", children: [...pagesOf("sell"), { label: valuationCopy.label, href: valuationPath }] },
  { label: "Servicios", children: [...pagesOf("service"), { label: "Asesores: únete al equipo", href: "/unete-equipo/" }] },
  { label: "Zonas", children: pagesOf("zone") },
  { label: "Propiedades", href: site.inventoryUrl },
  { label: "Blog", href: "/blog/" },
  {
    label: "Nosotros",
    children: [
      { label: "Acerca de Hugo", href: "/#sobre-hugo" },
      { label: "Preguntas frecuentes", href: "/#faq" },
    ],
  },
];

export const footerColumns = [
  ...headerNav.flatMap((item) => ("children" in item && item.label !== "Nosotros" ? [{ title: item.label, links: item.children }] : [])),
  {
    title: "Explorar",
    links: headerNav.flatMap((item) => ("children" in item ? (item.label === "Nosotros" ? item.children : []) : [item])),
  },
];

export const headerAction: NavLink = { label: "Valora tu propiedad", href: valuationPath };

export const legalLinks: NavLink[] = [
  { label: "Aviso de privacidad", href: "/aviso-de-privacidad/" },
  { label: "Política de cookies", href: "/politica-de-cookies/" },
];
