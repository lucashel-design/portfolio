import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Geist, Geist_Mono } from "next/font/google";
import { locales, isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { LanguageProvider } from "@/context/LanguageContext";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import "../globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

type LayoutParams = { params: Promise<{ lang: string }> };

// Tells Next.js which locales exist so it pre-renders all three versions
// at build time instead of rendering on every request.
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

// Translated <title> and description, plus hreflang links that tell search
// engines "this page also exists in Spanish and Portuguese".
// NEXT_PUBLIC_SITE_URL is set when the site is deployed (step 8).
export async function generateMetadata({ params }: LayoutParams): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
    title: { default: dict.meta.title, template: `%s — Lucas Helfensteller` },
    description: dict.meta.description,
    alternates: {
      canonical: `/${lang}`,
      languages: { en: "/en", es: "/es", pt: "/pt", "x-default": "/en" },
    },
  };
}

// Root layout: it lives inside [lang] so it can set the correct
// <html lang="..."> attribute (important for SEO and screen readers).
export default async function RootLayout({
  children,
  params,
}: LayoutParams & { children: React.ReactNode }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound(); // /fr or /xyz → 404 page

  const dict = await getDictionary(lang);

  return (
    <html lang={lang} className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
      <body id="top" className="relative min-h-svh">
        <LanguageProvider locale={lang} dict={dict}>
          <SmoothScroll />
          <Navbar locale={lang} dict={dict} />
          {children}
          <Footer dict={dict} />
        </LanguageProvider>
      </body>
    </html>
  );
}
