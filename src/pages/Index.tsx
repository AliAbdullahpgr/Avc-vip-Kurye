import { Phone, MessageCircle, BookOpen, Share2, Menu, CheckCircle, MessageSquare } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import logoBadge from "@/assets/logo-badge.png";

const actions = [
  { icon: Phone, label: "Sesli" },
  { icon: MessageCircle, label: "Mesaj" },
  { icon: BookOpen, label: "Katalog" },
  { icon: Share2, label: "Paylaş" },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background max-w-md mx-auto relative">
      {/* Top Bar */}
      <header className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-5 py-4">
        <span className="text-primary-foreground font-semibold text-lg tracking-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
          Carte
        </span>
        <button className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
          <Menu className="w-5 h-5" />
        </button>
      </header>

      {/* Hero Section */}
      <div className="relative h-72 overflow-hidden">
        <img
          src={heroBg}
          alt="Berber salonu iç mekan"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-foreground/40" />

        {/* Badge */}
        <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 z-10">
          <div className="w-24 h-24 rounded-full bg-background border-4 border-background shadow-lg flex items-center justify-center overflow-hidden">
            <img src={logoBadge} alt="Logo" className="w-14 h-14 object-contain" />
          </div>
        </div>
      </div>

      {/* Business Info */}
      <div className="pt-16 pb-6 px-6 text-center">
        <div className="flex items-center justify-center gap-1.5 mb-1">
          <h1 className="text-xl font-semibold text-foreground tracking-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
            Elite Barber Studio
          </h1>
          <CheckCircle className="w-4 h-4 text-accent fill-accent stroke-accent-foreground" />
        </div>
        <p className="text-sm text-muted-foreground">Profesyonel erkek kuaförü</p>
      </div>

      {/* Action Buttons */}
      <div className="px-6 pb-6">
        <div className="grid grid-cols-4 gap-3">
          {actions.map(({ icon: Icon, label }) => (
            <button
              key={label}
              className="flex flex-col items-center gap-2 py-4 rounded-xl border border-border bg-card hover:bg-secondary transition-colors"
            >
              <Icon className="w-5 h-5 text-foreground" strokeWidth={1.5} />
              <span className="text-xs font-medium text-muted-foreground">{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Status Bar */}
      <div className="mx-6 mb-6 px-4 py-3 rounded-xl bg-secondary flex items-center justify-center gap-2">
        <span className="w-2 h-2 rounded-full bg-accent" />
        <span className="text-sm font-medium text-foreground">Şu anda açık</span>
        <span className="text-sm text-muted-foreground">· 24 saat açık</span>
      </div>

      {/* WhatsApp FAB */}
      <button className="fixed bottom-6 right-6 max-w-md w-14 h-14 rounded-full bg-accent text-accent-foreground shadow-lg hover:shadow-xl transition-shadow flex items-center justify-center">
        <MessageSquare className="w-6 h-6" />
      </button>
    </div>
  );
};

export default Index;
