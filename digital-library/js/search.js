// Filtering logic
export function filterBooks(books, query, category) {
  const q = query.trim().toLowerCase();
  return books.filter(b =>
    (category === 'All' || b.category === category) &&
    (!q || `${b.title} ${b.author}`.toLowerCase().includes(q))
  );
}
export function categories(books) {
  return ['All', ...new Set(books.map(b => b.category))];
}
