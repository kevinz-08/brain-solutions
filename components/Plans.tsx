"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, ChevronDown, Clock, X } from "lucide-react";
import SectionHeader from "./SectionHeader";
import Reveal, { EASE } from "./Reveal";
import { useSmoothScroll } from "@/lib/hooks/useSmoothScroll";
import { siteConfig } from "@/lib/site";
import { planModes, plansHeader, formatCOP, type Plan, type PlanMode } from "@/data/plans";

/** En móvil solo se muestran las primeras características; el resto se despliega. */
const MOBILE_PREVIEW = 3;

function PlanCard({ plan }: { plan: Plan }) {
  const smoothScroll = useSmoothScroll(72);
  const [expanded, setExpanded] = useState(false);
  const dark = Boolean(plan.highlighted);

  const hiddenCount = plan.features.length - MOBILE_PREVIEW;
  const hasExcluded = Boolean(plan.excluded && plan.excluded.length > 0);
  const hasMore = hiddenCount > 0 || hasExcluded;

  return (
    <article
      className={`relative flex h-full min-w-0 flex-col rounded-2xl p-5 md:rounded-3xl md:p-8 ${
        dark
          ? "bg-carbon-950 text-white shadow-lift ring-1 ring-gold-500/60 lg:-my-4 lg:py-12"
          : "border border-line bg-white shadow-soft"
      }`}
    >
      {plan.badge && (
        <span className="absolute -top-3 left-5 whitespace-nowrap rounded-full bg-gold-400 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-carbon-950 md:left-1/2 md:-translate-x-1/2 md:px-4 md:py-1 md:text-xs">
          {plan.badge}
        </span>
      )}

      {/* Móvil: nombre y precio en una fila y la descripción debajo.
          Escritorio: nombre, descripción y precio apilados. */}
      <div
        className={`grid items-end gap-x-3 md:flex md:flex-col md:items-stretch ${
          plan.priceMax ? "grid-cols-1" : "grid-cols-[minmax(0,1fr)_auto]"
        }`}
      >
        <h3
          className={`text-xl font-extrabold tracking-[-0.03em] md:text-2xl ${
            dark ? "text-white" : "text-ink-title"
          }`}
        >
          {plan.name}
        </h3>

        <div
          className={`md:order-3 md:mt-6 md:text-left ${
            plan.priceMax ? "mt-2 text-left" : "col-start-2 row-start-1 text-right"
          }`}
        >
          <p
            className={`flex flex-wrap items-baseline gap-x-1.5 md:justify-start md:gap-x-2 ${
              plan.priceMax ? "justify-start" : "justify-end"
            }`}
          >
            {plan.pricePrefix && (
              <span
                className={`text-xs font-medium md:text-sm ${
                  dark ? "text-white/60" : "text-ink-muted"
                }`}
              >
                {plan.pricePrefix}
              </span>
            )}
            <span
              className={`whitespace-nowrap font-extrabold tracking-[-0.04em] ${
                plan.priceMax
                  ? "text-xl md:text-[1.35rem] xl:text-[1.5rem]"
                  : "text-2xl md:text-[1.9rem] xl:text-[2rem]"
              } ${dark ? "text-gold-300" : "text-ink-title"}`}
            >
              {formatCOP(plan.price)}
              {plan.priceMax ? ` – ${formatCOP(plan.priceMax)}` : ""}
            </span>
            <span className={`text-xs md:text-sm ${dark ? "text-white/60" : "text-ink-muted"}`}>
              COP{plan.priceSuffix}
            </span>
          </p>
          {plan.priceNote && (
            <p className={`text-[11px] md:mt-1 md:text-xs ${dark ? "text-white/60" : "text-ink-muted"}`}>
              {plan.priceNote}
            </p>
          )}
        </div>

        <p
          className={`col-span-full mt-2 text-[13px] leading-snug md:order-2 md:min-h-[3.75rem] md:text-sm md:leading-relaxed ${
            dark ? "text-white/70" : "text-ink-body"
          }`}
        >
          {plan.audience}
        </p>
      </div>

      {/* Tiempo */}
      <p
        className={`mt-3 flex items-start gap-2 rounded-lg px-3 py-2 text-xs leading-snug md:mt-5 md:rounded-xl md:px-3.5 md:py-3 md:text-[13px] ${
          dark ? "bg-white/[0.07] text-white/80" : "bg-surface-soft text-ink-body"
        }`}
      >
        <Clock
          className={`mt-px h-3.5 w-3.5 shrink-0 md:mt-0.5 md:h-4 md:w-4 ${
            dark ? "text-gold-400" : "text-gold-700"
          }`}
        />
        {plan.timeline}
      </p>

      {/* Incluye */}
      <div className="mt-4 flex-1 md:mt-6">
        {plan.includesFrom && (
          <p
            className={`mb-2.5 text-[13px] font-semibold md:mb-4 md:text-sm ${
              dark ? "text-white" : "text-ink-title"
            }`}
          >
            {plan.includesFrom}
          </p>
        )}
        <ul className="space-y-2 md:space-y-3">
          {plan.features.map((f, i) => (
            <li
              key={f}
              className={`items-start gap-2.5 md:gap-3 ${
                i >= MOBILE_PREVIEW && !expanded ? "hidden lg:flex" : "flex"
              }`}
            >
              <span
                className={`mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full md:h-5 md:w-5 ${
                  dark ? "bg-gold-400/20" : "bg-carbon-950"
                }`}
              >
                <Check className="h-2.5 w-2.5 text-gold-300 md:h-3 md:w-3" />
              </span>
              <span
                className={`text-[13px] leading-snug md:text-sm md:leading-relaxed ${
                  dark ? "text-white/85" : "text-ink-title"
                }`}
              >
                {f}
              </span>
            </li>
          ))}
        </ul>

        {hasExcluded && (
          <div
            className={`mt-4 border-t pt-4 md:mt-6 md:pt-5 ${dark ? "border-white/10" : "border-line"} ${
              expanded ? "block" : "hidden lg:block"
            }`}
          >
            <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-wider text-ink-muted md:mb-3 md:text-xs">
              No incluye
            </p>
            <ul className="space-y-2 md:space-y-2.5">
              {plan.excluded!.map((f) => (
                <li key={f} className="flex items-start gap-2.5 md:gap-3">
                  <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-surface-muted md:h-5 md:w-5">
                    <X className="h-2.5 w-2.5 text-ink-muted md:h-3 md:w-3" />
                  </span>
                  <span className="text-[13px] leading-snug text-ink-muted md:text-sm md:leading-relaxed">
                    {f}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Desplegable (solo móvil) */}
        {hasMore && (
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            className={`mt-3 inline-flex items-center gap-1.5 text-[13px] font-semibold outline-none focus-visible:underline lg:hidden ${
              dark ? "text-gold-300" : "text-gold-700"
            }`}
          >
            {expanded
              ? "Ver menos"
              : hiddenCount > 0
                ? `Ver todo lo que incluye (+${hiddenCount})`
                : "Ver lo que no incluye"}
            <ChevronDown
              className={`h-4 w-4 transition-transform duration-300 ${expanded ? "rotate-180" : ""}`}
            />
          </button>
        )}
      </div>

      {/* Facilidades de pago */}
      {plan.paymentNote && (
        <p className="mt-4 text-[11px] leading-relaxed text-white/60 md:mt-6 md:text-xs">
          {plan.paymentNote}
        </p>
      )}

      {/* CTA */}
      <a
        href={plan.cta.href}
        onClick={(e) => smoothScroll(e, plan.cta.href)}
        {...(plan.cta.href.startsWith("http")
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
        className={`group mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.99] md:mt-6 md:py-3.5 md:text-[15px] ${
          dark
            ? "bg-gold-400 text-carbon-950 hover:bg-gold-300 hover:shadow-[0_18px_40px_-12px_rgba(216,184,102,0.45)]"
            : "bg-carbon-950 text-white shadow-brand hover:bg-carbon-800 hover:shadow-brand-lg"
        }`}
      >
        {plan.cta.label}
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
      </a>
    </article>
  );
}

/** Selector de modalidad: licencia completa o plan mensual. */
function ModeTabs({
  modes,
  value,
  onChange,
}: {
  modes: PlanMode[];
  value: PlanMode["id"];
  onChange: (id: PlanMode["id"]) => void;
}) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: React.KeyboardEvent, i: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (i + (e.key === "ArrowRight" ? 1 : -1) + modes.length) % modes.length;
    onChange(modes[next].id);
    refs.current[next]?.focus();
  };

  return (
    <div
      role="tablist"
      aria-label="Modalidad de compra"
      className="mx-auto inline-flex rounded-full border border-line bg-white p-1 shadow-soft"
    >
      {modes.map((m, i) => {
        const selected = m.id === value;
        return (
          <button
            key={m.id}
            ref={(el) => {
              refs.current[i] = el;
            }}
            role="tab"
            id={`tab-${m.id}`}
            aria-selected={selected}
            aria-controls={`panel-${m.id}`}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(m.id)}
            onKeyDown={(e) => onKeyDown(e, i)}
            className={`relative rounded-full px-4 py-2.5 text-[13px] font-semibold outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-gold-500 sm:px-6 sm:text-sm ${
              selected ? "text-white" : "text-ink-body hover:text-ink-title"
            }`}
          >
            {selected && (
              <motion.span
                layoutId="plan-mode-pill"
                className="absolute inset-0 rounded-full bg-carbon-950"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
              />
            )}
            <span className="relative">{m.label}</span>
          </button>
        );
      })}
    </div>
  );
}

export default function Plans() {
  const [modeId, setModeId] = useState<PlanMode["id"]>("licencia");
  const mode = planModes.find((m) => m.id === modeId) ?? planModes[0];

  return (
    <section
      id="planes"
      aria-label={`Planes y precios de ${siteConfig.name}`}
      className="relative border-b border-line bg-surface-soft py-16 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader title={plansHeader.title} description={plansHeader.description} />

        {/* Modalidad */}
        <Reveal delay={0.1} className="mt-8 text-center md:mt-10">
          <ModeTabs modes={planModes} value={modeId} onChange={setModeId} />
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={mode.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-ink-body"
            >
              {mode.blurb}
            </motion.p>
          </AnimatePresence>
        </Reveal>

        <div
          role="tabpanel"
          id={`panel-${mode.id}`}
          aria-labelledby={`tab-${mode.id}`}
          className="mt-8 md:mt-14"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={mode.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="grid items-stretch gap-6 lg:grid-cols-3 lg:gap-6"
            >
              {mode.plans.map((plan) => (
                <div key={plan.id} className="h-full min-w-0">
                  <PlanCard plan={plan} />
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {mode.notes.length > 0 && (
          <Reveal delay={0.1} className="mx-auto mt-8 max-w-3xl md:mt-12">
            <ul className="space-y-1.5 text-center text-xs leading-relaxed text-ink-muted">
              {mode.notes.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </Reveal>
        )}
      </div>
    </section>
  );
}
