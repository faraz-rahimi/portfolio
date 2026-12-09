function Skeleton({ className = "" }: { className?: string }) {
  return (
    <div className={`animate-pulse rounded-lg bg-muted/20 ${className}`} />
  );
}

function AboutSkeleton() {
  return (
    <section className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-8 px-4 py-10 sm:px-6 md:grid-cols-2 md:gap-10 lg:gap-14 lg:px-8">
      <div className="flex flex-col gap-5">
        <Skeleton className="h-3 w-24" />
        <Skeleton className="h-10 w-64 max-w-full sm:h-12" />

        <div className="space-y-3">
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-11/12" />
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-4/5" />
        </div>

        <div className="flex flex-wrap gap-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-7 w-20 rounded-full" />
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-background/70 p-4 shadow-lg sm:p-6 lg:p-7">
        <div className="mb-6 flex items-center justify-between">
          <div className="space-y-2">
            <Skeleton className="h-4 w-36" />
            <Skeleton className="h-3 w-28" />
          </div>
          <Skeleton className="h-4 w-12 rounded-full" />
        </div>

        <div className="mb-6 flex flex-wrap gap-2">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-10 w-28 rounded-lg" />
          ))}
        </div>

        <div className="min-h-36 rounded-xl border border-border bg-muted/5 p-4 sm:p-5">
          <div className="mb-4 flex items-center gap-3">
            <Skeleton className="size-10 rounded-lg" />
            <Skeleton className="h-4 w-36" />
          </div>

          <div className="space-y-3">
            <Skeleton className="h-3 w-full" />
            <Skeleton className="h-3 w-11/12" />
            <Skeleton className="h-3 w-3/4" />
          </div>
        </div>

        <Skeleton className="mt-5 h-3 w-48" />
      </div>
    </section>
  );
}

function SkillsSkeleton() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="mb-8 flex flex-col gap-3 sm:mb-10">
        <Skeleton className="h-3 w-20" />
        <Skeleton className="h-9 w-72 max-w-full sm:h-11" />
        <Skeleton className="h-3 w-full max-w-xl" />
        <Skeleton className="h-3 w-4/5 max-w-lg" />
      </header>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-8">
        {/* Skills List */}
        <section className="min-w-0 rounded-2xl border border-border bg-background/70 p-4 shadow-lg sm:p-6">
          <div className="mb-5 flex items-center justify-between">
            <div className="space-y-2">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-3 w-40" />
            </div>
            <Skeleton className="size-5 rounded-full" />
          </div>

          {/* Categories: All, Frontend, Styling, Frameworks, Tools, Other */}
          <div className="mb-5 flex flex-wrap gap-2">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-10 w-20 rounded-lg" />
            ))}
          </div>

          {/* 11 Skills */}
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {Array.from({ length: 11 }).map((_, i) => (
              <div
                key={i}
                className="flex min-h-20 flex-col items-center justify-center gap-2 rounded-xl border border-border p-3"
              >
                <Skeleton className="size-5 rounded-md" />
                <Skeleton className="h-3 w-16 max-w-full" />
              </div>
            ))}
          </div>

          <Skeleton className="mt-4 h-3 w-28" />
        </section>

        {/* Skill Details */}
        <section className="flex min-w-0 flex-col rounded-2xl border border-border bg-background/70 p-4 shadow-lg sm:p-6">
          <div className="mb-5 flex items-center justify-between">
            <div className="space-y-2">
              <Skeleton className="h-4 w-28" />
              <Skeleton className="h-3 w-36" />
            </div>
            <Skeleton className="h-4 w-12 rounded-full" />
          </div>

          <div className="flex flex-1 flex-col justify-center rounded-xl border border-border bg-muted/5 p-5 sm:p-7">
            <Skeleton className="mb-5 size-14 rounded-2xl" />
            <Skeleton className="mb-3 h-3 w-20" />
            <Skeleton className="h-7 w-36" />
            <Skeleton className="mt-3 h-6 w-32 rounded-full" />

            <div className="mt-4 space-y-3">
              <Skeleton className="h-3 w-full" />
              <Skeleton className="h-3 w-11/12" />
              <Skeleton className="h-3 w-3/4" />
            </div>

            <Skeleton className="mt-6 h-3 w-48" />
          </div>

          <Skeleton className="mt-4 h-3 w-40" />
        </section>
      </div>
    </section>
  );
}

function ProjectsSkeleton() {
  return (
    <section className="w-full overflow-hidden bg-background py-8 text-foreground sm:py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <header className="mb-7 flex flex-col items-center gap-3 sm:mb-9">
          <Skeleton className="h-3 w-20" />
          <Skeleton className="h-8 w-56 max-w-full" />
          <Skeleton className="h-3 w-full max-w-lg" />
          <Skeleton className="h-3 w-4/5 max-w-md" />
        </header>

        {/* Horizontal Project Cards */}
        <div className="flex gap-4 overflow-hidden px-2 pb-5 pt-3 sm:gap-6 sm:px-8">
          {Array.from({ length: 2 }).map((_, i) => (
            <article
              key={i}
              className="grid w-[88vw] max-w-[760px] min-w-[88vw] shrink-0 grid-cols-1 gap-5 overflow-hidden rounded-2xl border border-border bg-card p-4 shadow-lg sm:w-[min(760px,85vw)] sm:min-w-[min(760px,85vw)] sm:grid-cols-2 sm:rounded-3xl sm:p-6 md:p-7"
            >
              {/* Left Side */}
              <div className="flex min-w-0 flex-col">
                <div className="mb-5 flex items-center justify-between">
                  <Skeleton className="size-11 rounded-xl" />
                  <Skeleton className="h-6 w-20 rounded-full" />
                </div>

                <Skeleton className="h-3 w-24" />
                <Skeleton className="mt-3 h-8 w-40 max-w-full" />
                <Skeleton className="mt-2 h-3 w-32" />

                <div className="mt-4 space-y-3">
                  <Skeleton className="h-3 w-full" />
                  <Skeleton className="h-3 w-11/12" />
                  <Skeleton className="h-3 w-4/5" />
                </div>

                <div className="mt-5">
                  <Skeleton className="mb-3 h-3 w-24" />
                  <div className="flex flex-wrap gap-2">
                    {Array.from({ length: 4 }).map((_, j) => (
                      <Skeleton key={j} className="h-7 w-16 rounded-lg" />
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Side */}
              <div className="flex min-w-0 flex-col border-t border-border/70 pt-5 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
                <Skeleton className="mb-5 h-3 w-28" />

                <div className="space-y-3">
                  {Array.from({ length: 4 }).map((_, j) => (
                    <div key={j} className="flex items-start gap-2.5">
                      <Skeleton className="mt-1.5 size-1.5 shrink-0 rounded-full" />
                      <Skeleton className="h-3 w-full" />
                    </div>
                  ))}
                </div>

                <div className="mt-auto grid grid-cols-2 gap-2 pt-6">
                  <Skeleton className="h-10 rounded-xl" />
                  <Skeleton className="h-10 rounded-xl" />
                </div>

                <Skeleton className="mt-4 ml-auto h-3 w-20" />
              </div>
            </article>
          ))}
        </div>

        {/* Slider Navigation */}
        <div className="mt-3 flex items-center justify-center gap-5">
          <Skeleton className="size-10 rounded-full" />

          <div className="flex items-center gap-2">
            <Skeleton className="h-2 w-7 rounded-full" />
            <Skeleton className="size-2 rounded-full" />
            <Skeleton className="size-2 rounded-full" />
          </div>

          <Skeleton className="size-10 rounded-full" />
        </div>

        <Skeleton className="mx-auto mt-4 h-3 w-64 max-w-full" />
      </div>
    </section>
  );
}

function ContactSkeleton() {
  return (
    <section className="w-full bg-background py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <header className="mb-10 flex flex-col items-center gap-4 sm:mb-14">
          <Skeleton className="h-3 w-24" />
          <Skeleton className="h-9 w-64 max-w-full sm:h-11" />

          <div className="flex w-full flex-col items-center gap-2">
            <Skeleton className="h-3 w-full max-w-md" />
            <Skeleton className="h-3 w-4/5 max-w-sm" />
          </div>
        </header>

        {/* Email, GitHub, LinkedIn */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="flex min-w-0 flex-col rounded-2xl border border-border bg-card p-5 sm:p-6"
            >
              <div className="mb-5 flex items-center justify-between sm:mb-6">
                <Skeleton className="size-11 rounded-xl sm:size-12" />
                <Skeleton className="size-5 rounded-md" />
              </div>

              <Skeleton className="h-5 w-24" />
              <Skeleton className="mt-2 h-4 w-40 max-w-full" />

              <div className="mt-4 space-y-2">
                <Skeleton className="h-3 w-full" />
                <Skeleton className="h-3 w-4/5" />
              </div>
            </div>
          ))}
        </section>

        <footer className="mt-12 flex justify-center sm:mt-16">
          <Skeleton className="h-3 w-56" />
        </footer>
      </div>
    </section>
  );
}

function FooterSkeleton() {
  return (
    <footer className="relative mt-auto border-t border-border bg-background text-foreground">
      <div className="mx-auto max-w-6xl px-5 py-9 sm:px-8 sm:py-11">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-[1.5fr_1fr_1fr] sm:gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2">
              <Skeleton className="size-8 rounded-lg" />
              <Skeleton className="h-5 w-20" />
            </div>

            <div className="mt-4 max-w-xs space-y-3">
              <Skeleton className="h-3 w-full" />
              <Skeleton className="h-3 w-11/12" />
              <Skeleton className="h-3 w-3/4" />
            </div>
          </div>

          {/* Explore */}
          <div>
            <Skeleton className="mb-4 h-3 w-20" />

            <div className="flex flex-col gap-3">
              {Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} className="h-3 w-16" />
              ))}
            </div>
          </div>

          {/* Connect */}
          <div>
            <Skeleton className="mb-4 h-3 w-20" />

            <div className="flex flex-col gap-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="flex items-center gap-3">
                  <Skeleton className="size-4 rounded-md" />
                  <Skeleton className="h-3 w-20" />
                  <Skeleton className="ml-auto h-3 w-3" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-9 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 sm:flex-row">
          <Skeleton className="h-3 w-52" />
          <Skeleton className="h-3 w-40" />
          <Skeleton className="h-9 w-28 rounded-full" />
        </div>
      </div>
    </footer>
  );
}

export default function Loading() {
  return (
    <main className="relative flex min-h-svh flex-col bg-background text-foreground">
      <div className="flex items-center justify-center gap-3 border-b border-border/50 py-3">
        <span className="size-2 animate-pulse rounded-full bg-primary" />
        <span className="text-[10px] font-semibold tracking-[0.25em] text-muted">
          LOADING YOUR EXPERIENCE
        </span>
      </div>

      <AboutSkeleton />
      <SkillsSkeleton />
      <ProjectsSkeleton />
      <ContactSkeleton />
      <FooterSkeleton />
    </main>
  );
}
