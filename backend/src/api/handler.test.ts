import request from 'supertest';
import express from 'express';
import router from './handler';
import { describe, it, expect } from 'vitest';

const app = express();
app.use(express.json());
app.use(router);

const apple = 'uuid1';
const banana = 'uuid2';
const peach = 'uuid3';
const kiwi = 'uuid4';

function givenCartWithItems(...itemIds: string[]) {
  return { cart: itemIds };
}

async function whenCheckoutIsPerformed(cart: { cart: string[] }) {
  return await request(app).post('/checkout').send(cart);
}

function thenTotalShouldBe(response: request.Response, expected: number) {
  expect(response.status).toBe(200);
  expect(response.body.total).toBe(expected);
}

function thenShouldFailWithMessage(response: request.Response, messagePart: string) {
  expect(response.status).toBe(400);
  expect(response.body.error).toContain(messagePart);
}

describe('Checkout', () => {
  it('berechnet Standardpreis ohne Rabatte', async () => {
    const cart = givenCartWithItems(peach, kiwi);
    const res = await whenCheckoutIsPerformed(cart);
    thenTotalShouldBe(res, 80); 
  });

  it('wendet Mengenrabatt auf Aepfel an', async () => {
    const cart = givenCartWithItems(apple, apple);
    const res = await whenCheckoutIsPerformed(cart);
    thenTotalShouldBe(res, 45);
  });

  it('wendet Mengenrabatt auf Bananen an', async () => {
    const cart = givenCartWithItems(banana, banana, banana);
    const res = await whenCheckoutIsPerformed(cart);
    thenTotalShouldBe(res, 130);
  });

  it('wendet Rabatt teilweise an, wenn nicht vollstaendig aufteilbar', async () => {
    const cart = givenCartWithItems(banana, banana, banana, banana);
    const res = await whenCheckoutIsPerformed(cart);
    thenTotalShouldBe(res, 180);
  });

  it('gibt Fehler bei unbekanntem Produkt zurueck', async () => {
    const cart = givenCartWithItems('unknown');
    const res = await whenCheckoutIsPerformed(cart);
    thenShouldFailWithMessage(res, 'Item unknown');
  });

  it('gibt Fehler bei leerem Item-String zurueck', async () => {
    const cart = givenCartWithItems('');
    const res = await whenCheckoutIsPerformed(cart);
    thenShouldFailWithMessage(res, 'Item unknown');
  });
});
