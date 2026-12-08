
export default function Loading() {
  return (
    <main className="flex min-h-svh items-center justify-center px-4 pb-8 pt-28 sm:px-6 sm:pb-12 sm:pt-32 lg:px-8">
      <div className="w-full max-w-6xl animate-pulse">
        {/* Reset Progress */}
        <div className="mb-6">
          <div className="h-10 w-36 rounded-xl bg-muted/20" />
        </div>

        {/* Page Heading */}
        <section className="mb-8 sm:mb-10">
          <div className="h-3 w-20 rounded bg-muted/20 sm:h-4 sm:w-24" />

          <div className="mt-4 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="w-full">
              <div className="h-9 w-64 max-w-full rounded-lg bg-muted/20 sm:h-11 sm:w-80 lg:h-12" />

              <div className="mt-4 space-y-3">
                <div className="h-3 w-full max-w-2xl rounded bg-muted/20 sm:h-4" />
                <div className="h-3 w-4/5 max-w-xl rounded bg-muted/20 sm:h-4" />
              </div>
            </div>

            <div className="h-9 w-28 rounded-xl border border-border bg-muted/10" />
          </div>
        </section>

        {/* Filters */}
        <div className="mb-6 flex flex-wrap gap-2 sm:mb-8">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="h-10 w-20 rounded-lg border border-border bg-muted/10"
            />
          ))}
        </div>

        {/* Projects Grid */}
        <section className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
          {Array.from({ length: 2 }).map((_, index) => (
            <article
              key={index}
              className="overflow-hidden rounded-2xl border border-border bg-background/70 shadow-lg"
            >
              {/* Preview */}
              <div className="relative flex aspect-[16/9] items-center justify-center border-b border-border bg-muted/10">
                <div className="size-16 rounded-2xl bg-muted/20 sm:size-20" />

                <div className="absolute left-3 top-3 h-7 w-20 rounded-lg bg-muted/20" />
                <div className="absolute right-3 top-3 h-7 w-24 rounded-lg bg-muted/20" />
              </div>

              {/* Information */}
              <div className="flex flex-col p-4 sm:p-5">
                <div className="h-6 w-36 rounded bg-muted/20" />
                <div className="mt-2 h-3 w-44 rounded bg-muted/20" />

                <div className="mt-5 space-y-3">
                  <div className="h-3 w-full rounded bg-muted/20" />
                  <div className="h-3 w-full rounded bg-muted/20" />
                  <div className="h-3 w-4/5 rounded bg-muted/20" />
                </div>

                {/* Technologies */}
                <div className="mt-5">
                  <div className="mb-3 h-3 w-20 rounded bg-muted/20" />

                  <div className="flex flex-wrap gap-2">
                    {Array.from({ length: 4 }).map((_, tagIndex) => (
                      <div
                        key={tagIndex}
                        className="h-7 w-20 rounded-lg border border-border bg-muted/10"
                      />
                    ))}
                  </div>
                </div>

                {/* Details */}
                <div className="mt-5 border-t border-border pt-4">
                  <div className="h-4 w-36 rounded bg-muted/20" />
                </div>

                {/* Project Button */}
                <div className="mt-5 h-11 w-full rounded-lg bg-muted/20" />
              </div>
            </article>
          ))}
        </section>

        {/* Bottom Navigation */}
        <div className="mt-8 flex flex-col-reverse gap-3 sm:mt-10 sm:flex-row sm:justify-center">
          <div className="h-11 w-full rounded-lg bg-muted/20 sm:w-36" />
          <div className="h-11 w-full rounded-lg bg-muted/20 sm:w-44" />
        </div>
      </div>
    </main>
  );
}
