"use client";

import { useLanguage } from "@/lib/language-context";
import { Button } from "@/components/ui/button";
import { Send } from "lucide-react";

const TELEGRAM_CHANNEL = "https://t.me/FSDworldwide";

export function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden">
      {/* ── Cinematic image reveal ── */}
      <div className="absolute inset-0">
        {/* Photo: starts zoomed-in + bright + blurred, reveals to normal */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat will-change-transform"
          style={{
            backgroundImage: "url('/hero-tesla.jpg')",
            animation: "hero-reveal 2.8s cubic-bezier(0.16, 1, 0.3, 1) both",
          }}
        />

        {/* Vignette: fades in after image settles */}
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_45%,transparent_20%,rgba(0,0,0,0.7)_100%)]"
          style={{ animation: "hero-vignette 2.8s ease both" }}
        />

        {/* Dark overlay for text contrast */}
        <div
          className="absolute inset-0 bg-black/40"
          style={{ animation: "hero-overlay-reveal 2s ease both" }}
        />

        {/* Bottom gradient into page */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />

        {/* Subtle blue accent glow behind car area */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_45%_55%,oklch(0.62_0.19_250/0.06),transparent)]" />

        {/* Dot grid texture */}
        <div className="absolute inset-0 dot-bg opacity-20" />

        {/* Shimmer lines */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[28%] inset-x-0 h-px bg-gradient-to-r from-transparent via-primary/25 to-transparent animate-[shimmer-line_6s_ease-in-out_infinite]" />
        </div>
      </div>

      {/* ── Floating shapes (desktop) ── */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none hidden lg:block">
        <div className="absolute top-[18%] right-[12%] size-16 rounded-2xl border border-white/[0.04] rotate-12" style={{ animation: "float 6s ease-in-out infinite" }} />
        <div className="absolute top-[45%] left-[8%] size-2.5 rounded-full bg-primary/20" style={{ animation: "float 5s ease-in-out infinite 1s" }} />
      </div>

      {/* ── Content — fades in after image reveals ── */}
      <div className="relative z-10 mx-auto max-w-5xl px-6 lg:px-8 text-center">
        <div className="mx-auto max-w-3xl">
          {/* Badge */}
          <div
            className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full glass mb-8"
            style={{ animation: "fade-up 0.8s ease-out 1.2s both" }}
          >
            <span className="relative flex size-2">
              <span className="animate-ping absolute inline-flex size-full rounded-full bg-primary opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-primary" />
            </span>
            <span className="text-[13px] text-white/70 font-medium tracking-wide">Doctor FSD</span>
          </div>

          {/* Headline */}
          <h1
            className="text-[clamp(2.5rem,7vw,5.5rem)] font-bold leading-[1.05] tracking-tight"
            style={{ animation: "fade-up 0.9s ease-out 1.4s both" }}
          >
            <span className="text-white">{t.hero.title.split(" ").slice(0, 2).join(" ")}{" "}</span>
            <span className="text-shine">{t.hero.title.split(" ").slice(2).join(" ")}</span>
          </h1>

          {/* Subtitle */}
          <p
            className="mt-5 text-[clamp(1rem,2.5vw,1.2rem)] text-white/40 max-w-xl mx-auto leading-relaxed"
            style={{ animation: "fade-up 0.8s ease-out 1.7s both" }}
          >
            {t.hero.subtitle}
          </p>

          {/* CTA */}
          <div
            className="mt-10 flex items-center justify-center"
            style={{ animation: "fade-up 0.8s ease-out 2s both" }}
          >
            <a href={TELEGRAM_CHANNEL} target="_blank" rel="noopener noreferrer">
              <Button
                size="lg"
                className="group px-9 py-6 text-[15px] font-semibold rounded-full cursor-pointer bg-white text-black hover:bg-white/95 transition-all duration-300 hover:scale-[1.04] active:scale-[0.98] btn-glow"
              >
                <Send className="mr-2.5 size-[18px] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 text-black" />
                {t.hero.cta}
              </Button>
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 opacity-0"
        style={{ animation: "fade-up 0.6s ease-out 2.5s both", opacity: 0.25 }}
      >
        <div className="w-[20px] h-[30px] rounded-full border-[1.5px] border-white/30 flex justify-center pt-1.5">
          <div className="w-[3px] h-[5px] rounded-full bg-white/50 animate-bounce" />
        </div>
      </div>
    </section>
  );
}
