import { products } from '../mocks/products';

// Only ids and quantities are stored in the browser. Names, prices and photos
// always come from the current product list.
export function getCart() {
  let saved;
  try {
    saved = JSON.parse(localStorage.getItem('cart') || '[]');
  } catch {
    return [];
  }
  if (!Array.isArray(saved)) return [];

  return saved.flatMap(({ id, quantity }) => {
    const product = products.find(item => item.id === id);
    return product && product.price !== null && quantity > 0 ? [{ ...product, quantity }] : [];
  });
}

export function saveCart(items) {
  if (items.length === 0) {
    localStorage.removeItem('cart');
  } else {
    localStorage.setItem('cart', JSON.stringify(items.map(({ id, quantity }) => ({ id, quantity }))));
  }
  // Tells the navbar to refresh its count
  window.dispatchEvent(new Event('storage'));
}

export function addToCart(product) {
  const cart = getCart();
  const existing = cart.find(item => item.id === product.id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  saveCart(cart);
}

export function getCartTotal(items) {
  return items.reduce((total, item) => total + item.price * item.quantity, 0);
}
