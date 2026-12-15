"use client";

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, Mail, MapPin, Menu, Phone, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useSmoothScroll } from "@/lib/hooks/useSmoothScroll";
import { siteConfig, telLink, scheduleLink } from "@/lib/site";
import { plans, formatCOP } from "@/data/plans";
import { EASE } from "./Reveal";

const links = [
  { label: "Servicios", href: "#servicios" },
  { label: "Proceso", href: "#proceso" },
  { label: "Sectores", href: "#categorias" },
  { label: "Casos", href: "#casos" },
  { label: "Planes", href: "#planes" },
  { label: "FAQ", href: "#faq" },
];

const cities = ["Bucaramanga", "Cúcuta", "Medellín", "Bogotá"];

const entryPrice = formatCOP(plans[0].price);

/** Sección visible en el centro del viewport, para marcar el enlace activo. */
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const els = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return active;
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 });
  const smoothScroll = useSmoothScroll(72);
  const active = useActiveSection(links.map((l) => l.href.slice(1)));

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 24));

  // El menú móvil bloquea el scroll del fondo, cierra con Escape y al pasar a escritorio
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setOpen(false);
    smoothScroll(e, href);
  };

  const compact = scrolled || open;

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: EASE }}
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color] duration-500 ${
          compact
            ? "border-b border-line bg-white/85 shadow-[0_8px_30px_-18px_rgba(17,20,24,0.25)] backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        } ${open ? "!bg-white" : ""}`}
      >
        {/* ── Barra de anuncio: se pliega al hacer scroll ── */}
        <div
          className={`overflow-hidden bg-carbon-950 transition-all duration-500 ${
            compact ? "max-h-0 opacity-0" : "max-h-10 opacity-100"
          }`}
          aria-hidden={compact}
        >
          <a
            href="#planes"
            onClick={(e) => handleNavClick(e, "#planes")}
            tabIndex={compact ? -1 : 0}
            className="group mx-auto flex h-10 max-w-6xl items-center justify-center gap-2 px-6 text-center text-xs font-medium text-white/80 transition-colors hover:text-white sm:text-[13px]"
          >
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold-400" />
            <span className="truncate">
              Tu catálogo online en 3 días hábiles, desde{" "}
              <strong className="font-semibold text-gold-300">{entryPrice}</strong>
            </span>
            <span className="hidden shrink-0 items-center gap-1 font-semibold text-gold-300 sm:inline-flex">
              Ver planes
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
            </span>
          </a>
        </div>

        {/* ── Barra principal ── */}
        <div
          className={`mx-auto grid max-w-6xl grid-cols-[1fr_auto] items-center gap-4 px-6 transition-[padding] duration-500 lg:grid-cols-[1fr_auto_1fr] ${
            compact ? "py-2.5" : "py-4"
          }`}
        >
          {/* Logo */}
          <Link
            href="/"
            aria-label={`${siteConfig.name} — inicio`}
            className="justify-self-start rounded-lg outline-none transition-opacity duration-300 hover:opacity-80 focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-4"
          >
            <Image
              src="/lumo-ecom-logo.png"
              alt={siteConfig.name}
              width={462}
              height={544}
              priority
              className={`w-auto transition-all duration-500 ${compact ? "h-12" : "h-16"}`}
            />
          </Link>

          {/* Navegación escritorio: píldora con resaltado deslizante */}
          <nav
            aria-label="Principal"
            onMouseLeave={() => setHovered(null)}
            className="hidden items-center gap-0.5 rounded-full border border-line bg-white/80 p-1.5 shadow-soft backdrop-blur-md lg:flex"
          >
            {links.map((link) => {
              const id = link.href.slice(1);
              const isActive = active === id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  onMouseEnter={() => setHovered(link.href)}
                  onFocus={() => setHovered(link.href)}
                  onBlur={() => setHovered(null)}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative rounded-full px-4 py-2 text-sm font-medium outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-gold-500 ${
                    isActive || hovered === link.href ? "text-ink-title" : "text-ink-body"
                  }`}
                >
                  {hovered === link.href && (
                    <motion.span
                      layoutId="nav-hover"
                      className="absolute inset-0 rounded-full bg-surface-muted"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative">{link.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-gold-500"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Acciones */}
          <div className="flex items-center justify-self-end gap-2.5">
            <a
              href={`mailto:${siteConfig.email}`}
              className="hidden items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2.5 text-sm font-medium text-ink-body outline-none transition-colors hover:text-ink-title focus-visible:ring-2 focus-visible:ring-gold-500 xl:inline-flex"
            >
              <Mail className="h-4 w-4 text-ink-muted" />
              Escríbenos
            </a>

            <a
              href={scheduleLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className={`group inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-carbon-950 px-4 py-2.5 text-sm font-semibold text-white shadow-brand outline-none ring-1 ring-inset ring-white/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-carbon-800 hover:shadow-brand-lg focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2 sm:px-5 ${
                open ? "max-lg:hidden" : ""
              }`}
            >
              <span className="hidden sm:inline">Agendar llamada</span>
              <span className="sm:hidden">Agendar</span>
              <ArrowRight className="h-4 w-4 text-gold-400 transition-transform duration-300 group-hover:translate-x-0.5" />
            </a>

            {/* Toggle móvil */}
            <button
              onClick={() => setOpen((v) => !v)}
              className="grid h-11 w-11 place-items-center rounded-full border border-line bg-white text-ink-title outline-none transition-colors hover:bg-surface-soft focus-visible:ring-2 focus-visible:ring-gold-500 lg:hidden"
              aria-label={open ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={open}
              aria-controls="menu-movil"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={open ? "x" : "menu"}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  className="grid place-items-center"
                >
                  {open ? <X size={20} /> : <Menu size={20} />}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </div>

        {/* Progreso de lectura */}
        <motion.div
          aria-hidden
          style={{ scaleX: progress }}
          className={`absolute inset-x-0 bottom-[-1px] h-[2px] origin-left bg-gradient-to-r from-gold-400 to-gold-600 transition-opacity duration-300 ${
            scrolled ? "opacity-100" : "opacity-0"
          }`}
        />
      </motion.header>

      {/* ── Menú móvil a pantalla completa ── */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-movil"
            role="dialog"
            aria-modal="true"
            aria-label="Menú"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-white pt-[72px] lg:hidden"
          >
            {/* Halo sutil */}
            <span
              aria-hidden
              className="pointer-events-none absolute -right-24 top-24 h-72 w-72 rounded-full bg-gold-200/50 blur-3xl"
            />

            <nav aria-label="Móvil" className="relative flex-1 px-6 pt-6">
              <ul className="divide-y divide-line border-y border-line">
                {links.map((l, i) => {
                  const isActive = active === l.href.slice(1);
                  return (
                    <motion.li
                      key={l.href}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45, ease: EASE, delay: 0.05 + i * 0.045 }}
                    >
                      <a
                        href={l.href}
                        onClick={(e) => handleNavClick(e, l.href)}
                        aria-current={isActive ? "true" : undefined}
                        className="group flex items-center gap-4 py-4 outline-none focus-visible:bg-surface-soft"
                      >
                        <span className="w-6 text-xs font-bold tabular-nums tracking-wider text-gold-700">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span
                          className={`flex-1 text-[1.65rem] font-semibold tracking-[-0.03em] ${
                            isActive ? "text-gold-700" : "text-ink-title"
                          }`}
                        >
                          {l.label}
                        </span>
                        <ArrowUpRight className="h-5 w-5 text-ink-muted transition-transform duration-300 group-active:translate-x-0.5 group-active:-translate-y-0.5" />
                      </a>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE, delay: 0.35 }}
              className="relative space-y-5 px-6 pb-8 pt-6"
            >
              <a
                href={scheduleLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-carbon-950 px-6 py-4 text-base font-semibold text-white shadow-brand"
              >
                Agendar llamada
                <ArrowRight className="h-4 w-4 text-gold-400" />
              </a>

              <div className="flex flex-col gap-3 text-sm text-ink-body">
                <a href={`mailto:${siteConfig.email}`} className="inline-flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-ink-muted" />
                  {siteConfig.email}
                </a>
                <a href={telLink} className="inline-flex items-center gap-2.5">
                  <Phone className="h-4 w-4 text-ink-muted" />
                  {siteConfig.phoneDisplay}
                </a>
                <p className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-ink-muted" />
                  {cities.join(" · ")}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
