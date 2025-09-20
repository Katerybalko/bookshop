const KEY = 'bookshop_cart_ids';

export function getCartSet() {
  try {
    const raw = localStorage.getItem(KEY);
    return new Set(raw ? JSON.parse(raw) : []);
  } catch {
    return new Set();
  }
}
export function saveCart(set) {
  localStorage.setItem(KEY, JSON.stringify(Array.from(set)));
}
export function toggleInCart(id) {
  const set = getCartSet();
  set.has(id) ? set.delete(id) : set.add(id);
  saveCart(set);
  return set;
}
export function getCartCount() {
  return getCartSet().size;
}
