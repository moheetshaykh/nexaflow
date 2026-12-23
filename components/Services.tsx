"use client";

import {
  ArrowUpRight,
  Bot,
  Camera,
  Check,
  Clock,
  Crown,
  FileSearch,
  Film,
  Flame,
  LayoutDashboard,
  Sparkles,
  Terminal,
  UserCheck,
  Workflow,
  Wrench,
  Zap,
} from "lucide-react";
import { useLanguage, type Language } from "@/components/LanguageProvider";
import { LiquidTiltCard } from "@/components/LiquidTiltCard";
import { SERVICES, UI_COPY, t, type ServiceItem } from "@/lib/data";

function ServiceIcon({
  name,
  tone,
}: {
  name: ServiceItem["iconName"];
  tone?: ServiceItem["badgeTone"];
}) {
  const colorClass =
    tone === "cyan"
      ? "text-cyan-300"
      : tone === "indigo"
        ? "text-indigo-300"
        : "text-emerald-400";
  const cls = `h-5 w-5 ${colorClass}`;

  switch (name) {
    case "layoutDashboard":
      return <LayoutDashboard className={cls} />;
    case "userCheck":
      return <UserCheck className={cls} />;
    case "fileSearch":
      return <FileSearch className={cls} />;
    case "workflow":
      return <Workflow className={cls} />;
    case "terminal":
      return <Terminal className={cls} />;
    case "sparkles":
      return <Sparkles className={cls} />;
    case "bot":
      return <Bot className={cls} />;
    case "wrench":
      return <Wrench className={cls} />;
    case "camera":
      return <Camera className={cls} />;
    case "film":
      return <Film className={cls} />;
    case "flame":
      return <Flame className={cls} />;
  }
}

function getCoreGridPlacement(index: number): string {
  // Desktop (lg): 6-col grid -> Top row: 3 cards (col-span-2 each).
  // Bottom row: 2 cards centered (col-start-2 col-span-2, and col-span-2).
  if (index === 3) {
    return "lg:col-span-2 lg:col-start-2";
  }
  if (index === 4) {
    return "md:col-span-2 lg:col-span-2";
  }
  return "lg:col-span-2";
}

function ServiceCard({
  service,
  lang,
  className = "",
}: {
  service: ServiceItem;
  lang: Language;
  className?: string;
}) {
  const isFlagship = service.group === "flagship";
  const isHighlighted = isFlagship || Boolean(service.badge);
  const tone = service.badgeTone ?? "emerald";

  const borderGlow = isFlagship
    ? tone === "cyan"
      ? "border-cyan-400/35 hover:border-cyan-300/65 hover:shadow-[0_20px_45px_-15px_rgba(34,211,238,0.28)]"
      : tone === "indigo"
        ? "border-indigo-400/35 hover:border-indigo-300/65 hover:shadow-[0_20px_45px_-15px_rgba(129,140,248,0.28)]"
        : "border-emerald-400/35 hover:border-emerald-300/65 hover:shadow-[0_20px_45px_-15px_rgba(16,185,129,0.28)]"
    : isHighlighted
      ? "border-emerald-400/30 hover:border-emerald-300/55 hover:shadow-[0_20px_40px_-16px_rgba(16,185,129,0.22)]"
      : "border-white/15 hover:border-cyan-400/40 hover:shadow-[0_20px_40px_-16px_rgba(34,211,238,0.16)]";

  const iconBoxStyle =
    tone === "cyan"
      ? "border-cyan-400/30 bg-cyan-400/10"
      : tone === "indigo"
        ? "border-indigo-400/30 bg-indigo-400/10"
        : "border-emerald-400/30 bg-emerald-400/10";

  const badgeStyle =
    tone === "cyan"
      ? "border-cyan-300/35 bg-cyan-400/15 text-cyan-200"
      : tone === "indigo"
        ? "border-indigo-300/35 bg-indigo-400/15 text-indigo-200"
        : "border-emerald-300/35 bg-emerald-400/15 text-emerald-200";

  return (
    <LiquidTiltCard
      className={`group rounded-2xl border p-6 ${borderGlow} ${className}`}
    >
      <div>
        {/* Top Row: Icon + Badge */}
        <div className="flex items-start justify-between gap-3">
          <div
            className={`flex h-11 w-11 items-center justify-center rounded-xl border shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] ${iconBoxStyle}`}
          >
            <ServiceIcon name={service.iconName} tone={tone} />
          </div>

          {service.badge && (
            <span
              className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold backdrop-blur-md ${badgeStyle}`}
            >
              {t(service.badge, lang)}
            </span>
          )}
        </div>

        {/* Title */}
        <h4 className="mt-5 text-lg font-bold tracking-tight text-white">
          {t(service.title, lang)}
        </h4>

        {/* Concise Summary (Flagship cards) */}
        {service.summary && (
          <p className="mt-2 text-sm leading-relaxed text-zinc-300/90">
            {t(service.summary, lang)}
          </p>
        )}

        {/* Price & Turnaround */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
          <span className="font-mono text-lg font-bold text-white">
            {service.price}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-1 text-xs font-medium text-zinc-200">
            <Clock className="h-3 w-3 text-emerald-400" />
            {t(service.turnaround, lang)}
          </span>
        </div>

        {/* Features List (when present) */}
        {service.features[lang].length > 0 && (
          <ul className="mt-5 space-y-3">
            {service.features[lang].map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2.5 text-sm leading-snug text-zinc-200/90"
              >
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* CTA Button */}
      <a
        href={t(service.whatsappUrl, lang)}
        target="_blank"
        rel="noopener noreferrer"
        className={`mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-200 ${
          isFlagship
            ? "bg-gradient-to-r from-emerald-400 to-cyan-400 text-slate-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.55),0_0_24px_rgba(34,211,238,0.22)] hover:brightness-110"
            : isHighlighted
              ? "bg-emerald-400 text-slate-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.5)] hover:bg-emerald-300"
              : "border border-white/15 bg-white/[0.05] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] hover:border-emerald-400/50 hover:bg-emerald-400 hover:text-slate-950"
        }`}
      >
        {isFlagship ? t(UI_COPY.services.inquireBtn, lang) : t(UI_COPY.services.orderBtn, lang)}
        <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </a>
    </LiquidTiltCard>
  );
}

export function Services() {
  const { lang } = useLanguage();

  const flagshipServices = SERVICES.filter((s) => s.group === "flagship");
  const coreServices = SERVICES.filter((s) => s.group === "core");
  const creatorServices = SERVICES.filter((s) => s.group === "creator");

  return (
    <section id="services" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
            {t(UI_COPY.services.eyebrow, lang)}
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {t(UI_COPY.services.heading, lang)}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-zinc-300/85 sm:text-base">
            {t(UI_COPY.services.subheading, lang)}
          </p>
        </div>

        {/* Group 1: Flagship / Premium (Strictly Under PKR 50,000) */}
        <div className="mt-14">
          <div className="flex flex-col items-start justify-between gap-2 border-b border-white/10 pb-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
                <Crown className="h-4 w-4" />
              </span>
              <div>
                <h3 className="text-base font-bold text-white sm:text-lg">
                  {t(UI_COPY.services.flagshipLabel, lang)}
                </h3>
                <p className="text-xs text-zinc-400 sm:text-sm">
                  {t(UI_COPY.services.flagshipSub, lang)}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {flagshipServices.map((service) => (
              <ServiceCard key={service.id} service={service} lang={lang} />
            ))}
          </div>
        </div>

        {/* Group 2: Fast / Core Services (5-Card Grid) */}
        <div className="mt-16">
          <div className="flex flex-col items-start justify-between gap-2 border-b border-white/10 pb-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-400/30 bg-emerald-400/10 text-emerald-300">
                <Zap className="h-4 w-4" />
              </span>
              <div>
                <h3 className="text-base font-bold text-white sm:text-lg">
                  {t(UI_COPY.services.coreLabel, lang)}
                </h3>
                <p className="text-xs text-zinc-400 sm:text-sm">
                  {t(UI_COPY.services.coreSub, lang)}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6">
            {coreServices.map((service, index) => (
              <ServiceCard
                key={service.id}
                service={service}
                lang={lang}
                className={getCoreGridPlacement(index)}
              />
            ))}
          </div>
        </div>

        {/* Group 3: Gen-Z & Creator Lab (3-Column Grid) */}
        <div className="mt-16">
          <div className="flex flex-col items-start justify-between gap-2 border-b border-white/10 pb-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-indigo-400/30 bg-indigo-400/10 text-indigo-300">
                <Sparkles className="h-4 w-4" />
              </span>
              <div>
                <h3 className="text-base font-bold text-white sm:text-lg">
                  {t(UI_COPY.services.creatorLabel, lang)}
                </h3>
                <p className="text-xs text-zinc-400 sm:text-sm">
                  {t(UI_COPY.services.creatorSub, lang)}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {creatorServices.map((service) => (
              <ServiceCard key={service.id} service={service} lang={lang} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
