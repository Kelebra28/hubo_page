"use client";

import Link from "next/link";
import { useState, type MouseEvent } from "react";
import { BrandMark } from "@/components/ui/BrandMark";
import { SmartLink } from "@/components/ui/SmartLink";
import type { NavItem } from "@/config/nav";
import type { NavLink } from "@/config/site";
import { useScrolled } from "./useScrolled";

type Props = { name: string; tagline: string; items: NavItem[]; action: NavLink };

export function Header({ name, tagline, items, action }: Props) {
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
          <BrandMark className="brand-mark" />
          <span className="brand-text">
            <strong>{name}</strong>
            <small>{tagline}</small>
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
          <SmartLink href={action.href} className="btn btn-lamp menu-action">{action.label}</SmartLink>
        </nav>
      </div>
    </header>
  );
}
