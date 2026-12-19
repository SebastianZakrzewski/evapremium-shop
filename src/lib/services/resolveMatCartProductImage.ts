import { getMatTypeForDynamicPreview } from '@/components/configurator/configurator-simple/rugPreviewConfig'
import { getMatPreviewCanvasClass } from '@/components/configurator/configurator-v2/matPreviewCanvas'
import { getMatImagePath, type CellStructure, type MatType } from '@/lib/image-mapping'
import {
  MatConfigurationSchema,
  type MatConfiguration,
} from '@/features/vehicle-catalog/model/matConfiguration'
import type { CartItem } from '@/lib/types/cart-new'
import { cn } from '@/lib/utils'

const isCellStructure = (value: string): value is CellStructure =>
  value === 'diamonds' || value === 'honey'

/**
 * URL miniatury dywaników w koszyku — ten sam algorytm co przy dodawaniu z konfiguratora.
 */
export const resolveMatCartProductImage = (
  configuration: Pick<
    MatConfiguration,
  'setType' | 'cellType' | 'materialColor' | 'edgeColor' | 'pricing'
  >,
): string => {
  const cellType = configuration.cellType
  if (!isCellStructure(cellType)) {
    return ''
  }

  const matType: MatType = getMatTypeForDynamicPreview(
    configuration.setType,
    configuration.pricing?.pricingCategoryKey,
  )

  return getMatImagePath(
    matType,
    cellType,
    configuration.materialColor,
    configuration.edgeColor,
  )
}

export const enrichCartItemProductImage = (item: CartItem): CartItem => {
  if (item.productImage?.trim()) {
    return item
  }

  if (item.productType !== 'mat') {
    return item
  }

  const parsed = MatConfigurationSchema.safeParse(item.configuration)
  if (!parsed.success) {
    return item
  }

  const productImage = resolveMatCartProductImage(parsed.data)
  if (!productImage) {
    return item
  }

  return { ...item, productImage }
}

export const getCartProductPlateClassName = (imageSrc?: string | null): string =>
  cn(
    'flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-neutral-200',
    imageSrc ? getMatPreviewCanvasClass(imageSrc) : 'bg-neutral-100',
  )