import { useState, useEffect } from "react";
import { Bike, Package, MapPin } from "lucide-react";
import logoBadge from "@/assets/logo-badge.png";

const SplashScreen = ({ onFinish }: { onFinish: () => void }) => {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 2;
      });
    }, 80);

    const t1 = setTimeout(() => setPhase(1), 800);
    const t2 = setTimeout(() => setPhase(2), 1600);
    const t3 = setTimeout(() => setPhase(3), 2400);
    const t4 = setTimeout(() => onFinish(), 4200);

    return () => {
      clearInterval(interval);
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [onFinish]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[hsl(220,50%,8%)] overflow-hidden">
      {/* Background decorative shapes */}
      <div className="absolute top-[-80px] left-[-80px] w-64 h-64 rounded-full bg-accent/20 blur-3xl animate-pulse" />
      <div className="absolute bottom-[-60px] right-[-60px] w-48 h-48 rounded-full bg-[hsl(210,80%,50%)]/20 blur-3xl animate-pulse" />
      <div className="absolute top-1/3 right-[-40px] w-32 h-32 rounded-full bg-[hsl(35,90%,55%)]/15 blur-2xl" />

      {/* Logo */}
      <div
        className={`transition-all duration-700 ease-out ${
          phase >= 0 ? "opacity-100 scale-100" : "opacity-0 scale-75"
        }`}
      >
        <div className="w-28 h-28 rounded-3xl bg-accent/10 border-2 border-accent/30 flex items-center justify-center mb-8 shadow-[0_0_40px_hsl(145,65%,38%,0.2)]">
          <img src={logoBadge} alt="MotoKurye" className="w-16 h-16 object-contain" />
        </div>
      </div>

      {/* Brand name */}
      <h1
        className={`text-3xl font-bold text-white tracking-tight mb-2 transition-all duration-500 delay-300 ${
          phase >= 0 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
      >
        Moto<span className="text-accent">Kurye</span>
      </h1>

      <p
        className={`text-white/50 text-sm mb-12 transition-all duration-500 delay-500 ${
          phase >= 0 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
      >
        Hızlı & Güvenilir Teslimat
      </p>

      {/* Animated feature cards */}
      <div className="flex gap-4 mb-12">
        {[
          { icon: Bike, label: "Hızlı Kurye", color: "bg-accent", delay: phase >= 1 },
          { icon: Package, label: "Güvenli Kargo", color: "bg-[hsl(210,80%,50%)]", delay: phase >= 2 },
          { icon: MapPin, label: "Canlı Takip", color: "bg-[hsl(35,90%,55%)]", delay: phase >= 3 },
        ].map(({ icon: Icon, label, color, delay }, i) => (
          <div
            key={i}
            className={`flex flex-col items-center gap-2 transition-all duration-500 ${
              delay ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-6 scale-90"
            }`}
          >
            <div className={`w-14 h-14 rounded-2xl ${color} flex items-center justify-center shadow-lg`}>
              <Icon className="w-6 h-6 text-white" strokeWidth={2} />
            </div>
            <span className="text-white/70 text-xs font-medium">{label}</span>
          </div>
        ))}
      </div>

      {/* Progress bar */}
      <div className="w-48 h-1.5 rounded-full bg-white/10 overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-accent to-[hsl(210,80%,50%)] transition-all duration-100 ease-linear"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
};

export default SplashScreen;
