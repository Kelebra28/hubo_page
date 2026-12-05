"use client";

import Link from "next/link";
import { useCookieNotice } from "./useCookieNotice";

export function CookieNotice({ privacyHref }: { privacyHref: string }) {
  const { visible, accept } = useCookieNotice();
  if (!visible) return null;

  return (
    <aside className="cookie-notice" aria-label="Aviso de cookies">
      <p>
        Este sitio no usa cookies de publicidad ni de seguimiento. Solo guarda en tu navegador que ya viste este aviso.{" "}
        <Link href={privacyHref}>Política de cookies</Link>
      </p>
      <button type="button" className="btn btn-primary" onClick={accept}>Entendido</button>
    </aside>
  );
}
