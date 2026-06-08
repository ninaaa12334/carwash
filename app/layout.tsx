import type { Metadata } from "next";
import "./globals.css";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { LanguageProvider } from "@/lib/i18n";
import { ThemeProvider } from "@/components/theme-provider";
import { WhatsAppButton } from "@/components/whatsapp-button";

export const metadata: Metadata = {
  metadataBase: new URL("https://carwellnessoase.com"),
  title: {
    default: "Car Wellness Oase | Premium Car Care Experience",
    template: "%s | Car Wellness Oase"
  },
  description:
    "Luxury car wash, detailing, ceramic coating and interior deep cleaning with online booking.",
  keywords: [
    "Car Wellness Oase",
    "premium car wash",
    "car detailing",
    "ceramic coating",
    "interior deep cleaning",
    "luxury car care"
  ],
  openGraph: {
    title: "Car Wellness Oase",
    description: "Premium car care, detailing and ceramic protection with online booking.",
    images: [
      "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=1200&q=85"
    ],
    type: "website"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen font-sans antialiased">
        <ThemeProvider>
          <LanguageProvider>
            <Navbar />
            <main>{children}</main>
            <Footer />
            <WhatsAppButton />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
