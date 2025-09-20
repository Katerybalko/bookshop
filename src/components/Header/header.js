export default function createHeader(initialCount = 0) {
  const header = document.createElement('header');
  header.className = 'header';

  header.innerHTML = `
    <div class="logo">Bookshop</div>
    <nav class="nav">
      <a href="#">Books</a>
      <a href="#">Audiobooks</a>
      <a href="#">Stationery & Gifts</a>
      <a href="#">Blog</a>
    </nav>
    <div class="header-buttons">
      <button class="btn-icon" aria-label="Profile">👤</button>
      <button class="btn-icon" aria-label="Search">🔍</button>
      <button class="btn-icon btn-cart" aria-label="Cart">
        🛒<span class="badge">${initialCount}</span>
      </button>
    </div>
  `;

  function updateCart(count) {
    const badge = header.querySelector('.badge');
    badge.textContent = count;
    badge.style.display = count > 0 ? 'inline-block' : 'none';
  }
  updateCart(initialCount);

  return Object.assign(header, { updateCart });
}
