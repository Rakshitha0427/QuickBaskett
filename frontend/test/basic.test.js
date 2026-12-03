import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('storefront contains product details, customer, admin, delivery and checkout routes', async () => {
  const source = await readFile(new URL('../src/App.jsx', import.meta.url), 'utf8');
  for (const route of ['/products/:id', '/checkout', '/orders/:id', '/admin', '/delivery', '/support']) assert.ok(source.includes(`path="${route}"`), `Missing route ${route}`);
});

test('checkout UI only offers demo payment methods', async () => {
  const source = await readFile(new URL('../src/App.jsx', import.meta.url), 'utf8');
  assert.match(source, /Cash on delivery/);
  assert.match(source, /Demo online payment/);
  assert.doesNotMatch(source, /name="cardNumber"|name="cvv"/);
});

test('frontend API requests attach bearer tokens and send JSON bodies', async () => {
  const source = await readFile(new URL('../src/api.js', import.meta.url), 'utf8');
  assert.match(source, /Authorization: `Bearer \$\{token\}`/);
  assert.match(source, /'Content-Type': 'application\/json'/);
});

test('admin can assign delivery partners from a protected staff view', async () => {
  const source = await readFile(new URL('../src/App.jsx', import.meta.url), 'utf8');
  assert.ok(source.includes('path="/admin/assignments"'));
  assert.ok(source.includes('/admin/orders/${order._id}/assignment'));
  assert.ok(source.includes('Delivery assignments'));
  assert.ok(source.includes('path="/admin/catalog"'));
  assert.ok(source.includes('Catalog management'));
});
