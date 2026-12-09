import { db, shouldUseFallbackDb, isPgConnectionError, markDbUnavailable } from './index.ts';
import { users } from './schema.ts';
import { eq } from 'drizzle-orm';
import { getFallbackStore } from './fallbackStore.ts';

// Danh sách email mặc định có quyền Quản trị viên (kiểm tra chính xác, không dùng substring matching)
export const ADMIN_EMAILS = [
  'vanbinh198@gmail.com',
  'admin@math10.edu.vn',
  'admin@math12.edu.vn',
];

export function isAdminEmail(email?: string | null): boolean {
  if (!email) return false;
  return ADMIN_EMAILS.includes(email.trim().toLowerCase());
}

function getOrCreateUserFallback(uid: string, email: string, displayName?: string, photoURL?: string) {
  const store = getFallbackStore();
  const isDefaultAdmin = isAdminEmail(email);
  const assignedRole = isDefaultAdmin ? 'admin' : 'student';

  const existing = store.users.find((u) => u.uid === uid);
  if (existing) {
    existing.email = email;
    existing.role = existing.role === 'admin' || isDefaultAdmin ? 'admin' : existing.role;
    if (displayName) existing.displayName = displayName;
    if (photoURL) existing.photoURL = photoURL;
    return existing;
  }

  const created = {
    id: store.nextUserId++,
    uid,
    email,
    displayName: displayName || null,
    photoURL: photoURL || null,
    role: assignedRole,
    createdAt: new Date(),
  };
  store.users.push(created);
  return created;
}

export async function getOrCreateUser(uid: string, email: string, displayName?: string, photoURL?: string) {
  if (shouldUseFallbackDb()) {
    return getOrCreateUserFallback(uid, email, displayName, photoURL);
  }
  try {
    const isDefaultAdmin = isAdminEmail(email);
    const assignedRole = isDefaultAdmin ? 'admin' : 'student';

    const existing = await db.select().from(users).where(eq(users.uid, uid)).limit(1);

    if (existing.length > 0) {
      // Giữ nguyên role hiện tại nếu đã là admin
      const role = existing[0].role === 'admin' || isDefaultAdmin ? 'admin' : existing[0].role;
      const result = await db
        .update(users)
        .set({
          email,
          role,
          ...(displayName ? { displayName } : {}),
          ...(photoURL ? { photoURL } : {}),
        })
        .where(eq(users.uid, uid))
        .returning();

      return result[0];
    }

    const result = await db
      .insert(users)
      .values({
        uid,
        email,
        displayName: displayName || null,
        photoURL: photoURL || null,
        role: assignedRole,
      })
      .returning();

    return result[0];
  } catch (error) {
    if (isPgConnectionError(error)) {
      markDbUnavailable(error);
      return getOrCreateUserFallback(uid, email, displayName, photoURL);
    }
    console.error('Database query failed in getOrCreateUser:', error);
    throw new Error('Database query failed. Please try again later.', { cause: error });
  }
}

export async function getUserByUid(uid: string) {
  if (shouldUseFallbackDb()) {
    const store = getFallbackStore();
    return store.users.find((u) => u.uid === uid) || null;
  }
  try {
    const result = await db.select().from(users).where(eq(users.uid, uid)).limit(1);
    return result[0] || null;
  } catch (error) {
    if (isPgConnectionError(error)) {
      markDbUnavailable(error);
      const store = getFallbackStore();
      return store.users.find((u) => u.uid === uid) || null;
    }
    console.error('Database query failed in getUserByUid:', error);
    throw new Error('Database query failed. Please try again later.', { cause: error });
  }
}

export async function updateUserRole(uid: string, role: 'admin' | 'student') {
  if (shouldUseFallbackDb()) {
    const store = getFallbackStore();
    const user = store.users.find((u) => u.uid === uid);
    if (!user) return null;
    user.role = role;
    return user;
  }
  try {
    const result = await db
      .update(users)
      .set({ role })
      .where(eq(users.uid, uid))
      .returning();
    return result[0] || null;
  } catch (error) {
    if (isPgConnectionError(error)) {
      markDbUnavailable(error);
      const store = getFallbackStore();
      const user = store.users.find((u) => u.uid === uid);
      if (!user) return null;
      user.role = role;
      return user;
    }
    console.error('Database query failed in updateUserRole:', error);
    throw new Error('Database query failed. Please try again later.', { cause: error });
  }
}
