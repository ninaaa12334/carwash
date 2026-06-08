import type { Metadata } from "next";
import { CalendarCheck, Image, LayoutDashboard, MailCheck, ShieldCheck, Users } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "Admin Structure",
  description: "Future admin dashboard structure for bookings, gallery, customers and confirmation emails."
};

const adminModules = [
  { icon: CalendarCheck, title: "Bookings", copy: "Review pending appointments, confirm times and update service status." },
  { icon: Users, title: "Customers", copy: "Track customer profiles, vehicle models and service history." },
  { icon: Image, title: "Gallery Storage", copy: "Prepare Supabase Storage galleries for before and after media." },
  { icon: MailCheck, title: "Email Queue", copy: "Send confirmation and reminder emails from booking payloads." },
  { icon: ShieldCheck, title: "Service Catalog", copy: "Manage pricing, duration and active package availability." },
  { icon: LayoutDashboard, title: "Analytics", copy: "Monitor conversion, revenue and popular services." }
];

export default function AdminPage() {
  return (
    <section className="section-padding pt-36">
      <div className="container-shell">
        <SectionHeading
          align="center"
          eyebrow="Future dashboard"
          title="Admin-ready foundation"
          copy="This protected dashboard area is intentionally structured for future authentication, booking management, Supabase Storage and email automation."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {adminModules.map((module) => {
            const Icon = module.icon;
            return (
              <article className="glass-panel rounded-md p-6" key={module.title}>
                <Icon className="text-electric" size={26} />
                <h3 className="mt-5 font-display text-xl font-semibold text-white light:text-slate-950">
                  {module.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-white/60 light:text-slate-600">{module.copy}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
