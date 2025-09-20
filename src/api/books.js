// Google Books API helper
const API = 'https://www.googleapis.com/books/v1/volumes';

export async function fetchBooks(category, startIndex = 0, maxResults = 6) {
  const q = encodeURIComponent(`subject:${category}`);
  const url = `${API}?q=${q}&printType=books&langRestrict=en&orderBy=relevance&startIndex=${startIndex}&maxResults=${maxResults}`;
  const res = await fetch(url);
  const json = await res.json();

  const items = (json.items || []).map((it) => {
    const v = it.volumeInfo || {};
    const s = it.saleInfo || {};
    const price = s?.listPrice?.amount != null
      ? `${s.listPrice.amount.toFixed(2)} ${s.listPrice.currencyCode || 'USD'}`
      : null;

    return {
      id: it.id,
      title: v.title || 'Untitled',
      authors: v.authors || [],
      description: v.description || '',
      rating: v.averageRating || null,
      ratingsCount: v.ratingsCount || null,
      thumbnail: v.imageLinks?.thumbnail || v.imageLinks?.smallThumbnail || '/images/placeholder.jpg',
      price
    };
  });

  return items;
}



