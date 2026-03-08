import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";

import { MarketingShell } from "@/components/marketing/MarketingShell";
import { FaqList } from "@/components/marketing/FaqList";
import { JsonLd } from "@/components/marketing/JsonLd";
import { LeadLink } from "@/components/marketing/LeadLink";
import { SectionHeading } from "@/components/marketing/SectionHeading";
import { buildBreadcrumbSchema, buildFaqSchema, buildPageMetadata, buildProfessionalServiceSchema } from "@/lib/seo";
import { contactFaqs, contactHighlights, SITE } from "@/lib/site";

const orderChecklist = [
  "Alım adresi ve teslimat adresi",
  "Gönderi türü: evrak, küçük paket, numune veya çoklu teslimat",
  "Teslimatın aciliyet seviyesi ve saat beklentisi",
  "Teslim alacak kişinin adı ve telefonu",
];

export const revalidate = 3600;

export const metadata = buildPageMetadata({
  path: "/iletisim",
  title: "İletişim | İstanbul kurye siparişi ve operasyon hattı | Avcıvip Kurye",
  description:
    "İstanbul kurye siparişi için Avcıvip Kurye iletişim sayfasından telefon ve WhatsApp hattına ulaşın. 7/24 servis alanı işletmesi çalışma modelini inceleyin.",
  keyword: "istanbul kurye iletişim",
  breadcrumbLabel: "İletişim",
});

export default function ContactPage() {
  return (
    <MarketingShell>
      <JsonLd data={buildProfessionalServiceSchema("/iletisim", metadata.description as string)} id="contact-business-schema" />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Anasayfa", path: "/" },
          { name: "İletişim", path: "/iletisim" },
        ])}
        id="contact-breadcrumb-schema"
      />
      <JsonLd data={buildFaqSchema(contactFaqs)} id="contact-faq-schema" />

      <section className="bg-card">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          <div className="space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">İletişim ve sipariş</p>
            <div className="space-y-4">
              <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                İstanbul kurye siparişi için tek operasyon hattı
              </h1>
              <p className="max-w-2xl text-base leading-8 text-muted-foreground">
                Avcıvip Kurye bir servis alanı işletmesi olarak İstanbul içi moto kurye, acil kurye ve kurumsal teslimat
                operasyonlarını telefon ve WhatsApp üzerinden yönetir. Sipariş, teyit ve teslim bilgileri aynı hat üzerinden yürür.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <LeadLink
                className="inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background"
                eventLocation="contact_hero_phone"
                eventName="click_phone"
                href={SITE.telLink}
              >
                <Phone className="h-4 w-4" />
                <span>{SITE.phoneDisplay}</span>
              </LeadLink>
              <LeadLink
                className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-background px-6 py-3 text-sm font-semibold text-foreground"
                eventLocation="contact_hero_whatsapp"
                eventName="click_whatsapp"
                href={SITE.whatsappLink}
                rel="noopener noreferrer"
                target="_blank"
              >
                <span>WhatsApp ile sipariş verin</span>
                <ArrowRight className="h-4 w-4" />
              </LeadLink>
            </div>
          </div>

          <div className="grid gap-4">
            {contactHighlights.map((highlight) => (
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
            description="Sipariş açılışını hızlandırmak için aşağıdaki temel bilgileri paylaşmanız yeterlidir."
            eyebrow="Sipariş hazırlığı"
            title="Kurye talebi oluşturmadan önce elinizde olsun"
          />
          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            {orderChecklist.map((item) => (
              <div className="rounded-3xl border border-border bg-card p-5" key={item}>
                <p className="text-sm leading-7 text-muted-foreground">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-card/70">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
          <SectionHeading
            centered
            description="Telefon, WhatsApp ve servis alanı çalışma modeli ile ilgili en sık gelen sorular."
            eyebrow="Sık sorulan sorular"
            title="İletişim ve sipariş süreci hakkında merak edilenler"
          />
          <div className="mt-8">
            <FaqList faqs={contactFaqs} />
          </div>
        </div>
      </section>

      <section className="pb-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="rounded-[2rem] bg-primary p-8 text-primary-foreground">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary-foreground/70">İlgili sayfalar</p>
                <h2 className="mt-3 text-2xl font-bold">Sipariş öncesi hizmet modelini görmek isterseniz ilgili sayfalara geçin</h2>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link className="inline-flex items-center justify-center rounded-full bg-foreground px-5 py-3 text-sm font-semibold text-background" href="/acil-kurye">
                  Acil kurye
                </Link>
                <Link className="inline-flex items-center justify-center rounded-full border border-primary-foreground/20 px-5 py-3 text-sm font-semibold text-primary-foreground" href="/kurumsal-kurye">
                  Kurumsal kurye
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
