import { useEffect, useRef, useState } from "react";
import { Phone, Package, Zap, CheckCircle } from "lucide-react";

const steps = [
{ icon: Phone, title: "Bizi Arayın", desc: "Telefon veya WhatsApp ile sipariş verin" },
{ icon: Package, title: "Paket Alımı", desc: "Kuryemiz adresinizden paketi alır" },
{ icon: Zap, title: "Hızlı Teslimat", desc: "En kısa rotayla teslim noktasına ulaşır" },
{ icon: CheckCircle, title: "Onay", desc: "Teslimat tamamlanır, anında bilgilendirilirsiniz" }];


const ProcessTimeline = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [visibleSteps, setVisibleSteps] = useState<Set<number>>(new Set());
  const [lineProgress, setLineProgress] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const idx = Number(entry.target.getAttribute("data-step"));
          if (entry.isIntersecting) {
            setVisibleSteps((prev) => new Set([...prev, idx]));
            // Progress line based on highest visible step
            setLineProgress((prev) => Math.max(prev, (idx + 1) / steps.length));
          }
        });
      },
      { threshold: 0.4, rootMargin: "0px 0px -10% 0px" }
    );

    const stepEls = container.querySelectorAll("[data-step]");
    stepEls.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="px-5 pb-8 bg-background" ref={containerRef}>
      <div className="bg-card rounded-2xl border border-border p-5">
      <p className="text-[11px] font-semibold text-muted-foreground uppercase tracking-widest mb-1">
        Süreç
      </p>
      <h2 className="text-lg font-bold text-foreground mb-8">
        4 Adımda <em>Teslimat</em>
      </h2>

      <div className="relative">
        {/* Vertical connector line */}
        <div className="absolute left-[27px] top-6 bottom-6 w-[2px] bg-border overflow-hidden">
          <div
            className="w-full bg-primary transition-all duration-700 ease-out origin-top"
            style={{ height: `${lineProgress * 100}%` }} />
          
        </div>

        <div className="space-y-6">
          {steps.map(({ icon: Icon, title, desc }, i) => {
            const isVisible = visibleSteps.has(i);
            return (
              <div
                key={i}
                data-step={i}
                className="flex items-start gap-5 relative"
                style={{
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ?
                  "translateX(0) scale(1)" :
                  "translateX(-20px) scale(0.9)",
                  transition: `all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) ${i * 0.08}s`
                }}>
                
                {/* Icon node */}
                <div className="relative z-10 flex-shrink-0">
                  <div
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-500 ${
                    isVisible ?
                    "bg-primary shadow-[0_0_20px_hsl(var(--primary)/0.4)]" :
                    "bg-muted"}`
                    }
                    style={{
                      transform: isVisible ? "rotate(0deg)" : "rotate(-15deg)",
                      transition: `all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) ${i * 0.08}s`
                    }}>
                    
                    <Icon
                      className={`w-6 h-6 transition-colors duration-300 ${
                      isVisible ? "text-primary-foreground" : "text-muted-foreground"}`
                      }
                      strokeWidth={1.8} />
                    
                  </div>
                  {/* Pulse ring */}
                  {isVisible &&
                  <div
                    className="absolute inset-0 rounded-2xl border-2 border-primary animate-ping opacity-20"
                    style={{ animationDuration: "2s", animationIterationCount: "1" }} />

                  }
                </div>

                {/* Content */}
                <div className="pt-2 flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] font-bold bg-primary/10 px-2 py-0.5 rounded-full text-primary-foreground">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="text-sm font-bold text-foreground">{title}</p>
                  <p className="text-[12px] text-muted-foreground leading-relaxed mt-0.5">
                    {desc}
                  </p>
                </div>
              </div>);

          })}
        </div>
      </div>
      </div>
    </div>);

};

export default ProcessTimeline;