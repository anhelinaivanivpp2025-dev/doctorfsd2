"use client";

import { useState, useEffect } from "react";
import { useLanguage, languages } from "@/lib/language-context";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Globe, ChevronDown } from "lucide-react";
import type { Language } from "@/lib/translations";

export function Header() {
  const { language, setLanguage, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  const navItems = [
    { id: "products", label: t.nav.products },
    { id: "faq", label: t.nav.faq },
    { id: "contact", label: t.nav.contact },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "glass-solid shadow-lg shadow-black/5" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex h-[72px] items-center justify-between">
          {/* ── Logo ── */}
          <a href="#" className="group flex items-center gap-2.5 shrink-0">
            <div className="relative">
              <div className="size-9 rounded-xl bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                <span className="text-[11px] font-extrabold text-white tracking-wider">FSD</span>
              </div>
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary to-primary/60 blur-xl opacity-0 group-hover:opacity-40 transition-opacity duration-500" />
            </div>
            <span className="text-[17px] font-semibold tracking-tight">
              Doctor&nbsp;<span className="text-gradient">FSD</span>
            </span>
          </a>

          {/* ── Desktop nav ── */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((n) => (
              <button
                key={n.id}
                onClick={() => go(n.id)}
                className="relative px-4 py-2 text-[13px] font-medium text-muted-foreground hover:text-foreground transition-colors cursor-pointer group"
              >
                {n.label}
                <span className="absolute inset-x-4 -bottom-px h-[2px] scale-x-0 rounded-full bg-gradient-to-r from-primary to-primary/60 transition-transform duration-300 origin-left group-hover:scale-x-100" />
              </button>
            ))}
          </div>

          {/* ── Right side ── */}
          <div className="flex items-center gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className="gap-1.5 text-muted-foreground hover:text-foreground rounded-full px-3 text-xs cursor-pointer"
                >
                  <Globe className="size-3.5" />
                  <span>{language.toUpperCase()}</span>
                  <ChevronDown className="size-3 opacity-50" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="glass-solid rounded-xl min-w-[140px]">
                {languages.map(([code, name]) => (
                  <DropdownMenuItem
                    key={code}
                    onClick={() => setLanguage(code as Language)}
                    className={`rounded-lg cursor-pointer text-[13px] ${
                      language === code ? "bg-primary/10 text-primary font-medium" : ""
                    }`}
                  >
                    {name}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Mobile toggle */}
            <button
              onClick={() => setOpen(!open)}
              className="md:hidden p-2.5 rounded-xl hover:bg-secondary/40 transition-colors cursor-pointer"
              aria-label="Menu"
            >
              <div className="relative w-[18px] h-[14px]">
                <span className={`absolute left-0 h-[1.5px] w-full bg-foreground rounded transition-all duration-300 ${open ? "top-[6px] rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 top-[6px] h-[1.5px] w-full bg-foreground rounded transition-all duration-300 ${open ? "opacity-0 scale-x-0" : ""}`} />
                <span className={`absolute left-0 h-[1.5px] w-full bg-foreground rounded transition-all duration-300 ${open ? "top-[6px] -rotate-45" : "top-[12px]"}`} />
              </div>
            </button>
          </div>
        </div>

        {/* ── Mobile nav ── */}
        <div className={`md:hidden overflow-hidden transition-all duration-400 ease-out ${open ? "max-h-56 opacity-100 pb-5" : "max-h-0 opacity-0"}`}>
          <div className="flex flex-col gap-0.5 pt-2 border-t border-border/30">
            {navItems.map((n) => (
              <button
                key={n.id}
                onClick={() => go(n.id)}
                className="text-left py-3 px-4 rounded-xl text-[15px] font-medium text-muted-foreground hover:text-foreground hover:bg-secondary/30 transition-colors cursor-pointer"
              >
                {n.label}
              </button>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
}
