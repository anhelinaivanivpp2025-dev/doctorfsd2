"use client";

import { useLanguage } from "@/lib/language-context";
import { Button } from "@/components/ui/button";
import { Send, Shield, Clock, Lock, ExternalLink } from "lucide-react";

const TG = "https://t.me/FSDworldwide";

export function Contact() {
  const { t } = useLanguage();

  return (
    <section id="contact" className="surface-0 py-24 lg:py-32">
      <div className="mx-auto max-w-2xl px-6 lg:px-8">
        <div className="sr">
          {/* Card wrapper */}
          <div className="surface-1 rounded-3xl border border-border/40 p-10 lg:p-14 text-center">
            <div className="relative mx-auto size-20 mb-8">
              <div className="absolute inset-0 rounded-2xl bg-primary opacity-20 blur-xl animate-[pulse-ring_3s_ease-in-out_infinite]" />
              <div className="relative size-20 rounded-2xl bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center shadow-xl shadow-primary/20">
                <Send className="size-8 text-white" />
              </div>
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-3">{t.contact.title}</h2>
            <p className="text-muted-foreground mb-8 max-w-sm mx-auto">{t.contact.subtitle}</p>

            <a href={TG} target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="group px-10 py-6 text-[16px] font-semibold rounded-full bg-primary text-white hover:bg-primary/90 transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] cursor-pointer shadow-lg shadow-primary/15 btn-glow">
                <Send className="mr-2.5 size-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                @FSDworldwide
                <ExternalLink className="ml-2 size-4 opacity-40" />
              </Button>
            </a>

            <div className="sr sr-d2 mt-8 pt-8 border-t border-border/30 flex flex-wrap justify-center gap-3">
              {[
                { Icon: Clock, label: "5 min setup" },
                { Icon: Shield, label: "Encrypted" },
                { Icon: Lock, label: "Anonymous" },
              ].map(({ Icon, label }, i) => (
                <span key={i} className="flex items-center gap-2 px-4 py-2.5 rounded-full surface-card border border-border/40 text-[12px] text-muted-foreground">
                  <Icon className="size-3.5 text-primary" />{label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
