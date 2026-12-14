import { describe, expect, it } from "vitest"
import {
  HERO_PROMO_DESKTOP_HEIGHT,
  HERO_PROMO_DESKTOP_SRC,
  HERO_PROMO_IMAGE_ALT,
  HERO_PROMO_IMAGE_SRC,
  HERO_PROMO_MOBILE_HEIGHT,
  HERO_PROMO_MOBILE_SRC,
  HERO_PROMO_MOBILE_WIDTH,
  HERO_PROMO_NATIVE_HEIGHT,
  HERO_PROMO_NATIVE_WIDTH,
} from "../heroImage"

describe("heroImage", () => {
  it("points the hero at the Christmas creatives", () => {
    expect(HERO_PROMO_IMAGE_ALT).toBe(
      "Świąteczna promocja EVA Premium – dywaniki EVA do -30%: zatrzymują wodę i brud, łatwe do mycia, lekkie i elastyczne, dopasowane do modelu auta",
    )
    expect(HERO_PROMO_MOBILE_SRC).toBe(
      "/images/hero/evapremium-hero-christmas-mobile-682x1024.jpg",
    )
    expect(HERO_PROMO_MOBILE_WIDTH).toBe(682)
    expect(HERO_PROMO_MOBILE_HEIGHT).toBe(1024)
    expect(HERO_PROMO_DESKTOP_SRC).toBe(
      "/images/hero/evapremium-hero-christmas-desktop-1024x682.jpg",
    )
    expect(HERO_PROMO_IMAGE_SRC).toBe(HERO_PROMO_DESKTOP_SRC)
    expect(HERO_PROMO_NATIVE_WIDTH).toBe(1024)
    expect(HERO_PROMO_NATIVE_HEIGHT).toBe(682)
    expect(HERO_PROMO_DESKTOP_HEIGHT).toBe(682)
  })
})