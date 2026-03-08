"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCircle, Package, Phone, Zap } from "lucide-react";

const steps = [
  { icon: Phone, title: "Bizi Arayin", desc: "Telefon veya WhatsApp ile siparis verin" },
  { icon: Package, title: "Paket Alimi", desc: "Kuryemiz adresinizden paketi alir" },
  { icon: Zap, title: "Hizli Teslimat", desc: "En kisa rotayla teslim noktasina ulasir" },
  { icon: CheckCircle, title: "Onay", desc: "Teslimat tamamlanir, aninda bilgilendirilirsiniz" },
];

const ProcessTimeline = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [visibleSteps, setVisibleSteps] = useState<Set<number>>(new Set());
  const [lineProgress, setLineProgress] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = Number(entry.target.getAttribute("data-step"));
          if (entry.isIntersecting) {
            setVisibleSteps((prev) => new Set([...prev, index]));
            setLineProgress((prev) => Math.max(prev, (index + 1) / steps.length));
          }
        });
      },
      { threshold: 0.4, rootMargin: "0px 0px -10% 0px" },
    );

    const stepElements = container.querySelectorAll("[data-step]");
    stepElements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="bg-background px-5 pb-8" ref={containerRef}>
      <div className="rounded-2xl border border-border bg-card p-5">
        <p className="mb-1 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">Surec</p>
        <h2 className="mb-8 text-lg font-bold text-foreground">
          4 Adimda <em>Teslimat</em>
        </h2>

        <div className="relative">
          <div className="absolute bottom-6 left-[27px] top-6 w-[2px] overflow-hidden bg-border">
            <div
              className="origin-top bg-primary transition-all duration-700 ease-out"
              style={{ height: `${lineProgress * 100}%`, width: "100%" }}
            />
          </div>

          <div className="space-y-6">
            {steps.map(({ icon: Icon, title, desc }, index) => {
              const isVisible = visibleSteps.has(index);

              return (
                <div
                  className="relative flex items-start gap-5"
                  data-step={index}
                  key={title}
                  style={{
                    opacity: isVisible ? 1 : 0,
                    transform: isVisible ? "translateX(0) scale(1)" : "translateX(-20px) scale(0.9)",
                    transition: `all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) ${index * 0.08}s`,
                  }}
                >
                  <div className="relative z-10 flex-shrink-0">
                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-2xl transition-all duration-500 ${
                        isVisible ? "bg-primary shadow-[0_0_20px_hsl(var(--primary)/0.4)]" : "bg-muted"
                      }`}
                      style={{
                        transform: isVisible ? "rotate(0deg)" : "rotate(-15deg)",
                        transition: `all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) ${index * 0.08}s`,
                      }}
                    >
                      <Icon
                        className={`h-6 w-6 transition-colors duration-300 ${isVisible ? "text-primary-foreground" : "text-muted-foreground"}`}
                        strokeWidth={1.8}
                      />
                    </div>
                    {isVisible && (
                      <div
                        className="absolute inset-0 animate-ping rounded-2xl border-2 border-primary opacity-20"
                        style={{ animationDuration: "2s", animationIterationCount: "1" }}
                      />
                    )}
                  </div>

                  <div className="flex-1 pt-2">
                    <div className="mb-1 flex items-center gap-2">
                      <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-bold text-primary-foreground">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <p className="text-sm font-bold text-foreground">{title}</p>
                    <p className="mt-0.5 text-[12px] leading-relaxed text-muted-foreground">{desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProcessTimeline;
