import type { Metadata } from "next";
import { ServiceFilter } from "@/components/service-filter";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "Leistungen",
  description: "Premium Autowäsche, Detailing, Politur, Keramikversiegelung und Innenraumreinigung."
};

export default function ServicesPage() {
  return (
    <section className="section-padding pt-36">
      <div className="container-shell">
        <SectionHeading
          align="center"
          eyebrow="Leistungen"
          title="Präzise Pakete für jedes Pflegeziel"
          copy="Filtern Sie nach Wäsche, Innenraum, Detailing und Schutz und buchen Sie genau die Behandlung, die Ihr Fahrzeug braucht."
        />
        <div className="mt-12">
          <ServiceFilter />
        </div>
      </div>
    </section>
  );
}
