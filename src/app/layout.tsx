import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingWhatsApp from "@/components/ui/FloatingWhatsApp";
import { BUSINESS_INFO } from "@/content/business";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

const fontDisplay = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const fontBody = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const fontMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "SkyTech Aluminium | Precision Aluminium, uPVC & Architectural Systems Hyderabad",
  description:
    "Leading architectural systems in Hyderabad. Aluminium Domal windows, slim profile doors, 16x45 telescopic partitions, structural glazing, ACP/HPL cladding and turnkey interior execution.",
  metadataBase: new URL("https://www.skytechaluminium.in"),
  alternates: {
    canonical: "./",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    shortcut: [{ url: "/favicon.ico" }],
    apple: [
      { url: "/apple-icon.png", type: "image/png", sizes: "180x180" },
    ],
  },
  openGraph: {
    type: "website",
    siteName: "SkyTech Aluminium",
    title: "SkyTech Aluminium | Precision Aluminium & Architectural Systems",
    description:
      "Bespoke aluminium windows, ventilators, doors, structural glazing, and turnkey architectural interiors in Hyderabad.",
    images: [
      {
        url: "/images/logo/skytech-logo-dark.jpg",
        width: 1200,
        height: 800,
        alt: "SkyTech Aluminium Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SkyTech Aluminium | Precision Aluminium & Architectural Systems",
    description:
      "Bespoke aluminium windows, ventilators, doors, structural glazing, and turnkey architectural interiors in Hyderabad.",
    images: ["/images/logo/skytech-logo-dark.jpg"],
  },
  keywords: [
    "aluminium windows Hyderabad",
    "Domal aluminium windows",
    "uPVC windows Hyderabad",
    "slim profile doors",
    "structural glazing Hyderabad",
    "ACP cladding Hyderabad",
    "Sky Tech Windows Hayathnagar",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${fontDisplay.variable} ${fontBody.variable} ${fontMono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-[#FAF9F5] text-[#1F1F1F] selection:bg-[#E23744]/20 selection:text-[#E23744] antialiased">
        {process.env.NEXT_PUBLIC_GA_ID ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${process.env.NEXT_PUBLIC_GA_ID}');`}
            </Script>
          </>
        ) : null}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "HomeAndConstructionBusiness",
              name: BUSINESS_INFO.name,
              description: BUSINESS_INFO.tagline,
              url: "https://www.skytechaluminium.in",
              telephone: `+91-${BUSINESS_INFO.mobile}`,
              email: BUSINESS_INFO.email,
              image: "https://www.skytechaluminium.in/images/logo/skytech-logo-dark.jpg",
              sameAs: [BUSINESS_INFO.instagram],
              address: {
                "@type": "PostalAddress",
                streetAddress: `${BUSINESS_INFO.address.street}, ${BUSINESS_INFO.address.colony}`,
                addressLocality: BUSINESS_INFO.address.area,
                addressRegion: BUSINESS_INFO.address.state,
                postalCode: BUSINESS_INFO.address.pincode,
                addressCountry: "IN",
              },
              areaServed: BUSINESS_INFO.serviceAreas,
            }),
          }}
        />
        {/* Skip to Main Content Link for A11y */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 z-50 px-4 py-2 bg-[#E23744] text-white font-semibold rounded-full shadow-lg text-xs"
        >
          Skip to main content
        </a>

        {/* Global Architectural Navigation Header */}
        <Header />

        {/* Main Content Area */}
        <main id="main-content" className="flex-1 flex flex-col">
          {children}
        </main>

        {/* Global Architectural Footer */}
        <Footer />

        {/* Global Floating WhatsApp Contact Action */}
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
