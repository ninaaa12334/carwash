import type { Metadata } from "next";
import { galleryImages } from "@/lib/data";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "Galerie",
  description: "Premium Detailing Galerie mit Verwandlungen, Glanz-Finishes und hochwertigen Fahrzeugbildern."
};

export default function GalleryPage() {
  return (
    <section className="section-padding pt-36">
      <div className="container-shell">
        <SectionHeading
          align="center"
          eyebrow="Galerie"
          title="Reflexionen, Aufbereitung und Details auf Showroom-Niveau"
          copy="Eine moderne Galerie, vorbereitet für zukünftige Supabase Storage Integration."
        />
        <div className="masonry mt-12">
          {galleryImages.map((image, index) => (
            <figure className="group mb-4 overflow-hidden rounded-md border border-white/10 bg-white/5 light:border-slate-200 light:bg-white" key={image.src}>
              <img
                alt={image.title}
                className="h-auto w-full object-cover transition duration-700 group-hover:scale-105"
                src={image.src}
              />
              <figcaption className="flex items-center justify-between p-4">
                <span className="text-sm font-semibold text-white light:text-slate-950">{image.title}</span>
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-electric">
                  {index % 2 === 0 ? "Vorher/Nachher" : "Detail"}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
