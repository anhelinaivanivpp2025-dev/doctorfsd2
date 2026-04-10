"use client";

import { useLanguage } from "@/lib/language-context";
import { Button } from "@/components/ui/button";
import { Play, ExternalLink } from "lucide-react";

const YT_CHANNEL = "http://www.youtube.com/@DoctorFSD";
const YT_EMBED_ID = ""; // Add a specific video ID here for embed, or leave empty for channel link only

export function YouTube() {
  const { t } = useLanguage();

  return (
    <section id="youtube" className="surface-1 py-24 lg:py-32">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <div className="sr text-center mb-12">
          <p className="text-[11px] font-semibold tracking-[0.25em] uppercase text-primary mb-3">
            {(t as any).youtube?.subtitle ?? "Watch & Learn"}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            {(t as any).youtube?.title ?? "Doctor FSD on YouTube"}
          </h2>
          <p className="text-muted-foreground mt-4 max-w-lg mx-auto text-[15px]">
            {(t as any).youtube?.description ?? "Watch installation guides, product reviews, and real-world demos on our YouTube channel."}
          </p>
        </div>

        {/* Video embed placeholder */}
        <div className="sr sr-d1 mb-10">
          <div className="relative w-full aspect-video rounded-3xl overflow-hidden border border-border/40 surface-card">
            <a
              href={YT_CHANNEL}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute inset-0 flex flex-col items-center justify-center gap-4 group transition-all duration-300 hover:bg-primary/5"
            >
              <div className="relative">
                <div className="absolute inset-0 rounded-full bg-primary opacity-20 blur-xl animate-[pulse-ring_3s_ease-in-out_infinite]" />
                <div className="relative size-20 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center shadow-xl shadow-primary/15 transition-transform duration-300 group-hover:scale-110">
                  <Play className="size-8 text-white ml-1" />
                </div>
              </div>
              <span className="text-muted-foreground text-[14px] font-medium group-hover:text-foreground transition-colors">
                {(t as any).youtube?.watchNow ?? "Watch on YouTube"}
              </span>
            </a>
          </div>
        </div>

        {/* CTA button */}
        <div className="sr sr-d2 text-center">
          <a href={YT_CHANNEL} target="_blank" rel="noopener noreferrer">
            <Button className="h-12 px-8 rounded-full text-[14px] font-semibold bg-primary hover:bg-primary/90 cursor-pointer group btn-glow transition-all duration-300 hover:scale-[1.03] active:scale-[0.98]">
              <Play className="mr-2 size-4" />
              {(t as any).youtube?.subscribe ?? "Visit Our Channel"}
              <ExternalLink className="ml-2 size-4 opacity-40" />
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
}
