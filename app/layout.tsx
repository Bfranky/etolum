import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ETOLUM GLOBAL SERVICE | Premium Lounge Bar — Iju, Ogun State",
  description: "Lagos's finest lounge bar experience. Dine-in, drive-through & delivery. Perfect for birthday celebrations, events & unforgettable nights out. No1 Taiye Bello St, Ishashi Road, Iju.",
  keywords: "lounge bar Lagos, Iju lounge, Ogun State bar, birthday celebrations Iju, Etolum Global, dine in Lagos, cocktail bar Agege",
  openGraph: {
    title: "ETOLUM GLOBAL SERVICE | Premium Lounge Bar",
    description: "Premium lounge bar experience in Iju, Ogun State. Open until 11 PM.",
    type: "website",
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "BarOrPub",
  name: "ETOLUM GLOBAL SERVICE",
  address: {
    "@type": "PostalAddress",
    streetAddress: "No1 Taiye Bello St, Ishashi Road",
    addressLocality: "Iju",
    addressRegion: "Ogun State",
    postalCode: "112104",
    addressCountry: "NG",
  },
  telephone: "+2348055910556",
  aggregateRating: { "@type": "AggregateRating", ratingValue: "5.0", reviewCount: "2", bestRating: "5" },
  openingHours: "Mo-Su 06:00-23:00",
  servesCuisine: "Bar, Lounge",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
