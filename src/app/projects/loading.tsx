export default function ProjectsLoading() {
  return (
    <div className="relative flex w-full flex-col items-start gap-5">
      <div className="h-7 w-20 rounded-full bg-muted" />
      <div className="h-10 w-48 rounded bg-muted" />
      <div className="flex w-full flex-row flex-wrap gap-4 max-lg:flex-col">
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="h-48 w-full rounded-lg border bg-muted sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-0.75rem)]"
          />
        ))}
      </div>
    </div>
  );
}
