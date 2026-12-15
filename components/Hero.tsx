"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { MessageCircle, Tag } from "lucide-react";
import { useSmoothScroll } from "@/lib/hooks/useSmoothScroll";
import { EASE } from "./Reveal";
import { scheduleLink } from "@/lib/site";

export default function Hero() {
  const smoothScroll = useSmoothScroll(72);
  const videoRef = useRef<HTMLVideoElement>(null);
  // Si la persona pausa tocando el video, no lo reanudamos al volver a verlo.
  const userPaused = useRef(false);

  // Arranca solo y en silencio. Reproduce mientras está a la vista y se pausa
  // fuera de pantalla para ahorrar batería y datos en el celular.
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = true;
    v.defaultMuted = true;

    const play = () => {
      if (!userPaused.current) v.play().catch(() => {});
    };
    play();

    const io = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? play() : v.pause()),
      { threshold: 0.25 },
    );
    io.observe(v);

    // Algunos móviles bloquean el autoplay hasta el primer toque
    const onFirstTouch = () => play();
    window.addEventListener("touchstart", onFirstTouch, { once: true, passive: true });

    return () => {
      io.disconnect();
      window.removeEventListener("touchstart", onFirstTouch);
    };
  }, []);

  // Tocar el video lo pausa o lo reanuda (sin botón visible).
  const toggle = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      userPaused.current = false;
      v.play().catch(() => {});
    } else {
      userPaused.current = true;
      v.pause();
    }
  };

  return (
    <section className="relative overflow-hidden bg-white pb-20 pt-36 md:pb-28 md:pt-44">
      {/* Halo de acento detrás del titular */}
      <div className="pointer-events-none absolute -top-40 left-0 h-[420px] w-[620px] rounded-full bg-gold-100/50 blur-[130px]" />

      <div className="relative mx-auto grid max-w-[84rem] items-center gap-16 px-6 lg:grid-cols-[minmax(0,30rem)_minmax(0,1fr)] lg:gap-12">
        {/* ── Columna de texto ── */}
        <div>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
            className="text-[2.1rem] font-semibold leading-[1.1] tracking-[-0.035em] text-ink-title sm:text-[2.6rem] md:text-5xl lg:text-[2.5rem] xl:text-[2.75rem]"
          >
            Vende en internet desde{" "}
            <span className="text-gradient-brand">$899.990</span> y recibe tus
            primeros pedidos esta semana.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-ink-body"
          >
            Diseñamos y lanzamos tu tienda online con pagos locales, inventario real y
            envíos, para que tus clientes compren a cualquier hora y tú dejes de
            atender pedidos uno a uno por WhatsApp. Sin plantillas genéricas ni
            letra pequeña.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.3 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <a
              href={scheduleLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-carbon-950 px-6 py-3.5 text-[15px] font-semibold text-white shadow-brand xl:px-7 xl:text-base transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.02] hover:bg-carbon-800 hover:shadow-brand-lg active:scale-[0.99]"
            >
              <MessageCircle className="h-[18px] w-[18px] text-gold-400" />
              Agenda tu demo gratis
            </a>

            <a
              href="#planes"
              onClick={(e) => smoothScroll(e, "#planes")}
              className="group inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-line bg-white px-6 py-3.5 text-[15px] font-semibold text-ink-title xl:px-7 xl:text-base transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-200 hover:bg-gold-50 hover:text-gold-700"
            >
              <Tag className="h-[18px] w-[18px] text-ink-muted transition-colors duration-300 group-hover:text-gold-700" />
              Ver planes
            </a>
          </motion.div>

          {/* Prueba y reducción de riesgo */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.4 }}
          >
            <p className="mt-4 text-[13px] text-ink-muted">
              Respuesta en menos de 24 horas · Sin compromiso
            </p>
          </motion.div>
        </div>

        {/* ── Columna visual: panel del dashboard ── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 0.25 }}
          className="relative"
        >
          {/* Lienzo reticulado. En móvil enmarca al panel; en escritorio sangra
              hasta el borde derecho y de arriba abajo (lo recorta la sección). */}
          <div
            aria-hidden
            className="pointer-events-none absolute -inset-x-6 -inset-y-10 lg:left-[-1.5rem] lg:right-[-50vw] lg:top-[-70rem] lg:bottom-[-70rem]"
          >
            <div className="absolute inset-0 bg-surface-soft" />
            <div className="absolute inset-0 grid-blueprint" />
            <div className="absolute inset-x-0 top-0 h-px bg-line lg:hidden" />
            <div className="absolute inset-x-0 bottom-0 h-px bg-line lg:hidden" />
            <div className="absolute inset-y-0 left-0 hidden w-px bg-line lg:block" />
          </div>

          {/* Resplandor cromático detrás del borde superior del panel */}
          <div
            aria-hidden
            className="pointer-events-none absolute -top-8 left-4 right-0 h-32 rounded-[100px] bg-[linear-gradient(90deg,#E9D8A8_0%,#D8B866_40%,#C9A24B_70%,#B08A35_100%)] opacity-40 blur-[46px]"
          />

          {/* Panel: alineado al borde derecho del contenedor, simétrico con el texto */}
          <div className="relative mx-auto w-full max-w-[620px] rounded-2xl border border-line bg-white p-2.5 shadow-lift lg:mx-0 lg:max-w-none">
            {/* Barra del navegador */}
            <div className="flex items-center gap-2 px-2 pb-2.5 pt-1">
              <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
              <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
              <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
              <div className="ml-2 flex h-5 flex-1 items-center rounded-full bg-surface-soft px-3">
                <span className="text-[9px] font-medium tracking-wide text-ink-muted">
                  tutienda.com/admin
                </span>
              </div>
            </div>

            {/* Demo del dashboard: arranca sola, sin audio y en bucle */}
            <div className="relative overflow-hidden rounded-xl border border-line bg-surface-soft">
              <video
                ref={videoRef}
                width={1600}
                height={832}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                poster="/videosDemo/demoDashboard-poster.webp"
                onClick={toggle}
                className="block h-auto w-full cursor-pointer"
                aria-label="Demostración del panel de administración: inventario, pedidos y clientes en tiempo real"
              >
                {/* WebM primero: quien soporte VP9 descarga el archivo más liviano */}
                <source src="/videosDemo/demoDashboard.webm" type="video/webm" />
                <source src="/videosDemo/demoDashboard.mp4" type="video/mp4" />
              </video>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
