# SEO Audit Report

Date: 2026-03-08

Scope:
- Code audit of the Next.js app in `D:\Downloads\stuff\delivery`
- Rendered HTML audit against a local production server at `http://127.0.0.1:3007`
- No Search Console, analytics, backlink, or field Core Web Vitals data was available

## Executive Summary

The site has a usable SEO baseline, but it is not search-ready yet for a local courier business. The biggest problem is that the server-rendered homepage returns the splash screen instead of the actual service page content, so crawlers do not get the sections that matter for ranking. The second tier of issues is missing crawl/indexation support: there is no canonical URL, no sitemap, and no structured data.

The good news is that the base metadata is present: title, meta description, Open Graph, Twitter tags, `lang="tr"`, and an allow-all `robots.txt` all exist. Once the splash-screen SSR issue and crawl/indexation gaps are fixed, the site will be in much better shape.

## What Is Working

- Title and description are present in [src/app/layout.tsx](/D:/Downloads/stuff/delivery/src/app/layout.tsx#L22).
- Open Graph and Twitter cards are present in [src/app/layout.tsx](/D:/Downloads/stuff/delivery/src/app/layout.tsx#L28).
- Document language is set to Turkish in [src/app/layout.tsx](/D:/Downloads/stuff/delivery/src/app/layout.tsx#L48).
- Crawlers are allowed in [public/robots.txt](/D:/Downloads/stuff/delivery/public/robots.txt#L1).
- The page already mentions the target market, phone number, services, and service-area language in [src/components/home/HomePageClient.tsx](/D:/Downloads/stuff/delivery/src/components/home/HomePageClient.tsx#L63).

## Findings

### 1. Homepage SSR serves the splash screen instead of the real landing page

- Impact: High
- Why it matters: Search crawlers primarily evaluate the server-rendered HTML. Right now that HTML contains only the splash experience, not the main service content, service sections, FAQ content, or contact CTA.
- Evidence:
  - The homepage is a client component in [src/components/home/HomePageClient.tsx](/D:/Downloads/stuff/delivery/src/components/home/HomePageClient.tsx#L1).
  - `showSplash` defaults to `true` and short-circuits the page render in [src/components/home/HomePageClient.tsx](/D:/Downloads/stuff/delivery/src/components/home/HomePageClient.tsx#L143) and [src/components/home/HomePageClient.tsx](/D:/Downloads/stuff/delivery/src/components/home/HomePageClient.tsx#L189).
  - The splash itself contains the only server-visible H1 in [src/components/SplashScreen.tsx](/D:/Downloads/stuff/delivery/src/components/SplashScreen.tsx#L16).
  - The locally rendered HTML did not contain `Hizmetler`, `Neler Sunuyoruz?`, `Sik Sorulan Sorular`, `WhatsApp'tan Yaz`, or `Hemen Kurye Cagirin!`; it only contained the splash H1.
- Fix:
  - Render the real homepage content in SSR by default.
  - If the splash must stay, make it a client-only overlay after the content is already in the HTML, or skip it for bots and first renders.

### 2. No canonical URL is emitted

- Impact: High
- Why it matters: Without a canonical, search engines have less guidance on which URL version should rank if alternate hostnames, parameters, or slash variants appear.
- Evidence:
  - Metadata is defined in [src/app/layout.tsx](/D:/Downloads/stuff/delivery/src/app/layout.tsx#L22), but there is no `alternates.canonical`.
  - The rendered `<head>` from the local production server did not include `<link rel="canonical">`.
- Fix:
  - Add `alternates: { canonical: "https://avcivipkurye.com/" }` to the layout metadata, or use per-page canonicals if more pages are added later.

### 3. No XML sitemap, and robots.txt does not advertise one

- Impact: High
- Why it matters: A sitemap is one of the simplest ways to help discovery and canonical URL reporting, especially for a small local business site with limited internal link depth.
- Evidence:
  - [public/robots.txt](/D:/Downloads/stuff/delivery/public/robots.txt#L1) allows crawling but has no `Sitemap:` line.
  - `GET /sitemap.xml` on the local production server returned `404`.
  - No sitemap file or Next sitemap route exists under `public/` or `src/app/`.
- Fix:
  - Add `src/app/sitemap.ts` or `public/sitemap.xml`.
  - Add `Sitemap: https://avcivipkurye.com/sitemap.xml` to `robots.txt`.

### 4. No structured data for LocalBusiness / Organization / FAQ

- Impact: Medium to High
- Why it matters: This is a local service business. Structured data helps search engines understand the entity, contact details, service area, opening hours, and FAQ content.
- Evidence:
  - No `application/ld+json`, `schema.org`, `LocalBusiness`, `Organization`, or `FAQPage` references were found in the app source under `src/` or `public/`.
  - The rendered HTML also had no schema markup.
- Fix:
  - Add JSON-LD for `LocalBusiness` or `ProfessionalService`.
  - Include the business name, phone number, URL, logo, area served, opening hours, and sameAs links if available.
  - Add `FAQPage` schema once the FAQ answers are server-rendered.

### 5. FAQ answers are not present in the initial HTML

- Impact: Medium
- Why it matters: The FAQ block is one of the strongest long-tail keyword assets on the page, but the answers are conditionally mounted only after a click.
- Evidence:
  - `openFaq` defaults to `null` in [src/components/home/HomePageClient.tsx](/D:/Downloads/stuff/delivery/src/components/home/HomePageClient.tsx#L145).
  - FAQ answers are conditionally rendered only when a panel is open in [src/components/home/HomePageClient.tsx](/D:/Downloads/stuff/delivery/src/components/home/HomePageClient.tsx#L409).
  - Because the splash blocks SSR content first, the FAQ content is doubly hidden from crawlers.
- Fix:
  - Keep the answers in the server HTML and collapse them visually instead of conditionally removing them from the DOM.
  - After that, add `FAQPage` structured data if appropriate.

### 6. Main visual assets use raw `<img>` instead of `next/image`

- Impact: Medium
- Why it matters: This hurts image optimization opportunities, makes responsive loading less precise, and can weaken LCP/CLS performance if image dimensions are not controlled well.
- Evidence:
  - Logo image in [src/components/home/HomePageClient.tsx](/D:/Downloads/stuff/delivery/src/components/home/HomePageClient.tsx#L196)
  - Hero image in [src/components/home/HomePageClient.tsx](/D:/Downloads/stuff/delivery/src/components/home/HomePageClient.tsx#L237)
  - Footer logo in [src/components/home/HomePageClient.tsx](/D:/Downloads/stuff/delivery/src/components/home/HomePageClient.tsx#L444)
- Fix:
  - Replace critical images with `next/image`.
  - Mark the hero image as `priority` if it remains above the fold.
  - Provide explicit sizes and dimensions for the largest assets.

### 7. The primary H1 targeting is weak even after the splash is dismissed

- Impact: Medium
- Why it matters: The main H1 should clearly express the primary query target. After the splash, the homepage H1 is effectively just the brand name.
- Evidence:
  - Post-splash H1 in [src/components/home/HomePageClient.tsx](/D:/Downloads/stuff/delivery/src/components/home/HomePageClient.tsx#L244) is only `Avcivip Kurye`.
  - The stronger keyword phrase lives in the title and description, but not in the visible main heading.
- Fix:
  - Use an H1 closer to the search intent, for example a version of `Istanbul ici hizli moto kurye` with the brand as secondary support text.

### 8. Freshness/trust detail is outdated in the footer

- Impact: Low
- Why it matters: This is not a ranking blocker, but stale copyright years can reduce perceived freshness and trust.
- Evidence:
  - Footer year is hard-coded to `2025` in [src/components/home/HomePageClient.tsx](/D:/Downloads/stuff/delivery/src/components/home/HomePageClient.tsx#L445).
- Fix:
  - Generate the year dynamically or update it during deployment.

## Prioritized Action Plan

1. Remove the SEO blocker:
   - Make the real homepage content render in server HTML.
   - Keep the splash as a purely cosmetic overlay, not as the only SSR content.
2. Fix crawl/indexation signals:
   - Add a canonical.
   - Add a sitemap.
   - Add a sitemap reference to `robots.txt`.
3. Add entity understanding:
   - Add `LocalBusiness` or `ProfessionalService` JSON-LD.
   - Add FAQ schema after answers are server-rendered.
4. Improve on-page relevance:
   - Strengthen the main H1 for the core Istanbul courier intent.
   - Preserve FAQ answers in the DOM for long-tail coverage.
5. Improve technical quality:
   - Migrate key images to `next/image`.
   - Review hero asset size and loading priority.

## Unverified Items

These were not auditable from the local codebase alone:

- Search Console coverage and indexing status
- Real Core Web Vitals in the field
- PageSpeed scores on production hosting
- Backlink profile and domain authority
- Google Business Profile optimization
- Competitor gap analysis

## Bottom Line

The current site is not failing because of missing meta tags; it is failing because the content that should rank is not what the server returns first. Fix the splash-screen SSR behavior, then add canonical, sitemap, and local-business schema. Those changes will produce the largest SEO improvement for the least complexity.
