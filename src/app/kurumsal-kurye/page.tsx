import { MarketingShell } from "@/components/marketing/MarketingShell";
import { ServicePageTemplate } from "@/components/marketing/ServicePageTemplate";
import { buildPageMetadata } from "@/lib/seo";
import { servicePageMap } from "@/lib/site";

const service = servicePageMap["/kurumsal-kurye"];

export const revalidate = 3600;

export const metadata = buildPageMetadata({
  path: service.href,
  title: service.seoTitle,
  description: service.seoDescription,
  keyword: service.keyword,
  breadcrumbLabel: service.breadcrumbLabel,
});

export default function KurumsalKuryePage() {
  return (
    <MarketingShell>
      <ServicePageTemplate service={service} />
    </MarketingShell>
  );
}
