"use client";

import { useMemo, useState } from "react";
import { serviceCategories, services } from "@/lib/data";
import { ServiceCard } from "@/components/service-card";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function ServiceFilter() {
  const [category, setCategory] = useState("all");
  const { language } = useLanguage();
  const visibleServices = useMemo(
    () => services.filter((service) => category === "all" || service.category === category),
    [category]
  );

  return (
    <div>
      <div className="mb-10 flex flex-wrap justify-center gap-2">
        {serviceCategories.map((item) => (
          <button
            key={item.id}
            className={cn(
              "rounded-md border border-white/10 px-4 py-2 text-sm font-semibold text-white/70 hover:border-electric/70 hover:text-electric light:border-slate-200 light:text-slate-600",
              category === item.id && "border-electric bg-electric/20 text-electric"
            )}
            onClick={() => setCategory(item.id)}
          >
            {item.label[language]}
          </button>
        ))}
      </div>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {visibleServices.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>
    </div>
  );
}
