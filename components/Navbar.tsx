"use client";

import { useState } from "react";
import { Menu, MessageCircle, X, Zap } from "lucide-react";
import { useLanguage, type Language } from "@/components/LanguageProvider";
import { UI_COPY, WHATSAPP_NAV_URL, t } from "@/lib/data";

function LanguagePill({
  lang,
  onSelect,
}: {
  lang: Language;
  onSelect: (next: Language) => void;
}) {
  return (
    <div
      role="group"
      aria-label="Language switch"
      className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.05] p-0.5 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]"
    >
      <button
        type="button"
        onClick={() => onSelect("en")}
        aria-pressed={lang === "en"}
        className={`rounded-full px-2.5 py-1 text-xs font-semibold transition-all duration-200 ${
          lang === "en"
            ? "bg-emerald-400 text-slate-950 shadow-[0_0_14px_rgba(52,211,153,0.45)]"
            : "text-zinc-300 hover:text-white"
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => onSelect("ur")}
        aria-pressed={lang === "ur"}
        className={`rounded-full px-2.5 py-1 text-xs font-semibold transition-all duration-200 ${
          lang === "ur"
            ? "bg-cyan-400 text-slate-950 shadow-[0_0_14px_rgba(34,211,238,0.45)]"
            : "text-zinc-300 hover:text-white"
        }`}
      >
        UR
      </button>
    </div>
  );
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { lang, setLang } = useLanguage();

  const navLinks = [
    { label: t(UI_COPY.nav.services, lang), href: "#services" },
    { label: t(UI_COPY.nav.proof, lang), href: "#proof" },
    { label: t(UI_COPY.nav.process, lang), href: "#process" },
  ];

  return (
    <header className="liquid-glass sticky top-0 z-40 border-b border-white/15">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Brand Name */}
        <a
          href="#"
          className="group flex items-center gap-2.5 text-lg font-bold tracking-tight text-white transition-colors"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-cyan-400/35 bg-gradient-to-br from-emerald-400/20 to-cyan-400/20 text-emerald-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_0_18px_rgba(34,211,238,0.2)] transition-transform duration-200 group-hover:scale-105">
            <Zap className="h-4 w-4" />
          </span>
          <span>
            NexaFlow <span className="text-emerald-400">AI</span>
          </span>
        </a>

        {/* Right: Desktop Navigation + Language Toggle + CTA */}
        <nav className="hidden items-center gap-6 md:flex">
          <ul className="flex items-center gap-7 text-sm font-medium text-zinc-300">
            {navLinks.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="transition-colors duration-150 hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <LanguagePill lang={lang} onSelect={setLang} />

          <a
            href={t(WHATSAPP_NAV_URL, lang)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-emerald-400 px-4 py-2 text-sm font-semibold text-slate-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.5),0_0_24px_rgba(16,185,129,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-300 hover:shadow-[0_0_30px_rgba(16,185,129,0.45)] active:scale-[0.98]"
          >
            <MessageCircle className="h-4 w-4" />
            {t(UI_COPY.nav.cta, lang)}
          </a>
        </nav>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 md:hidden">
          <LanguagePill lang={lang} onSelect={setLang} />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/[0.05] text-zinc-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] transition-colors hover:text-white"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-slate-950/90 px-4 py-4 backdrop-blur-2xl md:hidden">
          <ul className="flex flex-col gap-2">
            {navLinks.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-xl px-3 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:bg-white/[0.06] hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
            <LanguagePill lang={lang} onSelect={setLang} />
            <a
              href={t(WHATSAPP_NAV_URL, lang)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-emerald-400 px-4 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-emerald-300"
            >
              <MessageCircle className="h-4 w-4" />
              {t(UI_COPY.nav.cta, lang)}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
