"use client";

import { useEffect, useState } from "react";
import { Clock, Package } from "lucide-react";

const slides = [
  {
    backdropClass: "bg-background",
    render: (fadeIn: boolean) => (
      <div className={`fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-background transition-opacity duration-500 ${fadeIn ? "opacity-100" : "opacity-0"}`}>
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-primary" />
        <div className="absolute bottom-24 right-8 h-28 w-20 rounded-bl-[24px] rounded-t-[24px] bg-card" />
        <div className="absolute left-6 top-16 h-12 w-12 rounded-full border-2 border-border" />
        <div className="relative z-10 px-8 text-center">
          <span className="mb-6 inline-block rounded-full bg-primary px-4 py-1.5 text-[11px] font-bold uppercase tracking-wide text-primary-foreground">
            Kurye Hizmeti
          </span>
          <h1 className="mb-3 text-3xl font-bold leading-tight text-foreground">
            Hizli Siparis
            <br />
            Guvenilir Teslimat
          </h1>
          <p className="text-sm text-muted-foreground">avcivipkurye.com</p>
        </div>
      </div>
    ),
  },
  {
    backdropClass: "bg-primary",
    render: (fadeIn: boolean) => (
      <div className={`fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-primary transition-opacity duration-500 ${fadeIn ? "opacity-100" : "opacity-0"}`}>
        <div className="absolute left-[-40px] top-[-40px] h-48 w-48 rounded-full bg-primary-foreground/10" />
        <div className="px-8 text-center">
          <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-3xl bg-primary-foreground/10">
            <Package className="h-10 w-10 text-primary-foreground" strokeWidth={1.5} />
          </div>
          <h1 className="mb-3 text-3xl font-bold leading-tight text-primary-foreground">
            Kolay Siparis
            <br />
            Hizli Teslimat.
          </h1>
          <p className="text-sm text-primary-foreground/60">Paketiniz guvende, her zaman.</p>
        </div>
      </div>
    ),
  },
  {
    backdropClass: "bg-card",
    render: (fadeIn: boolean) => (
      <div className={`fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-card transition-opacity duration-500 ${fadeIn ? "opacity-100" : "opacity-0"}`}>
        <div className="absolute bottom-[-30px] right-[-30px] h-40 w-40 rounded-full bg-primary/20" />
        <div className="px-8 text-center">
          <h1 className="mb-2 text-7xl font-bold text-card-foreground">98%</h1>
          <p className="mb-1 text-lg font-semibold text-card-foreground">Zamaninda Teslimat</p>
          <p className="text-sm text-muted-foreground">Musteri memnuniyeti garantisi.</p>
          <div className="mt-8 flex justify-center gap-3">
            <div className="h-24 w-16 rounded-xl bg-primary" />
            <div className="mt-6 h-24 w-16 rounded-xl bg-accent" />
          </div>
        </div>
      </div>
    ),
  },
  {
    backdropClass: "bg-accent",
    render: (fadeIn: boolean) => (
      <div className={`fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-accent transition-opacity duration-500 ${fadeIn ? "opacity-100" : "opacity-0"}`}>
        <div className="absolute right-[-50px] top-[-50px] h-52 w-52 rounded-full bg-primary/15" />
        <div className="px-8 text-center">
          <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-3xl bg-primary">
            <Clock className="h-10 w-10 text-primary-foreground" strokeWidth={1.5} />
          </div>
          <h1 className="mb-3 text-3xl font-bold leading-tight text-accent-foreground">
            Her An
            <br />
            Her Yere.
          </h1>
          <p className="text-sm text-accent-foreground/50">Gece gunduz kesintisiz hizmet.</p>
        </div>
      </div>
    ),
  },
];

const SplashScreen = ({ onFinish }: { onFinish: () => void }) => {
  const [current, setCurrent] = useState(0);
  const [fadeIn, setFadeIn] = useState(true);

  const isDark = current === 3;
  const dotActive = isDark ? "bg-accent-foreground" : "bg-foreground";
  const dotInactive = isDark ? "bg-accent-foreground/30" : "bg-foreground/30";
  const skipColor = isDark ? "text-accent-foreground/60 hover:text-accent-foreground" : "text-foreground/60 hover:text-foreground";

  useEffect(() => {
    let slideIndex = 0;
    let timeoutId: ReturnType<typeof setTimeout> | undefined;

    const advance = () => {
      setFadeIn(false);
      timeoutId = setTimeout(() => {
        slideIndex += 1;
        if (slideIndex >= slides.length) {
          onFinish();
          return;
        }
        setCurrent(slideIndex);
        setFadeIn(true);
      }, 300);
    };

    const intervalId = setInterval(advance, 2000);

    return () => {
      clearInterval(intervalId);
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
    };
  }, [onFinish]);

  return (
    <>
      <div className={`fixed inset-0 z-40 ${slides[current].backdropClass}`} />
      {slides[current].render(fadeIn)}
      <div className="fixed bottom-10 left-0 right-0 z-[60] flex items-center justify-between px-8">
        <div className="flex gap-2">
          {slides.map((_, index) => (
            <div
              className={`h-1.5 rounded-full transition-all duration-300 ${index === current ? `w-8 ${dotActive}` : `w-1.5 ${dotInactive}`}`}
              key={index}
            />
          ))}
        </div>
        <button className={`text-sm font-medium transition-colors ${skipColor}`} onClick={onFinish} type="button">
          Atla -&gt;
        </button>
      </div>
    </>
  );
};

export default SplashScreen;
