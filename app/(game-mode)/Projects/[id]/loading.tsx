export default function ProjectLoading() {
  return (
    <main className="min-h-svh px-4 pb-8 pt-28 sm:px-6 sm:pt-32">
      <div className="mx-auto w-full max-w-2xl animate-pulse overflow-hidden rounded-2xl border border-border bg-background">
        <div className="h-9" />

        <div className="px-5 pb-7 sm:px-7">
          <div className="aspect-video rounded-xl bg-muted/10" />

          <div className="mt-6 h-3 w-28 rounded bg-muted/15" />
          <div className="mt-3 h-8 w-48 rounded bg-muted/15" />
          <div className="mt-3 h-4 w-56 rounded bg-muted/15" />

          <div className="mt-6 space-y-2">
            <div className="h-3 w-full rounded bg-muted/10" />
            <div className="h-3 w-5/6 rounded bg-muted/10" />
          </div>

          <div className="mt-8 h-4 w-32 rounded bg-muted/15" />

          <div className="mt-4 flex gap-2">
            <div className="h-8 w-24 rounded-lg bg-muted/10" />
            <div className="h-8 w-24 rounded-lg bg-muted/10" />
            <div className="h-8 w-24 rounded-lg bg-muted/10" />
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3">
            <div className="h-11 rounded-lg bg-muted/10" />
            <div className="h-11 rounded-lg bg-muted/10" />
          </div>
        </div>
      </div>
    </main>
  );
}
