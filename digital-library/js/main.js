import { loadBooks } from './data.js';
import { filterBooks, categories } from './search.js';
import { renderBooks, renderChips } from './ui.js';

const $ = id => document.getElementById(id);
let books = [], category = 'All';

function update() {
  const shown = filterBooks(books, $('search').value, category);
  renderBooks($('list'), shown);
  renderChips($('filters'), categories(books), category, c => { category = c; update(); });
  $('count').textContent = `${shown.length} of ${books.length} books`;
  $('empty').hidden = shown.length > 0;
}

try {
  books = await loadBooks();
  $('search').addEventListener('input', update);
  update();
} catch (e) {
  $('count').textContent = e.message + '. Open the site through GitHub Pages or a local server.';
}
