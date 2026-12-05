import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";

export default function NotFound() {
  return (
    <PageShell whatsappMessage="Hola Hugo, quiero información">
      <section className="section section-editorial not-found">
        <div className="container section-heading">
          <h1>Página no encontrada</h1>
          <Link href="/" className="link-action">Volver al inicio</Link>
        </div>
      </section>
    </PageShell>
  );
}
