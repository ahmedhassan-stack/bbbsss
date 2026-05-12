interface FAQItem { q: string; a: string }

export function faqStructuredData(faqs: FAQItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: { '@type': 'Answer', text: faq.a },
    })),
  }
}

export function dentalClinicSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Dentist',
    name: 'LuxeDent Studio',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '123 Smile Avenue',
      addressLocality: 'Beverly Hills',
      addressRegion: 'CA',
      postalCode: '90210',
      addressCountry: 'US',
    },
    telephone: '+1-555-123-4567',
    url: 'https://luxedent.studio',
    openingHours: ['Mo-Th 08:00-18:00', 'Fr 08:00-14:00'],
  }
}
