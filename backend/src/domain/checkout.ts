import { Item, UnknownItemError } from './types'

export function checkout(items: Item[], cart: string[]) : number {
    let total = 0;
    for (const id of cart) {
        const currentItem = items.find(item => item.id === id);
        if (!currentItem) throw new UnknownItemError()

        total += currentItem.price;
    }

    return total;
}