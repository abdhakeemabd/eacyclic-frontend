/**
 * Lightweight sessionStorage bridge replacing react-router-dom location.state
 * for Buy Now / Checkout handoffs in Next.js App Router.
 */
const CHECKOUT_STATE_KEY = 'eacyclic_checkout_state';

export function setCheckoutState(state) {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(CHECKOUT_STATE_KEY, JSON.stringify(state || {}));
  } catch {
    // Ignore storage quota errors
  }
}

export function getCheckoutState() {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.sessionStorage.getItem(CHECKOUT_STATE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function clearCheckoutState() {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.removeItem(CHECKOUT_STATE_KEY);
  } catch {
    // Ignore storage errors
  }
}
