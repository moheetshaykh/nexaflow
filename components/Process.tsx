"use client";

import { MessageCircle, Rocket, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { LiquidTiltCard } from "@/components/LiquidTiltCard";
import {
  PROCESS_STEPS,
  UI_COPY,
  WHATSAPP_HERO_URL,
  t,
  type ProcessStep,
} from "@/lib/data";

function StepIcon({ name }: { name: ProcessStep["iconName"] }) {
  const cls = "h-5 w-5 text-emerald-400";
  switch (name) {
    case "message":
      return <MessageCircle className={cls} />;
    case "shieldCheck":
      return <ShieldCheck className={cls} />;
    case "rocket":
      return <Rocket className={cls} />;
  }
}

export function Process() {
  const { lang } = useLanguage();

  return (
    <section id="process" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
            {t(UI_COPY.process.eyebrow, lang)}
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {t(UI_COPY.process.heading, lang)}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-zinc-300/85 sm:text-base">
            {t(UI_COPY.process.subheading, lang)}
          </p>
        </div>

        {/* 3 Steps */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PROCESS_STEPS.map((item) => (
            <LiquidTiltCard
              key={item.step}
              className="rounded-2xl border border-white/15 p-6 hover:border-emerald-400/40"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-400/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]">
                    <StepIcon name={item.iconName} />
                  </div>
                  <span className="font-mono text-2xl font-bold text-white/20">
                    {item.step}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-bold text-white">
                  {t(item.title, lang)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300/85">
                  {t(item.description, lang)}
                </p>
              </div>
            </LiquidTiltCard>
          ))}
        </div>

        {/* Bottom Conversion Strip */}
        <div className="liquid-card mt-12 flex flex-col items-center justify-between gap-5 rounded-2xl border border-emerald-400/30 p-6 sm:flex-row sm:p-8">
          <div className="text-center sm:text-left">
            <h3 className="text-lg font-bold text-white sm:text-xl">
              {t(UI_COPY.process.ctaTitle, lang)}
            </h3>
            <p className="mt-1 text-sm text-zinc-300/85">
              {t(UI_COPY.process.ctaSubtitle, lang)}
            </p>
          </div>
          <a
            href={t(WHATSAPP_HERO_URL, lang)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-emerald-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.5),0_0_26px_rgba(16,185,129,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-300"
          >
            <MessageCircle className="h-4 w-4" />
            {t(UI_COPY.process.ctaButton, lang)}
          </a>
        </div>
      </div>
    </section>
  );
}
