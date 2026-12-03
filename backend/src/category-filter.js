export function normalizeCategorySlug(value = '') {
  return String(value)
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function escapeRegex(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function buildCategoryLookupFilter(value, isObjectId = false) {
  const raw = String(value || '').trim();
  const filters = [
    { slug: normalizeCategorySlug(raw) },
    { name: new RegExp(`^${escapeRegex(raw)}$`, 'i') },
  ];
  if (isObjectId) filters.unshift({ _id: raw });
  return { $or: filters };
}

export function buildProductCategoryFilter(category) {
  const filters = [];
  if (category?._id) filters.push({ category: category._id });
  if (category?.name) {
    filters.push({ categoryName: new RegExp(`^${escapeRegex(category.name.trim())}$`, 'i') });
  }
  if (category?.slug) filters.push({ categoryName: category.slug });
  return filters.length ? { $or: filters } : { _id: null };
}

export function buildProductsMongoQuery({ category, categoryToken = '', isObjectId = false, search = '' } = {}) {
  const query = { active: true };
  if (category) Object.assign(query, buildProductCategoryFilter(category));
  else if (categoryToken) {
    const raw = String(categoryToken).trim();
    query.$or = [
      { categoryName: new RegExp(`^${escapeRegex(raw)}$`, 'i') },
      { categoryName: normalizeCategorySlug(raw) },
      ...(isObjectId ? [{ category: raw }] : []),
    ];
  }
  if (search) query.$text = { $search: String(search).slice(0, 100) };
  return query;
}
