import { useState, useCallback } from "react";
import ProcessTimeline from "@/components/ProcessTimeline";
import { Phone, Package, Share2, Menu, CheckCircle, MapPin, Clock, Star, ChevronRight, Shield, Zap, Truck, MessageCircle, ArrowRight, Users, TrendingUp } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import heroBg from "@/assets/hero-bg.jpg";
import logoBadge from "@/assets/logo-badge.png";
import avcivipLogo from "@/assets/avcivip-logo.png";
import SplashScreen from "@/components/SplashScreen";

const PHONE = "+905309223424";
const WA_LINK = `https://wa.me/${PHONE}`;
const TEL_LINK = `tel:${PHONE}`;

const actions = [
{ icon: Phone, label: "Ara", href: TEL_LINK },
{ icon: () => <WhatsAppIcon className="w-5 h-5" />, label: "Mesaj", href: WA_LINK },
{ icon: Package, label: "Kargo", href: WA_LINK },
{ icon: Share2, label: "Paylaş" }];


const highlights = [
  "İstanbul'un 39 ilçesinde aktif hizmet",
  "148+ profesyonel kurye ağı",
  "7/24 kesintisiz operasyon",
  "Sigortalı teslimat garantisi",
  "Kurumsal ve bireysel çözümler",
];

const stats = [
  { value: "39", label: "İLÇE KAPSAMA", icon: MapPin, accent: true },
  { value: "148+", label: "AKTİF KURYE", icon: Users, accent: false },
  { value: "24/7", label: "KESİNTİSİZ", icon: Clock, accent: false },
  { value: "7+", label: "YIL TECRÜBE", icon: TrendingUp, accent: true },
];


const services = [
{ icon: Truck, title: "Moto Kurye", desc: "İstanbul içi hızlı teslimat" },
{ icon: Package, title: "Kargo Gönderim", desc: "Şehirler arası güvenli kargo" },
{ icon: Zap, title: "Acil Kurye", desc: "1 saat içinde teslim garantisi" },
{ icon: Shield, title: "Sigortalı Taşıma", desc: "Değerli eşyalarınız güvende" }];


const reviews = [
{ name: "Ahmet Y.", title: "E-ticaret Sahibi", text: "Yıllardır Avcıvip Kurye ile çalışıyoruz. Zamanında, güvenilir ve profesyonel. Kesinlikle tavsiye ederim.", rating: 5 },
{ name: "Elif K.", title: "Eczane Müdürü", text: "Eczanemizden hastalarımıza ilaç göndermemiz gerekiyor. Avcıvip sayesinde ilaçlarımız her zaman zamanında ve güvenle ulaşıyor.", rating: 5 },
{ name: "Murat D.", title: "Restoran İşletmecisi", text: "7/24 ulaşılabilir olmaları büyük avantaj. Gece geç saatte acil bir kargom vardı, hemen ilgilendiler ve sabaha kalmadan teslim ettiler.", rating: 5 },
{ name: "Fatma S.", title: "Avukat", text: "Önemli evraklarımı güvenle ve hızlıca teslim ediyorlar. Kurumsal hizmet anlayışları gerçekten üst düzey. Çok memnunum.", rating: 5 }];


const faqs = [
{ q: "Hangi bölgelere teslimat yapıyorsunuz?", a: "İstanbul'un Avrupa ve Anadolu yakasındaki tüm ilçelerine moto kurye hizmeti sunuyoruz. Bunun yanı sıra Türkiye genelinde şehirler arası kargo gönderim hizmeti de mevcuttur. Detaylı bölge bilgisi için WhatsApp üzerinden bize ulaşabilirsiniz." },
{ q: "Teslimat süresi ne kadar?", a: "İstanbul içi standart teslimatlar ortalama 1-3 saat arasında gerçekleştirilir. Acil kurye hizmetimizde ise 1 saat içinde teslim garantisi sunuyoruz. Şehirler arası kargo gönderimleri ise genellikle 1-3 iş günü içinde tamamlanır." },
{ q: "Ödeme nasıl yapılır?", a: "Nakit, havale/EFT, kapıda ödeme ve online ödeme seçenekleri mevcuttur. Kurumsal müşterilerimiz için aylık fatura kesimi ve cari hesap imkanı da sunuyoruz. Ödeme detayları için bizimle iletişime geçebilirsiniz." },
{ q: "Sigorta kapsamı nedir?", a: "Tüm gönderileriniz taşıma sigortası kapsamında güvence altındadır. Kırılacak, değerli veya hassas eşyalarınız için ek sigorta seçenekleri de mevcuttur. Olası bir hasar durumunda tam tazminat garantisi veriyoruz." },
{ q: "Kurumsal hizmetleriniz var mı?", a: "Evet, kurumsal firmalar için özel anlaşmalı kurye ve kargo hizmetleri sunuyoruz. Düzenli gönderimleriniz için indirimli fiyatlar, öncelikli kurye ataması ve aylık faturalama gibi avantajlardan yararlanabilirsiniz." },
{ q: "Gönderimi nasıl takip edebilirim?", a: "Gönderinizi WhatsApp üzerinden anlık olarak takip edebilirsiniz. Kuryemiz yola çıktığında ve teslimat gerçekleştiğinde otomatik bildirim alırsınız. Ayrıca dilediğiniz zaman müşteri hizmetlerimizi arayarak gönderinizin durumunu öğrenebilirsiniz." },
{ q: "Hafta sonu ve resmi tatillerde hizmet veriyor musunuz?", a: "Evet, 7 gün 24 saat kesintisiz hizmet veriyoruz. Hafta sonları, resmi tatiller ve bayram günlerinde de kurye ve kargo hizmetlerimiz aktiftir. Acil gönderileriniz için her zaman yanınızdayız." }];


const Index = () => {
  const [showSplash, setShowSplash] = useState(true);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const handleSplashFinish = useCallback(() => setShowSplash(false), []);

  if (showSplash) {
    return <SplashScreen onFinish={handleSplashFinish} />;
  }

  return (
    <div className="min-h-screen bg-background w-full max-w-md mx-auto relative overflow-x-hidden">
      {/* Top Bar */}
      <header className="sticky top-0 z-20 flex items-center justify-between px-5 py-2.5 bg-background/95 backdrop-blur-sm border-b border-border/50">
        <img alt="Avcıvip Kurye" className="h-9 object-contain" src="/lovable-uploads/bd02356a-ac37-42ec-a100-abf8ceef8f33.png" />
        <button className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors">
          <Menu className="w-4 h-4" />
        </button>
      </header>

      {/* 1. Hero Card */}
      <section className="px-5 pt-4 pb-5">
        <div className="relative h-52 rounded-2xl overflow-hidden">
          <img src={heroBg} alt="Motorlu kurye hizmeti" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/30 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-5">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-primary text-xs font-semibold uppercase tracking-wider">Şu anda açık</span>
            </div>
            <h1 className="text-2xl font-bold text-background leading-tight">
              Avcıvip<br />Kurye
            </h1>
          </div>
        </div>
      </section>

      {/* 2. Quick Info */}
      <div className="px-5 pb-4 flex items-center gap-3">
        <div className="flex items-center gap-1.5 text-muted-foreground text-xs">
          <MapPin className="w-3.5 h-3.5 text-foreground" />
          <span>İstanbul</span>
        </div>
        <div className="w-1 h-1 rounded-full bg-border" />
        <div className="flex items-center gap-1.5 text-muted-foreground text-xs">
          <Clock className="w-3.5 h-3.5 text-foreground" />
          <span>24 saat açık</span>
        </div>
        <div className="w-1 h-1 rounded-full bg-border" />
        <div className="flex items-center gap-1 text-muted-foreground text-xs">
          <CheckCircle className="w-3.5 h-3.5 text-foreground" />
          <span>Onaylı</span>
        </div>
      </div>

      {/* 3. Action Buttons */}
      <section className="px-5 pb-8">
        <div className="grid grid-cols-4 gap-2.5">
          {actions.map(({ icon: Icon, label, href }) => {
            const Wrapper = href ? 'a' : 'button';
            const wrapperProps = href ? { href, target: '_blank', rel: 'noopener noreferrer' } : {};
            return (
              <Wrapper
                key={label}
                {...wrapperProps as any}
                className="flex flex-col items-center gap-2.5 py-4 rounded-2xl border border-border bg-background hover:border-primary/50 transition-all active:scale-95">
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${label === 'Mesaj' ? 'bg-[#25D366]/10 text-[#25D366]' : 'bg-card text-foreground'}`}>
                  <Icon className="w-5 h-5" strokeWidth={1.8} />
                </div>
                <span className="text-[11px] font-medium text-foreground">{label}</span>
              </Wrapper>
            );
          })}
        </div>
      </section>

      {/* 4. Stats Grid — immediate social proof */}
      <section className="px-5 pb-8">
        <p className="text-[11px] font-semibold text-muted-foreground uppercase tracking-widest mb-1">Rakamlarla</p>
        <h2 className="text-lg font-bold text-foreground mb-4">Bizi Tanıyın</h2>
        <div className="grid grid-cols-2 gap-3">
          {stats.map(({ value, label, icon: Icon, accent }) => (
            <div
              key={label}
              className={`rounded-2xl p-5 flex flex-col items-start gap-3 ${
                accent ? 'bg-primary' : 'bg-foreground'
              }`}
            >
              <Icon className={`w-5 h-5 ${accent ? 'text-primary-foreground' : 'text-primary'}`} strokeWidth={1.8} />
              <div>
                <p className={`text-3xl font-bold ${accent ? 'text-primary-foreground' : 'text-background'}`}>{value}</p>
                <p className={`text-[10px] font-semibold uppercase tracking-wider mt-1 ${accent ? 'text-primary-foreground/70' : 'text-background/50'}`}>{label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. About Section */}
      <section className="px-5 pb-8">
        <p className="text-[11px] font-semibold text-muted-foreground uppercase tracking-widest mb-1">Hakkımızda</p>
        <h2 className="text-lg font-bold text-foreground mb-2">
          İstanbul Kurye'de Güvenilir İsim: <span className="text-primary">Avcıvip Kurye</span>
        </h2>
        <p className="text-sm text-muted-foreground leading-relaxed mb-5">
          Yıllardır İstanbul'un kurye sektöründe hizmet veren Avcıvip Kurye, profesyonel ekibiyle motor kurye, arabalı kurye, eczane kurye ve daha birçok özel hizmet sunmaktadır.
        </p>
        <div className="space-y-3">
          {highlights.map((item) => (
            <div key={item} className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-3.5 h-3.5 text-primary-foreground" strokeWidth={2.5} />
              </div>
              <span className="text-sm text-foreground">{item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Services — inverted band */}
      <section className="bg-card py-8 -mx-0">
        <div className="px-5">
          <p className="text-[11px] font-semibold text-muted-foreground uppercase tracking-widest mb-1">Hizmetler</p>
          <h2 className="text-lg font-bold text-foreground mb-4">Neler Sunuyoruz?</h2>
          <div className="grid grid-cols-1 gap-3">
            {services.map(({ icon: Icon, title, desc }) =>
            <div key={title} className="bg-background rounded-2xl p-5 border border-border hover:border-primary/30 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center mb-3">
                  <Icon className="w-6 h-6 text-foreground" strokeWidth={1.8} />
                </div>
                <p className="text-base font-bold text-foreground mb-1.5">{title}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 7. CTA Banner */}
      <section className="px-5 pb-8">
        <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="block w-full relative overflow-hidden rounded-2xl bg-primary p-5 text-left group">
          <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-primary-foreground/10 -translate-y-1/2 translate-x-1/2" />
          <div className="relative z-10 flex items-center justify-between">
            <div>
              <p className="text-primary-foreground text-sm font-bold mb-0.5">Hemen Sipariş Ver</p>
              <p className="text-primary-foreground/60 text-xs">Hızlı ve güvenilir teslimat</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-primary-foreground/10 flex items-center justify-center group-hover:bg-primary-foreground/20 transition-colors">
              <ChevronRight className="w-5 h-5 text-primary-foreground" />
            </div>
          </div>
        </a>
      </section>

      {/* 8. How It Works */}
      <ProcessTimeline />

      {/* 9. Reviews */}
      <section className="pb-8">
        <div className="px-5 mb-4">
          <p className="text-[11px] font-semibold text-muted-foreground uppercase tracking-widest mb-1">Yorumlar</p>
          <h2 className="text-lg font-bold text-foreground">Müşterilerimiz Ne Diyor?</h2>
        </div>
        <div className="flex gap-3 overflow-x-auto px-5 py-1 snap-x snap-mandatory scrollbar-hide" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
          {reviews.map(({ name, title, text, rating }) =>
          <div key={name} className="bg-card rounded-2xl p-5 border border-border min-w-[280px] max-w-[300px] flex-shrink-0 snap-start flex flex-col justify-between">
              <div>
                <div className="flex gap-0.5 mb-3">
                  {Array.from({ length: rating }).map((_, i) =>
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                  )}
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">"{text}"</p>
              </div>
              <div className="flex items-center gap-3 mt-auto">
                <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                  <span className="text-sm font-bold text-primary-foreground">{name[0]}</span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">{name}</p>
                  <p className="text-[11px] text-muted-foreground">{title}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 10. FAQ */}
      <section className="px-5 pb-8">
        <p className="text-[11px] font-semibold text-muted-foreground uppercase tracking-widest mb-1">SSS</p>
        <h2 className="text-lg font-bold text-foreground mb-4">Sık Sorulan Sorular</h2>
        <div className="space-y-2">
          {faqs.map(({ q, a }, i) =>
          <button
            key={i}
            onClick={() => setOpenFaq(openFaq === i ? null : i)}
            className="w-full text-left bg-card rounded-2xl border border-border overflow-hidden transition-colors hover:border-primary/30">
              <div className="flex items-center justify-between p-4">
                <p className="text-sm font-medium text-foreground pr-4">{q}</p>
                <ChevronRight className={`w-4 h-4 text-muted-foreground flex-shrink-0 transition-transform ${openFaq === i ? 'rotate-90' : ''}`} />
              </div>
              {openFaq === i &&
            <div className="px-4 pb-4">
                  <p className="text-xs text-muted-foreground leading-relaxed">{a}</p>
                </div>
            }
            </button>
          )}
        </div>
      </section>

      {/* 11. Contact CTA */}
      <section className="px-5 pb-8">
        <div className="bg-primary rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-bold text-primary-foreground mb-2">Hemen Kurye Çağırın!</h2>
          <p className="text-sm text-primary-foreground/60 mb-6">
            İstanbul'un neresinde olursanız olun, kuryemiz kapınıza gelsin.
          </p>
          <div className="space-y-3">
            <a href={TEL_LINK} className="flex items-center justify-center gap-2.5 w-full py-4 rounded-full bg-foreground text-background text-sm font-bold hover:opacity-90 transition-opacity">
              <Phone className="w-5 h-5" />
              0530 922 34 24
            </a>
            <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2.5 w-full py-4 rounded-full bg-background text-foreground text-sm font-bold border border-border hover:border-foreground/30 transition-colors">
              <WhatsAppIcon className="w-5 h-5" />
              WhatsApp'tan Yaz
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-5 pb-24 pt-2">
        <div className="text-center">
          <img src={avcivipLogo} alt="Avcıvip Kurye" className="h-10 object-contain mx-auto mb-3 opacity-60" />
          <p className="text-[11px] text-muted-foreground">© 2025 Avcıvip Kurye. Tüm hakları saklıdır.</p>
          <p className="text-[10px] text-muted-foreground/50 mt-1">İstanbul, Türkiye</p>
        </div>
      </footer>

      {/* WhatsApp FAB */}
      <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="fixed bottom-6 right-6 w-14 h-14 rounded-2xl bg-[#25D366] text-white shadow-xl hover:shadow-2xl hover:scale-105 transition-all flex items-center justify-center">
        <WhatsAppIcon className="w-7 h-7" />
      </a>
    </div>);

};

export default Index;