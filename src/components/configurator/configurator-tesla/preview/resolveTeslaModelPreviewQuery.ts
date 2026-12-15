import type { ConfiguratorState } from "@/features/car-configurator/utils/configuratorState"
import type { ProductEntryLock } from "@/features/car-configurator/utils/productEntryContext"
import {
  brandParamToCatalogKey,
  catalogQueryBrandKey,
} from "@/features/vehicle-catalog/domain/catalogKeys"
type ResolveTeslaModelPreviewQueryInput = {
  productEntry: ProductEntryLock
  config: Pick<
    ConfiguratorState,
    "brandKey" | "modelKey" | "model" | "bodyTypeKey"
  >
  catalogBrands: ReadonlyArray<{ key: string; name: string }>
  previewModelKey: string
}

export const resolveTeslaPreviewBrandKey = ({
  productEntry,
  config,
  catalogBrands,
}: Pick<
  ResolveTeslaModelPreviewQueryInput,
  "productEntry" | "config" | "catalogBrands"
>): string => {
  const fromCatalog = catalogQueryBrandKey(
    [...catalogBrands],
    productEntry.brandParam,
    config.brandKey,
  )
  if (fromCatalog) return fromCatalog
  if (config.brandKey) return config.brandKey
  if (productEntry.brandParam) return brandParamToCatalogKey(productEntry.brandParam)
  return ""
}

export const resolveTeslaPreviewModelKey = ({
  productEntry,
  config,
  previewModelKey,
}: Pick<
  ResolveTeslaModelPreviewQueryInput,
  "productEntry" | "config" | "previewModelKey"
>): string =>
  previewModelKey ||
  config.modelKey ||
  productEntry.modelParam?.trim() ||
  config.model?.trim() ||
  ""

export const isTeslaModelSelected = ({
  productEntry,
  config,
}: Pick<ResolveTeslaModelPreviewQueryInput, "productEntry" | "config">): boolean =>
  Boolean(
    config.modelKey ||
      config.model?.trim() ||
      (productEntry.isLocked && productEntry.modelParam),
  )

export const resolveTeslaEntryPreviewSrc = (
  productEntry: ProductEntryLock,
): string | null => {
  const src = productEntry.previewImageParam?.trim() ?? ""
  return src.length > 0 ? src : null
}

export const resolveTeslaModelPreviewQuery = (
  input: ResolveTeslaModelPreviewQueryInput,
) => {
  const brandKey = resolveTeslaPreviewBrandKey(input)
  const modelKey = resolveTeslaPreviewModelKey(input)
  return {
    brandKey,
    modelKey,
    bodyTypeKey:
      input.config.bodyTypeKey || input.productEntry.bodyTypeParam || undefined,
    enabled: Boolean(brandKey && modelKey),
    modelSelected: isTeslaModelSelected(input),
    entryPreviewSrc: resolveTeslaEntryPreviewSrc(input.productEntry),
  }
}