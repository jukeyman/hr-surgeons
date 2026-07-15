import React from 'react';

export default function JsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": "https://hrsurgeons.com/#brand",
    "name": "HR Surgeons",
    "url": "https://hrsurgeons.com",
    "logo": "https://hrsurgeons.com/assets/logo.png",
    "image": "https://hrsurgeons.com/assets/og-image.png",
    "description": "High-touch, independent employee relations consulting and board-level workplace investigations for Private Equity portfolios, Healthcare, and SaaS organizations.",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "New York",
      "addressRegion": "NY",
      "addressCountry": "US"
    },
    "telephone": "+1-972-921-0133",
    "knowsAbout": [
      "Workplace Investigations",
      "Employee Relations Consulting",
      "Performance Management Systems",
      "Executive and Leadership Coaching",
      "Conflict Resolution and Mediation",
      "Employment Law Risk Mitigation",
      "Private Equity Human Capital Strategy",
      "EBITDA Protection"
    ],
    "founder": {
      "@type": "Person",
      "name": "Nichelle Shillingford",
      "jobTitle": "Founder & Principal Investigator"
    },
    "priceRange": "$$$$"
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
