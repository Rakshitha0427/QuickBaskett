import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildCategoryLookupFilter,
  buildProductCategoryFilter,
  buildProductsMongoQuery,
  normalizeCategorySlug,
} from '../src/category-filter.js';
import { seedCategories, seedProducts } from '../src/catalog-seed.js';

const categories = [
  ['Fruits & vegetables', 'fruits-vegetables'],
  ['Dairy & breakfast', 'dairy-breakfast'],
  ['Snacks & drinks', 'snacks-drinks'],
  ['Grocery & kitchen', 'grocery-kitchen'],
  ['Personal care', 'personal-care'],
  ['Household essentials', 'household-essentials'],
  ['Beauty', 'beauty'],
  ['Baby care', 'baby-care'],
  ['Stationery', 'stationery'],
  ['Pet supplies', 'pet-supplies'],
];

test('every stored category name resolves to the same normalized slug', () => {
  for (const [name, slug] of categories) {
    assert.equal(normalizeCategorySlug(name), slug, name);
    assert.deepEqual(buildCategoryLookupFilter(slug).$or[0], { slug });
  }
});

test('category product filters include the category reference and case-insensitive legacy name', () => {
  for (const [name, slug] of categories) {
    const filter = buildProductCategoryFilter({ _id: `id-${slug}`, name, slug });
    assert.deepEqual(filter.$or[0], { category: `id-${slug}` }, name);
    assert.equal(filter.$or[1].categoryName.source, `^${name}$`, name);
    assert.equal(filter.$or[1].categoryName.flags, 'i', name);
    assert.deepEqual(filter.$or[2], { categoryName: slug }, name);
  }
});

test('category, search, and Everything filters compose without replacing each other', () => {
  const category = { _id: 'category-id', name: 'Fruits & vegetables', slug: 'fruits-vegetables' };
  const combined = buildProductsMongoQuery({ category, search: 'apple' });
  assert.equal(combined.active, true);
  assert.equal(combined.$or[0].category, category._id);
  assert.equal(combined.$text.$search, 'apple');

  const everything = buildProductsMongoQuery();
  assert.deepEqual(everything, { active: true });
  const searchEverything = buildProductsMongoQuery({ search: 'milk' });
  assert.equal(searchEverything.$text.$search, 'milk');
  assert.equal(searchEverything.$or, undefined);
});

test('older links with category names and ID links are both resolved', () => {
  const byName = buildCategoryLookupFilter('FRUITS & VEGETABLES');
  assert.equal(byName.$or[0].slug, 'fruits-vegetables');
  assert.equal(byName.$or[1].name.flags, 'i');
  const byId = buildCategoryLookupFilter('507f1f77bcf86cd799439011', true);
  assert.deepEqual(byId.$or[0], { _id: '507f1f77bcf86cd799439011' });
});

test('demo products are assigned to every database category with a matching item symbol', () => {
  assert.equal(seedCategories.length, 10);
  assert.equal(seedProducts.length, 30);
  for (const [name, slug] of categories) {
    const categoryProducts = seedProducts.filter(product => normalizeCategorySlug(product.categoryName) === slug);
    assert.ok(categoryProducts.length > 0, `${name} has at least one seeded product`);
    for (const product of categoryProducts) {
      assert.ok(product.image, `${product.name} has an item symbol`);
      const filter = buildProductCategoryFilter({ _id: slug, name, slug });
      assert.equal(filter.$or[0].category, slug);
      assert.equal(normalizeCategorySlug(product.categoryName), slug);
    }
  }
  for (const expected of ['Crisp Red Apples', 'Organic Bananas', 'Nagpur Oranges', 'Vine Tomatoes', 'Red Onions', 'Baby Potatoes', 'Fresh Carrots']) {
    assert.ok(seedProducts.some(product => product.name === expected), `Missing ${expected}`);
  }
  for (const [name, image] of Object.entries({ 'Crisp Red Apples': '🍎', 'Organic Bananas': '🍌', 'Nagpur Oranges': '🍊', 'Vine Tomatoes': '🍅', 'Red Onions': '🧅', 'Baby Potatoes': '🥔', 'Fresh Carrots': '🥕' })) {
    assert.equal(seedProducts.find(product => product.name === name)?.image, image, `${name} image matches the item`);
  }
});
