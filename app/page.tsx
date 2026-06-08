"use client";

import Link from "next/link";
import { ArrowRight, CalendarDays, CheckCircle2, Play, ShieldCheck } from "lucide-react";
import { AnimatedCounter } from "@/components/animated-counter";
import { BeforeAfterSlider } from "@/components/before-after-slider";
import { BookingForm } from "@/components/booking-form";
import { FaqAccordion } from "@/components/faq-accordion";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import { TestimonialsCarousel } from "@/components/testimonials-carousel";
import { iconHighlights, premiumFeatures, services, stats } from "@/lib/data";
import { useLanguage } from "@/lib/i18n";

export default function HomePage() {
  const quickServices = services.filter((service) => service.featured).slice(0, 3);
  const { t } = useLanguage();

  return (
    <>
      <section className="relative flex min-h-screen items-center overflow-hidden pt-28">
        <div className="absolute inset-0">
          <img
            alt="Luxury car detailing cinematic background"
            className="h-full w-full scale-110 object-cover opacity-80 motion-safe:animate-[float_13s_ease-in-out_infinite]"
            src="https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=1800&q=85"
          />
          <div className="hero-video-overlay absolute inset-0" />
        </div>
        <div className="container-shell relative z-10 grid items-center gap-12 pb-16">
          <div className="mx-auto max-w-6xl text-center">
            <div className="mx-auto mb-7 flex w-fit items-center gap-2 rounded-md border border-white/10 bg-white/10 px-3 py-2 text-xs font-bold uppercase tracking-[0.18em] text-white/70 backdrop-blur-xl">
              <Play size={14} className="text-electric" /> {t("heroKicker")}
            </div>
            <p className="font-display text-5xl font-black tracking-normal text-white sm:text-7xl lg:text-8xl">
              {t("heroBrand")}
            </p>
            <h1 className="mx-auto mt-5 max-w-4xl font-display text-3xl font-semibold tracking-normal text-white/90 sm:text-5xl lg:text-6xl">
              {t("heroTitle")}
            </h1>
            <p className="mx-auto mt-7 max-w-3xl text-base leading-8 text-white/75 sm:text-lg">
              {t("heroCopy")}
            </p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <Link className="premium-button" href="#booking">
                {t("bookNow")} <ArrowRight size={18} />
              </Link>
              <Link className="ghost-button" href="/services">
                {t("exploreServices")}
              </Link>
            </div>
            <div className="mt-12 grid gap-3 sm:grid-cols-3">
              {iconHighlights.map((item) => {
                const Icon = item.icon;
                return (
                  <div className="glass-panel rounded-md p-4" key={item.label}>
                    <Icon className="text-electric" size={20} />
                    <p className="mt-3 text-sm font-semibold text-white/80">{item.label}</p>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="glass-panel relative mx-auto w-full max-w-3xl rounded-md p-5">
            <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-electric/20 blur-3xl" />
            <TestimonialsCarousel />
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-shell">
          <SectionHeading
            align="center"
            eyebrow={t("quickEyebrow")}
            title={t("quickTitle")}
            copy={t("quickCopy")}
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {quickServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white/[0.03] light:bg-slate-100">
        <div className="container-shell grid items-center gap-10 lg:grid-cols-[.85fr_1.15fr]">
          <div>
            <SectionHeading
              eyebrow={t("transformationEyebrow")}
              title={t("transformationTitle")}
              copy={t("transformationCopy")}
            />
            <div className="mt-8 grid gap-3">
              {premiumFeatures.slice(0, 4).map((feature) => (
                <div className="flex items-center gap-3 text-sm font-semibold text-white/70 light:text-slate-700" key={feature}>
                  <CheckCircle2 className="text-electric" size={18} /> {feature}
                </div>
              ))}
            </div>
          </div>
          <BeforeAfterSlider />
        </div>
      </section>

      <section className="section-padding">
        <div className="container-shell">
          <div className="grid gap-5 md:grid-cols-3">
            {stats.map((stat) => (
              <div className="glass-panel rounded-md p-8 text-center" key={stat.labelKey}>
                <p className="font-display text-5xl font-bold text-white light:text-slate-950">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-3 text-sm font-bold uppercase tracking-[0.2em] text-white/50 light:text-slate-500">
                  {t(stat.labelKey)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="booking" className="section-padding bg-white/[0.03] light:bg-slate-100">
        <div className="container-shell grid items-start gap-10 lg:grid-cols-[.85fr_1.15fr]">
          <div className="sticky top-28">
            <SectionHeading
              eyebrow={t("bookingEyebrow")}
              title={t("bookingTitle")}
              copy={t("bookingCopy")}
            />
            <div className="mt-8 grid gap-4">
              <div className="glass-panel rounded-md p-5">
                <CalendarDays className="text-electric" size={24} />
                <p className="mt-4 font-semibold text-white light:text-slate-950">{t("invalidDatesTitle")}</p>
                <p className="mt-2 text-sm leading-6 text-white/60 light:text-slate-600">{t("invalidDatesCopy")}</p>
              </div>
              <div className="glass-panel rounded-md p-5">
                <ShieldCheck className="text-electric" size={24} />
                <p className="mt-4 font-semibold text-white light:text-slate-950">{t("adminReadyTitle")}</p>
                <p className="mt-2 text-sm leading-6 text-white/60 light:text-slate-600">{t("adminReadyCopy")}</p>
              </div>
            </div>
          </div>
          <BookingForm />
        </div>
      </section>

      <section className="section-padding">
        <div className="container-shell grid gap-10 lg:grid-cols-[.9fr_1.1fr]">
          <SectionHeading
            eyebrow={t("faqEyebrow")}
            title={t("faqTitle")}
            copy={t("faqCopy")}
          />
          <FaqAccordion />
        </div>
      </section>
    </>
  );
}
