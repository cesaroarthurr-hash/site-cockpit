import type { Metadata } from "next";
import SectorPage from "@/components/SectorPage";
import { sectors } from "@/lib/sectors";

const sector = sectors["lieux-de-vie"];

export const metadata: Metadata = {
  title: sector.seo.title,
  description: sector.seo.description,
  alternates: { canonical: "/lieux-de-vie" },
  openGraph: { title: sector.seo.title, description: sector.seo.description, url: "/lieux-de-vie" },
};

export default function Page() {
  return <SectorPage sector={sector} />;
}
