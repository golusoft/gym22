import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { FloatingActions } from "@/components/layout/floating-actions";
import { Loader } from "@/components/layout/loader";
import { SITE } from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const bebas = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#06070A",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} | ${SITE.legalName} - Premium Fitness in Sheikhpura`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [
    "Best Gym in Sheikhpura",
    "Premium Gym Sheikhpura",
    "Unisex Gym Bihar",
    "Fitness Center Near Me",
    "Best Fitness Gym Bihar",
    "Weight Loss Gym Sheikhpura",
    "Personal Trainer Sheikhpura",
    "Sheikhpura First Unisex Gym",
    "Fitness First Gym",
  ],
  authors: [{ name: SITE.name }],
  creator: SITE.name,
  publisher: SITE.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE.url,
    siteName: SITE.name,
    title: `${SITE.name} | ${SITE.tagline}`,
    description: SITE.description,
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: `${SITE.name} - ${SITE.tagline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} | ${SITE.tagline}`,
    description: SITE.description,
    images: ["/og-image.svg"],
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
    icon: "/favicon.svg",
    apple: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const localBusinessJsonLd = {
    "@context": "https://schema.org",
    "@type": "HealthClub",
    name: SITE.name,
    alternateName: SITE.legalName,
    image: `${SITE.url}/og-image.svg`,
    "@id": SITE.url,
    url: SITE.url,
    telephone: SITE.phoneRaw,
    priceRange: "₹₹",
    description: SITE.description,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Near Shyama Sarobar Park, behind park",
      addressLocality: "Sheikhpura",
      addressRegion: "Bihar",
      postalCode: "811105",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 25.1395,
      longitude: 85.8417,
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: SITE.rating,
      reviewCount: SITE.reviewCount,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "05:00",
        closes: "22:30",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Sunday",
        opens: "06:00",
        closes: "21:00",
      },
    ],
    sameAs: [SITE.socials.instagram, SITE.socials.facebook, SITE.socials.youtube],
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${bebas.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd),
          }}
        />
        <Loader />
        <Navbar />
        <main className="relative">{children}</main>
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}
