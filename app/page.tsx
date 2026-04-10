"use client";

import { LanguageProvider } from "@/lib/language-context";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Products } from "@/components/products";
import { YouTube } from "@/components/youtube";
import { FAQ } from "@/components/faq";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

export default function Home() {
  const root = useScrollReveal();

  return (
    <LanguageProvider>
      <div ref={root} className="min-h-screen bg-background overflow-x-hidden noise-overlay">
        <Header />
        <main>
          <Hero />
          <Products />
          <YouTube />
          <FAQ />
          <Contact />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}
