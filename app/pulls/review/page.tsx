import type { Metadata } from 'next';
import { Check, Trash2 } from 'lucide-react';
import ConfirmSubmit from '@/components/ConfirmSubmit';
import { fieldClass } from '@/components/HostLeadForm';
import SiteFooter from '@/components/SiteFooter';
import SiteHeader from '@/components/SiteHeader';
import { listPulls, type Pull } from '@/lib/pulls';
import { isReviewer, MIN_PASSWORD_LENGTH, reviewConfigured } from '@/lib/pullsReview';
import { approve, remove, signIn, signOut } from './actions';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Review pulls',
  robots: { index: false, follow: false },
};

const dateFormat = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
  timeZone: 'America/New_York',
});

const buttonBase =
  'inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-4 py-3 text-sm font-bold uppercase tracking-[0.06em] transition-colors';

function PullDetails({ pull }: { pull: Pull }) {
  return (
    <div className="space-y-1 text-sm">
      <p className="font-bold text-white">{pull.card ?? <span className="text-white/45">No card name</span>}</p>
      <p className="text-white/65">{pull.name ?? 'Anonymous'}</p>
      <p className="text-white/65">{pull.locationName}</p>
      <p className="text-white/45">{dateFormat.format(new Date(pull.createdAt))}</p>
    </div>
  );
}

function PullPhoto({ pull }: { pull: Pull }) {
  return (
    <a href={pull.imageUrl} target="_blank" rel="noreferrer" className="block bg-ink">
      {/* eslint-disable-next-line @next/next/no-img-element -- full photo for review, not worth optimizing */}
      <img src={pull.imageUrl} alt="Submitted pull" className="aspect-[3/4] w-full object-contain" />
    </a>
  );
}

function SignIn({ wrong }: { wrong: boolean }) {
  return (
    <form action={signIn} className="card-surface mx-auto max-w-sm space-y-4 p-6">
      <label className="block text-sm font-bold text-white/85" htmlFor="password">
        Review password
      </label>
      <input
        id="password"
        name="password"
        type="password"
        required
        autoComplete="current-password"
        className={fieldClass}
      />
      {wrong && <p className="text-sm font-bold text-flare">That password is not right.</p>}
      <button type="submit" className={`${buttonBase} w-full bg-bolt text-ink hover:bg-bolt-600`}>
        Sign in
      </button>
    </form>
  );
}

export default async function ReviewPage({ searchParams }: { searchParams: Promise<{ wrong?: string }> }) {
  const { wrong } = await searchParams;
  const signedIn = await isReviewer();
  const [pending, approved] = signedIn
    ? await Promise.all([listPulls('pending'), listPulls('approved')])
    : [[], []];

  return (
    <>
      <SiteHeader />

      <main className="mx-auto max-w-6xl px-4 pb-20 pt-28">
        <div className="mb-8 flex items-center justify-between gap-4">
          <h1 className="display text-3xl md:text-4xl">Review pulls</h1>
          {signedIn && (
            <form action={signOut}>
              <button type="submit" className="text-sm font-semibold text-white/60 underline hover:text-white">
                Sign out
              </button>
            </form>
          )}
        </div>

        {!reviewConfigured() ? (
          <p className="card-surface p-6 text-white/70">
            Set <code className="font-mono text-bolt">PULLS_ADMIN_PASSWORD</code> in Vercel to turn on
            reviewing. It must be at least {MIN_PASSWORD_LENGTH} characters.
          </p>
        ) : !signedIn ? (
          <SignIn wrong={wrong === '1'} />
        ) : (
          <>
            <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-bolt">
              Waiting for review ({pending.length})
            </h2>
            {pending.length === 0 ? (
              <p className="mb-12 text-white/60">Nothing waiting. You are all caught up.</p>
            ) : (
              <div className="mb-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {pending.map((pull) => (
                  <div key={pull.id} className="card-surface overflow-hidden">
                    <PullPhoto pull={pull} />
                    <div className="space-y-4 p-4">
                      <PullDetails pull={pull} />
                      <div className="flex gap-2">
                        <form action={approve} className="flex flex-1">
                          <input type="hidden" name="id" value={pull.id} />
                          <button type="submit" className={`${buttonBase} bg-mint text-ink hover:bg-mint/85`}>
                            <Check size={16} /> Approve
                          </button>
                        </form>
                        <form action={remove} className="flex flex-1">
                          <input type="hidden" name="id" value={pull.id} />
                          <input type="hidden" name="status" value="pending" />
                          <ConfirmSubmit
                            message="Reject and delete this photo?"
                            className={`${buttonBase} bg-flare/20 text-flare hover:bg-flare/30`}
                          >
                            <Trash2 size={16} /> Reject
                          </ConfirmSubmit>
                        </form>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-bolt">
              On the wall ({approved.length})
            </h2>
            {approved.length === 0 ? (
              <p className="text-white/60">Nothing approved yet.</p>
            ) : (
              <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                {approved.map((pull) => (
                  <div key={pull.id} className="card-surface overflow-hidden">
                    <PullPhoto pull={pull} />
                    <div className="space-y-3 p-3">
                      <PullDetails pull={pull} />
                      <form action={remove} className="flex">
                        <input type="hidden" name="id" value={pull.id} />
                        <input type="hidden" name="status" value="approved" />
                        <ConfirmSubmit
                          message="Take this pull off the wall and delete it?"
                          className={`${buttonBase} bg-white/10 text-white/70 hover:bg-flare/20 hover:text-flare`}
                        >
                          <Trash2 size={14} /> Remove
                        </ConfirmSubmit>
                      </form>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </main>

      <SiteFooter />
    </>
  );
}
