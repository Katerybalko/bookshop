import createHeader from './components/Header/header';
import createSlider from './components/Slider/slider';
import createCategories from './components/Categories/categories';
import { createBookGrid, renderBooks, LOAD_STEP } from './components/BookCard/grid';
import { fetchBooks } from './api/books';
import { getCartCount, getCartSet } from './components/BookCard/cart';

const CATEGORIES = [
  'Architecture','Art','Biography','Business','Crafts & Hobbies','Drama','Fiction',
  'Food & Drink','Health & Wellbeing','History & Politics','Humor','Poetry',
  'Psychology','Science','Technology','Travel & Maps'
];

export default async function App(root) {
  // STATE
  let state = {
    category: CATEGORIES[0],
    startIndex: 0,
    books: [],
    cart: getCartSet()
  };

  // LAYOUT
  const header = createHeader(getCartCount());
  const hero = createSlider([
    '/images/slide1.jpg',
    '/images/slide2.jpg',
    '/images/slide3.jpg'
  ]);
  const content = document.createElement('div');
  content.className = 'content';

  const aside = createCategories(CATEGORIES, state.category, async (newCat) => {
    state.category = newCat;
    state.startIndex = 0;
    state.books = [];
    await loadAndRender(true);
  });

  const { gridEl, loadMoreBtn, setLoading } = createBookGrid(async () => {
    await loadAndRender(false);
  });

  content.appendChild(aside);
  const booksContainer = document.createElement('div');
  booksContainer.className = 'books-container';
  booksContainer.appendChild(gridEl);
  booksContainer.appendChild(loadMoreBtn);
  content.appendChild(booksContainer);

  root.appendChild(header);
  root.appendChild(hero);
  root.appendChild(content);

  // LOAD INITIAL
  await loadAndRender(true);

  async function loadAndRender(reset) {
    try {
      setLoading(true);
      const data = await fetchBooks(state.category, state.startIndex, LOAD_STEP);
      state.startIndex += LOAD_STEP;
      state.books = reset ? data : [...state.books, ...data];
      renderBooks(gridEl, state.books, state.cart, (cartCount) => {
        // обновить бейджик в хедере
        header.updateCart(cartCount);
      });
      // скрыть кнопку, если больше нечего грузить (Google Books не всегда даёт totalItems точно;
      // ориентируемся на < LOAD_STEP, чтобы не показывать лишнюю кнопку)
      loadMoreBtn.style.display = (data.length < LOAD_STEP) ? 'none' : 'flex';
    } finally {
      setLoading(false);
    }
  }
}

