export default function StructuredData() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    name: "1804 Suites & Apartments",
    description:
      "Premium furnished suites and fully serviced apartments for executives, families, and long-stay guests.",
    url: "https://www.1804suites.com",
    logo: "https://www.1804suites.com/1804_sa_logo.svg",
    image: "https://www.1804suites.com/image_landscape.jpg",
    telephone: "+2348000000000",
    email: "hello@1804suites.com",
    address: {
      "@type": "PostalAddress",
      addressCountry: "NG",
    },
    priceRange: "₦₦₦",
    starRating: {
      "@type": "Rating",
      ratingValue: "5",
    },
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "Free Wi-Fi", value: true },
      { "@type": "LocationFeatureSpecification", name: "Housekeeping", value: true },
      { "@type": "LocationFeatureSpecification", name: "24-hour security", value: true },
      { "@type": "LocationFeatureSpecification", name: "Concierge service", value: true },
      { "@type": "LocationFeatureSpecification", name: "In-room dining", value: true },
      { "@type": "LocationFeatureSpecification", name: "Fully furnished", value: true },
    ],
    sameAs: [
      "https://www.instagram.com/1804suites",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
