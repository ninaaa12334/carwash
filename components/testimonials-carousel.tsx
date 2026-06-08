"use client";

import { useEffect, useState } from "react";
import { Quote, Star } from "lucide-react";
import { testimonials } from "@/lib/data";
import { useLanguage } from "@/lib/i18n";

export function TestimonialsCarousel() {
  const [index, setIndex] = useState(0);
  const { language } = useLanguage();

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % testimonials.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, []);

  const item = testimonials[index];

  return (
    <div className="glass-panel rounded-md p-6">
      <div className="flex items-center justify-between">
        <Quote className="text-electric" size={28} />
        <div className="flex text-electric">
          {Array.from({ length: 5 }).map((_, starIndex) => (
            <Star key={starIndex} fill="currentColor" size={15} />
          ))}
        </div>
      </div>
      <p className="mt-6 min-h-24 text-lg leading-8 text-white/80 light:text-slate-800">
        “{item.quote[language]}”
      </p>
      <div className="mt-6">
        <p className="font-bold text-white light:text-slate-950">{item.name}</p>
        <p className="text-sm text-white/50 light:text-slate-500">{item.role[language]}</p>
      </div>
      <div className="mt-6 flex gap-2">
        {testimonials.map((testimonial, testimonialIndex) => (
          <button
            aria-label={`Show review from ${testimonial.name}`}
            className={`h-1.5 rounded-full transition-all ${
              testimonialIndex === index ? "w-8 bg-electric" : "w-3 bg-white/25 light:bg-slate-300"
            }`}
            key={testimonial.name}
            onClick={() => setIndex(testimonialIndex)}
          />
        ))}
      </div>
    </div>
  );
}
