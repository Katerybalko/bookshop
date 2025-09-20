import { toggleInCart, saveCart } from './cart';

export default function createBookCard(book, cartSet, onCartChange) {
  const {
    id, title, authors, rating, ratingsCount, description, price, thumbnail
  } = book;

  const card = document.createElement('article');
  card.className = 'book-card';

  card.innerHTML = `
    <img src="${thumbnail}" alt="${title}">
    <div class="book-info">
      <p class="authors">${authors.join(', ') || 'Unknown author'}</p>
      <h4 class="title">${title}</h4>
      ${rating ? `
        <div class="rating">
          <span class="stars">${'★'.repeat(Math.round(rating))}${'☆'.repeat(5 - Math.round(rating))}</span>
          <span class="reviews">${ratingsCount?.toLocaleString() || 0} review${(ratingsCount||0)===1?'':'s'}</span>
        </div>` : ''}
      ${description ? `<p class="description">${description}</p>` : ''}
      ${price ? `<div class="price">${price.startsWith('$') ? price : '$'+price}</div>` : ''}
      <button class="buy-btn">${cartSet.has(id) ? 'In the cart' : 'Buy now'}</button>
    </div>
  `;

  const btn = card.querySelector('.buy-btn');
  btn.addEventListener('click', () => {
    const newSet = toggleInCart(id);
    btn.textContent = newSet.has(id) ? 'In the cart' : 'Buy now';
    onCartChange && onCartChange(newSet.size);
  });

  return card;
}
