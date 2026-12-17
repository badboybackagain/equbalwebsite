import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingActions } from "@/components/FloatingActions";
import { SITE_CONFIG, absoluteUrl } from "@/config/site";
import { indexable } from "@/config/publication.js";
import { AdmissionDialogProvider } from "@/components/AdmissionDialog";
import { MotionProvider } from "@/components/MotionProvider";
import "./globals.css";

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.domain),
  title: {
    default:
      "Equbal Classes | Maths Tuition in Kharadi, Pune (Classes 7 to 12 · CBSE, ICSE, HSC)",
    template: "%s",
  },
  description:
    "Equbal Classes (equbalmaths.com). Specialist Mathematics tuition in Kharadi, Pune since 2015 with 15 years of teaching experience. Classes 7 to 12 across CBSE, ICSE, and HSC, with up to 20 students per batch, weekly tests, and Free Sunday extra classes.",
  alternates: {
    canonical: absoluteUrl("/"),
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: absoluteUrl("/"),
    siteName: SITE_CONFIG.name,
    title: "Equbal Classes | Maths Tuition in Kharadi, Pune",
    description:
      "Specialist Mathematics tuition in Kharadi, Pune for Classes 7 to 12 across CBSE, ICSE & HSC. 15 years of teaching experience and up to 20 students per batch.",
    images: [
      {
        url: absoluteUrl("/images/classroom/classroom-focused-study.webp"),
        width: 1024,
        height: 768,
        alt: "Students solving mathematics problems in Equbal Classes classroom, Kharadi, Pune",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Equbal Classes | Maths Tuition in Kharadi, Pune",
    description:
      "Specialist Mathematics tuition in Kharadi, Pune for Classes 7 to 12 across CBSE, ICSE & HSC.",
    images: [absoluteUrl("/images/classroom/classroom-focused-study.webp")],
  },
  robots: indexable
    ? { index: true, follow: true }
    : { index: false, follow: false, noarchive: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const gaId = SITE_CONFIG.gaMeasurementId;

  return (
    <html lang="en-IN" className={`${jetbrains.variable} h-full`}>
      <body className="flex min-h-full flex-col bg-canvas font-sans text-charcoal antialiased">
        {gaId && (
          <>
            {/* This Google tag is linked to GTM-PCCPTQZK and includes automatic page views. */}
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; window.gtag = window.gtag || function(){window.dataLayer.push(arguments);}; window.gtag('js', new Date());`}
            </Script>
            <Script
              src={`https://www.googletagmanager.com/gtm.js?id=${gaId}`}
              strategy="afterInteractive"
            />
          </>
        )}
        <MotionProvider>
          <AdmissionDialogProvider>
            <div className="site-chrome"><Header /></div>
            <main className="flex-1">{children}</main>
            <div className="site-chrome">
              <Footer />
              <FloatingActions />
            </div>
          </AdmissionDialogProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
