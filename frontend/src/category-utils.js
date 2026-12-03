export function normalizeCategorySlug(value = '') {
  return String(value)
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export function categorySearchHref(category, searchTerm = '') {
  const params = new URLSearchParams();
  if (searchTerm.trim()) params.set('q', searchTerm.trim());
  if (category?._id) params.set('categoryId', category._id);
  else if (category?.name) params.set('category', category.slug || normalizeCategorySlug(category.name));
  const query = params.toString();
  return `/search${query ? `?${query}` : ''}`;
}

export function isCategorySelected(category, { categoryId = '', categoryToken = '' } = {}) {
  if (categoryId) return String(category?._id || '') === String(categoryId);
  if (!categoryToken) return false;
  const token = normalizeCategorySlug(categoryToken);
  return token === normalizeCategorySlug(category?.slug || category?.name || '');
}
