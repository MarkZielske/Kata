import { describe, it, expect } from 'vitest';
import { checkout } from './checkout';
import { Item, createItem, UnknownItemError } from './types'

describe('Checkout', () => {

    const items: Item[] = [
        createItem('apple', 'Apple', 30),
        createItem('banana', 'Banana', 50),
        createItem('peach', 'Peach', 60),
        createItem('kiwi', 'Kiwi', 20),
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

    it('gibt Fehler bei unbekannten Produkt im Cart zurueck', () => {
        const cart = ['potato']

        expect(() => checkout(items, cart)).toThrow(UnknownItemError)
    })

})