"use client";

import { useLanguage } from "@/lib/language-context";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export function FAQ() {
  const { t } = useLanguage();
  const sections = [
    { title: t.faq.freeSupercharger.title, questions: t.faq.freeSupercharger.questions, prefix: "sc" },
    { title: t.faq.fsdBox.title, questions: t.faq.fsdBox.questions, prefix: "fsd" },
  ];

  return (
    <section id="faq" className="surface-1 py-24 lg:py-32">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <div className="sr text-center mb-14">
          <p className="text-[11px] font-semibold tracking-[0.25em] uppercase text-primary mb-3">FAQ</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">{t.faq.title}</h2>
        </div>

        <div className="space-y-10">
          {sections.map((s, si) => (
            <div key={si} className={`sr sr-d${si + 1}`}>
              <div className="flex items-center gap-3 mb-5">
                <span className="flex items-center justify-center size-8 rounded-lg surface-card border border-border/40 text-primary text-[12px] font-bold">{si + 1}</span>
                <h3 className="text-lg font-bold">{s.title}</h3>
                <div className="flex-1 h-px bg-border/30" />
              </div>
              <div className="rounded-2xl surface-card border border-border/40 overflow-hidden">
                <Accordion type="single" collapsible className="w-full">
                  {s.questions.map((item, qi) => (
                    <AccordionItem key={qi} value={`${s.prefix}-${qi}`} className="border-border/30 px-6 last:border-b-0">
                      <AccordionTrigger className="text-left py-5 text-[14px] font-medium hover:text-primary transition-colors hover:no-underline">{item.q}</AccordionTrigger>
                      <AccordionContent className="text-[13px] text-muted-foreground leading-relaxed pb-5">{item.a}</AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
