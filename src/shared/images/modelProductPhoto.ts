/**
 * Zdjęcia modeli są szerokimi kompozytami (ok. 2954×1620).
 * Karta listingu ma ten sam kadr co wcześniej (np. kwadrat + object-cover).
 * Render: Next optimizer + wyższy `sizes` (retina i kadrowanie cover), nie pełny PNG w przeglądarce.
 */
export const isModelProductPhotoSrc = (src: string): boolean =>
  src.includes("/images/products/") || src.includes("/storage/v1/object/public/")

/** Listingu — skaluje CDN/optimizer zamiast 2–3 MB oryginału (mniej moiré na honeycomb). */
export const shouldServeModelProductPhotoOriginal = (_src: string): boolean => false

/** object-cover w kwadracie — zapas pikseli pod DPR i szeroki kadr źródła. */
export const MODEL_PRODUCT_CARD_SIZES_COVER =
  "(max-width: 640px) 360px, (max-width: 1024px) 480px, 560px"

/** object-contain w ramce karty (ProductCardV2, selekcja produktów). */
export const MODEL_PRODUCT_CARD_SIZES_CONTAIN =
  "(max-width: 640px) 50vw, (max-width: 1024px) 40vw, 480px"

export const MODEL_PRODUCT_CARD_QUALITY = 90

export const modelProductCardImageUnoptimized = (
  src: string,
  options: { brandImageUnoptimized?: boolean } = {},
): boolean =>
  Boolean(options.brandImageUnoptimized) ||
  shouldServeModelProductPhotoOriginal(src)