"use client";

import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import type { Service } from "@/lib/data";
import { useLanguage } from "@/lib/i18n";

export function ServiceCard({ service }: { service: Service }) {
  const Icon = service.icon;
  const { language, t } = useLanguage();

  return (
    <article className="group glass-panel relative overflow-hidden rounded-md p-6 transition duration-300 hover:-translate-y-2 hover:border-electric/50">
      <div className="absolute inset-x-0 top-0 h-px bg-chrome-line opacity-0 group-hover:animate-shimmer group-hover:opacity-100" />
      {service.featured && (
        <span className="absolute right-4 top-4 rounded-md border border-electric/30 bg-electric/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-electric">
          {t("signature")}
        </span>
      )}
      <div className="grid h-12 w-12 place-items-center rounded-md bg-electric/20 text-electric">
        <Icon size={22} />
      </div>
      <h3 className="mt-6 font-display text-xl font-semibold text-white light:text-slate-950">
        {service.title[language]}
      </h3>
      <p className="mt-3 min-h-24 text-sm leading-7 text-white/60 light:text-slate-600">
        {service.description[language]}
      </p>
      <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5 light:border-slate-200">
        <div>
          <p className="text-lg font-bold text-white light:text-slate-950">{service.price}</p>
          <p className="mt-1 flex items-center gap-2 text-xs text-white/50 light:text-slate-500">
            <Clock size={14} /> {service.duration}
          </p>
        </div>
        <Link className="ghost-button px-3 py-3" href={`/?service=${service.id}#booking`} aria-label={`${t("serviceBook")} ${service.title[language]}`}>
          <ArrowRight size={18} />
        </Link>
      </div>
    </article>
  );
}
