import { whatsappLink } from "@/lib/site";

/** Enlace de WhatsApp con un mensaje que ya nombra el plan elegido. */
const planLink = (plan: string, mode: string) =>
  whatsappLink(`Hola, me interesa el plan ${plan} (${mode}) de Lumo Ecom.`);

/**
 * Datos de la sección "Planes". Edita este archivo para cambiar precios,
 * textos o características sin tocar el componente.
 */

export type Plan = {
  id: string;
  name: string;
  /** Para quién es el plan. */
  audience: string;
  /** Precio base en COP (número entero, sin formato). */
  price: number;
  /** Si existe, el precio se muestra como rango: "$price – $priceMax". */
  priceMax?: number;
  /** Texto previo al precio, p. ej. "Desde". Vacío = no se muestra. */
  pricePrefix: string;
  /** Texto tras el precio, p. ej. "/mes". Opcional. */
  priceSuffix?: string;
  /** Texto bajo el precio, p. ej. "pago único". Opcional. */
  priceNote?: string;
  /** Primera línea de la lista cuando el plan hereda del anterior. */
  includesFrom?: string;
  features: string[];
  /** Lo que el plan NO incluye (se muestra en gris). */
  excluded?: string[];
  /** Tiempo de entrega. */
  timeline: string;
  /** Facilidades de pago (texto pequeño, borra el campo para quitarlo). */
  paymentNote?: string;
  cta: { label: string; href: string };
  /** Destaca la tarjeta como recomendada. */
  highlighted?: boolean;
  badge?: string;
};

export const plans: Plan[] = [
  {
    id: "catalogo",
    name: "Catálogo",
    audience:
      "Para negocios que hoy venden por WhatsApp y quieren verse profesionales en internet.",
    price: 899990,
    pricePrefix: "Desde",
    priceNote: "pago único",
    features: [
      "Catálogo con hasta 100 productos cargados",
      "Búsqueda y filtros por categoría, marca y atributos",
      "Botón de pedido por WhatsApp en cada producto",
      "Diseño base con tu logo y colores, adaptado a celular",
      "SEO básico (títulos y descripciones de producto)",
      "Una ronda de correcciones",
    ],
    excluded: [
      "Pagos en línea",
      "Carrito",
      "Inventario",
      "Panel de administración",
    ],
    timeline: "Entrega en 3 días hábiles desde que entregas tus materiales.",
    cta: { label: "Quiero mi catálogo", href: planLink("Catálogo", "licencia completa") },
  },
  {
    id: "tienda",
    name: "Tienda",
    audience:
      "Para negocios que quieren vender y cobrar en línea de forma ordenada.",
    price: 3000000,
    pricePrefix: "Desde",
    includesFrom: "Todo lo del plan Catálogo, más:",
    features: [
      "Carrito, checkout y pasarela de pagos colombiana (tarjeta, PSE, etc.)",
      "Gestión y cálculo de envíos con integración a una plataforma de envíos",
      "Panel de administración: productos, pedidos e inventario",
      "Carga masiva de productos desde Excel",
      "Variantes por producto (talla, color, compatibilidad) bien estructuradas",
      "Analítica configurada (visitas, carritos, compras)",
      "SEO técnico: URLs limpias, mapa del sitio, datos estructurados de producto y Google Merchant Center",
      "1 hora de capacitación y 30 días de soporte tras el lanzamiento",
    ],
    timeline: "Entrega estimada de 4 a 6 semanas.",
    paymentNote: "Paga en cuotas: 50 % de anticipo y el saldo a la entrega.",
    cta: { label: "Quiero mi tienda", href: planLink("Tienda", "licencia completa") },
    highlighted: true,
    badge: "Recomendado",
  },
  {
    id: "pro",
    name: "Pro",
    audience:
      "Para negocios que ya venden y quieren crecer y automatizar.",
    price: 5000000,
    pricePrefix: "Desde",
    includesFrom: "Todo lo del plan Tienda, más:",
    features: [
      "Módulo para clientes mayoristas: precios por cliente y pedidos mínimos",
      "Cuentas de cliente con historial de pedidos y recompra rápida",
      "Listas de favoritos: el cliente guarda productos y vuelve a comprarlos en segundos",
      "Facturación electrónica integrada con un proveedor autorizado",
      "Sincronización de inventario con el sistema que ya uses",
      "Recuperación de carritos abandonados por WhatsApp o correo",
      "Páginas por categoría y marca optimizadas para Google",
      "3 meses de acompañamiento: reportes mensuales, ajustes del embudo y calendario de contenido",
    ],
    timeline: "Entrega estimada de 8 a 10 semanas.",
    cta: { label: "Hablemos de mi proyecto", href: planLink("Pro", "licencia completa") },
  },
];

/** Planes de pago mensual (SaaS): sin inversión inicial grande. */
export const subscriptionPlans: Plan[] = [
  {
    id: "mensual-esencial",
    name: "Esencial",
    audience:
      "Para negocios que quieren empezar a vender por internet sin una inversión inicial grande.",
    price: 45000,
    pricePrefix: "Desde",
    priceSuffix: "/mes",
    priceNote: "+ mantenimiento",
    features: [
      "Catálogo online con hasta 50 productos",
      "Búsqueda y filtros por categoría",
      "Botón de pedido por WhatsApp en cada producto",
      "Diseño con tu logo y colores, adaptado a celular",
      "Hosting, certificado de seguridad y actualizaciones incluidos",
      "Soporte por WhatsApp en horario hábil",
    ],
    excluded: ["Pagos en línea y carrito", "Panel de administración completo"],
    timeline: "Activación en pocos días hábiles.",
    cta: { label: "Empezar ahora", href: planLink("Esencial", "plan mensual") },
  },
  {
    id: "mensual-crecimiento",
    name: "Crecimiento",
    audience:
      "Para negocios que quieren vender y cobrar en línea sin pagar una tienda completa de una sola vez.",
    price: 300000,
    pricePrefix: "Desde",
    priceSuffix: "/mes",
    priceNote: "+ mantenimiento",
    includesFrom: "Todo lo del plan Esencial, más:",
    features: [
      "Carrito, checkout y pasarela de pagos colombiana (tarjeta, PSE, etc.)",
      "Gestión y cálculo de envíos con integración a una plataforma de envíos",
      "Panel de administración: productos, pedidos e inventario",
      "Carga masiva de productos desde Excel",
      "Analítica configurada (visitas, carritos, compras)",
      "SEO técnico: URLs limpias, mapa del sitio, datos estructurados y Google Merchant Center",
      "Soporte prioritario",
    ],
    timeline: "Activación en 1 a 2 semanas.",
    cta: { label: "Quiero mi tienda", href: planLink("Crecimiento", "plan mensual") },
    highlighted: true,
    badge: "Recomendado",
  },
  {
    id: "mensual-premium",
    name: "Premium",
    audience:
      "Para negocios que ya venden y quieren gestionar clientes y automatizar su crecimiento.",
    price: 800000,
    pricePrefix: "Desde",
    priceSuffix: "/mes",
    priceNote: "+ mantenimiento",
    includesFrom: "Todo lo del plan Crecimiento, más:",
    features: [
      "CRM incluido: clientes, historial de compras y seguimiento de ventas en un solo panel",
      "Automatizaciones por WhatsApp o correo: carritos abandonados, recompra y promociones",
      "Módulo para clientes mayoristas: precios por cliente y pedidos mínimos",
      "Facturación electrónica integrada con un proveedor autorizado",
      "Sincronización de inventario con el sistema que ya uses",
      "Reportes mensuales y acompañamiento para mejorar tus ventas",
    ],
    timeline: "Activación en 2 a 4 semanas.",
    cta: { label: "Hablemos de mi proyecto", href: planLink("Premium", "plan mensual") },
  },
];

export type PlanMode = {
  id: "licencia" | "mensual";
  /** Texto de la pestaña. */
  label: string;
  /** Explicación corta bajo las pestañas. */
  blurb: string;
  plans: Plan[];
  /** Notas bajo las tarjetas de esta modalidad. */
  notes: string[];
};

/** Encabezado de la sección. */
export const plansHeader = {
  title: "Elige el plan para tu negocio",
  description:
    "Empieza con un catálogo en 3 días o lanza tu tienda completa. Precios claros, sin letra pequeña.",
};

/**
 * Notas bajo las tarjetas.
 * TODO: confirmar si los precios incluyen IVA y escribir el texto en
 * `VAT_NOTE` (p. ej. "Los precios incluyen IVA."). Mientras sea `null`
 * la nota no se muestra.
 */
export const VAT_NOTE: string | null = null;

const vatNotes = VAT_NOTE ? [VAT_NOTE] : [];

export const plansNotes: string[] = [
  "Los costos de pasarela de pagos, hosting y dominio no están incluidos y se pagan directamente por el cliente.",
  "Los tiempos cuentan desde que se reciben todos los materiales (logo, fotos, lista de productos).",
  ...vatNotes,
];

export const subscriptionNotes: string[] = [
  "El mantenimiento se suma a la mensualidad y se cotiza según lo que necesites.",
  "Los costos de la pasarela de pagos y el dominio no están incluidos y se pagan directamente por el cliente.",
  "Los tiempos cuentan desde que se reciben todos los materiales (logo, fotos, lista de productos).",
  ...vatNotes,
];

/** Modalidades de compra: pestañas de la sección. */
export const planModes: PlanMode[] = [
  {
    id: "licencia",
    label: "Licencia completa",
    blurb: "Pagas una vez y la tienda es tuya: código, datos y todo.",
    plans,
    notes: plansNotes,
  },
  {
    id: "mensual",
    label: "Plan mensual",
    blurb:
      "Sin inversión inicial grande: pagas cada mes y nosotros alojamos, actualizamos y mantenemos tu tienda.",
    plans: subscriptionPlans,
    notes: subscriptionNotes,
  },
];

/** Formatea COP con separador de miles ("$3.000.000"), igual en servidor y cliente. */
export function formatCOP(value: number): string {
  return `$${Math.round(value)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ".")}`;
}
