import business from '../../docs/business-information.json' with { type: 'json' };

const origin = new URL(business.website);
export const previewLocked = true;
export const indexable = !previewLocked && process.env.RELEASE_PUBLIC === '1' && process.env.VERCEL_ENV !== 'preview' && process.env.EQBAL_DATA_ENV !== 'staging' && process.env.EQBAL_DATA_ENV !== 'local';
export { business };

export function canonical(path) {
  return new URL(path, origin).href;
}

export function pageMetadata(path, title, description) {
  return {
    title,
    description,
    alternates: { canonical: canonical(path) },
    openGraph: {
      title: `${title} | ${business.businessName}`,
      description,
      url: canonical(path),
      siteName: business.businessName,
      locale: 'en_IN',
      type: 'website',
      images: [{ url: canonical('/og/equbal-classes.png'), width: 1200, height: 630, alt: 'Equbal Classes · Mathematics in Kharadi' }],
    },
  };
}

export function organizationGraph() {
  const organization = canonical('/#school');
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'EducationalOrganization', '@id': organization, name: business.businessName, url: canonical('/'),
        telephone: business.phone.e164, foundingDate: String(business.established),
        areaServed: ['Kharadi, Pune', 'Wagholi, Pune'], knowsAbout: 'Mathematics',
        address: {
          '@type': 'PostalAddress', streetAddress: business.address.streetAddress, addressLocality: business.address.addressLocality,
          addressRegion: business.address.addressRegion, postalCode: business.address.postalCode, addressCountry: business.address.addressCountry,
        },
      },
      { '@type': 'WebSite', '@id': canonical('/#website'), name: business.businessName, url: canonical('/'), inLanguage: 'en-IN', publisher: { '@id': organization } },
    ],
  };
}
