// Loads the book list from data/books.json
export async function loadBooks() {
  const res = await fetch('data/books.json');
  if (!res.ok) throw new Error('Could not load data/books.json');
  return res.json();
}
