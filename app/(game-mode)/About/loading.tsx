export default function Loading() {
  return (
    <main className="flex min-h-svh items-center justify-center px-4 pb-8 pt-28 sm:px-6 sm:pb-12 sm:pt-32 lg:px-8">
      <div className="w-full max-w-6xl animate-pulse">
        {/* Reset Progress */}
        <div className="mb-6">
          <div className="h-10 w-36 rounded-xl bg-muted/20" />
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 md:grid-cols-2 md:gap-14">
          {/* Introduction Skeleton */}
          <section className="flex flex-col gap-4 sm:gap-5">
            <div className="h-3 w-20 rounded bg-muted/20 sm:h-4 sm:w-24" />

            <div className="h-9 w-56 max-w-full rounded-lg bg-muted/20 sm:h-11 sm:w-72 lg:h-12" />

            <div className="space-y-3">
              <div className="h-3 w-full max-w-lg rounded bg-muted/20 sm:h-4" />
              <div className="h-3 w-full max-w-lg rounded bg-muted/20 sm:h-4" />
              <div className="h-3 w-5/6 max-w-md rounded bg-muted/20 sm:h-4" />
              <div className="h-3 w-full max-w-lg rounded bg-muted/20 sm:h-4" />
              <div className="h-3 w-2/3 max-w-sm rounded bg-muted/20 sm:h-4" />
            </div>

            {/* Skills Tags */}
            <div className="flex flex-wrap gap-2 pt-1">
              {Array.from({ length: 4 }).map((_, index) => (
                <div
                  key={index}
                  className="h-7 w-20 rounded-full border border-border bg-muted/10"
                />
              ))}
            </div>
          </section>

          {/* Interactive Card Skeleton */}
          <section className="w-full rounded-2xl border border-border bg-background/70 p-4 shadow-lg sm:p-6 lg:p-7">
            {/* Card Header */}
            <div className="mb-5 flex items-center justify-between gap-3 sm:mb-6">
              <div className="flex flex-col gap-2">
                <div className="h-4 w-36 rounded bg-muted/20 sm:h-5 sm:w-44" />
                <div className="h-3 w-32 rounded bg-muted/20" />
              </div>

              <div className="flex items-center gap-2">
                <div className="size-2 rounded-full bg-muted/20" />
                <div className="h-3 w-8 rounded bg-muted/20" />
              </div>
            </div>

            {/* Area Buttons */}
            <div className="mb-5 flex flex-wrap gap-2 sm:mb-6">
              {Array.from({ length: 3 }).map((_, index) => (
                <div
                  key={index}
                  className="h-10 w-28 rounded-lg border border-border bg-muted/10"
                />
              ))}
            </div>

            {/* Selected Area */}
            <div className="min-h-32 rounded-xl border border-border bg-muted/5 p-4 sm:p-5">
              <div className="mb-3 flex items-center gap-3">
                <div className="size-10 rounded-lg bg-muted/20" />
                <div className="h-4 w-36 rounded bg-muted/20 sm:h-5" />
              </div>

              <div className="space-y-3">
                <div className="h-3 w-full rounded bg-muted/20 sm:h-4" />
                <div className="h-3 w-full rounded bg-muted/20 sm:h-4" />
                <div className="h-3 w-3/4 rounded bg-muted/20 sm:h-4" />
              </div>
            </div>

            <div className="mt-4 h-3 w-44 rounded bg-muted/20 sm:mt-5" />
          </section>
        </div>

        {/* Next Mission Button */}
        <div className="mt-8 flex flex-col-reverse gap-3 sm:mt-10 sm:flex-row sm:justify-center">
          <div className="h-11 w-full rounded-lg bg-muted/20 sm:w-40" />
        </div>
      </div>
    </main>
  );
}
