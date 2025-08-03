import { Discount, createItemId, createPrice, ItemId } from '../domain/types';

export const discounts: Discount[] = [
  { itemId: createItemId('uuid1'), quantity: 2, discountedPrice: createPrice(45) },
  { itemId: createItemId('uuid2'), quantity: 3, discountedPrice: createPrice(130) },
];

const discountMap: Map<ItemId, Discount> = new Map(
  discounts.map(discount => [discount.itemId, discount])
);

export function getDiscounts(ids: ItemId[]): Discount[] {
    return ids
        .map(id => discountMap.get(id))
        .filter(discount => discount !== undefined);
}