import type { Metadata } from "next";
import { Clock, Facebook, Instagram, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { SectionHeading } from "@/components/section-heading";
import { contactLinks } from "@/lib/data";

export const metadata: Metadata = {
  title: "Kontakt",
  description: "Kontaktieren Sie Car Wellness Oase, sehen Sie Öffnungszeiten und Standort."
};

export default function ContactPage() {
  const mapUrl =
    process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL ||
    "https://www.google.com/maps?q=Budapest%20car%20wash&output=embed";

  return (
    <section className="section-padding pt-36">
      <div className="container-shell">
        <SectionHeading
          align="center"
          eyebrow="Kontakt"
          title="Studio besuchen oder Anfrage senden"
          copy="Rufen Sie an, schreiben Sie per E-Mail oder WhatsApp, oder nutzen Sie das Kontaktformular."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-[.95fr_1.05fr]">
          <div className="grid gap-6">
            <div className="glass-panel rounded-md p-6">
              <div className="grid gap-4 text-sm text-white/70 light:text-slate-700">
                <a className="flex items-center gap-3 hover:text-electric" href={`tel:${contactLinks.phone}`}>
                  <Phone className="text-electric" size={18} /> {contactLinks.phone}
                </a>
                <a className="flex items-center gap-3 hover:text-electric" href={`mailto:${contactLinks.email}`}>
                  <Mail className="text-electric" size={18} /> {contactLinks.email}
                </a>
                <span className="flex items-center gap-3">
                  <MapPin className="text-electric" size={18} /> Budapest, Hungary
                </span>
                <span className="flex items-center gap-3">
                  <Clock className="text-electric" size={18} /> Mo-Sa 08:00-19:00
                </span>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <a className="ghost-button" href={contactLinks.whatsapp}>
                  <MessageCircle size={18} /> WhatsApp
                </a>
                <a className="ghost-button px-3" aria-label="Instagram" href={contactLinks.instagram}>
                  <Instagram size={18} />
                </a>
                <a className="ghost-button px-3" aria-label="Facebook" href={contactLinks.facebook}>
                  <Facebook size={18} />
                </a>
              </div>
            </div>
            <div className="overflow-hidden rounded-md border border-white/10 light:border-slate-200">
              <iframe
                className="h-80 w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={mapUrl}
                title="Car Wellness Oase map"
              />
            </div>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
