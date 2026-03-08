import { useState, useEffect } from "react";
import { Bike, Package, MapPin, Clock } from "lucide-react";

// Colors: #C1F11D (lime), #FFFFFF (white), #151515 (black), #797979 (gray), #FFFEE9 (cream)

const slides = [
  // Slide 1: Black bg with lime accents
  {
    render: (fadeIn: boolean) => (
      <div className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-background overflow-hidden transition-opacity duration-500 ${fadeIn ? "opacity-100" : "opacity-0"}`}>
        <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-primary" />
        <div className="absolute bottom-24 right-8 w-20 h-28 bg-accent rounded-t-[24px] rounded-bl-[24px]" />
        <div className="absolute top-16 left-6 w-12 h-12 rounded-full border-2 border-muted-foreground/30" />

        <div className="px-8 text-center relative z-10">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary text-primary-foreground text-[11px] font-bold tracking-wide uppercase mb-6">
            Kurye Hizmeti
          </span>
          <h1 className="text-3xl font-bold text-foreground leading-tight mb-3">
            Hızlı Sipariş<br />
            Güvenilir Teslimat
          </h1>
          <p className="text-muted-foreground text-sm">motokurye.com</p>
        </div>
      </div>
    ),
  },
  // Slide 2: Lime bg
  {
    render: (fadeIn: boolean) => (
      <div className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-primary overflow-hidden transition-opacity duration-500 ${fadeIn ? "opacity-100" : "opacity-0"}`}>
        <div className="absolute top-[-40px] left-[-40px] w-48 h-48 rounded-full bg-primary-foreground/10" />
        <div className="px-8 text-center">
          <div className="w-20 h-20 rounded-3xl bg-primary-foreground/15 flex items-center justify-center mb-8 mx-auto">
            <Package className="w-10 h-10 text-primary-foreground" strokeWidth={1.5} />
          </div>
          <h1 className="text-3xl font-bold text-primary-foreground leading-tight mb-3">
            Kolay Sipariş<br />Hızlı Teslimat.
          </h1>
          <p className="text-primary-foreground/60 text-sm">Paketiniz güvende, her zaman.</p>
        </div>
      </div>
    ),
  },
  // Slide 3: Cream bg with stats
  {
    render: (fadeIn: boolean) => (
      <div className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-accent overflow-hidden transition-opacity duration-500 ${fadeIn ? "opacity-100" : "opacity-0"}`}>
        <div className="absolute bottom-[-30px] right-[-30px] w-40 h-40 rounded-full bg-primary/20" />
        <div className="px-8 text-center">
          <h1 className="text-7xl font-bold text-accent-foreground mb-2">
            98%
          </h1>
          <p className="text-accent-foreground text-lg font-semibold mb-1">Zamanında Teslimat</p>
          <p className="text-muted-foreground text-sm">Müşteri memnuniyeti garantisi.</p>
          <div className="flex gap-3 mt-8 justify-center">
            <div className="w-16 h-24 rounded-xl bg-primary" />
            <div className="w-16 h-24 rounded-xl bg-background mt-6" />
          </div>
        </div>
      </div>
    ),
  },
  // Slide 4: White bg
  {
    render: (fadeIn: boolean) => (
      <div className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-foreground overflow-hidden transition-opacity duration-500 ${fadeIn ? "opacity-100" : "opacity-0"}`}>
        <div className="absolute top-[-50px] right-[-50px] w-52 h-52 rounded-full bg-primary/15" />
        <div className="px-8 text-center">
          <div className="w-20 h-20 rounded-3xl bg-primary flex items-center justify-center mb-8 mx-auto">
            <Clock className="w-10 h-10 text-primary-foreground" strokeWidth={1.5} />
          </div>
          <h1 className="text-3xl font-bold text-background leading-tight mb-3">
            Her An<br />Her Yere.
          </h1>
          <p className="text-muted-foreground text-sm">Gece gündüz kesintisiz hizmet.</p>
        </div>
      </div>
    ),
  },
];

const SplashScreen = ({ onFinish }: { onFinish: () => void }) => {
  const [current, setCurrent] = useState(0);
  const [fadeIn, setFadeIn] = useState(true);

  // Determine dot/skip colors based on slide bg
  const isDarkBg = current === 0; // black bg
  const isLimeBg = current === 1; // lime bg
  const isLightBg = current === 2 || current === 3; // cream or white bg

  const dotActive = isDarkBg || isLimeBg ? "bg-foreground" : "bg-background";
  const dotInactive = isDarkBg || isLimeBg ? "bg-foreground/30" : "bg-background/30";
  const skipColor = isDarkBg || isLimeBg
    ? "text-foreground/60 hover:text-foreground"
    : "text-background/60 hover:text-background";

  useEffect(() => {
    let slideIndex = 0;

    const advance = () => {
      setFadeIn(false);
      setTimeout(() => {
        slideIndex++;
        if (slideIndex >= slides.length) {
          onFinish();
          return;
        }
        setCurrent(slideIndex);
        setFadeIn(true);
      }, 300);
    };

    const interval = setInterval(advance, 2000);
    return () => clearInterval(interval);
  }, [onFinish]);

  return (
    <>
      {slides[current].render(fadeIn)}
      {/* Bottom bar: dots + skip */}
      <div className="fixed bottom-10 left-0 right-0 z-[60] flex items-center justify-between px-8">
        <div className="flex gap-2">
          {slides.map((_, i) => (
            <div
              key={i}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === current ? `w-8 ${dotActive}` : `w-1.5 ${dotInactive}`
              }`}
            />
          ))}
        </div>
        <button
          onClick={onFinish}
          className={`text-sm font-medium transition-colors ${skipColor}`}
        >
          Atla →
        </button>
      </div>
    </>
  );
};

export default SplashScreen;
