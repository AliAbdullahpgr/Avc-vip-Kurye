import { useState, useEffect, useCallback } from "react";
import { Bike, Package, MapPin, Clock } from "lucide-react";
import logoBadge from "@/assets/logo-badge.png";

const slides = [
  {
    bg: "bg-gradient-to-br from-[hsl(220,60%,25%)] to-[hsl(220,50%,12%)]",
    accent: "bg-accent",
    accentShape: "bg-accent/30",
    icon: Bike,
    tag: "Kurye Hizmeti",
    title: "Hızlı Teslimat\nGüvenilir Kurye.",
    subtitle: "Motorlu kurye ile dakikalar içinde.",
  },
  {
    bg: "bg-gradient-to-br from-accent to-[hsl(155,60%,30%)]",
    accent: "bg-white",
    accentShape: "bg-white/20",
    icon: Package,
    tag: "Kargo",
    title: "Kolay Sipariş\nHızlı Teslimat.",
    subtitle: "Paketiniz güvende, her zaman.",
  },
  {
    bg: "bg-gradient-to-br from-[hsl(200,80%,45%)] to-[hsl(210,70%,35%)]",
    accent: "bg-[hsl(35,90%,55%)]",
    accentShape: "bg-white/15",
    icon: MapPin,
    tag: "Canlı Takip",
    title: "98%\nZamanında Teslimat",
    subtitle: "Gerçek zamanlı konum takibi.",
    isStats: true,
  },
  {
    bg: "bg-gradient-to-br from-[hsl(30,85%,55%)] to-[hsl(25,80%,45%)]",
    accent: "bg-white",
    accentShape: "bg-white/20",
    icon: Clock,
    tag: "7/24 Açık",
    title: "Her An\nHer Yere.",
    subtitle: "Gece gündüz kesintisiz hizmet.",
  },
];

const SplashScreen = ({ onFinish }: { onFinish: () => void }) => {
  const [current, setCurrent] = useState(0);
  const [fadeIn, setFadeIn] = useState(true);

  useEffect(() => {
    const totalSlides = slides.length;
    let slideIndex = 0;

    const advance = () => {
      setFadeIn(false);
      setTimeout(() => {
        slideIndex++;
        if (slideIndex >= totalSlides) {
          onFinish();
          return;
        }
        setCurrent(slideIndex);
        setFadeIn(true);
      }, 300);
    };

    const interval = setInterval(advance, 1200);
    return () => clearInterval(interval);
  }, [onFinish]);

  const slide = slides[current];
  const Icon = slide.icon;

  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center transition-colors duration-500 ${slide.bg}`}>
      {/* Decorative circle */}
      <div className={`absolute top-[-60px] left-[-60px] w-56 h-56 rounded-full ${slide.accentShape} blur-xl`} />
      <div className={`absolute bottom-[-40px] right-[-40px] w-40 h-40 rounded-full ${slide.accentShape} blur-xl`} />

      <div
        className={`flex flex-col items-center text-center px-8 transition-all duration-300 ${
          fadeIn ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-4 scale-95"
        }`}
      >
        {/* Tag */}
        <span className={`inline-block px-4 py-1.5 rounded-full text-xs font-semibold mb-6 ${slide.accent} ${
          slide.bg.includes("accent") ? "text-accent" : "text-white"
        } ${slide.accent === "bg-white" ? "!text-foreground" : ""}`}>
          {slide.tag}
        </span>

        {/* Icon */}
        <div className={`w-20 h-20 rounded-3xl ${slide.accent}/20 flex items-center justify-center mb-8 backdrop-blur-sm border border-white/10`}>
          <Icon className="w-10 h-10 text-white" strokeWidth={1.5} />
        </div>

        {/* Title */}
        <h1
          className="text-4xl font-bold text-white leading-tight mb-3 whitespace-pre-line"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          {slide.title}
        </h1>

        {/* Subtitle */}
        <p className="text-white/70 text-base">{slide.subtitle}</p>

        {/* Dots */}
        <div className="flex gap-2 mt-10">
          {slides.map((_, i) => (
            <div
              key={i}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === current ? "w-8 bg-white" : "w-1.5 bg-white/30"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default SplashScreen;
