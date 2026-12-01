import { getFirebaseAdminDb } from '@/lib/firebase/admin';

const memoryUsedCoupons = new Set<string>();

function makeKey(code: string, email: string): string {
  return `${code.trim().toUpperCase()}::${email.trim().toLowerCase()}`;
}

export async function hasCouponBeenUsed(code: string, email: string): Promise<boolean> {
  if (!email) return false;
  const key = makeKey(code, email);
  if (memoryUsedCoupons.has(key)) return true;

  const db = getFirebaseAdminDb();
  if (!db) return false;

  try {
    const doc = await db.collection('coupon_redemptions').doc(key).get();
    if (doc.exists) {
      memoryUsedCoupons.add(key);
      return true;
    }
  } catch {
    // Fallback to memory set on transient DB errors
  }
  return false;
}

export async function markCouponUsed(code: string, email: string): Promise<void> {
  if (!email) return;
  const normalizedCode = code.trim().toUpperCase();
  const normalizedEmail = email.trim().toLowerCase();
  const key = makeKey(normalizedCode, normalizedEmail);
  memoryUsedCoupons.add(key);

  const db = getFirebaseAdminDb();
  if (!db) return;

  try {
    await db.collection('coupon_redemptions').doc(key).set({
      code: normalizedCode,
      email: normalizedEmail,
      redeemedAt: new Date().toISOString(),
    });
  } catch {
    // Keep memory lock even if Firestore write fails
  }
}
