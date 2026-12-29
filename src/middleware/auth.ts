import type { Request, Response, NextFunction } from 'express';
import { eq } from 'drizzle-orm';
import { adminAuth } from '../lib/firebase-admin.ts';
import { verifySessionToken } from '../lib/auth-crypto.ts';
import { db } from '../db/index.ts';
import { users } from '../db/schema.ts';

export interface AuthUser {
  id?: number;
  uid: string;
  email: string;
  name: string;
  role: string;
  source: 'firebase' | 'session';
}

export interface AuthRequest extends Request {
  authUser?: AuthUser;
}

const OWNER_EMAIL = 'snvprasad24@gmail.com';

export async function upsertFirebaseUser(
  uid: string,
  email: string,
  name: string,
) {
  const normalizedEmail = email.toLowerCase().trim();
  const envAdminEmail = (process.env['ADMIN_EMAIL'] || '').toLowerCase().trim();

  const existing = await db
    .select()
    .from(users)
    .where(eq(users.email, normalizedEmail))
    .limit(1);

  if (existing[0]) {
    const shouldPromote =
      normalizedEmail === OWNER_EMAIL ||
      (envAdminEmail && normalizedEmail === envAdminEmail);
    const role = shouldPromote ? 'admin' : existing[0].role;
    const updated = await db
      .update(users)
      .set({
        uid: existing[0].uid.startsWith('local:') ? uid : existing[0].uid,
        name: existing[0].name || name,
        role,
      })
      .where(eq(users.id, existing[0].id))
      .returning();
    return updated[0]!;
  }

  const allAdmins = await db
    .select({ id: users.id })
    .from(users)
    .where(eq(users.role, 'admin'))
    .limit(1);

  const isAdmin =
    normalizedEmail === OWNER_EMAIL ||
    (envAdminEmail && normalizedEmail === envAdminEmail) ||
    allAdmins.length === 0;

  const inserted = await db
    .insert(users)
    .values({
      uid,
      email: normalizedEmail,
      name: name || normalizedEmail.split('@')[0] || 'Studio Member',
      role: isAdmin ? 'admin' : 'viewer',
    })
    .onConflictDoUpdate({
      target: users.uid,
      set: { email: normalizedEmail },
    })
    .returning();

  return inserted[0]!;
}

export const requireAdmin = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Authentication required. Please sign in.' });
    return;
  }

  const token = authHeader.slice('Bearer '.length).trim();
  if (!token) {
    res.status(401).json({ error: 'Authentication token is empty.' });
    return;
  }

  // Path 1: Custom server-signed HMAC bearer session token
  if (token.startsWith('arche.')) {
    const session = verifySessionToken(token);
    if (!session) {
      res.status(401).json({ error: 'Session expired or invalid. Please sign in again.' });
      return;
    }
    if (session.role !== 'admin' && session.role !== 'editor') {
      res.status(403).json({ error: 'Forbidden: Studio admin access required.' });
      return;
    }
    req.authUser = {
      id: session.userId,
      uid: `local:${session.email}`,
      email: session.email,
      name: session.name,
      role: session.role,
      source: 'session',
    };
    next();
    return;
  }

  // Path 2: Firebase ID Token verification
  try {
    const decoded = await adminAuth.verifyIdToken(token);
    const email = decoded.email ?? '';
    if (!email) {
      res.status(401).json({ error: 'Account email is missing from token.' });
      return;
    }
    const dbUser = await upsertFirebaseUser(
      decoded.uid,
      email,
      decoded.name ?? email.split('@')[0] ?? 'Admin',
    );
    if (dbUser.role !== 'admin' && dbUser.role !== 'editor') {
      res.status(403).json({
        error: 'This account does not have studio administrator privileges.',
      });
      return;
    }
    req.authUser = {
      id: dbUser.id,
      uid: dbUser.uid,
      email: dbUser.email,
      name: dbUser.name,
      role: dbUser.role,
      source: 'firebase',
    };
    next();
  } catch (error) {
    console.error('Error verifying authentication token:', error);
    res.status(401).json({ error: 'Invalid or expired authentication token.' });
  }
};
