import { whatsappUrl } from "./whatsapp";

export type LeadLine = { label: string; value: string };

const openWhatsapp = (url: string) => window.open(url, "_blank", "noopener");

export const leadMessage = (greeting: string, lines: LeadLine[]) =>
  [greeting, "", ...lines.filter(({ value }) => value.trim()).map(({ label, value }) => `${label}: ${value.trim()}`)].join("\n");

export type ContactValues = { need: string; name: string; phone: string; message: string; consent: boolean };
export type ContactErrors = Partial<Record<keyof ContactValues, string>>;

/** Acepta 10 dígitos, con o sin lada de país (52 o 521) y con espacios o guiones. */
const isMexicanPhone = (phone: string) => /^(?:52(?:1)?)?\d{10}$/.test(phone.replace(/\D/g, ""));

export function validateContact({ need, name, phone, consent }: ContactValues): ContactErrors {
  const errors: ContactErrors = {};
  if (!need) errors.need = "Elige qué necesitas.";
  if (name.trim().length < 2) errors.name = "Escribe tu nombre.";
  if (!isMexicanPhone(phone)) errors.phone = "Escribe un teléfono de 10 dígitos.";
  if (!consent) errors.consent = "Confirma que leíste el aviso de privacidad.";
  return errors;
}

export const contactLeadUrl = ({ need, name, phone, message }: ContactValues) =>
  whatsappUrl(
    leadMessage("Hola Hugo, te contacto desde tu página web.", [
      { label: "Necesito", value: need },
      { label: "Nombre", value: name },
      { label: "Teléfono", value: phone },
      { label: "Mensaje", value: message },
    ]),
  );

export const openContactLead = (url: string) => openWhatsapp(url);

export const openValuationLead = (greeting: string, lines: LeadLine[]) => openWhatsapp(whatsappUrl(leadMessage(greeting, lines)));
