import Link from "next/link";

export default function PlayPage() {
  return (
    <div className="min-h-screen bg-cream px-5 py-20 text-center font-saas text-ink">
      <p className="font-display text-3xl">Matchmaking arrives next</p>
      <p className="mx-auto mt-4 max-w-md text-ink-soft/75">
        Connect Coinbase Wallet, pick a tier, and queue—the live lobby will
        mount here at threewisemen.cc/play.
      </p>
      <Link
        href="/"
        className="mt-10 inline-block text-sm font-semibold uppercase tracking-widest text-jade underline-offset-4 hover:underline"
      >
        Back to home
      </Link>
    </div>
  );
}
