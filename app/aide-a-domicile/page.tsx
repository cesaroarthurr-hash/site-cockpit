import type { Metadata } from "next";
import SectorPage from "@/components/SectorPage";
import { sectors } from "@/lib/sectors";

const sector = sectors["saad"];

export const metadata: Metadata = {
  title: sector.seo.title,
  description: sector.seo.description,
  alternates: { canonical: "/aide-a-domicile" },
  openGraph: { title: sector.seo.title, description: sector.seo.description, url: "/aide-a-domicile" },
};

export default function Page() {
  return <SectorPage sector={sector} />;
}
