import { HomePageClient } from "@/components/home/HomePageClient";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  path: "/",
  title: "Avcivip Kurye | Istanbul ici hizli kurye hizmeti",
  description: "Istanbul ici hizli ve guvenilir motorlu kurye hizmeti. 7/24 teslimat, acil kurye ve kurumsal dagitim destegi.",
  keyword: "istanbul kurye",
  breadcrumbLabel: "Anasayfa",
});

export default function HomePage() {
  return <HomePageClient />;
}
