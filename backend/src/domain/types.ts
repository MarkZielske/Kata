export type ItemId = string & { readonly brand: unique symbol };
export type Price = number & { readonly brand: unique symbol };
export type PositiveInt = number & { readonly brand: unique symbol };

export class DomainError extends Error {
    constructor(message: string) {
        super(message);
        this.name = 'DomainError';
    }
}

export class InvalidPriceError extends DomainError {
    constructor() {
        super('Price must be >= 0');
    }
}

export class InvalidItemIdError extends DomainError {
    constructor() {
        super('Item ID must be non-empty');
    }
}

export class UnknownItemError extends DomainError {
    constructor() {
        super('Item unknown')
    }
}

export function createPrice(value: number): Price {
    if (value < 0) throw new InvalidPriceError();
    return value as Price;
}

export function createItemId(value: string): ItemId {
    if (!value.trim()) throw new InvalidItemIdError();
    return value as ItemId;
}

export function createItem(id: string, name: string, price: number) : Item {
    return { id: createItemId(id), name, price: createPrice(price) };
}

export function createDiscount(id: string, quantity: number, price: number) : Discount {
    return { itemId: createItemId(id), quantity, discountedPrice: createPrice(price) };
}

export interface Item {
    id: ItemId;
    name: string;
    price: Price;
}

export interface Discount {
  itemId: ItemId;
  quantity: number;
  discountedPrice: Price;
}