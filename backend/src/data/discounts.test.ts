import { describe, it, expect } from 'vitest';
import { getDiscounts } from './discounts';
import { createItem, createItemId } from '../domain/types';

describe('getItems', () => {
    it('gibt nur die Discounts im Warenkorb zurueck', () => {
        const cart = [createItemId('uuid2')];
        const res = getDiscounts(cart);

        expect(res.length).toBe(1);
        expect(res[0].itemId).toBe('uuid2');
    })

    it('ignoriert unbekannte ItemIds', () => {
        const cart = [createItemId('unknown')];
        const res = getDiscounts(cart);

        expect(res.length).toBe(0);
    })
})