import Link from "next/link";
import { ArrowRight, CheckCircle2, Phone } from "lucide-react";

import { FaqList } from "@/components/marketing/FaqList";
import { JsonLd } from "@/components/marketing/JsonLd";
import { LeadLink } from "@/components/marketing/LeadLink";
import { SectionHeading } from "@/components/marketing/SectionHeading";
import { buildBreadcrumbSchema, buildFaqSchema, buildProfessionalServiceSchema } from "@/lib/seo";
import { servicePages, SITE, type ServiceLandingContent } from "@/lib/site";

type ServicePageTemplateProps = {
  service: ServiceLandingContent;
};

export function ServicePageTemplate({ service }: ServicePageTemplateProps) {
  const relatedPages = servicePages.filter((item) => item.href !== service.href);
  const supportLinks = [
    {
      href: "/" as const,
      label: "Anasayfa",
      description: "İstanbul kurye hizmetinin genel operasyon modelini inceleyin.",
    },
    ...relatedPages.map((item) => ({
      href: item.href,
      label: item.navLabel,
      description: item.summary,
    })),
    {
      href: "/hizmet-bolgeleri" as const,
      label: "Hizmet Bölgeleri",
      description: "39 ilçe servis alanını ve teslimat planı mantığını görün.",
    },
    {
      href: "/iletisim" as const,
      label: "İletişim",
      description: "Telefon, WhatsApp ve sipariş akışı üzerinden doğrudan bağlanın.",
    },
  ];

  return (
    <>
      <JsonLd data={buildProfessionalServiceSchema(service.href, service.description)} id={`${service.href}-business-schema`} />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Anasayfa", path: "/" },
          { name: service.breadcrumbLabel, path: service.href },
        ])}
        id={`${service.href}-breadcrumb-schema`}
      />
      <JsonLd data={buildFaqSchema(service.faq)} id={`${service.href}-faq-schema`} />

      <section className="bg-card">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <div className="space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">{service.eyebrow}</p>
            <div className="space-y-4">
              <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-foreground sm:text-5xl">{service.h1}</h1>
              <p className="max-w-2xl text-base leading-8 text-muted-foreground">{service.description}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <LeadLink
                className="inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background"
                eventLocation={`${service.href.slice(1)}_hero_phone`}
                eventName="click_phone"
                href={SITE.telLink}
              >
                <Phone className="h-4 w-4" />
                <span>{SITE.phoneDisplay}</span>
              </LeadLink>
              <LeadLink
                className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-background px-6 py-3 text-sm font-semibold text-foreground"
                eventLocation={`${service.href.slice(1)}_hero_whatsapp`}
                eventName="click_whatsapp"
                href={SITE.whatsappLink}
                rel="noopener noreferrer"
                target="_blank"
              >
                <span>WhatsApp'tan teklif alın</span>
                <ArrowRight className="h-4 w-4" />
              </LeadLink>
            </div>
          </div>

          <div className="grid gap-4">
            {service.highlights.map((highlight) => (
              <article className="rounded-3xl border border-border bg-background p-5" key={highlight.title}>
                <p className="text-sm font-semibold text-foreground">{highlight.title}</p>
                <p className="mt-2 text-sm leading-7 text-muted-foreground">{highlight.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <SectionHeading
            description={`${service.breadcrumbLabel} hizmeti; teslimat hızını, görünürlüğünü ve operasyon esnekliğini artırmak için planlandı.`}
            eyebrow="Öne çıkan kullanım alanları"
            title={`${service.breadcrumbLabel} hangi operasyonlarda öne çıkar?`}
          />
          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            {service.useCases.map((useCase) => (
              <div className="flex gap-3 rounded-3xl border border-border bg-card p-5" key={useCase}>
                <CheckCircle2 className="mt-1 h-5 w-5 flex-none text-primary" />
                <p className="text-sm leading-7 text-muted-foreground">{useCase}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-card/70">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <SectionHeading
            description="Aşağıdaki sorular en sık gelen operasyon, hız ve çalışma modeli sorularını özetler."
            eyebrow="Sık sorulan sorular"
            title={`${service.breadcrumbLabel} hakkında merak edilenler`}
          />
          <div className="mt-8">
            <FaqList faqs={service.faq} />
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <SectionHeading
            description="Anasayfa, kardeş hizmet sayfaları, hizmet bölgeleri ve iletişim hattı arasında güçlü iç link akışı kuruyoruz."
            eyebrow="Diğer hizmetler"
            title="İlgili hizmet ve destek sayfaları"
          />
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {supportLinks.map((item) => (
              <Link className="rounded-3xl border border-border bg-card p-5 transition-colors hover:border-primary/40" href={item.href} key={item.href}>
                <p className="text-base font-semibold text-foreground">{item.label}</p>
                <p className="mt-2 text-sm leading-7 text-muted-foreground">{item.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="rounded-[2rem] bg-primary p-8 text-primary-foreground">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary-foreground/70">Hızlı aksiyon</p>
            <div className="mt-4 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <h2 className="text-2xl font-bold">{service.ctaTitle}</h2>
                <p className="mt-2 text-sm leading-7 text-primary-foreground/80">{service.ctaDescription}</p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <LeadLink
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm font-semibold text-background"
                  eventLocation={`${service.href.slice(1)}_cta_phone`}
                  eventName="click_phone"
                  href={SITE.telLink}
                >
                  <Phone className="h-4 w-4" />
                  <span>{SITE.phoneDisplay}</span>
                </LeadLink>
                <LeadLink
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-primary-foreground/20 px-5 py-3 text-sm font-semibold text-primary-foreground"
                  eventLocation={`${service.href.slice(1)}_cta_whatsapp`}
                  eventName="click_whatsapp"
                  href={SITE.whatsappLink}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <span>WhatsApp'tan yazın</span>
                  <ArrowRight className="h-4 w-4" />
                </LeadLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
