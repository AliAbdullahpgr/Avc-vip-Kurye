import { HomePageClient } from "@/components/home/HomePageClient";
import { JsonLd } from "@/components/marketing/JsonLd";
import { homeSeoFaqs } from "@/lib/home-seo-content";
import { buildBreadcrumbSchema, buildFaqSchema, buildPageMetadata, buildProfessionalServiceSchema } from "@/lib/seo";

export const revalidate = 3600;

const homeDescription = "Istanbul ici hizli kurye, moto kurye, acil kurye ve kurumsal teslimat ihtiyaclari icin 7/24 operasyon.";

export const metadata = buildPageMetadata({
  path: "/",
  title: "Istanbul kurye ve moto kurye hizmeti | Avcivip Kurye",
  description: homeDescription,
  keyword: "istanbul kurye",
  breadcrumbLabel: "Anasayfa",
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={buildProfessionalServiceSchema("/", homeDescription)} id="home-business-schema" />
      <JsonLd data={buildFaqSchema(homeSeoFaqs)} id="home-faq-schema" />
      <JsonLd data={buildBreadcrumbSchema([{ name: "Anasayfa", path: "/" }])} id="home-breadcrumb-schema" />
      <HomePageClient />
    </>
  );
}
