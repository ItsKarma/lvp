'use server';

import { revalidatePath } from 'next/cache';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { approvePull, deletePull, type PullStatus } from '@/lib/pulls';
import { endReviewSession, isReviewer, passwordMatches, startReviewSession } from '@/lib/pullsReview';

export async function signIn(formData: FormData) {
  const password = formData.get('password');
  if (typeof password === 'string' && passwordMatches(password)) {
    await startReviewSession();
    redirect('/pulls/review');
  }
  // Slow down guessing, and leave a trail in the Vercel logs.
  const ip = (await headers()).get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown';
  console.warn(`Pull Wall review: wrong password from ${ip}`);
  await new Promise((resolve) => setTimeout(resolve, 1500));
  redirect('/pulls/review?wrong=1');
}

export async function signOut() {
  await endReviewSession();
  redirect('/pulls/review');
}

async function requireReviewer() {
  if (!(await isReviewer())) throw new Error('Not signed in');
}

/** The wall and the homepage both show pulls. */
function refreshWall() {
  revalidatePath('/pulls');
  revalidatePath('/');
}

export async function approve(formData: FormData) {
  await requireReviewer();
  await approvePull(String(formData.get('id')));
  refreshWall();
  revalidatePath('/pulls/review');
}

export async function remove(formData: FormData) {
  await requireReviewer();
  const status: PullStatus = formData.get('status') === 'approved' ? 'approved' : 'pending';
  await deletePull(String(formData.get('id')), status);
  if (status === 'approved') refreshWall();
  revalidatePath('/pulls/review');
}
