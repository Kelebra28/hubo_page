import { whatsappUrl } from "./whatsapp";

export function openLead(data: FormData) {
  const field = (name: string) => String(data.get(name) ?? "").trim();
  const message = [
    "Hola Hugo, te contacto desde tu página web.",
    "",
    `Nombre: ${field("nombre")}`,
    `Teléfono: ${field("telefono")}`,
    `Servicio de interés: ${field("servicio")}`,
    `Mensaje: ${field("mensaje") || "Sin mensaje adicional"}`,
  ].join("\n");

  window.open(whatsappUrl(message), "_blank", "noopener");
}
