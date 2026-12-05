"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type MouseEvent } from "react";
import brokerMark from "@/assets/exp-realty-logo.png";
import { SmartLink } from "@/components/ui/SmartLink";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import type { NavItem } from "@/config/nav";
import { useScrolled } from "./useScrolled";

export function Header({ name, items, contactHref }: { name: string; items: NavItem[]; contactHref: string }) {
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled();

  const closeOnLink = (event: MouseEvent<HTMLElement>) => {
    const link = (event.target as HTMLElement).closest("a");
    if (!link) return;
    setOpen(false);
    link.blur();
  };

  return (
    <header className={scrolled || open ? "site-header scrolled" : "site-header"}>
      <div className="container nav-wrap">
        <Link href="/" className="brand">
          <span className="brand-mark"><Image src={brokerMark} alt="Powered by eXp Realty" sizes="80px" /></span>
          <span className="brand-text">
            <strong>{name}</strong>
            <small>Asesor inmobiliario</small>
          </span>
        </Link>
        <button type="button" className="nav-toggle" aria-label={open ? "Cerrar menú" : "Abrir menú"} aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          {open ? "✕" : "☰"}
        </button>
        <nav id="menu" className={open ? "menu open" : "menu"} onClick={closeOnLink}>
          {items.map((item) =>
            "children" in item ? (
              <div className="menu-group" key={item.label}>
                <button type="button" className="menu-link">{item.label} <span aria-hidden="true">▾</span></button>
                <div className="menu-panel">
                  {item.children.map(({ label, href }) => <SmartLink key={href} href={href}>{label}</SmartLink>)}
                </div>
              </div>
            ) : (
              <SmartLink key={item.href} href={item.href} className="menu-link">{item.label}</SmartLink>
            ),
          )}
          <a href={contactHref} className="menu-cta" target="_blank" rel="noopener">
            <WhatsAppIcon /> Contactar
          </a>
        </nav>
      </div>
    </header>
  );
}
