"use client";

import { FormEvent, useState } from "react";
import { Send } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { ContactPayload, isSupabaseConfigured, supabase } from "@/lib/supabase";

export function ContactForm() {
  const [message, setMessage] = useState("");
  const { t } = useLanguage();

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const payload: ContactPayload = {
      name: String(formData.get("name") || ""),
      email: String(formData.get("email") || ""),
      phone: String(formData.get("phone") || ""),
      message: String(formData.get("message") || ""),
      source: "website_contact"
    };

    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.from("contact_messages").insert(payload);
      if (error) {
        setMessage(error.message);
        return;
      }
    }

    setMessage(t("messageReceived"));
    event.currentTarget.reset();
  }

  return (
    <form className="glass-panel rounded-md p-6" onSubmit={onSubmit}>
      <div className="grid gap-4">
        <div className="grid gap-2">
          <label htmlFor="contact-name">{t("name")}</label>
          <input id="contact-name" name="name" required />
        </div>
        <div className="grid gap-2">
          <label htmlFor="contact-email">{t("email")}</label>
          <input id="contact-email" name="email" required type="email" />
        </div>
        <div className="grid gap-2">
          <label htmlFor="contact-phone">{t("phone")}</label>
          <input id="contact-phone" name="phone" type="tel" />
        </div>
        <div className="grid gap-2">
          <label htmlFor="contact-message">{t("message")}</label>
          <textarea id="contact-message" name="message" required rows={5} />
        </div>
      </div>
      <button className="premium-button mt-5 w-full" type="submit">
        <Send size={18} /> {t("sendMessage")}
      </button>
      {message && <p className="mt-4 rounded-md bg-electric/10 px-4 py-3 text-sm text-electric">{message}</p>}
    </form>
  );
}
