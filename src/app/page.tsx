import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Phone, Star } from "lucide-react";

import heroBg from "@/assets/hero-bg.jpg";
import { FaqList } from "@/components/marketing/FaqList";
import { JsonLd } from "@/components/marketing/JsonLd";
import { LeadLink } from "@/components/marketing/LeadLink";
import { SectionHeading } from "@/components/marketing/SectionHeading";
import { ShareButton } from "@/components/marketing/ShareButton";
import { buildBreadcrumbSchema, buildFaqSchema, buildPageMetadata, buildProfessionalServiceSchema } from "@/lib/seo";
import {
  coverageHighlights,
  homeFaqs,
  processSteps,
  reviews,
  servicePages,
  serviceStats,
  SITE,
  trustPoints,
} from "@/lib/site";

export const revalidate = 3600;

export const metadata = buildPageMetadata({
  path: "/",
  title: "İstanbul kurye ve moto kurye hizmeti | Avcıvip Kurye",
  description:
    "İstanbul içi hızlı kurye, moto kurye, acil kurye ve kurumsal teslimat ihtiyaçları için 7/24 operasyon. 39 ilçede aynı gün teslimat odaklı kurye desteği.",
  keyword: "istanbul kurye",
  breadcrumbLabel: "Anasayfa",
});

const homeServiceCards = [
  ...servicePages.map((service) => ({
    href: service.href,
    title: service.navLabel,
    description: service.summary,
  })),
  {
    href: "/hizmet-bolgeleri" as const,
    title: "Hizmet Bölgeleri",
    description: "İstanbul'un 39 ilçesinde operasyon yoğunluğu, teslimat planı ve servis alanı yaklaşımı.",
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={buildProfessionalServiceSchema("/", SITE.description)} id="home-business-schema" />
      <JsonLd data={buildFaqSchema(homeFaqs)} id="home-faq-schema" />
      <JsonLd data={buildBreadcrumbSchema([{ name: "Anasayfa", path: "/" }])} id="home-breadcrumb-schema" />

      <section className="bg-card">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">İstanbul kurye hizmeti</p>
              <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                İstanbul içi hızlı kurye ve moto kurye operasyonu
              </h1>
              <p className="max-w-2xl text-base leading-8 text-muted-foreground">
                Avcıvip Kurye, İstanbul içinde aynı gün teslimat odaklı moto kurye, acil kurye ve kurumsal dağıtım desteği
                sunar. Evrak, numune, küçük paket ve düzenli şirket teslimatlarında 7 gün 24 saat operasyon yürütür.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <LeadLink
                className="inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background"
                eventLocation="home_hero_phone"
                eventName="click_phone"
                href={SITE.telLink}
              >
                <Phone className="h-4 w-4" />
                <span>{SITE.phoneDisplay}</span>
              </LeadLink>
              <LeadLink
                className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-background px-6 py-3 text-sm font-semibold text-foreground"
                eventLocation="home_hero_whatsapp"
                eventName="click_whatsapp"
                href={SITE.whatsappLink}
                rel="noopener noreferrer"
                target="_blank"
              >
                <span>WhatsApp'tan teklif alın</span>
                <ArrowRight className="h-4 w-4" />
              </LeadLink>
              <ShareButton
                className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground"
                shareText="İstanbul içi hızlı kurye ve moto kurye hizmetleri için Avcıvip Kurye."
                shareTitle={SITE.name}
              >
                Sayfayı paylaş
              </ShareButton>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {trustPoints.map((point) => (
                <div className="rounded-3xl border border-border bg-background p-4" key={point}>
                  <CheckCircle2 className="h-5 w-5 text-primary" />
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">{point}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative min-h-[420px] overflow-hidden rounded-[2rem] bg-foreground">
            <Image
              alt="İstanbul içinde motorlu kurye teslimat operasyonu"
              className="object-cover"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 48vw"
              src={heroBg}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground via-foreground/55 to-foreground/10" />
            <div className="absolute inset-x-0 bottom-0 space-y-6 p-6 text-background">
              <div className="inline-flex items-center rounded-full bg-primary px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground">
                39 ilçe servis alanı
              </div>
              <div className="space-y-3">
                <p className="max-w-lg text-3xl font-bold leading-tight">Moto kurye, acil teslimat ve kurumsal dağıtım için tek operasyon hattı.</p>
                <p className="max-w-lg text-sm leading-7 text-background/80">
                  Operasyon planı, kurye ataması ve teslim teyidi tek bir iletişim akışı üzerinden ilerler.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {serviceStats.slice(0, 4).map((item) => (
                  <div className="rounded-3xl bg-background/10 p-4 backdrop-blur-sm" key={item.label}>
                    <p className="text-2xl font-bold text-background">{item.value}</p>
                    <p className="mt-1 text-xs uppercase tracking-[0.2em] text-background/70">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <SectionHeading
            description="İstanbul içi teslimat akışına göre kurgulanmış temel servis hatları."
            eyebrow="Çekirdek hizmetler"
            title="Sıralama ve dönüşüm odaklı hizmet sayfaları"
          />
          <div className="mt-8 grid gap-4 lg:grid-cols-4">
            {homeServiceCards.map((service) => (
              <Link className="rounded-3xl border border-border bg-card p-5 transition-colors hover:border-primary/40" href={service.href} key={service.href}>
                <p className="text-base font-semibold text-foreground">{service.title}</p>
                <p className="mt-2 text-sm leading-7 text-muted-foreground">{service.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-card/70">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <SectionHeading
            description="Kurye siparişinden teslim teyidine kadar tüm akış aynı gün teslimat mantığıyla ilerler."
            eyebrow="Operasyon akışı"
            title="İstanbul kurye siparişi 4 adımda nasıl ilerler?"
          />
          <div className="mt-8 grid gap-4 lg:grid-cols-4">
            {processSteps.map((step, index) => (
              <article className="rounded-3xl border border-border bg-background p-5" key={step.title}>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">{String(index + 1).padStart(2, "0")}</p>
                <p className="mt-4 text-base font-semibold text-foreground">{step.title}</p>
                <p className="mt-2 text-sm leading-7 text-muted-foreground">{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <SectionHeading
            description="Yerel SEO için servis alanı, hız beklentisi ve yoğun ilçe operasyonu aynı sayfada görünür olmalı."
            eyebrow="Hizmet alanı"
            title="İstanbul'un 39 ilçesinde aynı gün kurye planı"
          />
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {coverageHighlights.map((highlight) => (
              <article className="rounded-3xl border border-border bg-card p-5" key={highlight.title}>
                <p className="text-base font-semibold text-foreground">{highlight.title}</p>
                <p className="mt-2 text-sm leading-7 text-muted-foreground">{highlight.description}</p>
              </article>
            ))}
          </div>
          <div className="mt-8">
            <Link className="inline-flex items-center gap-2 text-sm font-semibold text-foreground" href="/hizmet-bolgeleri">
              <span>Hizmet bölgeleri sayfasını inceleyin</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-card/70">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <SectionHeading
            description="Yerel güven sinyalleri için gerçek kullanım senaryolarına dayanan kısa müşteri görüşleri."
            eyebrow="Müşteri görüşleri"
            title="Farklı sektörlerden teslimat operasyonu deneyimleri"
          />
          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            {reviews.map((review) => (
              <article className="rounded-3xl border border-border bg-background p-6" key={review.name}>
                <div className="flex gap-1 text-primary">
                  {Array.from({ length: review.rating }).map((_, index) => (
                    <Star className="h-4 w-4 fill-current" key={index} />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-7 text-muted-foreground">"{review.quote}"</p>
                <div className="mt-6">
                  <p className="text-sm font-semibold text-foreground">{review.name}</p>
                  <p className="text-xs text-muted-foreground">{review.role}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
          <SectionHeading
            centered
            description="Aşağıdaki cevaplar ilk HTML içinde yer alır ve hem kullanıcılar hem arama motorları için görünür durumdadır."
            eyebrow="Sık sorulan sorular"
            title="İstanbul kurye hizmeti hakkında merak edilenler"
          />
          <div className="mt-8">
            <FaqList faqs={homeFaqs} />
          </div>
        </div>
      </section>

      <section className="pb-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="rounded-[2rem] bg-primary p-8 text-primary-foreground">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary-foreground/70">Hemen harekete geçin</p>
            <div className="mt-4 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <h2 className="text-2xl font-bold">İstanbul içinde hızlı kurye ihtiyacınız varsa aynı hat üzerinden başlayın</h2>
                <p className="mt-2 text-sm leading-7 text-primary-foreground/80">
                  Telefonla arayın, WhatsApp üzerinden detay gönderin veya çekirdek hizmet sayfalarından ihtiyacınıza en uygun
                  teslimat modelini seçin.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <LeadLink
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm font-semibold text-background"
                  eventLocation="home_bottom_phone"
                  eventName="click_phone"
                  href={SITE.telLink}
                >
                  <Phone className="h-4 w-4" />
                  <span>{SITE.phoneDisplay}</span>
                </LeadLink>
                <LeadLink
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-primary-foreground/20 px-5 py-3 text-sm font-semibold text-primary-foreground"
                  eventLocation="home_bottom_whatsapp"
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
