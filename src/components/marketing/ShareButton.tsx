"use client";

import type { ButtonHTMLAttributes } from "react";
import { useCallback } from "react";
import { Share2 } from "lucide-react";

import { toast } from "@/components/ui/use-toast";

type ShareButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  shareText: string;
  shareTitle: string;
};

export function ShareButton({ shareText, shareTitle, type = "button", ...props }: ShareButtonProps) {
  const handleShare = useCallback(async () => {
    const shareData = {
      title: shareTitle,
      text: shareText,
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
        return;
      }

      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareData.url);
        toast({
          title: "Bağlantı kopyalandı",
          description: "Sayfa bağlantısı panoya kopyalandı.",
        });
        return;
      }

      toast({
        title: "Paylaşım kullanılamıyor",
        description: "Bu cihaz paylaşım özelliğini desteklemiyor.",
        variant: "destructive",
      });
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        return;
      }

      toast({
        title: "Paylaşım başarısız",
        description: "Bağlantıyı manuel olarak paylaşmayı deneyin.",
        variant: "destructive",
      });
    }
  }, [shareText, shareTitle]);

  return (
    <button {...props} onClick={handleShare} type={type}>
      <Share2 className="h-5 w-5" strokeWidth={1.8} />
      <span>{props.children}</span>
    </button>
  );
}
