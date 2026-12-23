"use client";

import { ArrowDown, Clock, MessageCircle, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { UI_COPY, WHATSAPP_HERO_URL, t } from "@/lib/data";

export function Hero() {
  const { lang } = useLanguage();

  return (
    <section className="relative overflow-hidden border-b border-white/10">
      {/* Grid overlay */}
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_80%)]" />

      <div className="relative mx-auto max-w-5xl px-4 pb-20 pt-16 text-center sm:px-6 sm:pb-28 sm:pt-24 lg:px-8 lg:pt-28">
        {/* Frosted Liquid-Glass Badge */}
        <div className="liquid-glass mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-400/25 px-4 py-1.5 text-xs font-medium tracking-wide text-emerald-300 sm:text-sm">
          <Clock className="h-3.5 w-3.5 text-emerald-400" />
          <span>{t(UI_COPY.hero.badge, lang)}</span>
        </div>

        {/* Headline */}
        <h1 className="mx-auto max-w-4xl text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.08]">
          {t(UI_COPY.hero.headlineStart, lang)}
          <span className="bg-gradient-to-r from-emerald-300 via-cyan-300 to-indigo-300 bg-clip-text text-transparent">
            {t(UI_COPY.hero.headlineAccent, lang)}
          </span>
        </h1>

        {/* Subheadline */}
        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-zinc-300/90 sm:text-lg">
          {t(UI_COPY.hero.subheadline, lang)}
        </p>

        {/* CTAs */}
        <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row sm:gap-4">
          <a
            href={t(WHATSAPP_HERO_URL, lang)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-emerald-400 px-7 py-3.5 text-sm font-semibold text-slate-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.5),0_0_30px_rgba(16,185,129,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-300 hover:shadow-[0_0_40px_rgba(16,185,129,0.5)] sm:w-auto sm:text-base"
          >
            <MessageCircle className="h-4 w-4" />
            {t(UI_COPY.hero.primaryCta, lang)}
          </a>

          <a
            href="#services"
            className="liquid-glass inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 px-7 py-3.5 text-sm font-semibold text-zinc-100 transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400/40 hover:text-white sm:w-auto sm:text-base"
          >
            {t(UI_COPY.hero.secondaryCta, lang)}
            <ArrowDown className="h-4 w-4 text-cyan-300" />
          </a>
        </div>

        {/* Trust Strip */}
        <div className="liquid-glass mt-10 inline-flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-white/15 px-4 py-2.5 text-xs font-medium text-zinc-200 sm:rounded-full sm:px-5 sm:text-sm">
          <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-400" />
          <span>{t(UI_COPY.hero.trustStrip, lang)}</span>
        </div>
      </div>
    </section>
  );
}
