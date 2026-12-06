import type { Metadata } from "next";
import { cookies } from "next/headers";
import type { ReactNode } from "react";
import { Manrope } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { LocaleProvider } from "@/components/layout/locale-provider";
import { copy, defaultLocale, type Locale } from "@/lib/copy";
import { siteMeta } from "@/lib/site-data";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-sans"
});

function getLocale(): Locale {
  return cookies().get("portfolio-locale")?.value === "cs" ? "cs" : defaultLocale;
}

export function generateMetadata(): Metadata {
  const locale = getLocale();
  return {
    metadataBase: new URL(siteMeta.url),
    title: copy[locale].meta.title,
    description: copy[locale].meta.description,
    alternates: {
      canonical: "/"
    },
    openGraph: {
      title: copy[locale].meta.title,
      description: copy[locale].meta.description,
      url: siteMeta.url,
      siteName: "Zuzana Labs",
      locale: locale === "cs" ? "cs_CZ" : "en_US",
      type: "website",
      images: [{ url: "/portrait-cropped.jpg", width: 384, height: 384, alt: "Portrait of Zuzana" }]
    },
    twitter: {
      card: "summary",
      title: copy[locale].meta.title,
      description: copy[locale].meta.description,
      images: ["/portrait-cropped.jpg"]
    }
  };
}

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  const locale = getLocale();
  return (
    <html lang={locale}>
      <head>
        {/* Google tag (gtag.js) */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-0Z8QWXQD9P" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());

              gtag('config', 'G-0Z8QWXQD9P');
            `
          }}
        />
      </head>
      <body className={`${manrope.variable} font-sans antialiased`}>
        <LocaleProvider initialLocale={locale}>
          <Header />
          <main className="page-shell py-8 sm:py-10 lg:py-12">
            <div className="content-column space-y-16 pb-16">{children}</div>
          </main>
          <Footer />
        </LocaleProvider>
      </body>
    </html>
  );
}
