import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";

import { MarketingShell } from "@/components/marketing/MarketingShell";
import { FaqList } from "@/components/marketing/FaqList";
import { JsonLd } from "@/components/marketing/JsonLd";
import { LeadLink } from "@/components/marketing/LeadLink";
import { SectionHeading } from "@/components/marketing/SectionHeading";
import { buildBreadcrumbSchema, buildFaqSchema, buildPageMetadata, buildProfessionalServiceSchema } from "@/lib/seo";
import { coverageFaqs, coverageHighlights, districtGroups, SITE } from "@/lib/site";

const deliveryModes = [
  {
    title: "Aynı yaka teslimatları",
    description: "Yoğun ilçeler arasında daha hızlı kurye yönlendirme ve daha öngörülebilir teslimat planı oluşturulur.",
  },
  {
    title: "Yaka geçişli teslimatlar",
    description: "Köprü, trafik ve zaman baskısı dikkate alınarak en uygun rota ve teslimat sırası belirlenir.",
  },
  {
    title: "Planlı çoklu dağıtım",
    description: "Aynı gün içinde birden fazla ilçeye giden gönderiler rota mantığıyla gruplanır ve yönetilir.",
  },
];

export const revalidate = 3600;

export const metadata = buildPageMetadata({
  path: "/hizmet-bolgeleri",
  title: "İstanbul hizmet bölgeleri | 39 ilçe kurye ağı | Avcıvip Kurye",
  description:
    "İstanbul hizmet bölgeleri sayfasında Avcıvip Kurye'nin 39 ilçe operasyon kapsamını, teslimat planını ve yerel kurye yoğunluk yaklaşımını inceleyin.",
  keyword: "istanbul hizmet bölgeleri kurye",
  breadcrumbLabel: "Hizmet Bölgeleri",
});

export default function CoveragePage() {
  return (
    <MarketingShell>
      <JsonLd data={buildProfessionalServiceSchema("/hizmet-bolgeleri", metadata.description as string)} id="coverage-business-schema" />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Anasayfa", path: "/" },
          { name: "Hizmet Bölgeleri", path: "/hizmet-bolgeleri" },
        ])}
        id="coverage-breadcrumb-schema"
      />
      <JsonLd data={buildFaqSchema(coverageFaqs)} id="coverage-faq-schema" />

      <section className="bg-card">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">İstanbul hizmet bölgeleri</p>
            <div className="space-y-4">
              <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                İstanbul'un 39 ilçesinde aynı gün kurye planı
              </h1>
              <p className="max-w-2xl text-base leading-8 text-muted-foreground">
                Avcıvip Kurye, Avrupa ve Anadolu yakasındaki tüm ilçelerde servis alanı modeliyle çalışır. Siparişin aciliyetine,
                mesafeye ve bölgesel yoğunluğa göre rota planı oluşturur.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <LeadLink
                className="inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background"
                eventLocation="coverage_hero_phone"
                eventName="click_phone"
                href={SITE.telLink}
              >
                <Phone className="h-4 w-4" />
                <span>{SITE.phoneDisplay}</span>
              </LeadLink>
              <LeadLink
                className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-background px-6 py-3 text-sm font-semibold text-foreground"
                eventLocation="coverage_hero_whatsapp"
                eventName="click_whatsapp"
                href={SITE.whatsappLink}
                rel="noopener noreferrer"
                target="_blank"
              >
                <span>WhatsApp'tan rota bilgisi alın</span>
                <ArrowRight className="h-4 w-4" />
              </LeadLink>
            </div>
          </div>

          <div className="grid gap-4">
            {coverageHighlights.map((highlight) => (
              <article className="rounded-3xl border border-border bg-background p-5" key={highlight.title}>
                <p className="text-base font-semibold text-foreground">{highlight.title}</p>
                <p className="mt-2 text-sm leading-7 text-muted-foreground">{highlight.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <SectionHeading
            description="Yerel arama görünürlüğü için kapsama alanını ilçe düzeyinde görünür ve anlaşılır tutuyoruz."
            eyebrow="İlçe kapsaması"
            title="Avrupa ve Anadolu yakasında aktif hizmet verdiğimiz ilçeler"
          />
          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            <article className="rounded-3xl border border-border bg-card p-6">
              <p className="text-lg font-semibold text-foreground">Avrupa Yakası</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {districtGroups.avrupa.map((district) => (
                  <span className="rounded-full border border-border px-3 py-1 text-sm text-muted-foreground" key={district}>
                    {district}
                  </span>
                ))}
              </div>
            </article>
            <article className="rounded-3xl border border-border bg-card p-6">
              <p className="text-lg font-semibold text-foreground">Anadolu Yakası</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {districtGroups.anadolu.map((district) => (
                  <span className="rounded-full border border-border px-3 py-1 text-sm text-muted-foreground" key={district}>
                    {district}
                  </span>
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-card/70">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <SectionHeading
            description="Teslimat süresi sabit bir şablon yerine rota tipi ve operasyon yoğunluğuna göre planlanır."
            eyebrow="Operasyon mantığı"
            title="Bölgelere göre teslimat planı nasıl değerlendirilir?"
          />
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {deliveryModes.map((mode) => (
              <article className="rounded-3xl border border-border bg-background p-5" key={mode.title}>
                <p className="text-base font-semibold text-foreground">{mode.title}</p>
                <p className="mt-2 text-sm leading-7 text-muted-foreground">{mode.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
          <SectionHeading
            centered
            description="Servis alanı planı ve teslimat kapsamı ile ilgili en sık gelen sorular."
            eyebrow="Sık sorulan sorular"
            title="İstanbul ilçe kapsaması hakkında merak edilenler"
          />
          <div className="mt-8">
            <FaqList faqs={coverageFaqs} />
          </div>
        </div>
      </section>

      <section className="pb-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="rounded-[2rem] bg-primary p-8 text-primary-foreground">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary-foreground/70">Sonraki adım</p>
                <h2 className="mt-3 text-2xl font-bold">İhtiyacınıza göre hizmet sayfasına geçin veya doğrudan sipariş verin</h2>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link className="inline-flex items-center justify-center rounded-full bg-foreground px-5 py-3 text-sm font-semibold text-background" href="/moto-kurye">
                  Moto kurye sayfası
                </Link>
                <Link className="inline-flex items-center justify-center rounded-full border border-primary-foreground/20 px-5 py-3 text-sm font-semibold text-primary-foreground" href="/iletisim">
                  İletişim sayfası
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
