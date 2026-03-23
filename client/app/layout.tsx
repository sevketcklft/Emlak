import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingContactButtons from "@/components/FloatingContactButtons";
import Chatbot from "@/components/Chatbot";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.yasinemlaak.com';

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: 'Yasin Emlak - Satılık ve Kiralık Emlak İlanları',
    template: '%s | Yasin Emlak',
  },
  description:
    'Yasin Emlak ile satılık ve kiralık konut, işyeri, arsa, villa ve daire ilanlarını keşfedin. En güncel emlak fiyatları ve detaylı ilan bilgileri.',
  keywords: [
    'emlak',
    'satılık ev',
    'kiralık ev',
    'satılık daire',
    'kiralık daire',
    'arsa satılık',
    'işyeri kiralık',
    'villa satılık',
    'emlak ilan',
    'Yasin Emlak',
  ],
  authors: [{ name: 'Yasin Emlak' }],
  creator: 'Yasin Emlak',
  publisher: 'Yasin Emlak',
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  openGraph: {
    type: 'website',
    siteName: 'Yasin Emlak',
    locale: 'tr_TR',
    url: BASE_URL,
    title: 'Yasin Emlak - Satılık ve Kiralık Emlak İlanları',
    description:
      'Satılık ve kiralık konut, işyeri, arsa ilanları. Türkiye genelinde en güncel emlak fiyatları.',
  },
  twitter: {
    card: 'summary_large_image',
    site: '@YasinEmlak',
    creator: '@YasinEmlak',
  },
  alternates: { canonical: BASE_URL },
  icons: {
    icon: '/icon.ico',
  },
  verification: {
    google: 'd11b9989c9e51596',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <head>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
      </head>
      <body>
        {/* WebSite Structured Data — Google'a site adının "Yasin Emlak" olduğunu söyler */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "name": "Yasin Emlak",
              "alternateName": "Yasin Emlak - Satılık ve Kiralık Emlak İlanları",
              "url": "https://www.yasinemlaak.com",
              "description": "Yasin Emlak ile satılık ve kiralık konut, işyeri, arsa, villa ve daire ilanlarını keşfedin.",
              "inLanguage": "tr-TR",
              "publisher": {
                "@type": "Organization",
                "name": "Yasin Emlak",
                "url": "https://www.yasinemlaak.com",
                "logo": {
                  "@type": "ImageObject",
                  "url": "https://www.yasinemlaak.com/icon.ico"
                }
              }
            })
          }}
        />
        <Header />
        {children}
        <Footer />
        <FloatingContactButtons />
        <Chatbot />
      </body>
    </html>
  );
}
