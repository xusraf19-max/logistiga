export function escapeRegex(value = '') {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function buildSearchRegex(search) {
  if (!search || !String(search).trim()) return null;
  return new RegExp(escapeRegex(String(search).trim()), 'i');
}

export function buildPaginationAndSort(query, allowedSortFields, defaultSortField = 'createdAt') {
  const page = Math.max(1, parseInt(query.page, 10) || 1);
  const limit = Math.min(100, Math.max(1, parseInt(query.limit, 10) || 10));
  const skip = (page - 1) * limit;

  const requestedField = allowedSortFields.includes(query.sortBy)
    ? query.sortBy
    : defaultSortField;
  const sortOrder = query.sortOrder === 'asc' ? 1 : -1;

  return {
    page,
    limit,
    skip,
    sort: { [requestedField]: sortOrder }
  };
}

export function formatPaginatedResponse(items, total, page, limit) {
  const totalPages = Math.max(1, Math.ceil(total / limit));
  return {
    items,
    pagination: {
      total,
      page,
      limit,
      totalPages,
      hasNext: page < totalPages,
      hasPrev: page > 1
    }
  };
}
