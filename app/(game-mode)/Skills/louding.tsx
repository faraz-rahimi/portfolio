export default function Loading() {
  return (
    <main className="flex min-h-svh items-center justify-center px-4 pb-8 pt-28 sm:px-6 sm:pb-12 sm:pt-32 lg:px-8">
      <div className="w-full max-w-6xl animate-pulse">
        {/* Reset Button */}
        <div className="mb-6">
          <div className="h-9 w-32 rounded-xl bg-muted/20" />
        </div>

        {/* Page Heading */}
        <div className="mb-8 flex flex-col gap-3 sm:mb-10">
          <div className="h-9 w-64 max-w-full rounded-lg bg-muted/20 sm:h-11 sm:w-80" />
          <div className="h-4 w-full max-w-2xl rounded bg-muted/20" />
          <div className="h-4 w-3/4 max-w-lg rounded bg-muted/20" />
        </div>

        {/* Skills Content */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
          {/* Skills List Skeleton */}
          <section className="rounded-2xl border border-border bg-background/70 p-4 shadow-lg sm:p-6">
            <div className="mb-5 flex items-center justify-between">
              <div className="flex flex-col gap-2">
                <div className="h-5 w-32 rounded bg-muted/20" />
                <div className="h-3 w-40 rounded bg-muted/20" />
              </div>

              <div className="size-5 rounded bg-muted/20" />
            </div>

            {/* Categories */}
            <div className="mb-5 flex flex-wrap gap-2">
              {Array.from({ length: 6 }).map((_, index) => (
                <div key={index} className="h-9 w-16 rounded-lg bg-muted/20" />
              ))}
            </div>

            {/* Skills Grid */}
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {Array.from({ length: 9 }).map((_, index) => (
                <div
                  key={index}
                  className="flex min-h-20 flex-col items-center justify-center gap-2 rounded-xl border border-border p-3"
                >
                  <div className="size-5 rounded bg-muted/20" />
                  <div className="h-3 w-16 max-w-full rounded bg-muted/20" />
                </div>
              ))}
            </div>

            <div className="mt-4 h-3 w-28 rounded bg-muted/20" />
          </section>

          {/* Skill Explorer Skeleton */}
          <section className="flex flex-col rounded-2xl border border-border bg-background/70 p-4 shadow-lg sm:p-6">
            <div className="mb-5 flex items-center justify-between">
              <div className="flex flex-col gap-2">
                <div className="h-5 w-32 rounded bg-muted/20" />
                <div className="h-3 w-36 rounded bg-muted/20" />
              </div>

              <div className="h-3 w-12 rounded bg-muted/20" />
            </div>

            <div className="flex flex-1 flex-col rounded-xl border border-border bg-muted/5 p-5 sm:p-7">
              <div className="mb-5 size-14 rounded-2xl bg-muted/20" />

              <div className="mb-3 h-3 w-20 rounded bg-muted/20" />

              <div className="h-7 w-36 rounded bg-muted/20" />

              <div className="mt-3 h-6 w-28 rounded-full bg-muted/20" />

              <div className="mt-5 space-y-3">
                <div className="h-3 w-full rounded bg-muted/20" />
                <div className="h-3 w-full rounded bg-muted/20" />
                <div className="h-3 w-2/3 rounded bg-muted/20" />
              </div>

              <div className="mt-auto flex items-center gap-2 pt-8">
                <div className="size-2 rounded-full bg-muted/20" />
                <div className="h-3 w-44 rounded bg-muted/20" />
              </div>
            </div>

            <div className="mt-4 h-3 w-48 rounded bg-muted/20" />
          </section>
        </div>

        {/* Mission Buttons */}
        <div className="mt-8 flex flex-col-reverse gap-3 sm:mt-10 sm:flex-row sm:justify-center">
          <div className="h-11 w-full rounded-lg bg-muted/20 sm:w-28" />
          <div className="h-11 w-full rounded-lg bg-muted/20 sm:w-40" />
        </div>
      </div>
    </main>
  );
}
