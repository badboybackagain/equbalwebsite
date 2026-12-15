import type { Metadata } from "next";
import { ClassLandingPage } from "@/components/ClassLandingPage";
import { CLASSES_DATA } from "@/data/curriculum";
import { absoluteUrl } from "@/config/site";

const info = CLASSES_DATA[12];

export const metadata: Metadata = {
  title: info.title,
  description: info.metaDescription,
  alternates: { canonical: absoluteUrl(info.path) },
  openGraph: {
    title: info.title,
    description: info.metaDescription,
    url: absoluteUrl(info.path),
  },
};

export default function Class12MathsPage() {
  return <ClassLandingPage info={info} />;
}
