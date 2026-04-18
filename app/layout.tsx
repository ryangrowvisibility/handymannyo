import type { Metadata } from "next";
import { Wix_Madefor_Display, Wix_Madefor_Text } from "next/font/google";
import "./globals.css";

const wixDisplay = Wix_Madefor_Display({
  subsets: ["latin"],
  variable: "--font-wix-display",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const wixText = Wix_Madefor_Text({
  subsets: ["latin"],
  variable: "--font-wix-text",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const PHOTO =
  "https://lh3.googleusercontent.com/gps-cs-s/APNQkAH-XXlQQhjBDShlLZhYi40dZo5omsiWeG7MjzrMxy0YDY_EnWWmBcv4q73r8NBuVfAZsVIm1EFDnprdheU4KZ5mi1IfW_-PTFvbdbwOhU5pxOwdKBymIpJi-R1LoIo_2QmbHLdnywyk5fyj=w408-h306-k-no";

export const metadata: Metadata = {
  title: "HandyMannyO | Keyes, CA — Bathroom Remodels, Emergency Repairs & Weekend Availability",
  description:
    "Manny brings 7 five-star reviews and 24/7 weekday availability to Keyes and Stanislaus County. Bathroom remodels, emergency repairs, rental property maintenance, and more.",
  openGraph: {
    title: "HandyMannyO | Keyes, CA",
    description:
      "7 five-star reviews. Bathroom remodels done right. Weekend availability. Serving Keyes and Stanislaus County.",
    images: [{ url: PHOTO, width: 1200, height: 900, alt: "HandyMannyO bathroom remodel work" }],
    type: "website",
    locale: "en_US",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: "HandyMannyO",
  description:
    "Professional handyman and bathroom remodel services in Keyes, CA. 7 five-star reviews. 24/7 weekday availability. Serving Keyes and Stanislaus County.",
  telephone: "(209) 559-1303",
  address: {
    "@type": "PostalAddress",
    streetAddress: "5617 10th St",
    addressLocality: "Keyes",
    addressRegion: "CA",
    postalCode: "95328",
    addressCountry: "US",
  },
  areaServed: { "@type": "AdministrativeArea", name: "Stanislaus County, CA" },
  openingHours: ["Mo-Fr 00:00-24:00", "Sa 00:00-00:00"],
  priceRange: "$$",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: "7",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${wixDisplay.variable} ${wixText.variable} antialiased`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
