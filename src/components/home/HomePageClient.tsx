"use client";

import Image from "next/image";
import { type ComponentType, useCallback, useState } from "react";
import {
  CheckCircle,
  ChevronRight,
  Clock,
  MapPin,
  Menu,
  Package,
  Phone,
  Share2,
  Shield,
  Star,
  TrendingUp,
  Truck,
  Users,
  Zap,
} from "lucide-react";

import avcivipLogo from "@/assets/avcivip-logo.png";
import heroBg from "@/assets/hero-bg.jpg";
import ProcessTimeline from "@/components/ProcessTimeline";
import SplashScreen from "@/components/SplashScreen";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { LeadLink } from "@/components/marketing/LeadLink";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { toast } from "@/components/ui/use-toast";
import { SITE } from "@/lib/site";

type ActionIconProps = {
  className?: string;
  strokeWidth?: number | string;
};

type ActionIcon = ComponentType<ActionIconProps>;

type QuickAction =
  | {
      href: string;
      icon: ActionIcon;
      kind: "link";
      label: string;
    }
  | {
      icon: ActionIcon;
      kind: "button";
      label: string;
    };

const WhatsAppActionIcon = ({ className }: ActionIconProps) => <WhatsAppIcon className={className} />;

const navSections = [
  { href: "#services", label: "Hizmetler" },
  { href: "#reviews", label: "Yorumlar" },
  { href: "#faq", label: "SSS" },
  { href: "#contact", label: "Iletisim" },
];

const stats = [
  { value: "39", label: "ILCE KAPSAMA", icon: MapPin, accent: true },
  { value: "148+", label: "AKTIF KURYE", icon: Users, accent: false },
  { value: "24/7", label: "KESINTISIZ", icon: Clock, accent: false },
  { value: "7+", label: "YIL TECRUBE", icon: TrendingUp, accent: true },
];

const services = [
  { icon: Truck, title: "Moto Kurye", desc: "Istanbul ici hizli teslimat" },
  { icon: Package, title: "Kargo Gonderim", desc: "Sehirler arasi guvenli kargo" },
  { icon: Zap, title: "Acil Kurye", desc: "1 saat icinde teslim garantisi" },
  { icon: Shield, title: "Sigortali Tasima", desc: "Degerli esyalariniz guvende" },
];

const reviews = [
  {
    name: "Ahmet Y.",
    title: "E-ticaret Sahibi",
    text: "Yillardir Avcivip Kurye ile calisiyoruz. Zamaninda, guvenilir ve profesyonel. Kesinlikle tavsiye ederim.",
    rating: 5,
  },
  {
    name: "Elif K.",
    title: "Eczane Muduru",
    text: "Eczanemizden hastalarimiza ilac gondermemiz gerekiyor. Avcivip sayesinde ilaclarimiz her zaman zamaninda ve guvenle ulasiyor.",
    rating: 5,
  },
  {
    name: "Murat D.",
    title: "Restoran Isletmecisi",
    text: "7/24 ulasilabilir olmalari buyuk avantaj. Gece gec saatte acil bir kargom vardi, hemen ilgilendiler ve sabaha kalmadan teslim ettiler.",
    rating: 5,
  },
  {
    name: "Fatma S.",
    title: "Avukat",
    text: "Onemli evraklarimi guvenle ve hizlica teslim ediyorlar. Kurumsal hizmet anlayislari gercekten ust duzey. Cok memnunum.",
    rating: 5,
  },
];

const faqs = [
  {
    q: "Hangi bolgelere teslimat yapiyorsunuz?",
    a: "Istanbul'un Avrupa ve Anadolu yakasindaki tum ilcelerine moto kurye hizmeti sunuyoruz. Bunun yani sira Turkiye genelinde sehirler arasi kargo gonderim hizmeti de mevcuttur. Detayli bolge bilgisi icin WhatsApp uzerinden bize ulasabilirsiniz.",
  },
  {
    q: "Teslimat suresi ne kadar?",
    a: "Istanbul ici standart teslimatlar ortalama 1-3 saat arasinda gerceklestirilir. Acil kurye hizmetimizde ise 1 saat icinde teslim garantisi sunuyoruz. Sehirler arasi kargo gonderimleri ise genellikle 1-3 is gunu icinde tamamlanir.",
  },
  {
    q: "Odeme nasil yapilir?",
    a: "Nakit, havale/EFT, kapida odeme ve online odeme secenekleri mevcuttur. Kurumsal musterilerimiz icin aylik fatura kesimi ve cari hesap imkani da sunuyoruz. Odeme detaylari icin bizimle iletisime gecebilirsiniz.",
  },
  {
    q: "Sigorta kapsami nedir?",
    a: "Tum gonderileriniz tasima sigortasi kapsaminda guvence altindadir. Kirilacak, degerli veya hassas esyalariniz icin ek sigorta secenekleri de mevcuttur. Olasi bir hasar durumunda tam tazminat garantisi veriyoruz.",
  },
  {
    q: "Kurumsal hizmetleriniz var mi?",
    a: "Evet, kurumsal firmalar icin ozel anlasmali kurye ve kargo hizmetleri sunuyoruz. Duzenli gonderimleriniz icin indirimli fiyatlar, oncelikli kurye atamasi ve aylik faturalama gibi avantajlardan yararlanabilirsiniz.",
  },
  {
    q: "Gonderimi nasil takip edebilirim?",
    a: "Gonderinizi WhatsApp uzerinden anlik olarak takip edebilirsiniz. Kuryemiz yola ciktiginda ve teslimat gerceklestiginde otomatik bildirim alirsiniz. Ayrica dilediginiz zaman musteri hizmetlerimizi arayarak gonderinizin durumunu ogrenebilirsiniz.",
  },
  {
    q: "Hafta sonu ve resmi tatillerde hizmet veriyor musunuz?",
    a: "Evet, 7 gun 24 saat kesintisiz hizmet veriyoruz. Hafta sonlari, resmi tatiller ve bayram gunlerinde de kurye ve kargo hizmetlerimiz aktiftir. Acil gonderileriniz icin her zaman yaninizdayiz.",
  },
];

const quickActions: QuickAction[] = [
  { href: SITE.telLink, icon: Phone, kind: "link", label: "Ara" },
  { href: SITE.whatsappLink, icon: WhatsAppActionIcon, kind: "link", label: "Mesaj" },
  { href: SITE.whatsappLink, icon: Package, kind: "link", label: "Kargo" },
  { icon: Share2, kind: "button", label: "Paylas" },
];

export function HomePageClient() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showSplash, setShowSplash] = useState(true);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleSplashFinish = useCallback(() => setShowSplash(false), []);

  const handleShare = useCallback(async () => {
    const shareData = {
      title: "Avcivip Kurye",
      text: "Istanbul ici hizli ve guvenilir kurye hizmeti.",
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
        return;
      }

      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareData.url);
        toast({
          title: "Baglanti kopyalandi",
          description: "Sayfa baglantisi panoya kopyalandi.",
        });
        return;
      }

      toast({
        title: "Paylasim kullanilamiyor",
        description: "Cihaziniz bu paylasim yontemini desteklemiyor.",
        variant: "destructive",
      });
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        return;
      }

      toast({
        title: "Paylasim basarisiz",
        description: "Lutfen baglantiyi manuel olarak paylasmayi deneyin.",
        variant: "destructive",
      });
    }
  }, []);

  if (showSplash) {
    return <SplashScreen onFinish={handleSplashFinish} />;
  }

  return (
    <div className="relative mx-auto min-h-screen w-full max-w-md overflow-x-hidden bg-background">
      <header className="sticky top-0 z-20 flex items-center justify-between border-b border-border/50 bg-background/95 px-5 py-2.5 backdrop-blur-sm">
        <Image
          alt="Avcivip Kurye"
          className="h-12 w-auto object-contain"
          height={48}
          priority
          src="/lovable-uploads/bd02356a-ac37-42ec-a100-abf8ceef8f33.png"
          width={144}
        />
        <Sheet onOpenChange={setMenuOpen} open={menuOpen}>
          <SheetTrigger asChild>
            <button
              aria-label="Menuyu ac"
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-secondary text-muted-foreground transition-colors hover:text-foreground"
              type="button"
            >
              <Menu className="h-4 w-4" />
            </button>
          </SheetTrigger>
          <SheetContent className="border-l border-border sm:max-w-xs" side="right">
            <SheetHeader>
              <SheetTitle>Hizli Menu</SheetTitle>
              <SheetDescription>Istediginiz bolume tek dokunusla gidin.</SheetDescription>
            </SheetHeader>
            <nav className="mt-8 space-y-3">
              {navSections.map(({ href, label }) => (
                <a
                  className="flex items-center justify-between rounded-2xl border border-border bg-card px-4 py-3 text-sm font-medium text-foreground transition-colors hover:border-primary/40"
                  href={href}
                  key={href}
                  onClick={() => setMenuOpen(false)}
                >
                  <span>{label}</span>
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                </a>
              ))}
            </nav>
            <div className="mt-6 rounded-2xl bg-primary p-4">
              <p className="text-sm font-bold text-primary-foreground">Hemen Ara</p>
              <LeadLink
                className="mt-2 inline-flex text-sm text-primary-foreground/80 hover:text-primary-foreground"
                eventLocation="menu_phone"
                eventName="click_phone"
                href={SITE.telLink}
              >
                {SITE.phoneDisplay}
              </LeadLink>
            </div>
          </SheetContent>
        </Sheet>
      </header>

      <section className="px-5 pb-5 pt-2">
        <div className="relative h-72 overflow-hidden rounded-2xl">
          <Image alt="Motorlu kurye hizmeti" className="h-full w-full object-cover" fill priority sizes="(max-width: 768px) 100vw, 420px" src={heroBg} />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/30 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-5">
            <div className="mb-2 flex items-center gap-2">
              <div className="h-2 w-2 animate-pulse rounded-full bg-primary" />
              <span className="text-xs font-semibold uppercase tracking-wider text-primary">Su anda acik</span>
            </div>
            <h1 className="text-2xl font-bold leading-tight text-background">
              Avcivip
              <br />
              Kurye
            </h1>
          </div>
        </div>
      </section>

      <div className="flex items-center gap-3 px-5 pb-4">
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <MapPin className="h-3.5 w-3.5 text-foreground" />
          <span>Istanbul</span>
        </div>
        <div className="h-1 w-1 rounded-full bg-border" />
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Clock className="h-3.5 w-3.5 text-foreground" />
          <span>24 saat acik</span>
        </div>
        <div className="h-1 w-1 rounded-full bg-border" />
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <CheckCircle className="h-3.5 w-3.5 text-foreground" />
          <span>Onayli</span>
        </div>
      </div>

      <section className="px-5 pb-8">
        <div className="grid grid-cols-4 gap-2.5">
          {quickActions.map((action) =>
            action.kind === "link" ? (
              <LeadLink
                className="flex flex-col items-center gap-2.5 rounded-2xl border border-border bg-background py-4 transition-all hover:border-primary/50 active:scale-95"
                eventLocation={`home_quick_${action.label.toLowerCase()}`}
                eventName={action.label === "Ara" ? "click_phone" : "click_whatsapp"}
                href={action.href}
                key={action.label}
                rel={action.href.startsWith("http") ? "noopener noreferrer" : undefined}
                target={action.href.startsWith("http") ? "_blank" : undefined}
              >
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                    action.label === "Mesaj" ? "bg-[#25D366]/10 text-[#25D366]" : "bg-card text-foreground"
                  }`}
                >
                  <action.icon className="h-5 w-5" strokeWidth={1.8} />
                </div>
                <span className="text-[11px] font-medium text-foreground">{action.label}</span>
              </LeadLink>
            ) : (
              <button
                className="flex flex-col items-center gap-2.5 rounded-2xl border border-border bg-background py-4 transition-all hover:border-primary/50 active:scale-95"
                key={action.label}
                onClick={handleShare}
                type="button"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-card text-foreground">
                  <action.icon className="h-5 w-5" strokeWidth={1.8} />
                </div>
                <span className="text-[11px] font-medium text-foreground">{action.label}</span>
              </button>
            ),
          )}
        </div>
      </section>

      <section className="bg-card px-5 py-8">
        <p className="mb-1 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">Rakamlarla</p>
        <h2 className="mb-4 text-lg font-bold text-foreground">Bizi Taniyin</h2>
        <div className="grid grid-cols-2 gap-3">
          {stats.map(({ value, label, icon: Icon, accent }) => (
            <div className={`flex flex-col items-start gap-3 rounded-2xl p-5 ${accent ? "bg-primary" : "bg-foreground"}`} key={label}>
              <Icon className={`h-5 w-5 ${accent ? "text-primary-foreground" : "text-primary"}`} strokeWidth={1.8} />
              <div>
                <p className={`text-3xl font-bold ${accent ? "text-primary-foreground" : "text-background"}`}>{value}</p>
                <p className={`mt-1 text-[10px] font-semibold uppercase tracking-wider ${accent ? "text-primary-foreground/70" : "text-background/50"}`}>
                  {label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="px-5 pb-8" id="services">
        <p className="mb-1 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">Hizmetler</p>
        <h2 className="mb-4 text-lg font-bold text-foreground">Neler Sunuyoruz?</h2>
        <div className="grid grid-cols-1 gap-3">
          {services.map(({ icon: Icon, title, desc }) => (
            <div className="rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/30" key={title}>
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-secondary">
                <Icon className="h-6 w-6 text-foreground" strokeWidth={1.8} />
              </div>
              <p className="mb-1.5 text-base font-bold text-foreground">{title}</p>
              <p className="text-sm leading-relaxed text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-5 pb-8">
        <LeadLink
          className="group relative block w-full overflow-hidden rounded-2xl bg-primary p-5 text-left"
          eventLocation="home_cta_banner"
          eventName="click_whatsapp"
          href={SITE.whatsappLink}
          rel="noopener noreferrer"
          target="_blank"
        >
          <div className="absolute right-0 top-0 h-32 w-32 translate-x-1/2 -translate-y-1/2 rounded-full bg-primary-foreground/10" />
          <div className="relative z-10 flex items-center justify-between">
            <div>
              <p className="mb-0.5 text-sm font-bold text-primary-foreground">Hemen Siparis Ver</p>
              <p className="text-xs text-primary-foreground/60">Hizli ve guvenilir teslimat</p>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-foreground/10 transition-colors group-hover:bg-primary-foreground/20">
              <ChevronRight className="h-5 w-5 text-primary-foreground" />
            </div>
          </div>
        </LeadLink>
      </section>

      <ProcessTimeline />

      <section className="scroll-mt-24 pb-8" id="reviews">
        <div className="mb-4 px-5">
          <p className="mb-1 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">Yorumlar</p>
          <h2 className="text-lg font-bold text-foreground">Musterilerimiz Ne Diyor?</h2>
        </div>
        <div className="scrollbar-hide flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 py-1">
          {reviews.map(({ name, title, text, rating }) => (
            <div
              className="flex min-w-[280px] max-w-[300px] flex-shrink-0 snap-start flex-col justify-between rounded-2xl border border-border bg-card p-5"
              key={name}
            >
              <div>
                <div className="mb-3 flex gap-0.5">
                  {Array.from({ length: rating }).map((_, index) => (
                    <Star className="h-4 w-4 fill-primary text-primary" key={index} />
                  ))}
                </div>
                <p className="mb-4 text-sm leading-relaxed text-muted-foreground">"{text}"</p>
              </div>
              <div className="mt-auto flex items-center gap-3">
                <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-primary">
                  <span className="text-sm font-bold text-primary-foreground">{name[0]}</span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">{name}</p>
                  <p className="text-[11px] text-muted-foreground">{title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="scroll-mt-24 px-5 pb-8" id="faq">
        <p className="mb-1 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">SSS</p>
        <h2 className="mb-4 text-lg font-bold text-foreground">Sik Sorulan Sorular</h2>
        <div className="space-y-2">
          {faqs.map(({ q, a }, index) => {
            const isOpen = openFaq === index;
            const panelId = `faq-panel-${index}`;

            return (
              <button
                aria-controls={panelId}
                aria-expanded={isOpen}
                className="w-full overflow-hidden rounded-2xl border border-border bg-card text-left transition-colors hover:border-primary/30"
                key={q}
                onClick={() => setOpenFaq(isOpen ? null : index)}
                type="button"
              >
                <div className="flex items-center justify-between p-4">
                  <p className="pr-4 text-sm font-medium text-foreground">{q}</p>
                  <ChevronRight className={`h-4 w-4 flex-shrink-0 text-muted-foreground transition-transform ${isOpen ? "rotate-90" : ""}`} />
                </div>
                {isOpen && (
                  <div className="px-4 pb-4" id={panelId}>
                    <p className="text-xs leading-relaxed text-muted-foreground">{a}</p>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </section>

      <section className="scroll-mt-24 px-5 pb-8" id="contact">
        <div className="rounded-2xl bg-primary p-8 text-center">
          <h2 className="mb-2 text-2xl font-bold text-primary-foreground">Hemen Kurye Cagirin!</h2>
          <p className="mb-6 text-sm text-primary-foreground/60">Istanbul'un neresinde olursaniz olun, kuryemiz kapiniza gelsin.</p>
          <div className="space-y-3">
            <LeadLink
              className="flex w-full items-center justify-center gap-2.5 rounded-full bg-foreground py-4 text-sm font-bold text-background transition-opacity hover:opacity-90"
              eventLocation="home_contact_phone"
              eventName="click_phone"
              href={SITE.telLink}
            >
              <Phone className="h-5 w-5" />
              {SITE.phoneDisplay}
            </LeadLink>
            <LeadLink
              className="flex w-full items-center justify-center gap-2.5 rounded-full border border-border bg-background py-4 text-sm font-bold text-foreground transition-colors hover:border-foreground/30"
              eventLocation="home_contact_whatsapp"
              eventName="click_whatsapp"
              href={SITE.whatsappLink}
              rel="noopener noreferrer"
              target="_blank"
            >
              <WhatsAppIcon className="h-5 w-5" />
              WhatsApp'tan Yaz
            </LeadLink>
          </div>
        </div>
      </section>

      <footer className="px-5 pb-24 pt-2">
        <div className="text-center">
          <Image alt="Avcivip Kurye" className="mx-auto mb-3 h-10 w-auto object-contain opacity-60" src={avcivipLogo} />
          <p className="text-[11px] text-muted-foreground">© 2025 Avcivip Kurye. Tum haklari saklidir.</p>
          <p className="mt-1 text-[10px] text-muted-foreground/50">Istanbul, Turkiye</p>
        </div>
      </footer>

      <LeadLink
        aria-label="WhatsApp ile iletisime gec"
        className="fixed bottom-6 right-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#25D366] text-white shadow-xl transition-all hover:scale-105 hover:shadow-2xl"
        eventLocation="home_floating_whatsapp"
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
