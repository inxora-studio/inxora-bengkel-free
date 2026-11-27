import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { routes } from "@/content/routes";
import { services } from "@/content/workshop";
import { guides } from "@/content/guides";
import { siteConfig } from "@/config/site";
import {
  ServiceIndex,
  Pricing,
  ServiceDetail,
  GuideIndex,
  GuideDetail,
} from "@/components/sections/service";
import {
  Gallery,
  Process,
  Studio,
  Contact,
  Location,
  FAQ,
} from "@/components/sections/visit";
export const dynamicParams = false;
export function generateStaticParams() {
  return routes.map((r) => ({ path: r.path.split("/") }));
}
type Props = { params: Promise<{ path: string[] }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { path } = await params;
  const route = routes.find((r) => r.path === path.join("/"));
  if (!route) notFound();
  return {
    title: route.title,
    description: route.description,
    alternates: { canonical: "/" + route.path + "/" },
    openGraph: {
      title: route.title + " | " + siteConfig.name,
      description: route.description,
      url: "/" + route.path + "/",
    },
  };
}
const indexPages = {
  layanan: ServiceIndex,
  harga: Pricing,
  galeri: Gallery,
  proses: Process,
  panduan: GuideIndex,
  studio: Studio,
  kontak: Contact,
  lokasi: Location,
  pertanyaan: FAQ,
} as const;
export default async function Page({ params }: Props) {
  const { path } = await params;
  const [section, slug] = path;
  let content;
  if (path.length === 1 && Object.hasOwn(indexPages, section)) {
    const Section = indexPages[section as keyof typeof indexPages];
    content = <Section />;
  } else if (section === "layanan" && path.length === 2) {
    const service = services.find((x) => x.slug === slug);
    if (!service) notFound();
    content = <ServiceDetail service={service} />;
  } else if (section === "panduan" && path.length === 2) {
    const guide = guides.find((x) => x.slug === slug);
    if (!guide) notFound();
    content = <GuideDetail guide={guide} />;
  } else {
    notFound();
  }
  return (
    <main id="utama" className="wrap inner">
      {content}
    </main>
  );
}
