import { Discount, Item, ItemId, UnknownItemError } from './types'

export function checkout(items: Item[], cart: ItemId[], discounts: Discount[] = []) : number {
    let total = 0;

    const grouped: Record<ItemId, number> = {};
    for (const id of cart) {
      grouped[id] = (grouped[id] || 0) + 1;
    }

    for (const [id, count] of Object.entries(grouped)) {
        const currentItem = items.find(item => item.id === id);
        if (!currentItem) throw new UnknownItemError()

        const discount = discounts.find(discount => discount.itemId === id);
        
        if (discount && count >= discount.quantity) {
            const fullSets = Math.floor(count / discount.quantity);
            const remainder = count % discount.quantity;
            total += fullSets * discount.discountedPrice + remainder * currentItem.price;
        } else {
            total += count * currentItem.price;
        }
    }

    return total;
}