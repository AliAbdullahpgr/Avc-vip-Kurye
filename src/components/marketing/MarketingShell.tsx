import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Clock, MapPin, Phone } from "lucide-react";

import avcivipLogo from "@/assets/avcivip-logo.png";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { LeadLink } from "@/components/marketing/LeadLink";
import { MobileMenu } from "@/components/marketing/MobileMenu";
import { primaryNav, SITE } from "@/lib/site";

type MarketingShellProps = {
  children: ReactNode;
};

export function MarketingShell({ children }: MarketingShellProps) {
  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link className="flex items-center gap-3" href="/">
            <Image alt={SITE.name} className="h-11 w-auto" priority src={avcivipLogo} />
            <div className="hidden sm:block">
              <p className="text-sm font-semibold text-foreground">{SITE.name}</p>
              <p className="text-xs text-muted-foreground">{SITE.serviceAreaShort}</p>
            </div>
          </Link>

          <nav className="hidden items-center gap-5 md:flex">
            {primaryNav.map((item) => (
              <Link className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground" href={item.href} key={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <LeadLink
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold text-foreground"
              eventLocation="header_phone"
              eventName="click_phone"
              href={SITE.telLink}
            >
              <Phone className="h-4 w-4" />
              <span>{SITE.phoneDisplay}</span>
            </LeadLink>
            <LeadLink
              className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-sm font-semibold text-white"
              eventLocation="header_whatsapp"
              eventName="click_whatsapp"
              href={SITE.whatsappLink}
              rel="noopener noreferrer"
              target="_blank"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>WhatsApp</span>
            </LeadLink>
          </div>

          <MobileMenu links={primaryNav} />
        </div>
      </header>

      <main>{children}</main>

      <footer className="border-t border-border bg-card/70">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1.3fr_1fr_1fr]">
          <div className="space-y-4">
            <Image alt={SITE.name} className="h-12 w-auto" src={avcivipLogo} />
            <p className="max-w-xl text-sm leading-7 text-muted-foreground">
              İstanbul içi kurye, moto kurye, acil kurye ve kurumsal teslimat operasyonlarını 7 gün 24 saat yöneten servis
              alanı kurye işletmesi.
            </p>
            <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" />
                {SITE.locationLabel}
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock className="h-4 w-4 text-primary" />
                {SITE.hoursLabel}
              </span>
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold text-foreground">Sayfalar</p>
            <div className="mt-4 space-y-3">
              {primaryNav.map((item) => (
                <Link className="block text-sm text-muted-foreground transition-colors hover:text-foreground" href={item.href} key={item.href}>
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold text-foreground">Hızlı iletişim</p>
            <div className="mt-4 space-y-3">
              <LeadLink
                className="flex items-center justify-center gap-2 rounded-full bg-foreground px-4 py-3 text-sm font-semibold text-background"
                eventLocation="footer_phone"
                eventName="click_phone"
                href={SITE.telLink}
              >
                <Phone className="h-4 w-4" />
                <span>{SITE.phoneDisplay}</span>
              </LeadLink>
              <LeadLink
                className="flex items-center justify-center gap-2 rounded-full border border-border px-4 py-3 text-sm font-semibold text-foreground"
                eventLocation="footer_whatsapp"
                eventName="click_whatsapp"
                href={SITE.whatsappLink}
                rel="noopener noreferrer"
                target="_blank"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                <span>WhatsApp'tan Yaz</span>
              </LeadLink>
            </div>
          </div>
        </div>
        <div className="border-t border-border">
          <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-4 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <p>© {currentYear} {SITE.name}. Tüm hakları saklıdır.</p>
            <p>Servis alanı işletmesi olarak İstanbul genelinde kurye operasyonu sunar.</p>
          </div>
        </div>
      </footer>

      <LeadLink
        aria-label="WhatsApp ile iletişime geç"
        className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105"
        eventLocation="floating_whatsapp"
        eventName="click_whatsapp"
        href={SITE.whatsappLink}
        rel="noopener noreferrer"
        target="_blank"
      >
        <WhatsAppIcon className="h-7 w-7" />
      </LeadLink>
    </div>
  );
}
