"use client";

import type { FormEvent } from "react";
import { site } from "@/config/site";
import { openLead } from "@/lib/lead";

export function ContactForm({ label, options, placeholder }: { label: string; options: string[]; placeholder: string }) {
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    openLead(new FormData(event.currentTarget));
  };

  return (
    <form className="contact-form reveal" onSubmit={submit}>
      <div className="form-row">
        <label htmlFor="nombre">Nombre</label>
        <input id="nombre" name="nombre" placeholder="Tu nombre" autoComplete="name" required />
      </div>
      <div className="form-row">
        <label htmlFor="telefono">Teléfono</label>
        <input type="tel" id="telefono" name="telefono" placeholder="Tu teléfono" autoComplete="tel" required />
      </div>
      <div className="form-row">
        <label htmlFor="servicio">{label}</label>
        <select id="servicio" name="servicio" required>
          <option value="">Selecciona una opción</option>
          {options.map((option) => <option key={option}>{option}</option>)}
        </select>
      </div>
      <div className="form-row">
        <label htmlFor="mensaje">Mensaje</label>
        <textarea id="mensaje" name="mensaje" rows={5} placeholder={placeholder} />
      </div>
      <button type="submit" className="btn btn-primary btn-full">Enviar por WhatsApp</button>
      <p className="form-note">
        Este formulario redirige a WhatsApp para contacto directo con {site.name}.{" "}
        <a href={site.privacyPath} target="_blank" rel="noopener">Aviso de Privacidad</a>
      </p>
    </form>
  );
}
