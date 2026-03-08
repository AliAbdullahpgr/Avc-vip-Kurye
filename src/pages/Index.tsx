import { useState, useCallback } from "react";
import { Phone, Package, Share2, Menu, CheckCircle, MapPin, Clock, Star, ChevronRight } from "lucide-react";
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


const stats = [
{ value: "98%", label: "Zamanında", icon: Clock },
{ value: "24/7", label: "Hizmet", icon: Star },
{ value: "5K+", label: "Teslimat", icon: Package }];


const Index = () => {
  const [showSplash, setShowSplash] = useState(true);
  const handleSplashFinish = useCallback(() => setShowSplash(false), []);

  if (showSplash) {
    return <SplashScreen onFinish={handleSplashFinish} />;
  }

  return (
    <div className="min-h-screen bg-background w-full max-w-md mx-auto relative overflow-hidden">
      {/* Top Bar */}
      <header className="relative z-20 flex items-center justify-between px-5 pt-5 pb-3">
        <span className="text-foreground font-bold text-lg tracking-tight">
          Avcıvip Kurye
        </span>
        <button className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors">
          <Menu className="w-5 h-5" />
        </button>
      </header>

      {/* Hero Card */}
      <div className="px-5 pb-4">
        <div className="relative h-52 rounded-2xl overflow-hidden">
          <img
            src={heroBg}
            alt="Motorlu kurye hizmeti"
            className="w-full h-full object-cover" />
          
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/30 to-transparent" />

          <div className="absolute bottom-0 left-0 right-0 p-5">
            <div className="flex items-end justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                  <span className="text-primary text-xs font-semibold uppercase tracking-wider">Şu anda açık</span>
                </div>
                <h1 className="text-2xl font-bold text-background leading-tight">
                  Avcıvip<br />Kurye
                </h1>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Info */}
      <div className="px-5 pb-5 flex items-center gap-3">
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

      {/* Action Buttons */}
      <div className="px-5 pb-6">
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
      </div>

      {/* Stats Row */}
      <div className="px-5 pb-6">
        <div className="grid grid-cols-3 gap-2.5">
          {stats.map(({ value, label, icon: Icon }) =>
          <div key={label} className="bg-card rounded-2xl p-4 text-center">
              <Icon className="w-5 h-5 text-foreground mx-auto mb-2" strokeWidth={1.5} />
              <p className="text-xl font-bold text-foreground">
                {value}
              </p>
              <p className="text-[11px] text-muted-foreground mt-0.5">{label}</p>
            </div>
          )}
        </div>
      </div>

      {/* CTA Banner — lime highlight like reference */}
      <div className="px-5 pb-6">
        <button className="w-full relative overflow-hidden rounded-2xl bg-primary p-5 text-left group">
          <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-primary-foreground/10 -translate-y-1/2 translate-x-1/2" />
          <div className="relative z-10 flex items-center justify-between">
            <div>
              <p className="text-primary-foreground text-sm font-bold mb-0.5">
                Hemen Sipariş Ver
              </p>
              <p className="text-primary-foreground/60 text-xs">Hızlı ve güvenilir teslimat</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-primary-foreground/10 flex items-center justify-center group-hover:bg-primary-foreground/20 transition-colors">
              <ChevronRight className="w-5 h-5 text-primary-foreground" />
            </div>
          </div>
        </button>
      </div>

      {/* WhatsApp FAB */}
      <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="fixed bottom-6 right-6 w-14 h-14 rounded-2xl bg-[#25D366] text-white shadow-xl hover:shadow-2xl hover:scale-105 transition-all flex items-center justify-center">
        <WhatsAppIcon className="w-7 h-7" />
      </a>
    </div>);

};

export default Index;