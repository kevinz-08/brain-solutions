/**
 * Configuración central de la marca y del contacto. Los componentes leen de
 * aquí el nombre, el correo y el teléfono en lugar de escribirlos a mano.
 */
export const siteConfig = {
  name: "Lumo Ecom",
  shortName: "Lumo",
  domain: "lumoecom.com",
  email: "lumo.enquires@gmail.com",
  /** Número tal como se muestra en pantalla. */
  phoneDisplay: "+57 300 192 5159",
  /** Número en formato internacional sin espacios (para tel:). */
  phone: "+573001925159",
} as const;

/** Enlace de WhatsApp con mensaje prellenado (wa.me, sin "+"). */
export function whatsappLink(message?: string): string {
  const number = siteConfig.phone.replace(/\D/g, "");
  return message
    ? `https://wa.me/${number}?text=${encodeURIComponent(message)}`
    : `https://wa.me/${number}`;
}

/** Enlace de correo con asunto y cuerpo opcionales. */
export function mailtoLink(subject?: string, body?: string): string {
  const params = [
    subject ? `subject=${encodeURIComponent(subject)}` : "",
    body ? `body=${encodeURIComponent(body)}` : "",
  ].filter(Boolean);
  return `mailto:${siteConfig.email}${params.length ? `?${params.join("&")}` : ""}`;
}

/** Enlace para llamar por teléfono. */
export const telLink = `tel:${siteConfig.phone}`;

/** "Agendar llamada": abre WhatsApp directo con el mensaje ya escrito. */
export const scheduleLink = whatsappLink(
  "Hola, quiero agendar una llamada para conocer los planes de Lumo Ecom.",
);
