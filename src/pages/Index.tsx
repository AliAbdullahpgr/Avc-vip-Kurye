import { useState, useCallback } from "react";
import { Phone, MessageCircle, Package, Share2, Menu, CheckCircle, MessageSquare } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import logoBadge from "@/assets/logo-badge.png";
import SplashScreen from "@/components/SplashScreen";

const actions = [
  { icon: Phone, label: "Ara" },
  { icon: MessageCircle, label: "Mesaj" },
  { icon: Package, label: "Kargo" },
  { icon: Share2, label: "Paylaş" },
];

const Index = () => {
  const [showSplash, setShowSplash] = useState(true);
  const handleSplashFinish = useCallback(() => setShowSplash(false), []);

  if (showSplash) {
    return <SplashScreen onFinish={handleSplashFinish} />;
  }

  return (
    <div className="min-h-screen bg-background w-full max-w-md mx-auto relative sm:max-w-md">
      {/* Top Bar */}
      <header className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-5 py-4">
        <span className="text-primary font-bold text-lg tracking-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
          MotoKurye
        </span>
        <button className="text-foreground/70 hover:text-foreground transition-colors">
          <Menu className="w-5 h-5" />
        </button>
      </header>

      {/* Hero Section */}
      <div className="relative h-72 overflow-hidden">
        <img
          src={heroBg}
          alt="Motorlu kurye hizmeti"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/40 to-background" />

        {/* Badge */}
        <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 z-30">
          <div className="w-24 h-24 rounded-full bg-background border-4 border-accent shadow-lg flex items-center justify-center overflow-hidden">
            <img src={logoBadge} alt="Logo" className="w-16 h-16 object-contain" />
          </div>
        </div>
      </div>

      {/* Business Info */}
      <div className="pt-16 pb-6 px-6 text-center">
        <div className="flex items-center justify-center gap-1.5 mb-1">
          <h1 className="text-xl font-bold text-foreground tracking-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            MotoKurye Express
          </h1>
          <CheckCircle className="w-4.5 h-4.5 text-accent" />
        </div>
        <p className="text-sm text-muted-foreground">Hızlı & güvenilir kurye hizmeti</p>
      </div>

      {/* Action Buttons */}
      <div className="px-6 pb-5">
        <div className="grid grid-cols-4 gap-3">
          {actions.map(({ icon: Icon, label }) => (
            <button
              key={label}
              className="flex flex-col items-center gap-2 py-4 rounded-xl border border-border bg-card hover:border-accent/40 hover:bg-accent/5 transition-all"
            >
              <Icon className="w-6 h-6 text-accent" strokeWidth={1.8} />
              <span className="text-xs font-medium text-foreground">{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Status Bar */}
      <div className="mx-6 mb-6 px-4 py-3.5 rounded-xl bg-accent text-accent-foreground flex items-center justify-center gap-2">
        <span className="w-2 h-2 rounded-full bg-accent-foreground animate-pulse" />
        <span className="text-sm font-semibold">Şu anda açık</span>
        <span className="text-sm text-accent-foreground/70">· 24 saat açık</span>
      </div>

      {/* WhatsApp FAB */}
      <button className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-accent text-accent-foreground shadow-xl hover:shadow-2xl hover:scale-105 transition-all flex items-center justify-center">
        <MessageSquare className="w-6 h-6" />
      </button>
    </div>
  );
};

export default Index;
