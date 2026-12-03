import test from 'node:test';
import assert from 'node:assert/strict';
import { categorySearchHref, isCategorySelected, normalizeCategorySlug } from '../src/category-utils.js';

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

test('all category links have stable IDs or normalized name fallback tokens', () => {
  for (const [name, slug] of categories) {
    assert.equal(normalizeCategorySlug(name), slug, name);
    assert.equal(categorySearchHref({ name }), `/search?category=${slug}`, name);
    assert.equal(isCategorySelected({ name }, { categoryToken: slug }), true, name);
  }
});

test('API-backed category chips use IDs and retain an active search term when switching', () => {
  const category = { _id: '507f1f77bcf86cd799439011', name: 'Fruits & vegetables', slug: 'fruits-vegetables' };
  assert.equal(categorySearchHref(category), '/search?categoryId=507f1f77bcf86cd799439011');
  assert.equal(categorySearchHref(category, 'red apple'), '/search?q=red+apple&categoryId=507f1f77bcf86cd799439011');
  assert.equal(isCategorySelected(category, { categoryId: category._id }), true);
  assert.equal(isCategorySelected(category, { categoryId: 'another-id' }), false);
});

test('Everything removes only the category filter and keeps the search query', () => {
  assert.equal(categorySearchHref(null, 'milk'), '/search?q=milk');
  assert.equal(categorySearchHref(null), '/search');
});
