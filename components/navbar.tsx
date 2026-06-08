"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "next-themes";
import { navItems } from "@/lib/data";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setIsOpen(false), [pathname]);

  return (
    <header
      className={cn(
        "fixed left-0 right-0 top-0 z-50 transition-all duration-300",
        scrolled ? "bg-night/80 py-3 shadow-2xl backdrop-blur-2xl light:bg-white/80" : "py-5"
      )}
    >
      <nav className="container-shell flex items-center justify-between">
        <Link href="/" className="group flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-md border border-electric/40 bg-electric/20 shadow-glow">
            <span className="h-4 w-7 rounded-full border border-white/80 shadow-[0_0_18px_rgba(255,255,255,.55)]" />
          </span>
          <span>
            <span className="block font-display text-base font-bold tracking-normal text-white light:text-slate-950">
              Car Wellness Oase
            </span>
            <span className="block text-[10px] font-bold uppercase tracking-[0.24em] text-electric">
              Auto Spa
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 rounded-md border border-white/10 bg-white/10 p-1 backdrop-blur-xl light:border-slate-200 light:bg-white/70 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-md px-4 py-2 text-sm font-semibold text-white/70 hover:bg-white/10 hover:text-white light:text-slate-600 light:hover:bg-slate-100 light:hover:text-slate-950",
                pathname === item.href && "bg-white/10 text-white light:bg-slate-950 light:text-white"
              )}
            >
              {t(item.labelKey)}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            aria-label={t("language")}
            className="h-11 rounded-md border border-white/10 bg-white/10 px-3 text-xs font-bold text-white hover:border-electric/70 hover:text-electric light:border-slate-200 light:bg-white light:text-slate-900"
            onClick={() => setLanguage(language === "de" ? "en" : "de")}
          >
            {language === "de" ? "EN" : "DE"}
          </button>
          <button
            aria-label="Toggle theme"
            className="grid h-11 w-11 place-items-center rounded-md border border-white/10 bg-white/10 text-white hover:border-electric/70 hover:text-electric light:border-slate-200 light:bg-white light:text-slate-900"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          >
            {mounted && theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <Link href="/#booking" className="premium-button hidden sm:inline-flex">
            {t("bookNow")}
          </Link>
          <button
            aria-label="Open menu"
            className="grid h-11 w-11 place-items-center rounded-md border border-white/10 bg-white/10 text-white light:border-slate-200 light:bg-white light:text-slate-900 lg:hidden"
            onClick={() => setIsOpen((value) => !value)}
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {isOpen && (
        <div className="container-shell mt-4 lg:hidden">
          <div className="glass-panel rounded-md p-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block rounded-md px-4 py-3 text-sm font-semibold text-white/80 hover:bg-white/10 light:text-slate-700"
              >
                {t(item.labelKey)}
              </Link>
            ))}
            <Link href="/#booking" className="premium-button mt-2 w-full">
              {t("bookNow")}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
