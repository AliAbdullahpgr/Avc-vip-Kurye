import { useState, useEffect } from "react";
import { Bike, Package, MapPin, Clock } from "lucide-react";

const slides = [
  // Slide 1: Dark navy with green circle & orange shield
  {
    render: (fadeIn: boolean) => (
      <div className={`fixed inset-0 z-50 flex flex-col bg-[hsl(220,55%,12%)] overflow-hidden transition-opacity duration-500 ${fadeIn ? "opacity-100" : "opacity-0"}`}>
        {/* Large green circle top-right */}
        <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-[hsl(145,65%,45%)]" />
        {/* Blue overlay shape */}
        <div className="absolute top-0 right-0 w-64 h-80 bg-[hsl(215,50%,25%)]/50 rounded-bl-[100px]" />

        {/* Bottom-right orange shield */}
        <div className="absolute bottom-20 right-6 w-24 h-32">
          <div className="w-full h-full bg-[hsl(35,85%,55%)] rounded-t-[28px] rounded-bl-[28px] relative">
            <div className="absolute top-5 left-3.5 w-10 h-14 bg-[hsl(220,55%,12%)] rounded-t-[18px] rounded-bl-[18px]" />
          </div>
        </div>

        {/* Content — bottom-left aligned */}
        <div className="flex-1 flex flex-col justify-end px-7 pb-24 relative z-10">
          {/* Tag */}
          <span className="inline-block self-start px-4 py-1.5 rounded-full bg-[hsl(145,65%,45%)] text-white text-[11px] font-bold tracking-wide uppercase mb-5">
            Kurye Hizmeti
          </span>

          {/* Title */}
          <h1
            className="text-[28px] font-bold text-white leading-[1.25]"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Hızlı Sipariş<br />
            Güvenilir Teslimat
          </h1>
        </div>

        {/* Bottom URL */}
        <div className="absolute bottom-5 left-7 z-10">
          <span className="text-white/30 text-[11px]">motokurye.com</span>
        </div>
      </div>
    ),
  },
  // Slide 2: Green bg
  {
    render: (fadeIn: boolean) => (
      <div className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[hsl(145,65%,42%)] overflow-hidden transition-opacity duration-300 ${fadeIn ? "opacity-100" : "opacity-0"}`}>
        <div className="absolute top-[-40px] left-[-40px] w-48 h-48 rounded-full bg-white/10" />
        <div className="px-8 text-center">
          <div className="w-20 h-20 rounded-3xl bg-white/20 flex items-center justify-center mb-8 mx-auto">
            <Package className="w-10 h-10 text-white" strokeWidth={1.5} />
          </div>
          <h1 className="text-3xl font-bold text-white leading-tight mb-3" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Kolay Sipariş<br />Hızlı Teslimat.
          </h1>
          <p className="text-white/70 text-sm">Paketiniz güvende, her zaman.</p>
        </div>
      </div>
    ),
  },
  // Slide 3: Blue bg with stats
  {
    render: (fadeIn: boolean) => (
      <div className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-[hsl(200,80%,50%)] to-[hsl(210,70%,38%)] overflow-hidden transition-opacity duration-300 ${fadeIn ? "opacity-100" : "opacity-0"}`}>
        <div className="absolute bottom-[-30px] right-[-30px] w-40 h-40 rounded-full bg-white/10" />
        <div className="px-8 text-center">
          <h1 className="text-7xl font-bold text-white mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            98%
          </h1>
          <p className="text-white/90 text-lg font-semibold mb-1">Zamanında Teslimat</p>
          <p className="text-white/60 text-sm">Müşteri memnuniyeti garantisi.</p>
          <div className="flex gap-3 mt-8 justify-center">
            <div className="w-16 h-24 rounded-xl bg-[hsl(35,85%,55%)]" />
            <div className="w-16 h-24 rounded-xl bg-[hsl(220,50%,25%)] mt-6" />
          </div>
        </div>
      </div>
    ),
  },
  // Slide 4: Orange bg
  {
    render: (fadeIn: boolean) => (
      <div className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-[hsl(30,85%,55%)] to-[hsl(25,80%,45%)] overflow-hidden transition-opacity duration-300 ${fadeIn ? "opacity-100" : "opacity-0"}`}>
        <div className="absolute top-[-50px] right-[-50px] w-52 h-52 rounded-full bg-white/10" />
        <div className="px-8 text-center">
          <div className="w-20 h-20 rounded-3xl bg-white/20 flex items-center justify-center mb-8 mx-auto">
            <Clock className="w-10 h-10 text-white" strokeWidth={1.5} />
          </div>
          <h1 className="text-3xl font-bold text-white leading-tight mb-3" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Her An<br />Her Yere.
          </h1>
          <p className="text-white/70 text-sm">Gece gündüz kesintisiz hizmet.</p>
        </div>
      </div>
    ),
  },
];

const SplashScreen = ({ onFinish }: { onFinish: () => void }) => {
  const [current, setCurrent] = useState(0);
  const [fadeIn, setFadeIn] = useState(true);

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

    const interval = setInterval(advance, 1200);
    return () => clearInterval(interval);
  }, [onFinish]);

  return (
    <>
      {slides[current].render(fadeIn)}
      {/* Dots */}
      <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[60] flex gap-2">
        {slides.map((_, i) => (
          <div
            key={i}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === current ? "w-8 bg-white" : "w-1.5 bg-white/30"
            }`}
          />
        ))}
      </div>
    </>
  );
};

export default SplashScreen;
