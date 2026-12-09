export default function ProjectModalLoading() {
  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center bg-black/70 p-3 sm:p-6">
      <div className="w-full max-w-2xl animate-pulse overflow-hidden rounded-2xl border border-border bg-background p-5 sm:p-7">
        <div className="ml-auto h-9 w-9 rounded-lg bg-muted/15" />
        <div className="mt-3 aspect-video rounded-xl bg-muted/10" />
        <div className="mt-6 h-3 w-28 rounded bg-muted/15" />
        <div className="mt-3 h-8 w-48 rounded bg-muted/15" />
        <div className="mt-4 h-3 w-full rounded bg-muted/10" />
        <div className="mt-2 h-3 w-5/6 rounded bg-muted/10" />
        <div className="mt-8 h-4 w-32 rounded bg-muted/15" />
        <div className="mt-4 flex gap-2">
          <div className="h-8 w-24 rounded-lg bg-muted/10" />
          <div className="h-8 w-24 rounded-lg bg-muted/10" />
        </div>
      </div>
    </div>
  );
}
