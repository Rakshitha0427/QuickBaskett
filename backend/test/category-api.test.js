import test from 'node:test';
import assert from 'node:assert/strict';
import app, { Category, Product } from '../src/app.js';
import { normalizeCategorySlug } from '../src/category-filter.js';
import { seedCategories, seedProducts } from '../src/catalog-seed.js';

test('products API filters every category, combines search, and returns all products for Everything', async t => {
  const originalCategoryFindOne = Category.findOne;
  const originalProductFind = Product.find;
  const categoryDocs = seedCategories.map(([name]) => {
    const slug = normalizeCategorySlug(name);
    return { _id: String(seedCategories.findIndex(([n]) => n === name) + 1).padStart(24, '0'), name, slug };
  });
  const products = seedProducts.map((product, i) => ({
    ...product,
    _id: String(i + 101).padStart(24, '0'),
    category: categoryDocs.find(category => category.name === product.categoryName)._id,
    active: true,
  }));
  products.push({
    _id: '000000000000000000000999',
    name: 'Legacy Ripe Bananas',
    description: 'A product with no category reference and mixed-case category text.',
    categoryName: 'fRuItS & VeGeTaBlEs',
    active: true,
  });

  Category.findOne = async filter => categoryDocs.find(category => filter.$or.some(clause =>
    clause._id === category._id || clause.slug === category.slug || clause.name?.test(category.name))) || null;
  Product.find = query => {
    const matches = product => {
      if (query.active && product.active !== query.active) return false;
      if (query.$or && !query.$or.some(clause => {
        if (clause.category) return String(product.category || '') === String(clause.category);
        if (clause.categoryName instanceof RegExp) return clause.categoryName.test(product.categoryName || '');
        return product.categoryName === clause.categoryName;
      })) return false;
      if (query.$text) {
        const haystack = `${product.name} ${product.description || ''}`.toLowerCase();
        if (!haystack.includes(query.$text.$search.toLowerCase())) return false;
      }
      return true;
    };
    return { limit() { return this; }, sort() { return Promise.resolve(products.filter(matches)); } };
  };
  t.after(() => {
    Category.findOne = originalCategoryFindOne;
    Product.find = originalProductFind;
  });

  const server = app.listen(0, '127.0.0.1');
  await new Promise(resolve => server.once('listening', resolve));
  t.after(() => new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve())));
  const base = `http://127.0.0.1:${server.address().port}/api/products`;

  for (const category of categoryDocs) {
    for (const url of [
      `${base}?categoryId=${category._id}`,
      `${base}?category=${encodeURIComponent(category.name.toUpperCase())}`,
      `${base}?category=${encodeURIComponent(category.slug)}`,
    ]) {
      const response = await fetch(url);
      assert.equal(response.status, 200, url);
      const result = await response.json();
      assert.ok(result.length > 0, `${category.name} has seeded products`);
      assert.ok(result.every(product => normalizeCategorySlug(product.categoryName) === category.slug), `${category.name} returns no other category`);
    }
  }

  const combined = await (await fetch(`${base}?category=${encodeURIComponent('fruits & vegetables')}&q=mango`)).json();
  assert.deepEqual(combined.map(product => product.name), ['Alphonso Mangoes']);
  const everything = await (await fetch(base)).json();
  assert.equal(everything.length, products.length);
});
