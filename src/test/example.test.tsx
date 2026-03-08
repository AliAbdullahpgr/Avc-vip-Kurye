import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import Index from "@/pages/Index";

describe("Index page", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("uses a digits-only WhatsApp link after the splash screen", async () => {
    render(<Index />);

    fireEvent.click(screen.getByRole("button", { name: /atla/i }));

    const whatsappLink = await screen.findByRole("link", { name: /whatsapp'tan yaz/i });
    expect(whatsappLink).toHaveAttribute("href", "https://wa.me/905309223424");
  });

  it("opens the quick menu with in-page navigation links", async () => {
    render(<Index />);

    fireEvent.click(screen.getByRole("button", { name: /atla/i }));
    fireEvent.click(await screen.findByRole("button", { name: /menüyü aç/i }));

    expect(screen.getByRole("link", { name: "Hizmetler" })).toHaveAttribute("href", "#services");
    expect(screen.getByRole("link", { name: "İletişim" })).toHaveAttribute("href", "#contact");
  });

  it("uses the Web Share API when the share button is pressed", async () => {
    const share = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(window.navigator, "share", {
      configurable: true,
      value: share,
    });

    render(<Index />);

    fireEvent.click(screen.getByRole("button", { name: /atla/i }));
    fireEvent.click(await screen.findByRole("button", { name: /paylaş/i }));

    expect(share).toHaveBeenCalledWith(
      expect.objectContaining({
        text: "İstanbul içi hızlı ve güvenilir kurye hizmeti.",
        title: "Avcıvip Kurye",
      }),
    );
  });
});
