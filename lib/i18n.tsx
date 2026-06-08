"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

export type Language = "de" | "en";

type Dictionary = Record<string, string>;

const dictionaries: Record<Language, Dictionary> = {
  de: {
    navHome: "Start",
    navServices: "Leistungen",
    navGallery: "Galerie",
    navAbout: "Uber uns",
    navContact: "Kontakt",
    bookNow: "Jetzt buchen",
    autoSpa: "Auto Spa",
    heroKicker: "Premium Fahrzeugpflege",
    heroBrand: "Car Wellness Oase",
    heroTitle: "Premium Autopflege Erlebnis",
    heroCopy:
      "Exklusive Fahrzeugwasche, Detailing und Lackschutz fur Kunden, die Wert auf Glanz, Prazision und einen reibungslosen Online-Termin legen.",
    exploreServices: "Leistungen ansehen",
    quickEyebrow: "Schneller Uberblick",
    quickTitle: "Signature-Pflege fur jedes Fahrzeug",
    quickCopy:
      "Wahlen Sie eine prazise Pflegewasche, eine intensive Innenreinigung oder Schutzpakete fur langanhaltenden Glanz.",
    transformationEyebrow: "Verwandlung",
    transformationTitle: "Vorher-nachher Klarheit, die man sieht",
    transformationCopy:
      "Jedes Fahrzeug wird kontrolliert, lackschonend gereinigt und mit dem passenden Finish fur Glanz, Schutz und Frische ubergeben.",
    bookingEyebrow: "Online Buchung",
    bookingTitle: "Premium-Service in unter einer Minute reservieren",
    bookingCopy:
      "Buchungen werden in Supabase gespeichert, sobald die Zugangsdaten eingerichtet sind. Statusfelder und E-Mail-Bestatigung sind vorbereitet.",
    invalidDatesTitle: "Vergangene Termine sind gesperrt",
    invalidDatesCopy: "Kunden konnen Termine erst ab morgen anfragen.",
    adminReadyTitle: "Bereit fur Verwaltung",
    adminReadyCopy: "Jede Buchung startet als offen und kann spater im Dashboard verwaltet werden.",
    faqEyebrow: "Fragen",
    faqTitle: "Klare Erwartungen vor der ersten Waschung",
    faqCopy: "Premium-Service soll sich vom ersten Klick bis zur Ubergabe ruhig und sicher anfuhlen.",
    reserveBay: "Termin reservieren",
    supabaseReady: "Supabase-fahiges Buchungssystem",
    name: "Name",
    yourName: "Ihr Name",
    phone: "Telefonnummer",
    email: "E-Mail",
    carModel: "Fahrzeugmodell",
    serviceSelection: "Leistung auswahlen",
    chooseService: "Leistung auswahlen",
    date: "Datum",
    time: "Uhrzeit",
    chooseTime: "Uhrzeit auswahlen",
    notes: "Zusatzliche Hinweise",
    message: "Nachricht",
    notesPlaceholder: "Besondere Wunsche, Tierhaare, Flecken, Lackzustand oder Beschichtungshistorie.",
    confirmBooking: "Buchung bestatigen",
    futureDateError: "Bitte wahlen Sie ein zukunftiges Datum.",
    demoBooking: "Demo-Buchung erfasst. Supabase-Schlussel eintragen, um sie in der Datenbank zu speichern.",
    sentBooking: "Buchungsanfrage gesendet. Die Bestatigungs-E-Mail-Struktur ist vorbereitet.",
    signature: "Signature",
    serviceBook: "Buchen",
    carsCleaned: "Gereinigte Fahrzeuge",
    happyCustomers: "Zufriedene Kunden",
    yearsExperience: "Jahre Erfahrung",
    before: "Vorher",
    after: "Nachher",
    contactTitle: "Studio besuchen oder Anfrage senden",
    contactCopy: "Telefon, E-Mail, WhatsApp oder Kontaktformular. Supabase Lead-Erfassung ist vorbereitet.",
    sendMessage: "Nachricht senden",
    messageReceived: "Nachricht erhalten. Wir melden uns in Kurze.",
    language: "Sprache"
  },
  en: {
    navHome: "Home",
    navServices: "Services",
    navGallery: "Gallery",
    navAbout: "About",
    navContact: "Contact",
    bookNow: "Book Now",
    autoSpa: "Auto Spa",
    heroKicker: "Premium car care",
    heroBrand: "Car Wellness Oase",
    heroTitle: "Premium Car Care Experience",
    heroCopy:
      "Exclusive car wash, detailing and paint protection for customers who value gloss, precision and effortless online booking.",
    exploreServices: "Explore Services",
    quickEyebrow: "Fast overview",
    quickTitle: "Signature care for every vehicle",
    quickCopy:
      "Choose a precise maintenance wash, intensive interior cleaning or protection packages for long-lasting gloss.",
    transformationEyebrow: "Transformation",
    transformationTitle: "Before and after clarity you can see",
    transformationCopy:
      "Every vehicle is inspected, cleaned with paint-safe methods and finished with the right gloss, protection and freshness.",
    bookingEyebrow: "Online booking",
    bookingTitle: "Reserve a premium service in under a minute",
    bookingCopy:
      "Bookings are stored in Supabase when credentials are configured. Status fields and email confirmation are prepared.",
    invalidDatesTitle: "Invalid past dates are blocked",
    invalidDatesCopy: "Customers can only request appointments from tomorrow onward.",
    adminReadyTitle: "Admin-ready records",
    adminReadyCopy: "Each booking starts as pending and can be managed later in the dashboard.",
    faqEyebrow: "Questions",
    faqTitle: "Clear expectations before the first rinse",
    faqCopy: "Premium service should feel calm and trustworthy from first click to handover.",
    reserveBay: "Reserve your bay",
    supabaseReady: "Supabase-ready booking management",
    name: "Name",
    yourName: "Your name",
    phone: "Phone number",
    email: "Email",
    carModel: "Car model",
    serviceSelection: "Service selection",
    chooseService: "Choose a service",
    date: "Date",
    time: "Time",
    chooseTime: "Choose a time",
    notes: "Additional notes",
    message: "Message",
    notesPlaceholder: "Special requests, pet hair, stains, paint condition or coating history.",
    confirmBooking: "Confirm Booking",
    futureDateError: "Please choose a future booking date.",
    demoBooking: "Demo booking captured. Add Supabase keys to save it to the database.",
    sentBooking: "Booking request sent. A confirmation email structure is ready.",
    signature: "Signature",
    serviceBook: "Book",
    carsCleaned: "Cars cleaned",
    happyCustomers: "Happy customers",
    yearsExperience: "Years of experience",
    before: "Before",
    after: "After",
    contactTitle: "Visit the studio or send a quick request",
    contactCopy: "Call, email, message on WhatsApp, or use the contact form. Supabase lead capture is ready.",
    sendMessage: "Send Message",
    messageReceived: "Message received. We will get back to you shortly.",
    language: "Language"
  }
};

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: string) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("de");

  useEffect(() => {
    const stored = window.localStorage.getItem("carwellness-language");
    if (stored === "de" || stored === "en") setLanguageState(stored);
  }, []);

  const value = useMemo(
    () => ({
      language,
      setLanguage: (nextLanguage: Language) => {
        setLanguageState(nextLanguage);
        window.localStorage.setItem("carwellness-language", nextLanguage);
      },
      t: (key: string) => dictionaries[language][key] || key
    }),
    [language]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used inside LanguageProvider");
  return context;
}
