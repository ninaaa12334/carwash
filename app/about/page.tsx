import type { Metadata } from "next";
import { Gem, HeartHandshake, Microscope, Sparkles } from "lucide-react";
import { processSteps, team } from "@/lib/data";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "Über uns",
  description: "Die Geschichte, Standards und das Team hinter Car Wellness Oase."
};

export default function AboutPage() {
  return (
    <>
      <section className="section-padding pt-36">
        <div className="container-shell grid items-center gap-12 lg:grid-cols-[.9fr_1.1fr]">
          <div>
            <SectionHeading
              eyebrow="Unsere Geschichte"
              title="Für Menschen, die ihr Auto als mehr als Transport sehen"
              copy="Car Wellness Oase steht für einen einfachen Anspruch: jede Leistung soll bewusst, transparent und dem Fahrzeug würdig sein."
            />
            <p className="muted-copy mt-6">
              Wir verbinden Premium-Produkte, saubere Waschdisziplin und den Blick fürs Detail. Von der ersten Kontrolle bis zur Übergabe stehen Kundenzufriedenheit, haltbare Ergebnisse und ein ruhiges, hochwertiges Erlebnis im Mittelpunkt.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { icon: Gem, title: "Premium-Produkte" },
              { icon: Microscope, title: "Liebe zum Detail" },
              { icon: HeartHandshake, title: "Kundenzufriedenheit" },
              { icon: Sparkles, title: "Leidenschaft für Autos" }
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div className="glass-panel rounded-md p-6" key={item.title}>
                  <Icon className="text-electric" size={26} />
                  <p className="mt-5 font-display text-xl font-semibold text-white light:text-slate-950">
                    {item.title}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white/[0.03] light:bg-slate-100">
        <div className="container-shell">
          <SectionHeading align="center" eyebrow="Prozess" title="Ein klarer Ablauf für konstante Ergebnisse" />
          <div className="mt-12 grid gap-5 md:grid-cols-4">
            {processSteps.map((step, index) => (
              <div className="glass-panel rounded-md p-6" key={step}>
                <span className="font-display text-4xl font-bold text-electric">0{index + 1}</span>
                <p className="mt-5 text-sm font-semibold leading-7 text-white/70 light:text-slate-700">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-shell">
          <SectionHeading align="center" eyebrow="Team" title="Spezialisten hinter dem Glanz" />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {team.map((member) => (
              <article className="group overflow-hidden rounded-md border border-white/10 bg-white/5 light:border-slate-200 light:bg-white" key={member.name}>
                <img alt={member.name} className="h-80 w-full object-cover transition duration-700 group-hover:scale-105" src={member.image} />
                <div className="p-5">
                  <h3 className="font-display text-xl font-semibold text-white light:text-slate-950">{member.name}</h3>
                  <p className="mt-1 text-sm text-electric">{member.role}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
