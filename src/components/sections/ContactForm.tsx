"use client";

import Link from "next/link";
import { ChoiceGlyph } from "@/components/ui/ChoiceGlyph";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import type { ContactChoice } from "@/content/types";
import type { ContactValues } from "@/lib/lead";
import { useContactForm } from "./useContactForm";

type Props = { choices: ContactChoice[]; legend: string; privacyHref: string };

const errorId = (name: keyof ContactValues) => `contacto-error-${name}`;

function FieldError({ name, message }: { name: keyof ContactValues; message?: string }) {
  return (
    <p className="field-error" id={errorId(name)} aria-live="polite">
      {message}
    </p>
  );
}

export function ContactForm({ choices, legend, privacyHref }: Props) {
  const { errors, need, sentUrl, submit, clearError, choose, restart } = useContactForm();
  const hint = choices.find(({ title }) => title === need)?.hint ?? "Cuéntale tu caso en una o dos líneas";
  const invalid = (name: keyof ContactValues) =>
    errors[name] ? { "aria-invalid": true, "aria-describedby": errorId(name) } : {};

  if (sentUrl) {
    return (
      <div className="contact-sent" role="status">
        <WhatsAppIcon size={40} />
        <h3>Tu mensaje está listo en WhatsApp.</h3>
        <p>Solo falta que lo envíes desde ahí. Hugo te responde en persona.</p>
        <div className="contact-sent-actions">
          <a className="btn btn-whatsapp" href={sentUrl} target="_blank" rel="noopener">¿No se abrió? Abrir WhatsApp</a>
          <button type="button" className="link-action secondary" onClick={restart}>Escribir otro mensaje</button>
        </div>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={submit} noValidate>
      <fieldset className="contact-step" {...invalid("need")}>
        <legend><span>01</span>{legend}</legend>
        <div className="choice-tiles">
          {choices.map(({ title, text, icon }) => (
            <label key={title} className="choice-tile">
              <input type="radio" name="need" value={title} checked={need === title} onChange={() => choose(title)} />
              <ChoiceGlyph icon={icon} />
              <span>
                <b>{title}</b>
                <small>{text}</small>
              </span>
            </label>
          ))}
        </div>
        <FieldError name="need" message={errors.need} />
      </fieldset>

      <fieldset className="contact-step">
        <legend><span>02</span>¿Cómo te contacta Hugo?</legend>
        <div className="contact-fields">
          <div className="line-field">
            <label htmlFor="contacto-nombre">Nombre</label>
            <input id="contacto-nombre" name="name" autoComplete="name" placeholder="Tu nombre" onChange={() => clearError("name")} {...invalid("name")} />
            <FieldError name="name" message={errors.name} />
          </div>
          <div className="line-field">
            <label htmlFor="contacto-telefono">Teléfono</label>
            <input id="contacto-telefono" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="10 dígitos" onChange={() => clearError("phone")} {...invalid("phone")} />
            <FieldError name="phone" message={errors.phone} />
          </div>
          <div className="line-field line-field-full">
            <label htmlFor="contacto-mensaje">Mensaje <small>(opcional)</small></label>
            <textarea id="contacto-mensaje" name="message" rows={2} placeholder={hint} />
          </div>
        </div>
      </fieldset>

      <div className="contact-send">
        <div>
          <label className="form-consent">
            <input type="checkbox" name="consent" onChange={() => clearError("consent")} {...invalid("consent")} />
            <span>He leído el <Link href={privacyHref} target="_blank">aviso de privacidad</Link>.</span>
          </label>
          <FieldError name="consent" message={errors.consent} />
        </div>
        <button type="submit" className="btn btn-lamp"><WhatsAppIcon /> Enviar a Hugo por WhatsApp</button>
      </div>
    </form>
  );
}
