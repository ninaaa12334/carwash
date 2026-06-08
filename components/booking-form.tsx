"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { CalendarCheck, CheckCircle2, Loader2 } from "lucide-react";
import { services } from "@/lib/data";
import { useLanguage } from "@/lib/i18n";
import { BookingPayload, isSupabaseConfigured, supabase } from "@/lib/supabase";
import { getTomorrowDate } from "@/lib/utils";

const slots = ["09:00", "10:30", "12:00", "13:30", "15:00", "16:30", "18:00"];

export function BookingForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [selectedService, setSelectedService] = useState("");
  const minDate = useMemo(() => getTomorrowDate(), []);
  const { language, t } = useLanguage();

  useEffect(() => {
    setSelectedService(new URLSearchParams(window.location.search).get("service") || "");
  }, []);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setMessage("");

    const formData = new FormData(event.currentTarget);
    const payload: BookingPayload = {
      name: String(formData.get("name") || ""),
      phone: String(formData.get("phone") || ""),
      email: String(formData.get("email") || ""),
      car_model: String(formData.get("car_model") || ""),
      service: String(formData.get("service") || ""),
      booking_date: String(formData.get("booking_date") || ""),
      booking_time: String(formData.get("booking_time") || ""),
      notes: String(formData.get("notes") || ""),
      status: "pending",
      confirmation_email_status: "ready"
    };

    if (new Date(payload.booking_date) < new Date(minDate)) {
      setStatus("error");
      setMessage(t("futureDateError"));
      return;
    }

    if (!isSupabaseConfigured || !supabase) {
      await new Promise((resolve) => setTimeout(resolve, 650));
      setStatus("success");
      setMessage(t("demoBooking"));
      event.currentTarget.reset();
      return;
    }

    const { error } = await supabase.from("bookings").insert(payload);
    if (error) {
      setStatus("error");
      setMessage(error.message);
      return;
    }

    setStatus("success");
    setMessage(t("sentBooking"));
    event.currentTarget.reset();
  }

  return (
    <form className="glass-panel rounded-md p-5 sm:p-7" onSubmit={onSubmit}>
      <div className="mb-6 flex items-center gap-3">
        <span className="grid h-12 w-12 place-items-center rounded-md bg-electric/20 text-electric">
          <CalendarCheck size={24} />
        </span>
        <div>
          <p className="font-display text-2xl font-semibold text-white light:text-slate-950">
            {t("reserveBay")}
          </p>
          <p className="text-sm text-white/50 light:text-slate-500">
            {t("supabaseReady")}
          </p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-2">
          <label htmlFor="name">{t("name")}</label>
          <input id="name" name="name" placeholder={t("yourName")} required />
        </div>
        <div className="grid gap-2">
          <label htmlFor="phone">{t("phone")}</label>
          <input id="phone" name="phone" placeholder="+36 70 123 4567" required type="tel" />
        </div>
        <div className="grid gap-2">
          <label htmlFor="email">{t("email")}</label>
          <input id="email" name="email" placeholder="you@example.com" required type="email" />
        </div>
        <div className="grid gap-2">
          <label htmlFor="car_model">{t("carModel")}</label>
          <input id="car_model" name="car_model" placeholder="Porsche 911 Carrera" required />
        </div>
        <div className="grid gap-2">
          <label htmlFor="service">{t("serviceSelection")}</label>
          <select
            id="service"
            name="service"
            onChange={(event) => setSelectedService(event.target.value)}
            required
            value={selectedService}
          >
            <option value="">{t("chooseService")}</option>
            {services.map((service) => (
              <option key={service.id} value={service.id}>
                {service.title[language]}
              </option>
            ))}
          </select>
        </div>
        <div className="grid gap-2">
          <label htmlFor="booking_date">{t("date")}</label>
          <input id="booking_date" min={minDate} name="booking_date" required type="date" />
        </div>
        <div className="grid gap-2">
          <label htmlFor="booking_time">{t("time")}</label>
          <select id="booking_time" name="booking_time" required>
            <option value="">{t("chooseTime")}</option>
            {slots.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
        </div>
        <div className="grid gap-2 sm:col-span-2">
          <label htmlFor="notes">{t("notes")}</label>
          <textarea id="notes" name="notes" placeholder={t("notesPlaceholder")} rows={4} />
        </div>
      </div>

      <button className="premium-button mt-6 w-full" disabled={status === "loading"} type="submit">
        {status === "loading" ? <Loader2 className="animate-spin" size={18} /> : <CheckCircle2 size={18} />}
        {t("confirmBooking")}
      </button>

      {message && (
        <p className={`mt-4 rounded-md px-4 py-3 text-sm ${status === "error" ? "bg-red-500/20 text-red-200" : "bg-emerald-500/20 text-emerald-200 light:text-emerald-700"}`}>
          {message}
        </p>
      )}
    </form>
  );
}
