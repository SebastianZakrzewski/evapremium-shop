import { describe, expect, it } from 'vitest'
import {
  enrichCartItemProductImage,
  resolveMatCartProductImage,
} from '../resolveMatCartProductImage'
import type { CartItem } from '@/lib/types/cart-new'

const matConfiguration = {
  carDetails: {
    brand: 'BMW',
    model: 'Seria 3',
    year: '2020',
    bodyType: 'sedan',
    bodyTypeKey: 'sedan',
    recordKey: 'bmw-seria-3',
  },
  pricing: {
    pricingCategoryKey: 'passenger_car',
    basePrice: 300,
    priceAfterDiscount: 300,
    totalPrice: 349,
  },
  setType: '3d-with-rims' as const,
  setVariant: 'full',
  cellType: 'diamonds' as const,
  materialColor: 'black',
  edgeColor: 'black',
}

describe('resolveMatCartProductImage', () => {
  it('returns dynamic preview path for configured mats', () => {
    expect(resolveMatCartProductImage(matConfiguration)).toBe(
      '/dywaniki/3d/diamonds/black/5os-3d-diamonds-black-black.webp',
    )
  })

  it('backfills cart item thumbnail from mat configuration', () => {
    const item: CartItem = {
      id: 'mat-1',
      quantity: 1,
      unitPrice: 349,
      subtotal: 349,
      productType: 'mat',
      productId: 'uuid',
      productName: 'Dywaniki BMW Seria 3',
      configuration: matConfiguration,
    }

    const enriched = enrichCartItemProductImage(item)

    expect(enriched.productImage).toBe(
      '/dywaniki/3d/diamonds/black/5os-3d-diamonds-black-black.webp',
    )
  })

  it('keeps existing productImage when present', () => {
    const item: CartItem = {
      id: 'mat-1',
      quantity: 1,
      unitPrice: 349,
      subtotal: 349,
      productType: 'mat',
      productId: 'uuid',
      productName: 'Dywaniki',
      productImage: '/custom.webp',
      configuration: matConfiguration,
    }

    expect(enrichCartItemProductImage(item).productImage).toBe('/custom.webp')
  })
})