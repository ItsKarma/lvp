/**
 * Sign-in for the Pull Wall review page. There is one password, set in the
 * PULLS_ADMIN_PASSWORD environment variable. Changing it signs everyone out.
 *
 * Guessing is the risk, so the length rule below is the main defense: a long
 * random password cannot be guessed no matter how many tries someone gets.
 */
import { createHmac, timingSafeEqual } from 'node:crypto';
import { cookies } from 'next/headers';

export const REVIEW_COOKIE = 'pulls_review';

/** Reviewing stays off until the password is at least this long. */
export const MIN_PASSWORD_LENGTH = 16;

function configuredPassword() {
  const password = process.env.PULLS_ADMIN_PASSWORD;
  return password && password.length >= MIN_PASSWORD_LENGTH ? password : null;
}

function sessionToken() {
  const password = configuredPassword();
  if (!password) return null;
  return createHmac('sha256', password).update('pull-wall-review').digest('hex');
}

function same(a: string, b: string) {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  return left.length === right.length && timingSafeEqual(left, right);
}

export function reviewConfigured() {
  return configuredPassword() !== null;
}

export function passwordMatches(attempt: string) {
  const password = configuredPassword();
  return password !== null && same(attempt, password);
}

export async function startReviewSession() {
  const token = sessionToken();
  if (!token) return;
  (await cookies()).set(REVIEW_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 30,
  });
}

export async function endReviewSession() {
  (await cookies()).delete(REVIEW_COOKIE);
}

export async function isReviewer() {
  const token = sessionToken();
  const cookie = (await cookies()).get(REVIEW_COOKIE)?.value;
  return Boolean(token && cookie && same(cookie, token));
}
