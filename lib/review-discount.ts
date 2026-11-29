export interface ReviewDiscountInfo {
  code: string;
  percent: number;
  email: string;
  name?: string;
  unlockedAt: string;
}

const DISCOUNT_KEY = 'swd-review-discount';
const PROFILE_KEY = 'swd-client-profile';
const CART_KEY = 'swd-cart';

export function getLocalReviewDiscount(): ReviewDiscountInfo | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(DISCOUNT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed.percent === 'number' && parsed.percent > 0 && parsed.email) {
      return parsed as ReviewDiscountInfo;
    }
  } catch (_) {}
  return null;
}

export function unlockLocalReviewDiscount(input: {
  code?: string;
  percent?: number;
  email: string;
  name?: string;
}) {
  if (typeof window === 'undefined' || !input.email) return;
  const info: ReviewDiscountInfo = {
    code: input.code || 'REVIEW10',
    percent: input.percent || 10,
    email: input.email.trim().toLowerCase(),
    name: input.name?.trim(),
    unlockedAt: new Date().toISOString(),
  };

  try {
    localStorage.setItem(DISCOUNT_KEY, JSON.stringify(info));

    // Sync name & email into profile & cart so checkout fields auto-populate seamlessly
    const rem = localStorage.getItem('swd-remember-profile');
    if (rem !== 'false') {
      const profRaw = localStorage.getItem(PROFILE_KEY);
      const prof = profRaw ? JSON.parse(profRaw) : {};
      localStorage.setItem(
        PROFILE_KEY,
        JSON.stringify({
          ...prof,
          name: input.name?.trim() || prof.name || '',
          email: info.email,
        })
      );
    }

    const cartRaw = localStorage.getItem(CART_KEY);
    if (cartRaw) {
      const cart = JSON.parse(cartRaw);
      localStorage.setItem(
        CART_KEY,
        JSON.stringify({
          ...cart,
          clientName: cart.clientName || input.name?.trim() || '',
          clientEmail: info.email,
        })
      );
    }

    window.dispatchEvent(new CustomEvent('swd-discount-unlocked', { detail: info }));
    window.dispatchEvent(new Event('swd-cart-change'));
    window.dispatchEvent(new CustomEvent('swd-review-submitted'));
  } catch (_) {}
}
