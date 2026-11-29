/**
 * A proof slot with nothing real in it yet.
 *
 * Salty Home Services is the only engagement we can point at, so every other
 * proof slot on the site renders this instead: a muted dashed card that says
 * `[placeholder]` out loud. It is deliberately visible — an empty slot that
 * admits it is empty is worth more than an invented client, and it keeps the
 * layout honest while Romas decides what can be published.
 *
 * The literal `[placeholder]` always renders. Do not add a variant that hides
 * it.
 */
export function PlaceholderCard({ children }: { children: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-primary/30 bg-background px-6 py-7">
      <p className="font-sans text-[15px] leading-relaxed text-body/60">
        <span className="font-semibold text-body/70">[placeholder]</span> {children}
      </p>
    </div>
  );
}
