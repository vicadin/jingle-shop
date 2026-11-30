import { describe, expect, it } from 'vitest';
import type { CartItem } from '@/scripts/types/cart.ts';
import type { Product } from '@/scripts/types/product.ts';
import { SHIPPING_FEE, VALID_PROMO_CODE, calculateOrderSummary } from '@/scripts/utils/cart';

const candle: Product = {
  id: 'winter-pine-candle',
  name: 'Winter Pine & Cedar Candle',
  category: 'Candles & Scents',
  price: 36,
  description: 'Hand-poured soy-beeswax blend.',
};

const wreath: Product = {
  id: 'eucalyptus-brass-wreath',
  name: 'Nordic Brass & Eucalyptus Wreath',
  category: 'Tableware & Decor',
  price: 58,
  description: 'Solid brass ring with preserved eucalyptus.',
};

describe('calculateOrderSummary', () => {
  it('returns zeros for an empty cart without promo code', () => {
    expect(calculateOrderSummary([])).toEqual({
      itemCount: 0,
      itemsSubtotal: 0,
      shipping: 0,
      discount: 0,
      appliedPromoCode: null,
      total: 0,
    });
  });

  it('calculates itemCount, subtotal, shipping, and total for multiple items', () => {
    const item: CartItem[] = [
      { product: candle, quantity: 2 },
      { product: wreath, quantity: 1 },
    ];

    expect(calculateOrderSummary(item)).toEqual({
      itemCount: 3,
      itemsSubtotal: 130,
      shipping: SHIPPING_FEE,
      discount: 0,
      appliedPromoCode: null,
      total: 138,
    });
  });

  it('applies 10% discount when valid SALE10 promo code is provided', () => {
    const items: CartItem[] = [
      { product: candle, quantity: 2 },
      { product: wreath, quantity: 1 },
    ];

    expect(calculateOrderSummary(items, VALID_PROMO_CODE)).toEqual({
      itemCount: 3,
      itemsSubtotal: 130,
      shipping: SHIPPING_FEE,
      discount: 13,
      appliedPromoCode: VALID_PROMO_CODE,
      total: 125,
    });
  });

  it('normalizes promo code case and surrounding whitespace', () => {
    const items: CartItem[] = [{ product: candle, quantity: 1 }];
    expect(calculateOrderSummary(items, '    sale10    ')).toEqual({
      itemCount: 1,
      itemsSubtotal: 36,
      shipping: SHIPPING_FEE,
      discount: 3.6,
      appliedPromoCode: VALID_PROMO_CODE,
      total: 40.4,
    });
  });

  it('ignores an unknown promo code and applies no discount', () => {
    const items: CartItem[] = [{ product: wreath, quantity: 1 }];
    expect(calculateOrderSummary(items, 'winter')).toEqual({
      itemCount: 1,
      itemsSubtotal: 58,
      shipping: SHIPPING_FEE,
      discount: 0,
      appliedPromoCode: null,
      total: 66,
    });
  });

  it('does not apply shipping or promo code to an empty cart', () => {
    expect(calculateOrderSummary([], VALID_PROMO_CODE)).toEqual({
      itemCount: 0,
      itemsSubtotal: 0,
      shipping: 0,
      discount: 0,
      appliedPromoCode: null,
      total: 0,
    });
  });
});
