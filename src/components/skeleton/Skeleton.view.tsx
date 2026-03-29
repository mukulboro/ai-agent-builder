
const FullColumnSkeleton = () => {
  return (
    <div className="space-y-6" aria-busy="true" aria-label="Loading configuration">
      <div className="h-4 w-40 animate-pulse rounded-lg bg-neutral-200" />
      <div className="grid gap-3 sm:grid-cols-2">
        {[1, 2, 3, 4].map((skeletonSlot) => (
          <div
            key={skeletonSlot}
            className="h-24 animate-pulse rounded-xl bg-neutral-100"
          />
        ))}
      </div>
      <div className="h-11 animate-pulse rounded-xl bg-neutral-100" />
      <div className="h-11 animate-pulse rounded-xl bg-neutral-100" />
    </div>
  )
}

export default FullColumnSkeleton
