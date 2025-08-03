import {
  createPrice,
  createItemId,
  InvalidPriceError,
  InvalidItemIdError,
} from './types';
import { describe, it, expect } from 'vitest';

describe('Domain Validation', () => {
  it('wirft InvalidPriceError fuer einen negativen Preis', () => {
    expect(() => createPrice(-1)).toThrow(InvalidPriceError);
  });

  it('wirft InvalidItemIdError wenn die id leer ist', () => {
    expect(() => createItemId('')).toThrow(InvalidItemIdError);
  });

  it('Preis erzeugen', () => {
    expect(createPrice(100)).toBe(100);
  });

  it('id erzeugen', () => {
    expect(createItemId('apple')).toBe('apple');
  });
});