import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Fast Appliance Repair Service | Same Day Service Available | Licensed Technicians',
  description: 'Professional appliance repair service for refrigerators, washers, dryers, dishwashers and more. Licensed technicians, same-day service, 90-day warranty. Call (555) 123-REPAIR for free estimate.',
  keywords: 'appliance repair, refrigerator repair, washer repair, dryer repair, dishwasher repair, same day service, licensed technician, appliance service',
  authors: [{ name: 'Quick Appliance Repair' }],
  robots: 'index, follow',
  openGraph: {
    title: 'Fast Appliance Repair Service | Same Day Service Available',
    description: 'Professional appliance repair service for all major appliances. Licensed technicians, same-day service, 90-day warranty.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Fast Appliance Repair Service | Same Day Service Available',
    description: 'Professional appliance repair service for all major appliances. Licensed technicians, same-day service, 90-day warranty.',
  },
  alternates: {
    canonical: 'https://your-domain.com',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "name": "Quick Appliance Repair",
              "description": "Professional appliance repair service for refrigerators, washers, dryers, dishwashers and more",
              "@id": "https://your-domain.com",
              "url": "https://your-domain.com",
              "telephone": "+1-555-123-7372",
              "priceRange": "$$",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Your City",
                "addressRegion": "Your State",
                "addressCountry": "US"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": "40.7128",
                "longitude": "-74.0060"
              },
              "openingHoursSpecification": [
                {
                  "@type": "OpeningHoursSpecification",
                  "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                  "opens": "07:00",
                  "closes": "20:00"
                },
                {
                  "@type": "OpeningHoursSpecification",
                  "dayOfWeek": "Saturday",
                  "opens": "08:00",
                  "closes": "18:00"
                },
                {
                  "@type": "OpeningHoursSpecification",
                  "dayOfWeek": "Sunday",
                  "opens": "09:00",
                  "closes": "17:00"
                }
              ],
              "serviceArea": {
                "@type": "GeoCircle",
                "geoMidpoint": {
                  "@type": "GeoCoordinates",
                  "latitude": "40.7128",
                  "longitude": "-74.0060"
                },
                "geoRadius": "50000"
              },
              "areaServed": "Your Local Area",
              "hasOfferCatalog": {
                "@type": "OfferCatalog",
                "name": "Appliance Repair Services",
                "itemListElement": [
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Refrigerator Repair"
                    }
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Washer and Dryer Repair"
                    }
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Dishwasher Repair"
                    }
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "HVAC Service"
                    }
                  }
                ]
              },
              "aggregateRating": {
                "@type": "AggregateRating",
                "ratingValue": "4.9",
                "reviewCount": "247"
              }
            }),
          }}
        />
        <meta name="google-site-verification" content="your-verification-code" />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  );
}