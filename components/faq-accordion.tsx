"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { faqs } from "@/lib/data";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function FaqAccordion() {
  const [open, setOpen] = useState(0);
  const { language } = useLanguage();

  return (
    <div className="grid gap-3">
      {faqs.map((faq, index) => (
        <div className="glass-panel rounded-md" key={faq.question.en}>
          <button
            className="flex w-full items-center justify-between gap-4 p-5 text-left"
            onClick={() => setOpen(open === index ? -1 : index)}
          >
            <span className="font-semibold text-white light:text-slate-950">{faq.question[language]}</span>
            <ChevronDown className={cn("shrink-0 text-electric transition", open === index && "rotate-180")} size={18} />
          </button>
          {open === index && (
            <p className="border-t border-white/10 px-5 pb-5 pt-4 text-sm leading-7 text-white/60 light:border-slate-200 light:text-slate-600">
              {faq.answer[language]}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}
