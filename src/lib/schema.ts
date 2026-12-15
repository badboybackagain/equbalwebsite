import { SITE_CONFIG, absoluteUrl } from "@/config/site";
import { KHARADI_LOCALITIES } from "@/data/localities";

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["EducationalOrganization", "LocalBusiness"],
    name: SITE_CONFIG.name,
    alternateName: "Equbal Maths",
    url: absoluteUrl("/"),
    logo: absoluteUrl("/images/equbal-logo.webp"),
    foundingDate: String(SITE_CONFIG.establishedYear),
    sameAs: [SITE_CONFIG.googleBusinessProfileUrl],
    description:
      "Equbal Classes has offered specialist mathematics tuition in Kharadi, Pune, since 2015. It teaches Classes 7 to 12 across CBSE, ICSE, ISC, and Maharashtra State Board, with up to 20 students per batch, weekly tests, chapter assessments, and extra Sunday classes.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Opposite Forest County, Gate No. 1, Kharadi",
      addressLocality: SITE_CONFIG.locality,
      addressRegion: SITE_CONFIG.state,
      postalCode: SITE_CONFIG.postalCode,
      addressCountry: "IN",
    },
    telephone: SITE_CONFIG.phoneE164,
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
        opens: "16:00",
        closes: "21:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Sunday",
        opens: "10:00",
        closes: "14:00",
      },
    ],
    areaServed: KHARADI_LOCALITIES.map((loc) => ({
      "@type": "Place",
      name: `${loc.name}, Pune`,
    })),
  };
}

export function buildWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_CONFIG.name,
    alternateName: "Equbal Maths",
    url: absoluteUrl("/"),
  };
}

export function buildPersonSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE_CONFIG.teacherName || "Lead Mathematics Educator, Equbal Classes",
    jobTitle: "Mathematics Educator",
    worksFor: {
      "@type": "EducationalOrganization",
      name: SITE_CONFIG.name,
      url: absoluteUrl("/"),
    },
    knowsAbout: [
      "CBSE Mathematics",
      "ICSE Mathematics",
      "ISC Mathematics",
      "Maharashtra State Board Mathematics",
      "Algebra",
      "Geometry",
      "Trigonometry",
      "Calculus",
    ],
  };
}

export function buildCourseSchema({
  name,
  description,
  path,
  educationalLevel,
}: {
  name: string;
  description: string;
  path: string;
  educationalLevel: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name,
    description,
    url: absoluteUrl(path),
    educationalLevel,
    provider: {
      "@type": "EducationalOrganization",
      name: SITE_CONFIG.name,
      url: absoluteUrl("/"),
    },
    inLanguage: "en-IN",
    availableLanguage: "English",
  };
}

export function buildBreadcrumbSchema(
  items: { name: string; path: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
