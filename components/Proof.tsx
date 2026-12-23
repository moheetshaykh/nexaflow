"use client";

import { ExternalLink, Layers } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { LiquidTiltCard } from "@/components/LiquidTiltCard";
import { PROOF_ITEMS, UI_COPY, t } from "@/lib/data";

export function Proof() {
  const { lang } = useLanguage();

  return (
    <section
      id="proof"
      className="relative border-y border-white/10 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">
            {t(UI_COPY.proof.eyebrow, lang)}
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {t(UI_COPY.proof.heading, lang)}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-zinc-300/85 sm:text-base">
            {t(UI_COPY.proof.subheading, lang)}
          </p>
        </div>

        {/* Balanced 2-Item Centered Showcase Grid */}
        <div className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2">
          {PROOF_ITEMS.map((item) => (
            <LiquidTiltCard
              key={item.id}
              className="group rounded-2xl border border-white/15 p-6 hover:border-cyan-400/45 hover:shadow-[0_20px_42px_-16px_rgba(34,211,238,0.22)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-cyan-300">
                    <Layers className="h-3.5 w-3.5" />
                    {t(item.category, lang)}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.9)]" />
                </div>

                <h3 className="mt-3 text-xl font-bold tracking-tight text-white">
                  {item.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-zinc-300/85">
                  {t(item.description, lang)}
                </p>

                {/* Tech Tags */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-white/15 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] font-medium text-zinc-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* View Live Button */}
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-4 py-2.5 text-sm font-semibold text-zinc-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] transition-all duration-200 hover:border-cyan-400/50 hover:bg-cyan-400/15 hover:text-cyan-200"
              >
                {t(UI_COPY.proof.viewLive, lang)}
                <ExternalLink className="h-4 w-4" />
              </a>
            </LiquidTiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
