"use client";

import { useLanguage } from "@/lib/language-context";
import { Button } from "@/components/ui/button";
import { Check, Zap, Shield, Clock, RefreshCw, Send, ChevronRight } from "lucide-react";

const TG = "https://t.me/FSDworldwide";

export function Products() {
  const { t } = useLanguage();

  return (
    <section id="products">

      {/* ═══ PRODUCT 1: FREE SUPERCHARGER ═══ */}
      <div className="surface-0 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {/* Header */}
          <div className="sr mb-16 text-center">
            <p className="text-[11px] font-semibold tracking-[0.25em] uppercase text-primary mb-3">{t.products.subtitle}</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">{t.products.title}</h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Image */}
            <div className="sr sr-d1 relative product-3d pb-12">
              <div className="relative p-10 lg:p-14">
                <div className="product-shadow" />
                <img
                  src="/free-supercharger.png"
                  alt="Free Supercharger Box"
                  className="relative w-full h-auto object-contain hover:[transform:translateY(-8px)_rotateY(4deg)_rotateX(2deg)] z-10 drop-shadow-2xl"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Content */}
            <div className="sr sr-d2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full surface-card border border-border/40 text-primary text-[11px] font-semibold tracking-wide uppercase mb-5">
                <Zap className="size-3" />{t.products.freeSupercharger.tagline}
              </span>
              <h3 className="text-2xl lg:text-3xl font-bold tracking-tight mb-4">{t.products.freeSupercharger.name}</h3>
              <p className="text-[15px] text-muted-foreground leading-relaxed mb-8 max-w-md">{t.products.freeSupercharger.description}</p>

              <ul className="grid grid-cols-2 gap-x-5 gap-y-3 mb-8">
                {t.products.freeSupercharger.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <div className="mt-0.5 shrink-0 size-5 rounded-md surface-card border border-border/40 flex items-center justify-center">
                      <Check className="size-3 text-primary" />
                    </div>
                    <span className="text-[13px] text-foreground/75 leading-snug">{f}</span>
                  </li>
                ))}
              </ul>

              <div className="grid sm:grid-cols-2 gap-3 mb-8">
                <div className="p-5 rounded-2xl surface-1 border border-border/40">
                  <h4 className="text-[12px] font-semibold mb-3 flex items-center gap-1.5">
                    <Clock className="size-3.5 text-primary" />{t.products.freeSupercharger.installation.title}
                  </h4>
                  <div className="space-y-1.5 text-[12px] text-muted-foreground">
                    {[t.products.freeSupercharger.installation.model3y, t.products.freeSupercharger.installation.modelS, t.products.freeSupercharger.installation.modelX].map((l, i) => (
                      <p key={i} className="flex items-start gap-1.5"><ChevronRight className="size-2.5 mt-[3px] text-primary/50 shrink-0" />{l}</p>
                    ))}
                    <p className="font-medium text-foreground/70 pt-1.5">{t.products.freeSupercharger.installation.time}</p>
                  </div>
                </div>
                <div className="p-5 rounded-2xl surface-1 border border-primary/20">
                  <h4 className="text-[12px] font-semibold mb-3">{t.products.freeSupercharger.savings.title}</h4>
                  <p className="text-[12px] text-muted-foreground">{t.products.freeSupercharger.savings.perSession}</p>
                  <p className="text-[12px] text-muted-foreground">{t.products.freeSupercharger.savings.monthly}</p>
                  <p className="text-primary font-bold text-[15px] mt-3 pt-3 border-t border-primary/15">{t.products.freeSupercharger.savings.payback}</p>
                </div>
              </div>

              <a href={TG} target="_blank" rel="noopener noreferrer">
                <Button className="h-12 px-8 rounded-full text-[14px] font-semibold bg-primary hover:bg-primary/90 cursor-pointer group btn-glow">
                  <Send className="mr-2 size-4 transition-transform group-hover:-translate-y-px group-hover:translate-x-px" />{t.products.contactForPrice}
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>


      {/* ═══ PRODUCT 2: FSD BOX ═══ */}
      <div className="surface-2 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Content */}
            <div className="sr order-2 lg:order-1">
              <div className="flex items-center gap-3 mb-5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full surface-card border border-border/40 text-primary text-[11px] font-semibold tracking-wide uppercase">
                  <Shield className="size-3" />{t.products.fsdBox.tagline}
                </span>
                <span className="px-3 py-1.5 rounded-full bg-primary/15 text-primary text-[13px] font-bold">{t.products.fsdBox.price}</span>
              </div>

              <h3 className="text-2xl lg:text-3xl font-bold tracking-tight mb-4">{t.products.fsdBox.name}</h3>
              <p className="text-[15px] text-muted-foreground leading-relaxed mb-8 max-w-md">{t.products.fsdBox.description}</p>

              <ul className="grid grid-cols-2 gap-x-5 gap-y-3 mb-8">
                {t.products.fsdBox.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <div className="mt-0.5 shrink-0 size-5 rounded-md surface-card border border-border/40 flex items-center justify-center">
                      <Check className="size-3 text-primary" />
                    </div>
                    <span className="text-[13px] text-foreground/75 leading-snug">{f}</span>
                  </li>
                ))}
              </ul>

              <div className="mb-8 space-y-2.5">
                <h4 className="text-[13px] font-semibold mb-3">{t.products.fsdBox.addons.title}</h4>
                {[t.products.fsdBox.addons.accelerationBoost, t.products.fsdBox.addons.powerBoost, t.products.fsdBox.addons.elonMod].map((a, i) => (
                  <div key={i} className="flex justify-between items-center p-4 rounded-2xl surface-card border border-border/40 hover:border-primary/25 transition-all duration-300 ease-in-out">
                    <div className="min-w-0 mr-4">
                      <p className="text-[13px] font-medium">{a.name}</p>
                      <p className="text-[11px] text-muted-foreground mt-0.5">{a.description}</p>
                    </div>
                    <span className="text-[15px] font-bold text-primary whitespace-nowrap">{a.price}</span>
                  </div>
                ))}
              </div>

              <a href={TG} target="_blank" rel="noopener noreferrer">
                <Button className="h-12 px-8 rounded-full text-[14px] font-semibold bg-primary hover:bg-primary/90 cursor-pointer group btn-glow">
                  <Send className="mr-2 size-4 transition-transform group-hover:-translate-y-px group-hover:translate-x-px" />{t.products.orderNow}
                </Button>
              </a>
            </div>

            {/* Image */}
            <div className="sr sr-d1 relative product-3d pb-12 order-1 lg:order-2">
              <div className="relative p-10 lg:p-14">
                <div className="product-shadow" />
                <img
                  src="/fsd-box.png"
                  alt="FSD Box"
                  className="relative w-full h-auto object-contain hover:[transform:translateY(-8px)_rotateY(-4deg)_rotateX(2deg)] z-10 drop-shadow-2xl"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
