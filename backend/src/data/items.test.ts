import { describe, it, expect } from 'vitest';
import { getItems } from './items';
import { createItem, createItemId } from '../domain/types';

describe('getItems', () => {
    it('gibt nur die Items im Warenkorb zurueck', () => {
        const cart = [createItemId('uuid2')];
        const res = getItems(cart);

        expect(res.length).toBe(1);
        expect(res[0].id).toBe('uuid2');
    })

    it('ignoriert unbekannte Items', () => {
        const cart = [createItemId('unknown')];
        const res = getItems(cart);

        expect(res.length).toBe(0);
    })
})