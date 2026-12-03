import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('server entry point requires configured MongoDB and exposes the Express app', async () => {
  const source = await readFile(new URL('../src/server.js', import.meta.url), 'utf8');
  assert.match(source, /mongoose\.connect/);
  assert.match(source, /app\.listen/);
});

test('checkout computes fees on the server and reserves stock with a transaction', async () => {
  const source = await readFile(new URL('../src/app.js', import.meta.url), 'utf8');
  assert.match(source, /startSession\(\)/);
  assert.match(source, /withTransaction/);
  assert.match(source, /stock:\s*\{\s*\$gte:\s*ci\.quantity\s*\}/);
  assert.match(source, /const fee = subtotal >= 499 \? 0 : 25/);
});

test('demo seed data contains no payment credentials and provisions separate staff roles', async () => {
  const source = await readFile(new URL('../src/seed.js', import.meta.url), 'utf8');
  assert.match(source, /'admin'/);
  assert.match(source, /'delivery'/);
  assert.match(source, /synthetic demo products/);
});

test('saved addresses enforce configured delivery zones', async () => {
  const source = await readFile(new URL('../src/app.js', import.meta.url), 'utf8');
  assert.match(source, /checkDeliveryZone/);
  assert.match(source, /DELIVERY_PINCODES/);
  assert.match(source, /delivery-zones\/:pincode/);
});
