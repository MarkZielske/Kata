import { describe, it, expect } from 'vitest';

interface Item {
    id: string;
    name: string;
    price: number;
}

function checkout(items: Item[], cart: string[]) : number {
    let total = 0;
    for (const id of cart) {
        const currentItem = items.find(item => item.id === id);
        total += currentItem?.price ?? 0;
    }

    return total;
}

describe('Checkout', () => {

    const items: Item[] = [
        { id: 'apple', name: 'Apple', price: 30 },
        { id: 'banana', name: 'Banana', price: 50 },
        { id: 'peach', name: 'Peach', price: 60 },
        { id: 'kiwi', name: 'Kiwi', price: 20 },
    ];

    it ("berechnet keinen Preis bei einem leerer Warenkorb", () => {
        const cart = [] as string[]

        const res = checkout(items, cart)

        expect(res).toBe(0)
    })

    it('berechnet Standartpreis ohne Rabatte fuer [apple, banana]', () => {
        const cart = ['apple', 'banana']

        const res = checkout(items, cart)

        expect(res).toBe(80)
    })

    it('berechnet Standartpreis ohne Rabatte fuer [apple, peach]', () => {
        const cart = ['apple', 'peach']

        const res = checkout(items, cart)

        expect(res).toBe(90)
    })

    it('berechnet Standartpreis ohne Rabatte mit doppelten Artikeln fuer [apple, peach, apple]', () => {
        const cart = ['apple', 'peach', 'apple']

        const res = checkout(items, cart)

        expect(res).toBe(120)
    })

})