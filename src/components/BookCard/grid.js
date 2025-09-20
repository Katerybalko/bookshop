import createBookCard from './card';

export const LOAD_STEP = 6;

export function createBookGrid(onLoadMore) {
  const gridEl = document.createElement('main');
  gridEl.className = 'books-grid';

  const loadMoreBtn = document.createElement('button');
  loadMoreBtn.className = 'load-more';
  loadMoreBtn.textContent = 'Load more';
  loadMoreBtn.addEventListener('click', () => onLoadMore && onLoadMore());

  function setLoading(val){
    loadMoreBtn.disabled = !!val;
    loadMoreBtn.textContent = val ? 'Loading…' : 'Load more';
  }

  return { gridEl, loadMoreBtn, setLoading };
}

export function renderBooks(gridEl, books, cartSet, onCartChange) {
  gridEl.innerHTML = '';
  books.forEach(b => gridEl.appendChild(createBookCard(b, cartSet, onCartChange)));
}
