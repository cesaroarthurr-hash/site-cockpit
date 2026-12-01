import type { Metadata } from "next";
import SectorPage from "@/components/SectorPage";
import { sectors } from "@/lib/sectors";

const sector = sectors["ssiad"];

export const metadata: Metadata = {
  title: sector.seo.title,
  description: sector.seo.description,
  alternates: { canonical: "/soins-a-domicile" },
  openGraph: { title: sector.seo.title, description: sector.seo.description, url: "/soins-a-domicile" },
};

export default function Page() {
  return <SectorPage sector={sector} />;
}
