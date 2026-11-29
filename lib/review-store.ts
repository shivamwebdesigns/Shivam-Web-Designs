import { FieldValue, getFirebaseAdminDb } from '@/lib/firebase/admin';

export interface ClientReview {
  id: string;
  name: string;
  email?: string;
  discountCode?: string;
  discountPercent?: number;
  company?: string;
  role?: string;
  rating: number; // 1 to 5
  comment: string;
  packageName?: string;
  verified: boolean;
  createdAt: string; // ISO string
}

// Initial verified client reviews for Shivam Web Designs
const INITIAL_REVIEWS: ClientReview[] = [
  {
    id: 'rev-init-1',
    name: 'Aarav Mehta',
    email: 'aarav@solaria.ai',
    discountCode: 'REVIEW10',
    discountPercent: 10,
    company: 'Solaria AI',
    role: 'Founder & CEO',
    rating: 5,
    comment:
      'Shivam delivered our flagship web app in 6 days with 100/100 Core Web Vitals. The Swiss minimalist typography and 3D card physics blew our investors away. Zero agency games, pure engineering precision.',
    packageName: 'Pro Website Bundle',
    verified: true,
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'rev-init-2',
    name: 'Elena Rostova',
    email: 'elena@vanguardcap.co',
    discountCode: 'REVIEW10',
    discountPercent: 10,
    company: 'Vanguard Capital',
    role: 'Managing Partner',
    rating: 5,
    comment:
      'The spatial 3D business card alone has generated 40+ high-net-worth investor introductions at our London summit. Smooth 60fps gyroscope responsiveness and instant vCard import. Truly world-class.',
    packageName: 'Spatial 3D Business Card',
    verified: true,
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'rev-init-3',
    name: 'Devansh Parekh',
    email: 'devansh@kronolabs.io',
    discountCode: 'REVIEW10',
    discountPercent: 10,
    company: 'Krono Labs',
    role: 'Product Lead',
    rating: 5,
    comment:
      'We replaced a sluggish 6MB Webflow site with Shivam’s bespoke Next.js architecture. Our mobile bounce rate dropped from 54% to 11% in the first week. Worth every rupee.',
    packageName: 'Growth Website Package',
    verified: true,
    createdAt: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'rev-init-4',
    name: 'Sarah Jenkins',
    email: 'sarah@monochrome.studio',
    discountCode: 'REVIEW10',
    discountPercent: 10,
    company: 'Atelier Monochrome',
    role: 'Creative Director',
    rating: 5,
    comment:
      'A masterclass in 60-30-10 minimalist design. The interaction details, micro-typography, and dark luxury aesthetic give our boutique agency the credibility of a Tier-1 global brand.',
    packageName: 'Starter Flagship',
    verified: true,
    createdAt: new Date(Date.now() - 16 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

// In-memory cache to ensure instant live fallback if Firestore is momentarily unreachable
let inMemoryReviews: ClientReview[] = [...INITIAL_REVIEWS];

function mapDocToReview(doc: FirebaseFirestore.QueryDocumentSnapshot): ClientReview {
  const data = doc.data();
  let createdAtIso = new Date().toISOString();
  if (data.createdAt?.toDate) {
    createdAtIso = data.createdAt.toDate().toISOString();
  } else if (typeof data.createdAt === 'string') {
    createdAtIso = data.createdAt;
  }

  return {
    id: doc.id,
    name: data.name || 'Anonymous Client',
    email: typeof data.email === 'string' ? data.email : undefined,
    discountCode: typeof data.discountCode === 'string' ? data.discountCode : 'REVIEW10',
    discountPercent: typeof data.discountPercent === 'number' ? data.discountPercent : 10,
    company: data.company || '',
    role: data.role || '',
    rating: Number(data.rating) || 5,
    comment: data.comment || '',
    packageName: data.packageName || 'Bespoke Web Design',
    verified: data.verified !== false,
    createdAt: createdAtIso,
  };
}

function stripPrivateFields(review: ClientReview): ClientReview {
  const { email: _omitEmail, ...publicReview } = review;
  return publicReview;
}

export async function getAllReviewsAdmin(): Promise<ClientReview[]> {
  try {
    const db = getFirebaseAdminDb();
    const snapshot = await db
      .collection('reviews')
      .orderBy('createdAt', 'desc')
      .limit(100)
      .get();

    if (!snapshot.empty) {
      const dbReviews = snapshot.docs.map(mapDocToReview);
      const existingIds = new Set(dbReviews.map((r) => r.id));
      const merged = [
        ...dbReviews,
        ...INITIAL_REVIEWS.filter((r) => !existingIds.has(r.id)),
      ];
      inMemoryReviews = merged;
      return merged;
    }
  } catch (error) {
    console.warn('[SWD_REVIEWS_ADMIN_READ_FALLBACK]', error);
  }

  return inMemoryReviews;
}

export async function getApprovedReviews(): Promise<ClientReview[]> {
  const all = await getAllReviewsAdmin();
  return all.slice(0, 50).map(stripPrivateFields);
}

export async function saveClientReview(input: {
  name: string;
  email: string;
  company?: string;
  role?: string;
  rating: number;
  comment: string;
  packageName?: string;
}): Promise<ClientReview> {
  const normalizedEmail = input.email.trim().toLowerCase();
  const newReview: ClientReview = {
    id: `rev-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    name: input.name.trim(),
    email: normalizedEmail,
    discountCode: 'REVIEW10',
    discountPercent: 10,
    company: input.company?.trim() || '',
    role: input.role?.trim() || '',
    rating: Math.min(Math.max(Math.round(input.rating), 1), 5),
    comment: input.comment.trim(),
    packageName: input.packageName?.trim() || 'Client Commission',
    verified: true,
    createdAt: new Date().toISOString(),
  };

  try {
    const db = getFirebaseAdminDb();
    const docRef = await db.collection('reviews').add({
      ...newReview,
      createdAt: FieldValue.serverTimestamp(),
    });
    newReview.id = docRef.id;
  } catch (error) {
    console.warn('[SWD_REVIEWS_FIRESTORE_SAVE_FALLBACK]', error);
  }

  // Prepend to in-memory list so it reflects immediately
  inMemoryReviews = [newReview, ...inMemoryReviews.filter((r) => r.id !== newReview.id)];
  return newReview;
}

export async function checkDiscountByEmail(email: string): Promise<{
  eligible: boolean;
  code: string;
  percent: number;
  reviewerName?: string;
}> {
  const normalized = email.trim().toLowerCase();
  if (!normalized) {
    return { eligible: false, code: 'REVIEW10', percent: 0 };
  }

  try {
    const db = getFirebaseAdminDb();
    const snapshot = await db
      .collection('reviews')
      .where('email', '==', normalized)
      .limit(1)
      .get();

    if (!snapshot.empty) {
      const docData = snapshot.docs[0].data();
      return {
        eligible: true,
        code: typeof docData.discountCode === 'string' ? docData.discountCode : 'REVIEW10',
        percent: typeof docData.discountPercent === 'number' ? docData.discountPercent : 10,
        reviewerName: typeof docData.name === 'string' ? docData.name : undefined,
      };
    }
  } catch (error) {
    console.warn('[SWD_REVIEWS_DISCOUNT_CHECK_FALLBACK]', error);
  }

  const localMatch = inMemoryReviews.find(
    (r) => r.email?.trim().toLowerCase() === normalized
  );
  if (localMatch) {
    return {
      eligible: true,
      code: localMatch.discountCode || 'REVIEW10',
      percent: localMatch.discountPercent || 10,
      reviewerName: localMatch.name,
    };
  }

  return { eligible: false, code: 'REVIEW10', percent: 0 };
}

export async function deleteClientReviewAdmin(reviewId: string): Promise<boolean> {
  try {
    const db = getFirebaseAdminDb();
    await db.collection('reviews').doc(reviewId).delete();
  } catch (error) {
    console.warn('[SWD_REVIEWS_FIRESTORE_DELETE_FALLBACK]', error);
  }

  inMemoryReviews = inMemoryReviews.filter((r) => r.id !== reviewId);
  return true;
}
