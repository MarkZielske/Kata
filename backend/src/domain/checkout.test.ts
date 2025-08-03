import { describe, it, expect } from 'vitest';
import { checkout } from './checkout';
import { Item, ItemId, createItem, createItemId, UnknownItemError, Discount, createDiscount } from './types'

describe('Checkout', () => {

    const items: Item[] = [
        createItem('apple', 'Apple', 30),
        createItem('banana', 'Banana', 50),
        createItem('peach', 'Peach', 60),
        createItem('kiwi', 'Kiwi', 20),
    ];

    const discounts: Discount[] = [
        createDiscount('apple', 2, 45),
    ]

    function createCart(ids: string[]): ItemId[] {
        return ids.map(id => createItemId(id));
    }

    it ("berechnet keinen Preis bei einem leerer Warenkorb", () => {
        const cart = [] as ItemId[];

        const res = checkout(items, cart);

        expect(res).toBe(0);
    })

    it('berechnet Standartpreis ohne Rabatte fuer [apple, banana]', () => {
        const cart = createCart(['apple', 'banana']);

        const res = checkout(items, cart);

        expect(res).toBe(80);
    })

    it('berechnet Standartpreis ohne Rabatte fuer [apple, peach]', () => {
        const cart = createCart(['apple', 'peach']);

        const res = checkout(items, cart);

        expect(res).toBe(90);
    })

    it('berechnet Standartpreis ohne Rabatte mit doppelten Artikeln fuer [apple, peach, apple]', () => {
        const cart = createCart(['apple', 'peach', 'apple']);

        const res = checkout(items, cart);

        expect(res).toBe(120);
    })

    it('berechnet rabattierten Preis fuer [apple, banana, apple]', () => {
        const cart = createCart(['apple', 'banana', 'apple']);

        const res = checkout(items, cart, discounts);

        expect(res).toBe(95);
    })

    it('gibt Fehler bei unbekannten Produkt im Cart zurueck', () => {
        const cart = createCart(['potato']);

        expect(() => checkout(items, cart)).toThrow(UnknownItemError);
    })

})