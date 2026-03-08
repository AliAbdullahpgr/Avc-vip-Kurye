# SEO Setup Checklist

## Environment Variables

- `NEXT_PUBLIC_GA_MEASUREMENT_ID`
  - GA4 measurement ID used by the site-wide analytics component.
- `GOOGLE_SITE_VERIFICATION`
  - Search Console verification token for the metadata verification tag.

## Manual Production Tasks

1. Create or confirm the GA4 property for `avcivipkurye.com`.
2. Create or confirm the Search Console property for `https://avcivipkurye.com`.
3. Add the `GOOGLE_SITE_VERIFICATION` token to the production environment.
4. Deploy the app and verify:
   - `https://avcivipkurye.com/robots.txt`
   - `https://avcivipkurye.com/sitemap.xml`
5. Submit the sitemap in Search Console.
6. Configure the Google Business Profile as a service-area business:
   - Business name must match site branding.
   - Phone must match the website.
   - Service area must cover Istanbul districts.
   - Website URL must be the canonical host.

## Weekly SEO Report

Track the following every week:

- Indexed pages
- Impressions
- Clicks
- CTR
- Average position
- `click_phone` events
- `click_whatsapp` events
- Top landing pages
- Top queries

## Launch Verification

- Canonical tag exists on all indexable pages.
- All six phase-1 routes are in the sitemap.
- The homepage HTML contains the real marketing content without waiting for client hydration.
- GA4 receives `click_phone` and `click_whatsapp` events from header, hero, footer, and floating CTA placements.
