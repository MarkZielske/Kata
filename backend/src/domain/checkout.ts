import { Item } from './types'

export function checkout(items: Item[], cart: string[]) : number {
    let total = 0;
    for (const id of cart) {
        const currentItem = items.find(item => item.id === id);
        total += currentItem?.price ?? 0;
    }

    return total;
}