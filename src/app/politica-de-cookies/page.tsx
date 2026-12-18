import { PageShell } from "@/components/layout/PageShell";
import { LegalDocument } from "@/components/sections/LegalDocument";
import { cookies } from "@/content/legal";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Política de cookies | Raíces Hogar Feliz",
  description: "Qué guarda este sitio en tu navegador, para qué sirve y cómo borrarlo. No usamos cookies de publicidad ni de seguimiento.",
  path: "/politica-de-cookies/",
});

export default function CookiesPage() {
  return (
    <PageShell whatsappMessage="Hola Hugo, tengo una duda sobre su sitio">
      <LegalDocument title="Política de cookies" sections={cookies} />
    </PageShell>
  );
}
