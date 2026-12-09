export default function ContactLoading() {
  return (
    <main className="min-h-screen w-full animate-pulse bg-background py-16 text-foreground sm:py-20">
      <div className="mx-auto max-w-6xl px-5">
        {/* Progress Bar Skeleton */}
        <div className="mb-12 rounded-2xl border border-border bg-card p-5">
          <div className="mb-5 flex justify-between">
            <div className="h-4 w-28 rounded bg-muted" />
            <div className="h-4 w-10 rounded bg-muted" />
          </div>

          <div className="h-2 rounded-full bg-muted" />

          <div className="mt-6 flex justify-between gap-3">
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="h-8 w-8 rounded-full bg-muted" />
            ))}
          </div>
        </div>

        {/* Heading Skeleton */}
        <div className="mb-12 flex flex-col items-center">
          <div className="mb-4 h-4 w-24 rounded bg-muted" />

          <div className="h-10 w-64 max-w-full rounded-lg bg-muted sm:h-14 sm:w-80" />

          <div className="mt-5 h-4 w-full max-w-md rounded bg-muted" />
          <div className="mt-2 h-4 w-3/4 max-w-sm rounded bg-muted" />
        </div>

        {/* Contact Cards Skeleton */}
        <div className="grid gap-5 md:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="rounded-2xl border border-border bg-card p-6"
            >
              <div className="mb-6 flex justify-between">
                <div className="size-12 rounded-xl bg-muted" />
                <div className="size-5 rounded bg-muted" />
              </div>

              <div className="h-5 w-24 rounded bg-muted" />

              <div className="mt-3 h-4 w-40 max-w-full rounded bg-muted" />

              <div className="mt-6 h-4 w-full rounded bg-muted" />
              <div className="mt-2 h-4 w-3/4 rounded bg-muted" />
            </div>
          ))}
        </div>

        {/* Footer Skeleton */}
        <div className="mt-14 flex justify-center">
          <div className="h-4 w-56 rounded bg-muted" />
        </div>
      </div>
    </main>
  );
}
