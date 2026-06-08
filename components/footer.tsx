"use client";

import Link from "next/link";
import { Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { contactLinks, navItems } from "@/lib/data";
import { useLanguage } from "@/lib/i18n";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-white/10 bg-night/90 py-12 light:border-slate-200 light:bg-white">
      <div className="container-shell grid gap-10 lg:grid-cols-[1.2fr_.8fr_.8fr]">
        <div>
          <p className="font-display text-2xl font-bold text-white light:text-slate-950">
            Car Wellness Oase
          </p>
          <p className="mt-4 max-w-md text-sm leading-7 text-white/60 light:text-slate-600">
            Premium automotive care for owners who notice every reflection, stitch and detail.
          </p>
          <div className="mt-6 flex gap-3">
            <a aria-label="Instagram" className="ghost-button px-3" href={contactLinks.instagram}>
              <Instagram size={18} />
            </a>
            <a aria-label="Facebook" className="ghost-button px-3" href={contactLinks.facebook}>
              <Facebook size={18} />
            </a>
          </div>
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-white/50 light:text-slate-500">
            Quick links
          </p>
          <div className="mt-4 grid gap-3">
            {navItems.map((item) => (
              <Link className="text-sm text-white/70 hover:text-electric light:text-slate-600" href={item.href} key={item.href}>
                {t(item.labelKey)}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-white/50 light:text-slate-500">
            Contact
          </p>
          <div className="mt-4 grid gap-3 text-sm text-white/70 light:text-slate-600">
            <a className="flex items-center gap-3 hover:text-electric" href={`tel:${contactLinks.phone}`}>
              <Phone size={16} /> {contactLinks.phone}
            </a>
            <a className="flex items-center gap-3 hover:text-electric" href={`mailto:${contactLinks.email}`}>
              <Mail size={16} /> {contactLinks.email}
            </a>
            <span className="flex items-center gap-3">
              <MapPin size={16} /> Budapest, Hungary
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
