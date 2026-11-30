import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Geist, Geist_Mono } from "next/font/google";
import { locales, isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { LanguageProvider } from "@/context/LanguageContext";
import "../globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Lucas Helfensteller — Frontend Developer",
  description: "Portfolio of Lucas Helfensteller, Junior Frontend Developer.",
};

// Tells Next.js which locales exist so it pre-renders all three versions
// at build time instead of rendering on every request.
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

// Root layout: it lives inside [lang] so it can set the correct
// <html lang="..."> attribute (important for SEO and screen readers).
export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound(); // /fr or /xyz → 404 page

  const dict = await getDictionary(lang);

  return (
    <html
      lang={lang}
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <LanguageProvider locale={lang} dict={dict}>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
