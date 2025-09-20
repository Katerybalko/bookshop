// src/components/BookCard/bookCard.js
export function createBookCard(book) {
  const info = book.volumeInfo;
  const sale = book.saleInfo;

  // Обложка
  const thumbnail =
    info.imageLinks?.thumbnail || "https://via.placeholder.com/150x200";

  // Автор
  const authors = info.authors ? info.authors.join(", ") : "Unknown author";

  // Заголовок
  const title = info.title || "No title";

  // Рейтинг
  const rating = info.averageRating
    ? `
      <div class="rating">
        <span class="stars">
          ${"★".repeat(Math.round(info.averageRating))}
          ${"☆".repeat(5 - Math.round(info.averageRating))}
        </span>
        <span class="reviews">${info.ratingsCount?.toLocaleString() || 0} review${
        info.ratingsCount === 1 ? "" : "s"
      }</span>
      </div>`
    : "";

  // Описание (3 строки max)
  let description = info.description || "";
  if (description.length > 150) description = description.slice(0, 150) + "...";

  // Цена
  const price = sale?.retailPrice?.amount
    ? `<p class="price">$${sale.retailPrice.amount}</p>`
    : "";

  // Карточка
  const card = document.createElement("div");
  card.classList.add("book-card");
  card.innerHTML = `
    <img src="${thumbnail}" alt="${title}">
    <p class="authors">${authors}</p>
    <h4 class="title">${title}</h4>
    ${rating}
    <p class="description">${description}</p>
    ${price}
    <button class="buy-btn">BUY NOW</button>
  `;

  // Работа с корзиной
  const buyBtn = card.querySelector(".buy-btn");
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  if (cart.find((item) => item.id === book.id)) {
    buyBtn.textContent = "IN THE CART";
  }

  buyBtn.addEventListener("click", () => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const exists = cart.find((item) => item.id === book.id);

    if (exists) {
      cart = cart.filter((item) => item.id !== book.id);
      buyBtn.textContent = "BUY NOW";
    } else {
      cart.push({ id: book.id, title });
      buyBtn.textContent = "IN THE CART";
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    const badge = document.querySelector(".badge");
    if (badge) badge.textContent = cart.length;
  });

  return card;
}


