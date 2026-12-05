import { describe, expect, it } from "vitest";
import { resolveImageUrl } from "./images";

describe("portable product images", () => {
  it("loads the original Combo photo from its actual host instead of Netlify", () => {
    expect(resolveImageUrl("/__l5e/assets-v1/7d2b4954-4914-462d-bc05-14a2ddea864e/just_glow_combo_52k.jpg"))
      .toBe("https://just-glow-skincare-shop.lovable.app/__l5e/assets-v1/7d2b4954-4914-462d-bc05-14a2ddea864e/just_glow_combo_52k.jpg");
  });

  it("keeps private storage uploads behind the existing public image endpoint", () => {
    expect(resolveImageUrl("/api/public/images/products/photo.jpg"))
      .toBe("https://just-glow-skincare-shop.lovable.app/api/public/images/products/photo.jpg");
  });

  it("preserves local photos and existing absolute URLs", () => {
    expect(resolveImageUrl("/images/products/body-treat-soap.jpg")).toBe("/images/products/body-treat-soap.jpg");
    expect(resolveImageUrl("https://example.com/photo.jpg")).toBe("https://example.com/photo.jpg");
  });

  it("preserves the existing missing-image fallback", () => {
    expect(resolveImageUrl(null)).toBe("/images/collections/body-care.jpg");
  });
});