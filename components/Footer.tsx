"use client";

import { MessageCircle, Zap } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { UI_COPY, WHATSAPP_DIRECT_URL, t } from "@/lib/data";

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

export function Footer() {
  const { lang } = useLanguage();

  return (
    <footer className="liquid-glass relative border-t border-white/15 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 text-center sm:px-6 md:flex-row md:text-left lg:px-8">
        {/* Brand + Copyright */}
        <div className="flex flex-col items-center gap-2 md:items-start">
          <div className="flex items-center gap-2 text-sm font-semibold text-white">
            <Zap className="h-4 w-4 text-emerald-400" />
            <span>NexaFlow AI</span>
          </div>
          <p className="text-xs text-zinc-400">
            {t(UI_COPY.footer.copyright, lang)}
          </p>
        </div>

        {/* Payment Note */}
        <p className="rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-zinc-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]">
          {UI_COPY.footer.paymentNote}
        </p>

        {/* Direct Links */}
        <div className="flex items-center gap-5 text-sm font-medium text-zinc-300">
          <a
            href={WHATSAPP_DIRECT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-emerald-300"
          >
            <MessageCircle className="h-4 w-4 text-emerald-400" />
            <span>{UI_COPY.footer.whatsappLabel}</span>
          </a>
          <a
            href="https://github.com/moheetshaykh"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
          >
            <GithubIcon className="h-4 w-4" />
            <span>{UI_COPY.footer.githubLabel}</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
