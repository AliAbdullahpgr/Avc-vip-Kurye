import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import HomePage from "@/app/page";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { LeadLink } from "@/components/marketing/LeadLink";
import { ShareButton } from "@/components/marketing/ShareButton";
import { SITE } from "@/lib/site";

describe("SEO marketing surfaces", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("renders the homepage marketing content without a splash gate", () => {
    render(<HomePage />);

    expect(screen.getByRole("heading", { level: 1, name: /İstanbul içi hızlı kurye ve moto kurye operasyonu/i })).toBeInTheDocument();
    expect(screen.getByText(/İstanbul kurye hizmeti hakkında merak edilenler/i)).toBeInTheDocument();
    expect(screen.getByText(/Avcıvip Kurye, İstanbul'un Avrupa ve Anadolu yakasındaki 39 ilçeye hizmet verir./i)).toBeInTheDocument();
  });

  it("publishes robots and sitemap entries for the six phase-1 URLs", () => {
    const entries = sitemap();
    const urls = entries.map((entry) => entry.url);

    expect(entries).toHaveLength(6);
    expect(urls).toEqual(
      expect.arrayContaining([
        `${SITE.baseUrl}/`,
        `${SITE.baseUrl}/moto-kurye`,
        `${SITE.baseUrl}/acil-kurye`,
        `${SITE.baseUrl}/kurumsal-kurye`,
        `${SITE.baseUrl}/hizmet-bolgeleri`,
        `${SITE.baseUrl}/iletisim`,
      ]),
    );

    expect(robots().sitemap).toBe(`${SITE.baseUrl}/sitemap.xml`);
  });

  it("tracks phone lead clicks when analytics is available", () => {
    const gtag = vi.fn();
    Object.defineProperty(window, "gtag", {
      configurable: true,
      value: gtag,
    });

    render(
      <LeadLink eventLocation="test_phone" eventName="click_phone" href="#test-phone">
        Ara
      </LeadLink>,
    );

    fireEvent.click(screen.getByRole("link", { name: "Ara" }));

    expect(gtag).toHaveBeenCalledWith(
      "event",
      "click_phone",
      expect.objectContaining({
        location: "test_phone",
        link_url: "#test-phone",
      }),
    );
  });

  it("uses the Web Share API when the share button is pressed", async () => {
    const share = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(window.navigator, "share", {
      configurable: true,
      value: share,
    });

    render(
      <ShareButton shareText="İstanbul içi hızlı ve güvenilir kurye hizmeti." shareTitle={SITE.name}>
        Sayfayı paylaş
      </ShareButton>,
    );

    fireEvent.click(screen.getByRole("button", { name: /sayfayı paylaş/i }));

    expect(share).toHaveBeenCalledWith(
      expect.objectContaining({
        text: "İstanbul içi hızlı ve güvenilir kurye hizmeti.",
        title: SITE.name,
      }),
    );
  });
});
