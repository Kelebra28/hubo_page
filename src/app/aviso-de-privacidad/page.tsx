import { PageShell } from "@/components/layout/PageShell";
import { LegalDocument } from "@/components/sections/LegalDocument";
import { SmartLink } from "@/components/ui/SmartLink";
import { site } from "@/config/site";
import { privacy } from "@/content/legal";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Aviso de privacidad | Raíces Hogar Feliz",
  description: "Cómo Hugo Basurto Inmobiliaria usa y protege tus datos personales, y cómo ejercer tus derechos ARCO.",
  path: "/aviso-de-privacidad/",
});

export default function PrivacyPage() {
  return (
    <PageShell whatsappMessage="Hola Hugo, tengo una duda sobre mis datos personales">
      <LegalDocument title="Aviso de privacidad" sections={privacy}>
        <p><SmartLink href={site.privacyPath} className="link-action">Descargar el aviso en PDF</SmartLink></p>
      </LegalDocument>
    </PageShell>
  );
}
