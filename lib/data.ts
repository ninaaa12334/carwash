import {
  BadgeCheck,
  Car,
  Gauge,
  Gem,
  Paintbrush,
  Shield,
  ShowerHead,
  Sparkles,
  SprayCan,
  Wind
} from "lucide-react";

export type Service = {
  id: string;
  title: { de: string; en: string };
  category: "wash" | "detail" | "protection" | "interior";
  price: string;
  duration: string;
  description: { de: string; en: string };
  icon: typeof Sparkles;
  featured?: boolean;
};

export const services: Service[] = [
  {
    id: "exterior-wash",
    title: { de: "Außenwäsche", en: "Exterior Wash" },
    category: "wash",
    price: "ab EUR 29",
    duration: "35 min",
    description: {
      de: "Schaum-Vorwäsche, lackschonende Handwäsche, Felgenreinigung, Trocknungshilfe und Glanzfinish.",
      en: "Foam pre-wash, contact-safe hand wash, wheel cleanse, drying aid and gloss finish."
    },
    icon: ShowerHead
  },
  {
    id: "interior-deep-cleaning",
    title: { de: "Innenraum Tiefenreinigung", en: "Interior Deep Cleaning" },
    category: "interior",
    price: "ab EUR 79",
    duration: "2 h",
    description: {
      de: "Dampf, Polsterextraktion, lederfreundliche Reinigung, Lüftungen, Zierleisten und Kontaktflächen.",
      en: "Steam, fabric extraction, leather-safe cleaning, vents, trims and touchpoint sanitation."
    },
    icon: Sparkles,
    featured: true
  },
  {
    id: "full-detailing",
    title: { de: "Komplett-Detailing", en: "Full Detailing" },
    category: "detail",
    price: "ab EUR 179",
    duration: "5 h",
    description: {
      de: "Innen- und Außenaufbereitung mit Lackdekontamination und hochwertigem Finish-Schutz.",
      en: "Full interior and exterior reset with paint decontamination and premium finish protection."
    },
    icon: Gem,
    featured: true
  },
  {
    id: "ceramic-coating",
    title: { de: "Keramikversiegelung", en: "Ceramic Coating" },
    category: "protection",
    price: "ab EUR 449",
    duration: "1-2 days",
    description: {
      de: "Lackkorrektur-Vorbereitung und hydrophober Keramikschutz für tiefen Glanz und leichte Pflege.",
      en: "Paint correction prep and hydrophobic ceramic protection for lasting gloss and easier upkeep."
    },
    icon: Shield,
    featured: true
  },
  {
    id: "engine-cleaning",
    title: { de: "Motorraumreinigung", en: "Engine Cleaning" },
    category: "detail",
    price: "ab EUR 69",
    duration: "60 min",
    description: {
      de: "Schonende Entfettung, feine Detailarbeit und geschütztes Finish für einen sauberen Motorraum.",
      en: "Careful degreasing, soft detailing and protected finishing for engine bay presentation."
    },
    icon: Gauge
  },
  {
    id: "vacuum-cleaning",
    title: { de: "Staubsaugen", en: "Vacuum Cleaning" },
    category: "interior",
    price: "ab EUR 19",
    duration: "25 min",
    description: {
      de: "Schnelle Reinigung von Innenraum und Kofferraum mit Mattenpflege und Oberflächenauffrischung.",
      en: "Fast cabin and boot vacuum with mats cleaned and surfaces refreshed."
    },
    icon: Wind
  },
  {
    id: "polishing",
    title: { de: "Polieren", en: "Polishing" },
    category: "detail",
    price: "ab EUR 149",
    duration: "4 h",
    description: {
      de: "Maschinenpolitur gegen Schleier und feine Defekte für mehr Klarheit und Reflexion.",
      en: "Machine polishing to lift haze, improve clarity and restore a deeper reflective finish."
    },
    icon: Paintbrush
  },
  {
    id: "premium-packages",
    title: { de: "Premium Pakete", en: "Premium Packages" },
    category: "protection",
    price: "ab EUR 249",
    duration: "custom",
    description: {
      de: "Kombinierte Schutz-, Detailing- und Pflegepakete für anspruchsvolle Fahrzeugbesitzer.",
      en: "Bundled seasonal protection, detailing and maintenance plans for demanding owners."
    },
    icon: BadgeCheck
  }
];

export const stats = [
  { labelKey: "carsCleaned", value: 12400, suffix: "+" },
  { labelKey: "happyCustomers", value: 7900, suffix: "+" },
  { labelKey: "yearsExperience", value: 11, suffix: "" }
];

export const testimonials = [
  {
    name: "Markus H.",
    role: { de: "Porsche 911 Besitzer", en: "Porsche 911 owner" },
    quote: {
      de: "Der Lack wirkte tiefer als bei der Abholung vom Händler. Absolut makelloser Service.",
      en: "The finish looked deeper than when I collected the car from the dealer. Flawless service."
    }
  },
  {
    name: "Anna K.",
    role: { de: "Mercedes EQE Besitzerin", en: "Mercedes EQE owner" },
    quote: {
      de: "Elegante Buchung, pünktliche Übergabe und der Innenraum fühlte sich wieder neu an.",
      en: "Elegant booking, punctual handover, and the interior felt new again. Exactly the premium feel I wanted."
    }
  },
  {
    name: "David R.",
    role: { de: "BMW M4 Besitzer", en: "BMW M4 owner" },
    quote: {
      de: "Die Keramikarbeit ist beeindruckend genau. Wasser perlt jetzt sofort vom Lack.",
      en: "Their ceramic coating work is obsessive in the best way. Water just flies off the paint now."
    }
  }
];

export const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=1200&q=85",
    title: "Ceramic gloss finish"
  },
  {
    src: "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1200&q=85",
    title: "Premium exterior reset"
  },
  {
    src: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=85",
    title: "Luxury paint clarity"
  },
  {
    src: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1200&q=85",
    title: "Showroom reflections"
  },
  {
    src: "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=1200&q=85",
    title: "Detailing inspection"
  },
  {
    src: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=85",
    title: "Deep clean transformation"
  }
];

export const faqs = [
  {
    question: { de: "Wie früh sollte ich buchen?", en: "How far in advance should I book?" },
    answer: {
      de: "Für Standardwäschen sind oft kurzfristige Termine möglich. Keramik und Komplett-Detailing buchen Sie am besten zwei bis fünf Tage vorher.",
      en: "For standard washes, same-day slots are often possible. Ceramic coating and full detailing are best booked two to five days ahead."
    }
  },
  {
    question: { de: "Arbeiten Sie lackschonend?", en: "Do you use safe washing methods?" },
    answer: {
      de: "Ja. Wir nutzen pH-neutrale Produkte, saubere Waschmedien, Schaum-Vorwäsche und lackschonende Trocknung.",
      en: "Yes. We use pH-balanced products, clean media, foam pre-wash and paint-safe drying to protect clear coat and trim."
    }
  },
  {
    question: { de: "Kann ich ein Paket anpassen?", en: "Can I customize a package?" },
    answer: {
      de: "Natürlich. Premium Pakete richten wir nach Fahrzeug, Nutzung und gewünschtem Finish aus.",
      en: "Absolutely. Premium packages are designed around your vehicle, driving habits and finish expectations."
    }
  },
  {
    question: { de: "Ist die Buchung mit Supabase verbunden?", en: "Is the booking connected to Supabase?" },
    answer: {
      de: "Das Formular speichert Buchungen in Supabase, sobald Projekt-URL und Anon-Key eingetragen sind.",
      en: "The form is ready to save bookings to a Supabase table as soon as your project URL and anon key are added."
    }
  }
];

export const team = [
  {
    name: "Leon Fischer",
    role: "Leitender Detailer",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=900&q=85"
  },
  {
    name: "Mira Novak",
    role: "Innenraum-Spezialistin",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=85"
  },
  {
    name: "Jonas Weber",
    role: "Keramikversiegelungs-Experte",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=900&q=85"
  }
];

export const contactLinks = {
  phone: "+36 70 123 4567",
  email: "hello@carwellnessoase.com",
  whatsapp: "https://wa.me/36701234567",
  instagram: "https://instagram.com",
  facebook: "https://facebook.com"
};

export const navItems = [
  { href: "/", labelKey: "navHome" },
  { href: "/services", labelKey: "navServices" },
  { href: "/gallery", labelKey: "navGallery" },
  { href: "/about", labelKey: "navAbout" },
  { href: "/contact", labelKey: "navContact" }
];

export const serviceCategories = [
  { id: "all", label: { de: "Alle", en: "All" } },
  { id: "wash", label: { de: "Wäsche", en: "Wash" } },
  { id: "interior", label: { de: "Innenraum", en: "Interior" } },
  { id: "detail", label: { de: "Detailing", en: "Detailing" } },
  { id: "protection", label: { de: "Schutz", en: "Protection" } }
];

export const processSteps = [
  "Kontrolle und sichere Vorwäsche",
  "Lackschonende Wäsche und Dekontamination",
  "Innenraum-Reset oder Korrekturarbeit",
  "Finale Qualitätskontrolle im Licht"
];

export const premiumFeatures = [
  "pH-neutrale Produkte",
  "Lackschonendes Mikrofaser-Protokoll",
  "Keramikfähige Vorbereitung",
  "Digitale Buchungsdaten",
  "Dashboard-Struktur vorbereitet",
  "E-Mail-Bestätigung vorbereitet"
];

export const iconHighlights = [
  { icon: Car, label: "Studio für Fahrzeugpflege" },
  { icon: SprayCan, label: "Premium Detailing-Produkte" },
  { icon: Shield, label: "Schutzorientierter Prozess" }
];
