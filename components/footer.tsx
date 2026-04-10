"use client";

import { useLanguage } from "@/lib/language-context";
import { Send, Globe, Headphones, ArrowUp } from "lucide-react";

const TG = "https://t.me/FSDworldwide";

export function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="surface-1 border-t border-border/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-8">
          <div className="flex items-center gap-2.5">
            <div className="size-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-[10px] font-extrabold text-white">FSD</span>
            </div>
            <span className="text-[15px] font-semibold">Doctor&nbsp;<span className="text-gradient">FSD</span></span>
          </div>

          <div className="flex flex-wrap gap-x-10 gap-y-4 text-[13px]">
            {[
              { href: "#products", label: t.nav.products },
              { href: "#faq", label: t.nav.faq },
              { href: "#contact", label: t.nav.contact },
            ].map((l) => (
              <a key={l.href} href={l.href} className="text-muted-foreground hover:text-foreground transition-colors">{l.label}</a>
            ))}
            <a href={TG} target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary/80 transition-colors flex items-center gap-1.5">
              <Send className="size-3" />@FSDworldwide
            </a>
          </div>

          <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="group flex items-center gap-2 text-[12px] text-muted-foreground/40 hover:text-muted-foreground/70 transition-colors cursor-pointer self-end md:self-auto">
            <ArrowUp className="size-3.5 group-hover:-translate-y-0.5 transition-transform" />Top
          </button>
        </div>

        <div className="mt-8 pt-6 border-t border-border/20 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-muted-foreground/40">
          <p>&copy; {year} Doctor FSD. {t.footer.rights}.</p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5"><Globe className="size-3" />{t.footer.shipping}</span>
            <span className="flex items-center gap-1.5"><Headphones className="size-3" />{t.footer.support}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
