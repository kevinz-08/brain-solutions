"use client";

import Image from "next/image";
import Link from "next/link";
import { Linkedin, Instagram, Github, Mail, MapPin, Phone } from "lucide-react";
import { useSmoothScroll } from "@/lib/hooks/useSmoothScroll";
import { siteConfig, telLink } from "@/lib/site";

const navGroups = [
  {
    title: "Servicio",
    links: [
      { label: "Qué hacemos", href: "#servicios" },
      { label: "Cómo lo hacemos", href: "#proceso" },
      { label: "Sectores y ciudades", href: "#categorias" },
      { label: "Casos de éxito", href: "#casos" },
    ],
  },
  {
    title: "Empresa",
    links: [
      { label: "Preguntas frecuentes", href: "#faq" },
      { label: "Agendar llamada", href: "#agendar" },
    ],
  },
];

const legal = [
  { label: "Política de privacidad", href: "/privacidad" },
  { label: "Términos y condiciones", href: "/terminos" },
  { label: "Política de cookies", href: "/cookies" },
];

const socials = [
  { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
  { icon: Github, href: "https://github.com", label: "GitHub" },
];

export default function Footer() {
  const smoothScroll = useSmoothScroll(72);
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-white">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          {/* Marca */}
          <div>
            <Link href="/" className="inline-flex transition-opacity hover:opacity-70">
              <Image
                src="/lumo-ecom-logo.png"
                alt={siteConfig.name}
                width={462}
                height={544}
                className="h-20 w-auto"
              />
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-ink-body">
              Tiendas online a medida para negocios que venden productos. Diseño,
              desarrollo y acompañamiento para vender online en serio.
            </p>

            <div className="mt-6 space-y-2.5">
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-2.5 text-sm text-ink-body transition-colors hover:text-gold-700"
              >
                <Mail className="h-4 w-4 text-ink-muted" />
                {siteConfig.email}
              </a>
              <a
                href={telLink}
                className="flex items-center gap-2.5 text-sm text-ink-body transition-colors hover:text-gold-700"
              >
                <Phone className="h-4 w-4 text-ink-muted" />
                {siteConfig.phoneDisplay}
              </a>
              <p className="flex items-center gap-2.5 text-sm text-ink-body">
                <MapPin className="h-4 w-4 text-ink-muted" />
                Bucaramanga · Cúcuta · Medellín · Bogotá
              </p>
            </div>
          </div>

          {/* Navegación */}
          {navGroups.map((group) => (
            <nav key={group.title}>
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-title">
                {group.title}
              </p>
              <ul className="mt-5 space-y-3">
                {group.links.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      onClick={(e) => smoothScroll(e, l.href)}
                      className="text-sm text-ink-body transition-colors hover:text-gold-700"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Barra inferior */}
        <div className="mt-14 flex flex-col gap-6 border-t border-line pt-8 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <p className="text-xs text-ink-muted">
              © {year} Lumo Ecom. Todos los derechos reservados.
            </p>
            {legal.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-xs text-ink-muted transition-colors hover:text-gold-700"
              >
                {l.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2">
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="grid h-9 w-9 place-items-center rounded-full border border-line text-ink-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-200 hover:bg-gold-50 hover:text-gold-700"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
