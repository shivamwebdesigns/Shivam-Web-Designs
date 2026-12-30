export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      className="mx-auto w-full max-w-7xl px-5 py-12 sm:px-10 sm:py-16 lg:px-14"
    >
      <span className="sr-only">Loading page content</span>
      <div aria-hidden="true" className="space-y-8">
        <section className="flex min-h-[46svh] flex-col justify-center gap-5">
          <div className="skeleton-shimmer h-3 w-28 rounded-full" />
          <div className="skeleton-shimmer h-10 w-full max-w-2xl rounded-lg sm:h-14" />
          <div className="skeleton-shimmer h-10 w-4/5 max-w-xl rounded-lg sm:h-14" />
          <div className="space-y-2 pt-2">
            <div className="skeleton-shimmer h-3 w-full max-w-xl rounded-full" />
            <div className="skeleton-shimmer h-3 w-4/5 max-w-lg rounded-full" />
          </div>
          <div className="flex flex-wrap gap-3 pt-2">
            <div className="skeleton-shimmer h-11 w-36 rounded-xl" />
            <div className="skeleton-shimmer h-11 w-32 rounded-xl" />
          </div>
        </section>

        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((item) => (
            <div
              key={item}
              className="space-y-5 rounded-2xl border border-white/[0.08] p-5 sm:p-6"
            >
              <div className="skeleton-shimmer aspect-[16/10] w-full rounded-xl" />
              <div className="skeleton-shimmer h-4 w-2/3 rounded-full" />
              <div className="space-y-2">
                <div className="skeleton-shimmer h-3 w-full rounded-full" />
                <div className="skeleton-shimmer h-3 w-4/5 rounded-full" />
              </div>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
