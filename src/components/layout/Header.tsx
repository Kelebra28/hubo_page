"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import brokerMark from "@/assets/exp-realty-logo.png";
import { SmartLink } from "@/components/ui/SmartLink";
import type { NavLink } from "@/config/site";
import { useScrolled } from "./useScrolled";

export function Header({ name, links, contactHref }: { name: string; links: NavLink[]; contactHref: string }) {
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled();
  const close = () => setOpen(false);

  return (
    <header className={scrolled ? "site-header scrolled" : "site-header"}>
      <div className="container nav-wrap">
        <Link href="/" className="brand">
          <span className="brand-mark"><Image src={brokerMark} alt="Powered by eXp Realty" sizes="80px" /></span>
          <span className="brand-text">
            <strong>{name}</strong>
            <small>Asesor inmobiliario · Powered by eXp Realty México</small>
          </span>
        </Link>
        <button type="button" className="nav-toggle" aria-label="Abrir menú" aria-expanded={open} onClick={() => setOpen(!open)}>☰</button>
        <nav className={open ? "site-nav open" : "site-nav"} onClick={close}>
          {links.map(({ label, href }) => <SmartLink key={href} href={href}>{label}</SmartLink>)}
          <SmartLink href={contactHref} className="btn btn-nav">Contacto</SmartLink>
        </nav>
      </div>
    </header>
  );
}
