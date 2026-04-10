"use client";

import { useEffect, useRef, useState } from "react";
import { Globe, Truck, ShieldCheck, Users } from "lucide-react";

function C({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [v, setV] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const ran = useRef(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !ran.current) {
        ran.current = true;
        const t0 = performance.now();
        const tick = (now: number) => {
          const p = Math.min((now - t0) / 1600, 1);
          setV(Math.round((1 - Math.pow(1 - p, 4)) * target));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    }, { threshold: 0.5 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [target]);
  return <span ref={ref} className="tabular-nums">{v.toLocaleString()}{suffix}</span>;
}

const data = [
  { icon: Users, value: 2400, suffix: "+", label: "Active clients" },
  { icon: Globe, value: 45, suffix: "+", label: "Countries" },
  { icon: Truck, value: 99, suffix: "%", label: "On-time delivery" },
  { icon: ShieldCheck, value: 12, suffix: "mo", label: "Warranty" },
];

export function TrustBar() {
  return (
    <div className="surface-1 py-10">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="sr grid grid-cols-2 lg:grid-cols-4 gap-8">
          {data.map(({ icon: Icon, value, suffix, label }, i) => (
            <div key={i} className="flex items-center gap-4">
              <div className="shrink-0 size-12 rounded-2xl surface-card flex items-center justify-center border border-border/50">
                <Icon className="size-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold tracking-tight leading-none mb-1"><C target={value} suffix={suffix} /></p>
                <p className="text-[12px] text-muted-foreground">{label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
