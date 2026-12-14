import { describe, expect, it } from "vitest"
import {
  isModelProductPhotoSrc,
  MODEL_PRODUCT_CARD_SIZES_COVER,
  MODEL_PRODUCT_CARD_SIZES_CONTAIN,
  modelProductCardImageUnoptimized,
  shouldServeModelProductPhotoOriginal,
} from "@/shared/images/modelProductPhoto"

const supabaseProduct =
  "https://kmepxyervpeujwvgdqtm.supabase.co/storage/v1/object/public/product-images/products/hyundai/accent-4-gen-sedan-wide.webp?v=20261106w"

describe("modelProductPhoto listing render", () => {
  it("detects stored product photo URLs", () => {
    expect(isModelProductPhotoSrc(supabaseProduct)).toBe(true)
    expect(isModelProductPhotoSrc("/images/products/bmw/BMW_X5.png")).toBe(true)
    expect(isModelProductPhotoSrc("/modele/hyundai.avif")).toBe(false)
  })

  it("uses Next optimizer for product photos (not full originals)", () => {
    expect(shouldServeModelProductPhotoOriginal(supabaseProduct)).toBe(false)
    expect(shouldServeModelProductPhotoOriginal("/images/products/bmw/BMW_X5.png")).toBe(
      false,
    )
    expect(shouldServeModelProductPhotoOriginal("/modele/hyundai.avif")).toBe(false)
  })

  it("unoptimized only for explicit brand bypass", () => {
    expect(modelProductCardImageUnoptimized(supabaseProduct)).toBe(false)
    expect(
      modelProductCardImageUnoptimized(supabaseProduct, {
        brandImageUnoptimized: true,
      }),
    ).toBe(true)
  })

  it("exposes tuned sizes hints", () => {
    expect(MODEL_PRODUCT_CARD_SIZES_COVER).toContain("360px")
    expect(MODEL_PRODUCT_CARD_SIZES_CONTAIN).toContain("50vw")
  })
})