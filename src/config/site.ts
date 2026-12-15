import { siteOrigin } from "./publication.js";

const classroomMapQuery = encodeURIComponent(
  "Equbal Classes, Opposite Forest County Gate No. 1, Kharadi, Pune",
);

export const SITE_CONFIG = {
  name: "Equbal Classes",
  legalName: "Equbal Classes",
  websiteName: "equbalmaths.com",
  domain: siteOrigin,
  googleBusinessProfileUrl: "https://share.google/bsaMUZrXXHYedpYDX",
  googleMapsDirectionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${classroomMapQuery}`,
  googleMapsEmbedUrl: `https://www.google.com/maps?q=${classroomMapQuery}&output=embed`,
  establishedYear: 2015,
  teachingExperienceYears: 15,
  maxBatchSize: 20,
  city: "Pune",
  state: "Maharashtra",
  country: "India",
  locality: "Kharadi",
  postalCode: "411014",
  coursesSummary: "Mathematics for Classes 7 to 12",
  boards: ["CBSE", "ICSE / ISC", "Maharashtra State Board"] as const,
  timings: {
    weekdays: "Monday to Saturday · 4:00 PM to 9:00 PM",
    sunday: "Sunday Extra Classes · 10:00 AM to 2:00 PM",
  },
  responseSla: "We will get back to you within 24 hours.",
  addressLine: "Opposite Forest County, Gate No. 1, Kharadi, Pune, Maharashtra",
  hasExactAddress: true,
  phoneDisplay: "+91 91758 91704",
  phoneE164: "+919175891704",
  teacherName: "Equbal Sir",
  gaMeasurementId: "",
} as const;

export function getPhoneHref(): string {
  const cleaned = SITE_CONFIG.phoneE164.replace(/[^\d+]/g, "");
  if (!cleaned) {
    return "#enquire";
  }
  return `tel:${cleaned}`;
}

export function absoluteUrl(path = "/"): string {
  const base = SITE_CONFIG.domain.replace(/\/+$/, "");
  if (path === "/") return `${base}/`;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${base}${normalized.endsWith("/") ? normalized : `${normalized}/`}`;
}
