// Rendering helpers (uses textContent so book data can't inject HTML)
const el = (tag, cls, text) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text !== undefined) n.textContent = text;
  return n;
};

export function renderBooks(list, books) {
  list.replaceChildren(...books.map(b => {
    const li = el('li', 'book');
    li.append(el('h2', '', b.title), el('p', 'by', b.author));
    li.append(el('span', 'meta', `${b.category} · ${b.year < 0 ? Math.abs(b.year) + ' BC' : b.year}`));
    li.append(el('p', 'desc', b.description));
    if (b.url) {
      const a = el('a', '', 'Read book');
      a.href = b.url; a.target = '_blank'; a.rel = 'noopener';
      li.append(a);
    }
    return li;
  }));
}

export function renderChips(box, cats, active, onPick) {
  box.replaceChildren(...cats.map(c => {
    const b = el('button', '', c);
    b.type = 'button';
    b.setAttribute('aria-pressed', c === active);
    b.onclick = () => onPick(c);
    return b;
  }));
}
