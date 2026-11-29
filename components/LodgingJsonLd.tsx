import { SITE_URL, site } from "@/lib/site";

export function LodgingJsonLd() {
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    name: site.name,
    description: `${site.tagline.en}. ${site.audienceEn}. ${site.address.landmarkEn}, Tumkur.`,
    url: SITE_URL,
    telephone: `+91-${site.contact.primaryPhoneRaw.replace(/^0/, "")}`,
    priceRange: "₹5,000 - ₹12,000/month",
    image: `${SITE_URL}/images/og-preview.webp`,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${site.address.building}, ${site.address.landmarkEn}, ${site.address.street}`,
      addressLocality: site.address.city,
      addressRegion: site.address.state,
      addressCountry: "IN",
      // Pincode omitted from structuredPostalCode until 572101 vs 572102 is confirmed by owner
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: site.rating.score,
      bestRating: 5,
      worstRating: 1,
      ratingCount: site.rating.totalCount,
      reviewCount: site.rating.googleReviews,
    },
    amenityFeature: site.amenities.map((item) => ({
      "@type": "LocationFeatureSpecification",
      name: item.titleEn,
      value: true,
    })),
  };

  if (
    site.address.geo.latitude !== null &&
    site.address.geo.longitude !== null
  ) {
    schema.geo = {
      "@type": "GeoCoordinates",
      latitude: site.address.geo.latitude,
      longitude: site.address.geo.longitude,
    };
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
