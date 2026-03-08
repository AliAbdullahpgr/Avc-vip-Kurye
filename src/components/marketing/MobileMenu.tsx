"use client";

import Link from "next/link";
import { Menu, Phone } from "lucide-react";
import { useState } from "react";

import WhatsAppIcon from "@/components/WhatsAppIcon";
import { LeadLink } from "@/components/marketing/LeadLink";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import type { NavItem } from "@/lib/site";
import { SITE } from "@/lib/site";

type MobileMenuProps = {
  links: NavItem[];
};

export function MobileMenu({ links }: MobileMenuProps) {
  const [open, setOpen] = useState(false);

  return (
    <Sheet onOpenChange={setOpen} open={open}>
      <SheetTrigger asChild>
        <button
          aria-label="Menüyü aç"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-foreground md:hidden"
          type="button"
        >
          <Menu className="h-5 w-5" />
        </button>
      </SheetTrigger>
      <SheetContent className="border-l border-border sm:max-w-sm" side="right">
        <SheetHeader>
          <SheetTitle>Hızlı Menü</SheetTitle>
          <SheetDescription>İstanbul kurye hizmetleri, servis alanı ve iletişim sayfalarına tek dokunuşla gidin.</SheetDescription>
        </SheetHeader>

        <nav className="mt-8 space-y-3">
          {links.map((link) => (
            <Link
              className="block rounded-2xl border border-border bg-card px-4 py-3 transition-colors hover:border-primary/40"
              href={link.href}
              key={link.href}
              onClick={() => setOpen(false)}
            >
              <span className="block text-sm font-semibold text-foreground">{link.label}</span>
              <span className="mt-1 block text-xs text-muted-foreground">{link.description}</span>
            </Link>
          ))}
        </nav>

        <div className="mt-6 rounded-3xl bg-primary p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground/70">7/24 Hızlı Sipariş</p>
          <div className="mt-4 space-y-3">
            <LeadLink
              className="flex items-center justify-center gap-2 rounded-full bg-foreground px-4 py-3 text-sm font-semibold text-background"
              eventLocation="mobile_menu_phone"
              eventName="click_phone"
              href={SITE.telLink}
            >
              <Phone className="h-4 w-4" />
              <span>{SITE.phoneDisplay}</span>
            </LeadLink>
            <LeadLink
              className="flex items-center justify-center gap-2 rounded-full border border-primary-foreground/20 px-4 py-3 text-sm font-semibold text-primary-foreground"
              eventLocation="mobile_menu_whatsapp"
              eventName="click_whatsapp"
              href={SITE.whatsappLink}
              rel="noopener noreferrer"
              target="_blank"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>WhatsApp'tan Yaz</span>
            </LeadLink>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
