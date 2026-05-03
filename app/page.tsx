import type { ReactNode } from "react";
import Link from "next/link";

const NAV = [
  { href: "#play", label: "Play" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#tiers", label: "Tiers" },
  { href: "#fairness", label: "Fairness" },
];

export default function HomePage() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Ambient prairie + Tencent-style mesh */}
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_120%_80%_at_50%_-20%,rgb(232_217_196),transparent_55%),radial-gradient(ellipse_90%_60%_at_100%_20%,rgb(143_168_148_/_0.28),transparent_50%),radial-gradient(ellipse_70%_50%_at_0%_80%,rgb(154_178_247_/_0.15),transparent_55%)]" />
      <div
        className="pointer-events-none fixed inset-0 opacity-[0.35]"
        style={{ backgroundImage: "var(--background-image-noise)" }}
      />

      <header className="sticky top-0 z-50 border-b border-white/35 bg-[rgb(250_246_239_/_0.85)] backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5">
          <Link
            href="/"
            className="font-display text-xl tracking-tight text-ink md:text-2xl"
          >
            Three Wise Men
          </Link>
          <nav className="hidden gap-8 text-[13px] font-medium uppercase tracking-[0.12em] text-ink-soft/85 md:flex">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="transition hover:text-jade"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <Link
            href="/play"
            id="cta-header"
            className="rounded-full bg-ink px-5 py-2 text-xs font-semibold uppercase tracking-wider text-cream shadow-lg transition hover:bg-ink-soft"
          >
            Play now
          </Link>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section
          id="play"
          className="relative mx-auto max-w-6xl px-5 pb-20 pt-12 md:pb-28 md:pt-16"
        >
          <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16">
            <div className="relative z-10">
              <p className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/40 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-soft/80">
                <span className="h-1.5 w-1.5 rounded-full bg-jade" />
                Skill-based deduction · Base
              </p>
              <h1 className="mt-5 font-display text-[clamp(2.5rem,6vw,3.85rem)] font-medium leading-[1.05] text-ink">
                You see{" "}
                <span className="text-gradient-brand">their</span> numbers.
                They see{" "}
                <span className="italic text-jade dark:text-jade">
                  yours
                </span>
                . Nobody sees{" "}
                <span className="decoration-gold underline decoration-[3px] decoration-gold/50 underline-offset-4">
                  their own
                </span>
                .
              </h1>
              <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-ink-soft/80 md:text-lg">
                A three-player asymmetric information game rooted in formal
                logic and opponent modeling—not chance. Deduce before your
                tablemates do, or hold your peace and let the prairie wind
                take the pot.
              </p>
              <blockquote className="mt-8 border-l-[3px] border-gold pl-5 font-display text-lg italic leading-snug text-ink-soft md:text-xl">
                &ldquo;Deduce or lose.&rdquo;
              </blockquote>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  href="/play"
                  className="ring-luxury inline-flex rounded-full bg-gradient-to-r from-jade to-[#287a72] px-8 py-3 text-sm font-bold uppercase tracking-widest text-cream shadow-lg transition hover:brightness-[1.06]"
                >
                  Coinbase Wallet — enter queue
                </Link>
                <Link
                  href="#how-it-works"
                  className="text-sm font-semibold uppercase tracking-widest text-ink-soft/70 underline-offset-4 hover:text-jade hover:underline"
                >
                  Read the tableau
                </Link>
              </div>
              <dl className="mt-11 grid gap-6 sm:grid-cols-3">
                <MetricStat label="Players" value="3" hint="exactly" />
                <MetricStat
                  label="Standard pool"
                  value="9"
                  suffix="Ⓤ"
                  hint="3 USDC each"
                />
                <MetricStat label="Turn clock" value="90" suffix="s" hint="per move" />
              </dl>
            </div>

            {/* Illustration — three figures, cards outward */}
            <div className="relative mx-auto flex w-full max-w-md justify-center lg:mx-0 lg:max-w-none">
              <div className="hero-ring absolute -inset-4 rounded-[2rem] blur-sm md:-inset-6" />
              <div className="glass-panel-dark relative mx-auto aspect-[4/5] w-full max-w-[380px] overflow-hidden rounded-[1.65rem] p-8 ring-1 ring-white/15 md:aspect-[10/11] md:max-w-[420px]">
                <ThreeFiguresGraphic />
              </div>
              <OperatedRibbon />
            </div>
          </div>
        </section>

        {/* Explainer */}
        <section
          id="how-it-works"
          className="relative scroll-mt-20 border-y border-ink/[0.06] bg-gradient-to-br from-[#eef2eb] via-cream to-wheat py-16 md:py-24"
        >
          <div className="mx-auto max-w-6xl px-5">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl text-ink md:text-4xl">
                Plain-dealing play, Tencent-grade tooling
              </h2>
              <p className="mt-3 text-ink-soft/75">
                We pair enterprise clarity with Midwestern candor—the rules
                are knowable front to back.
              </p>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              <StepCard
                step="Observe"
                body="Two opponent numbers sit in front of you. Your own card stays folded—friends at the barn can&apos;t spoil it."
                accent="from-[#dfe8fb] to-cream"
              />
              <StepCard
                step="Reason"
                body='Every public declaration tightens everyone&apos;s model. Misstate a proof you cannot justify, and you forfeit—instantly.'
                accent="from-cream to-[#dbece8]"
              />
              <StepCard
                step="Declare"
                body={`First correct "I am highest/lowest at X" under entailed constraints wins—recorded on-chain for full replay.`}
                accent="from-[#eae3f6] to-cream"
              />
            </div>

            <div className="mt-14 rounded-2xl border border-ink/[0.08] bg-white/70 p-6 shadow-sm md:flex md:items-start md:gap-10 md:p-10">
              <div className="font-display text-4xl leading-none text-jade">&ldquo;</div>
              <div>
                <p className="text-[15px] leading-relaxed text-ink-soft/85 md:text-base">
                  Common-knowledge riddles—like variants of the Three Wise Men
                  puzzle—sit at the heart of how groups coordinate when each
                  person holds a private fragment of truth. Here, that textbook
                  story becomes a timed, verifiable duel you can replay move
                  for move.
                </p>
                <p className="mt-4 text-xs uppercase tracking-[0.2em] text-ink-soft/50">
                  Game theory bookshelf · reproducible solver on GitHub
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Mechanics strip */}
        <section className="relative py-16 md:py-22">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-2 lg:gap-14">
            <div className="glass-panel rounded-2xl p-8 md:p-10">
              <h3 className="font-display text-2xl text-ink md:text-[1.75rem]">
                Declarations you can legally stand behind
              </h3>
              <ul className="mt-6 space-y-4 text-[15px] leading-relaxed text-ink-soft/88">
                <li>
                  <span className="font-semibold text-ink">
                    Not highest —
                  </span>{" "}
                  only when logic rules out holding the maximum.
                </li>
                <li>
                  <span className="font-semibold text-ink">
                    Not lowest —
                  </span>{" "}
                  the symmetric floor case.
                </li>
                <li>
                  <span className="font-semibold text-ink">
                    Exact —
                  </span>{" "}
                  call your number as highest <em>or</em> lowest when the live
                  constraint set entails it uniquely.
                </li>
                <li>
                  <span className="font-semibold text-ink">Pass —</span>when
                  you truly cannot strengthen the common knowledge further.
                </li>
              </ul>
              <p className="mt-6 rounded-xl bg-ink/[0.04] px-4 py-3 text-sm text-ink-soft/78">
                After three straight passes across the players, timers tighten
                to sudden-death—then redraw rules apply if restraint repeats.
              </p>
            </div>
            <div className="flex flex-col gap-6">
              <div className="glass-panel rounded-2xl p-8">
                <h3 className="font-display text-xl text-ink md:text-2xl">
                  What lives on-chain
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft/80">
                  Commit–reveal assignment root, hashed visibility lattice, every
                  declaration with timestamps, PIOL-aligned payout roots, and an
                  auditable replay bundle for validators.
                </p>
                <ul className="mt-5 grid gap-2 text-sm font-medium text-ink-soft">
                  <RowCheck text="Winner-takes-most with charity + treasury carve-outs" />
                  <RowCheck text="Draw path refunds net pool symmetrically" />
                  <RowCheck text="Sudden-death & timeout handling encoded in rounds" />
                </ul>
              </div>
              <div className="rounded-2xl border border-white/55 bg-[linear-gradient(135deg,rgb(18_46_71_/_0.92),rgb(13_34_62_/_0.95))] p-8 text-cream shadow-xl">
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-wheat">
                  Typical settlement model
                </p>
                <div className="mt-5 grid gap-3 text-sm font-medium leading-snug">
                  <RatioRow role="Winner" pct="70%" note="net after charity/treasury" />
                  <RatioRow role="Second" pct="15%" />
                  <RatioRow role="Charity routing" pct="10%" muted note="of gross pool" />
                  <RatioRow role="Treasury" pct="5%" muted note="of gross pool" />
                  <RatioRow role="Eliminated proof" pct="—" faded note="0% payout" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Tiers table */}
        <section id="tiers" className="scroll-mt-20 bg-ink-soft py-16 text-cream md:py-24">
          <div className="mx-auto max-w-6xl px-5">
            <h2 className="font-display text-3xl md:text-[2.35rem]">
              Skill ladders & prairie stakes
            </h2>
            <p className="mt-2 max-w-xl text-[15px] text-cream/65">
               Entry fees widen with number range—Novice afternoons through
               Expert prairie nights—all matched by rating gates.
             </p>
            <div className="mt-10 overflow-hidden rounded-[1.25rem] border border-white/12 bg-[rgb(255_255_255_/_0.04)]">
              <div className="hidden grid-cols-5 gap-px bg-white/15 text-[11px] font-bold uppercase tracking-widest text-wheat md:grid">
                <div className="bg-ink-soft/90 px-4 py-3">Tier</div>
                <div className="bg-ink-soft/90 px-4 py-3">Range</div>
                <div className="bg-ink-soft/90 px-4 py-3">Entry each</div>
                <div className="bg-ink-soft/90 px-4 py-3">Pool</div>
                <div className="bg-ink-soft/90 px-4 py-3">Avg. length</div>
              </div>
              <TierRow tier="Novice" range="1–30" entry="1 Ⓤ" pool="3 Ⓤ" length="3–6 turns" />
              <TierRow tier="Standard" range="1–100" entry="3 Ⓤ" pool="9 Ⓤ" length="5–12 turns" />
              <TierRow tier="Advanced" range="1–500" entry="10 Ⓤ" pool="30 Ⓤ" length="8–20 turns" />
              <TierRow tier="Expert" range="1–1000" entry="25 Ⓤ" pool="75 Ⓤ" length="12–30 turns" highlight />
            </div>
          </div>
        </section>

        {/* Fairness */}
        <section id="fairness" className="scroll-mt-20 py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-5">
            <h2 className="font-display text-3xl text-ink md:text-4xl">
              Honest dealing, deterministic validation
            </h2>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              <div className="glass-panel rounded-2xl p-8">
                <h3 className="text-[11px] font-bold uppercase tracking-[0.22em] text-jade">
                  Randomness
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft/82">
                  Round seeds bind to base randomness artifacts, epoch roots,
                  and your game identifier before assignments commit—nothing
                  winks at insiders early.
                </p>
              </div>
              <div className="glass-panel rounded-2xl p-8">
                <h3 className="text-[11px] font-bold uppercase tracking-[0.22em] text-jade">
                  Validation quorum
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft/82">
                  Independent runners replay every declaration inside the same
                  constraint solver pinned to Git. Three agrees sign the attestation
                  that feeds PIOL payouts.
                </p>
              </div>
              <div className="glass-panel rounded-2xl p-8">
                <h3 className="text-[11px] font-bold uppercase tracking-[0.22em] text-jade">
                  Front-running guard
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft/82">
                  Contracts enforce seated turn order. Encrypted/private reveal
                  paths keep spectator miners from snapping answers before moves
                  clear (full transparency tiers opt into raw exposure by design).
                </p>
              </div>
              <div className="glass-panel rounded-2xl p-8">
                <h3 className="text-[11px] font-bold uppercase tracking-[0.22em] text-jade">
                  Collusion calculus
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft/82">
                  Cheeky teaming still has to satisfy entails at validation.
                  Bluffing collapses once replay fails—losers donate their seat to charity math.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Progression teaser */}
        <section className="border-t border-ink/[0.06] bg-cream pb-12 pt-12">
          <div className="mx-auto max-w-6xl px-5">
            <h2 className="font-display text-2xl text-ink md:text-3xl">
              Ratings, heirloom badges & Sunday prairie ladder
             </h2>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-ink-soft/78 md:text-[15px]">
              Elo resets from 1200 with wins weighted by opponent averages; gates unlock
              tiers from Novice through Expert as you climb.
              ParticipationRegistry NFT achievements—from First Blood to Charitable Contributor—tell the story honestly.
              Sundays open Swiss into single-elim with a deeper charity carve so the porch light stays hospitality-bright.</p>

            <ul className="mt-8 flex flex-wrap gap-3">
              {[
                "+30 / −20 core swings · +5 for second chairs",
                "Swiss Sundays · spectator rail at launch cadence",
              ].map((t) => (
                <li
                  key={t}
                  className="rounded-full border border-ink/[0.08] bg-white/70 px-4 py-2 text-[12px] font-medium text-ink-soft/85 shadow-sm"
                >
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Frontend preview */}
        <section className="border-t border-ink/[0.06] bg-gradient-to-b from-wheat/[0.45] to-cream pb-24 pt-16">
          <div className="mx-auto max-w-6xl px-5">
            <h2 className="font-display text-3xl text-ink md:text-4xl">
              The table layout you&apos;ll play
            </h2>
            <p className="mt-3 max-w-2xl text-ink-soft/75">
               Optional frontend solver overlays your narrowing band so greenhorns learn the rhythm toggled off later for purists.</p>

            <div className="mt-10 rounded-[1.5rem] border border-white/65 bg-[#f7f7fc] p-6 shadow-inner md:p-10">
              <TableMockUi />
              <p className="mt-5 text-center text-xs uppercase tracking-[0.16em] text-ink-soft/45">
                Screencasts + VO walkthrough arriving with launch build
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-ink/[0.08] bg-ink pb-14 pt-10 text-cream/70">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="font-display text-2xl text-cream">
              Three Wise Men
            </p>
            <p className="mt-4 max-w-md text-sm leading-relaxed">
              Operated by Hated By Many LLC (Wyoming). Not gambling—a skill duel
              in logic. Base network. Proceeds routed per protocol charity &
              treasury policy.
             </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="https://github.com"
                className="text-xs font-semibold uppercase tracking-[0.15em] text-gold underline-offset-2 hover:underline"
              >
                Open solver · tests
              </Link>
              <span className="text-cream/30">｜</span>
              <span className="text-xs uppercase tracking-[0.15em]">
                Compliance & PIOL notes (TNP)
              </span>
            </div>
          </div>
          <Link
            href="/play"
            className="inline-flex justify-center rounded-full bg-gradient-to-br from-[#f2e6cf] via-cream to-wheat px-10 py-3 text-sm font-bold uppercase tracking-[0.2em] text-ink-soft shadow-lg transition hover:brightness-[1.03]"
          >
            Pull up to /play
          </Link>
        </div>
        <p className="mx-auto mt-12 max-w-6xl px-5 text-[11px] text-cream/40">
           © {new Date().getFullYear()} Three Wise Men / threewisemen.cc — version 1.0 spec baseline.
        </p>
      </footer>
    </div>
  );
}

function MetricStat({
  label,
  value,
  suffix,
  hint,
}: {
  label: string;
  value: string;
  suffix?: string;
  hint: string;
}) {
  return (
    <div className="rounded-2xl border border-ink/[0.06] bg-white/65 px-4 py-5 shadow-[0_10px_30px_rgb(15_42_71_/_0.06)]">
      <dt className="text-[10px] font-bold uppercase tracking-[0.18em] text-ink-soft/45">
        {label}
      </dt>
      <dd className="mt-2 font-display text-[2rem] leading-none text-ink">
        {value}
        {suffix ? (
          <span className="text-lg tracking-tight text-ink-soft">{suffix}</span>
        ) : null}
      </dd>
      <p className="mt-2 text-[11px] text-ink-soft/55">{hint}</p>
    </div>
  );
}

function StepCard({
  step,
  body,
  accent,
}: {
  step: string;
  body: string;
  accent: string;
}) {
  return (
    <div
      className={`rounded-2xl border border-white/60 bg-gradient-to-br ${accent} p-8 shadow-[0_22px_50px_rgb(11_19_36_/_0.08)]`}
    >
      <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-ink-soft/50">
        {step}
      </p>
      <p className="mt-5 text-[15px] leading-relaxed text-ink-soft/88">
        {body}
      </p>
    </div>
  );
}

function RowCheck({ text }: { text: string }) {
  return (
    <li className="flex items-start gap-2">
      <span className="mt-1 inline-block size-4 shrink-0 rounded-full bg-jade/20 text-center text-[10px] leading-4 text-jade">
        ✓
      </span>
      <span>{text}</span>
    </li>
  );
}

function RatioRow({
  role,
  pct,
  muted,
  faded,
  note,
}: {
  role: string;
  pct: string;
  muted?: boolean;
  faded?: boolean;
  note?: string;
}) {
  return (
    <div className={`flex justify-between gap-4 border-b border-white/[0.08] pb-2 ${muted ? "text-cream/75" : ""} ${faded ? "text-cream/50" : ""}`}>
      <span>{role}</span>
      <span className="text-right">
        {pct}{" "}
        {note ? (
          <span className="block text-[11px] font-normal text-wheat/60">
            {note}
          </span>
        ) : null}
      </span>
    </div>
  );
}

function TierRow({
  tier,
  range,
  entry,
  pool,
  length,
  highlight,
}: {
  tier: string;
  range: string;
  entry: string;
  pool: string;
  length: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`grid gap-px border-t border-white/10 md:grid-cols-5 ${
        highlight ? "bg-gold/25" : "bg-transparent"
      }`}
    >
      <div className="flex justify-between px-4 py-4 md:block md:bg-ink-soft/70">
        <span className="text-xs font-semibold uppercase tracking-wider text-gold md:text-sm">
          {tier}
        </span>
      </div>
      <TierCell mob="Range">{range}</TierCell>
      <TierCell mob="Entry">{entry}</TierCell>
      <TierCell mob="Pool">{pool}</TierCell>
      <TierCell className="md:border-none" mob="Avg. length">{length}</TierCell>
    </div>
  );
}

function TierCell({
  children,
  className = "",
  mob,
}: {
  children: ReactNode;
  className?: string;
  mob: string;
}) {
  return (
    <div
      className={`flex items-center justify-between border-t border-white/10 px-4 py-3 text-sm text-cream/85 md:block md:bg-ink-soft/65 md:border-t-0 md:py-4 ${className}`}
    >
      <span className="text-[11px] font-bold uppercase tracking-widest text-cream/40 md:hidden">
        {mob}
      </span>
      <span>{children}</span>
    </div>
  );
}

function OperatedRibbon() {
  return (
    <div className="absolute -bottom-2 right-6 max-w-[200px] rotate-2 rounded-xl border border-gold/50 bg-[linear-gradient(165deg,#fff9ed,#fdeed2)] px-4 py-2 text-[10px] font-bold uppercase leading-tight tracking-[0.12em] text-ink-soft shadow-lg md:right-0">
       Hated By Many LLC · Wyoming operations
      <span className="mt-1 block font-semibold tracking-normal normal-case text-ink-soft/70">
        Version 1.0 · Spec April 2026
       </span>
    </div>
  );
}

function ThreeFiguresGraphic() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-6">
      <p className="text-center font-display text-sm italic text-wheat/80">
        Shadows at dusk — cards face outward
       </p>
      <svg
        viewBox="0 0 360 340"
        className="animate-float-soft w-[92%]"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden
      >
        <defs>
          <linearGradient id="g-card" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f7efe1" />
            <stop offset="100%" stopColor="#d9c7a8" />
          </linearGradient>
          <linearGradient id="g-silhouette" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#27324d" />
            <stop offset="100%" stopColor="#0f1628" />
          </linearGradient>
          <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="8" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <ellipse cx="180" cy="300" rx="130" ry="28" fill="rgb(0 0 0 / 0.35)" />
        {/* Left */}
        <g transform="translate(42 96) rotate(-12 60 170)">
          <path
            d="M60 0 C92 42 118 146 126 268 L-6 268 C14 154 38 76 60 0Z"
            fill="url(#g-silhouette)"
            opacity="0.94"
          />
          <rect
            x="-12"
            y="78"
            width="144"
            height="108"
            rx="10"
            fill="url(#g-card)"
            stroke="#c9a227"
            strokeWidth="2"
          />
          <text x="60" y="142" textAnchor="middle" className="fill-[#243044] font-sans text-[32px]" style={{ fontSize: "32px", fontWeight: "700", fontFamily: "system-ui" }}>
            ?
          </text>
          <circle cx="-20" cy="42" r="22" fill="url(#g-silhouette)" />
        </g>
        {/* Center */}
        <g transform="translate(128 74)">
          <path
            d="M60 0 C100 54 132 174 146 294 L-26 294 C12 174 42 108 60 0Z"
            fill="url(#g-silhouette)"
            opacity="0.98"
          />
          <rect
            x="-8"
            y="84"
            width="154"
            height="116"
            rx="12"
            fill="url(#g-card)"
            stroke="#76c7bb"
            strokeWidth="2.5"
            filter="url(#softGlow)"
          />
          <text x="72" y="152" textAnchor="middle" fill="#243044" fontSize="38" fontWeight="700">
            ?
          </text>
          <circle cx="74" cy="42" r="26" fill="url(#g-silhouette)" />
        </g>
        {/* Right — mirrored stance, numbered card angled toward spectators */}
        <g transform="translate(248 104) rotate(11 72 154) scale(-1 1) translate(-120 0)">
          <path
            d="M60 0 C92 42 118 146 126 268 L-6 268 C14 154 38 76 60 0Z"
            fill="url(#g-silhouette)"
            opacity="0.93"
          />
          <rect
            x="8"
            y="72"
            width="144"
            height="112"
            rx="10"
            fill="url(#g-card)"
            stroke="#94aef4"
            strokeWidth="2"
          />
          <text
            x="80"
            y="142"
            textAnchor="middle"
            fill="#1f3853"
            fontSize="34"
            fontWeight="700"
            fontFamily="system-ui,sans-serif"
          >
            ?
          </text>
          <circle cx="146" cy="38" r="22" fill="url(#g-silhouette)" />
        </g>
      </svg>
      <p className="text-center text-[11px] leading-relaxed text-cream/50">
        You hold the unknowable center; flankers tilt their cards toward the table edge.
       </p>
    </div>
  );
}

function TableMockUi() {
  return (
    <pre className="overflow-x-auto rounded-xl border border-ink/[0.08] bg-white p-4 font-mono text-[11px] leading-relaxed text-ink-soft shadow-sm md:p-6 md:text-xs">
      {`+------------------------------------------------------------+
| GAME #1284  | Turn: Alice  | Timer: 0:58   | Pool: 9 USDC |
+------------------------------------------------------------+
|                                                              |
|  YOU SEE:                                                    |
|     Bob ··· 47         Carol ··· 73                          |
|                                                              |
|  +--------------------------------------------------------+  |
|  | YOUR NUMBER: ???                                       |  |
|  | Possible range: [ 1 ─────────────●──────────── 100 ]   |  |
|  | (solver assist optional · toggles mid-game)            |  |
|  +--------------------------------------------------------+  |
|                                                              |
|  DECLARATIONS                                                |
|  T1 Carol — pass                                             |
|  T2 Alice — "I am not lowest" ✓ queued                     |
|  T3 Bob   — awaiting chain…                                  |
|                                                              |
| [ Not highest ] [ Not lowest ] [ Exact #: ___ ] [ Pass ]      |
+------------------------------------------------------------+`}
    </pre>
  );
}
