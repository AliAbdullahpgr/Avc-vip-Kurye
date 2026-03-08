import { useState, useEffect } from "react";
import { Bike, Package, MapPin, Clock } from "lucide-react";

const slides = [
  // Slide 1: Dark navy with green circle & orange shield — like the reference
  {
    render: (fadeIn: boolean) => (
      <div className={`fixed inset-0 z-50 flex flex-col bg-gradient-to-br from-[hsl(220,60%,18%)] via-[hsl(220,55%,14%)] to-[hsl(220,50%,10%)] overflow-hidden transition-opacity duration-300 ${fadeIn ? "opacity-100" : "opacity-0"}`}>
        {/* Large green circle top-right */}
        <div className="absolute top-[-80px] right-[-40px] w-72 h-72 rounded-full bg-[hsl(145,65%,45%)]" />
        {/* Subtle blue overlay shape */}
        <div className="absolute top-0 right-0 w-80 h-96 bg-[hsl(215,60%,30%)]/40 rounded-bl-[120px]" />

        {/* Bottom-right orange/amber shield shape */}
        <div className="absolute bottom-12 right-4 w-28 h-36">
          <div className="w-full h-full relative">
            <div className="absolute inset-0 bg-[hsl(35,85%,55%)] rounded-t-3xl rounded-bl-3xl" />
            <div className="absolute top-6 left-4 w-12 h-16 bg-[hsl(220,55%,14%)] rounded-t-2xl rounded-bl-2xl" />
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col justify-end px-8 pb-20 relative z-10">
          {/* Tag */}
          <span className="inline-block self-start px-4 py-1.5 rounded-full bg-[hsl(145,65%,45%)] text-white text-xs font-semibold mb-6">
            Kurye Hizmeti
          </span>

          {/* Title */}
          <h1
            className="text-[32px] font-bold text-white leading-[1.2] mb-auto"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Hızlı Sipariş<br />
            Güvenilir Teslimat<br />
            Hızlı Sipariş<br />
            Güvenilir
          </h1>
        </div>

        {/* Bottom URL */}
        <div className="absolute bottom-6 left-8 z-10">
          <span className="text-white/40 text-xs">motokurye.com</span>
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
