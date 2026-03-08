import { useState, useCallback } from "react";
import { Phone, MessageCircle, Package, Share2, Menu, CheckCircle, MessageSquare, MapPin, Clock, Star, ChevronRight } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import logoBadge from "@/assets/logo-badge.png";
import SplashScreen from "@/components/SplashScreen";

const actions = [
  { icon: Phone, label: "Ara" },
  { icon: MessageCircle, label: "Mesaj" },
  { icon: Package, label: "Kargo" },
  { icon: Share2, label: "Paylaş" },
];

const stats = [
  { value: "98%", label: "Zamanında", icon: Clock },
  { value: "24/7", label: "Hizmet", icon: Star },
  { value: "5K+", label: "Teslimat", icon: Package },
];

const Index = () => {
  const [showSplash, setShowSplash] = useState(true);
  const handleSplashFinish = useCallback(() => setShowSplash(false), []);

  if (showSplash) {
    return <SplashScreen onFinish={handleSplashFinish} />;
  }

  return (
    <div className="min-h-screen bg-background w-full max-w-md mx-auto relative overflow-hidden">
      {/* Decorative shape */}
      <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-primary/5" />

      {/* Top Bar */}
      <header className="relative z-20 flex items-center justify-between px-5 pt-5 pb-3">
        <span className="text-primary font-bold text-lg tracking-tight">
          MotoKurye
        </span>
        <button className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center text-foreground/70 hover:text-foreground transition-colors">
          <Menu className="w-5 h-5" />
        </button>
      </header>

      {/* Hero Card */}
      <div className="px-5 pb-4">
        <div className="relative h-52 rounded-2xl overflow-hidden">
          <img
            src={heroBg}
            alt="Motorlu kurye hizmeti"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />

          <div className="absolute bottom-0 left-0 right-0 p-5">
            <div className="flex items-end justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                  <span className="text-primary text-xs font-semibold uppercase tracking-wider">Şu anda açık</span>
                </div>
                <h1 className="text-2xl font-bold text-foreground leading-tight">
                  MotoKurye<br />Express
                </h1>
              </div>
              <div className="w-16 h-16 rounded-2xl bg-card border-2 border-primary shadow-lg flex items-center justify-center overflow-hidden -mb-1">
                <img src={logoBadge} alt="Logo" className="w-11 h-11 object-contain" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Info */}
      <div className="px-5 pb-5 flex items-center gap-3">
        <div className="flex items-center gap-1.5 text-muted-foreground text-xs">
          <MapPin className="w-3.5 h-3.5 text-primary" />
          <span>İstanbul</span>
        </div>
        <div className="w-1 h-1 rounded-full bg-muted-foreground/40" />
        <div className="flex items-center gap-1.5 text-muted-foreground text-xs">
          <Clock className="w-3.5 h-3.5 text-primary" />
          <span>24 saat açık</span>
        </div>
        <div className="w-1 h-1 rounded-full bg-muted-foreground/40" />
        <div className="flex items-center gap-1 text-muted-foreground text-xs">
          <CheckCircle className="w-3.5 h-3.5 text-primary" />
          <span>Onaylı</span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="px-5 pb-6">
        <div className="grid grid-cols-4 gap-2.5">
          {actions.map(({ icon: Icon, label }) => (
            <button
              key={label}
              className="flex flex-col items-center gap-2.5 py-4 rounded-2xl bg-secondary hover:bg-secondary/80 transition-all active:scale-95"
            >
              <div className="w-11 h-11 rounded-xl bg-primary/15 text-primary flex items-center justify-center">
                <Icon className="w-5 h-5" strokeWidth={1.8} />
              </div>
              <span className="text-[11px] font-semibold text-foreground/80">{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Stats Row */}
      <div className="px-5 pb-6">
        <div className="grid grid-cols-3 gap-2.5">
          {stats.map(({ value, label, icon: Icon }) => (
            <div key={label} className="bg-secondary rounded-2xl p-4 text-center">
              <Icon className="w-5 h-5 text-primary mx-auto mb-2" strokeWidth={1.5} />
              <p className="text-xl font-bold text-foreground">
                {value}
              </p>
              <p className="text-[11px] text-muted-foreground mt-0.5">{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Banner */}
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
            <div className="w-10 h-10 rounded-xl bg-primary-foreground/15 flex items-center justify-center group-hover:bg-primary-foreground/25 transition-colors">
              <ChevronRight className="w-5 h-5 text-primary-foreground" />
            </div>
          </div>
        </button>
      </div>

      {/* WhatsApp FAB */}
      <button className="fixed bottom-6 right-6 w-14 h-14 rounded-2xl bg-primary text-primary-foreground shadow-[0_8px_30px_-4px_hsl(75,90%,53%,0.3)] hover:shadow-[0_8px_40px_-4px_hsl(75,90%,53%,0.4)] hover:scale-105 transition-all flex items-center justify-center">
        <MessageSquare className="w-6 h-6" />
      </button>
    </div>
  );
};

export default Index;
