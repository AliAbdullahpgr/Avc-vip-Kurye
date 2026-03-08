import type { Metadata } from "next";

import { SITE, type FaqItem, type PagePath } from "@/lib/site";

export type PageSeo = {
  path: PagePath;
  title: string;
  description: string;
  keyword: string;
  breadcrumbLabel: string;
  image?: string;
  robots?: Metadata["robots"];
};

export type BreadcrumbItem = {
  name: string;
  path: PagePath;
};

export function absoluteUrl(path: string) {
  return new URL(path, SITE.baseUrl).toString();
}

export function buildPageMetadata(seo: PageSeo): Metadata {
  const canonical = absoluteUrl(seo.path);
  const image = absoluteUrl(seo.image ?? SITE.ogImage);

  return {
    title: seo.title,
    description: seo.description,
    alternates: {
      canonical,
    },
    keywords: [seo.keyword, "istanbul kurye", "istanbul içi kurye", SITE.name],
    robots: seo.robots ?? {
      index: true,
      follow: true,
    },
    openGraph: {
      title: seo.title,
      description: seo.description,
      url: canonical,
      siteName: SITE.name,
      locale: "tr_TR",
      type: "website",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
      images: [image],
    },
  };
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function buildFaqSchema(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildProfessionalServiceSchema(path: PagePath, description: string) {
  const url = absoluteUrl(path);
  const phoneNumber = `+${SITE.phoneDigits}`;

  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${url}#business`,
    name: SITE.legalName,
    url,
    image: absoluteUrl(SITE.ogImage),
    logo: absoluteUrl(SITE.ogImage),
    description,
    areaServed: {
      "@type": "City",
      name: "İstanbul",
    },
    serviceArea: {
      "@type": "City",
      name: "İstanbul",
    },
    telephone: phoneNumber,
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: phoneNumber,
        contactType: "customer support",
        areaServed: "TR",
        availableLanguage: ["tr"],
      },
    ],
    openingHours: SITE.openingHours,
    priceRange: "₺₺",
    brand: {
      "@type": "Brand",
      name: SITE.name,
    },
  };
}
