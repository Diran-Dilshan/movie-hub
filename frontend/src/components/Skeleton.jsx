// Skeleton loaders for movie cards and sections
export function MovieCardSkeleton() {
  return (
    <div className="card overflow-hidden">
      <div className="aspect-[2/3] shimmer" />
      <div className="p-3 space-y-2">
        <div className="h-4 shimmer rounded w-3/4" />
        <div className="h-3 shimmer rounded w-1/2" />
        <div className="flex gap-1">
          <div className="h-4 shimmer rounded w-12" />
          <div className="h-4 shimmer rounded w-12" />
        </div>
      </div>
    </div>
  );
}

export function HeroSkeleton() {
  return (
    <div className="h-[75vh] min-h-[500px] shimmer" />
  );
}

export function DetailSkeleton() {
  return (
    <div className="pt-20 max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="aspect-[2/3] shimmer rounded-2xl" />
        <div className="lg:col-span-2 space-y-4">
          <div className="h-10 shimmer rounded w-2/3" />
          <div className="h-4 shimmer rounded w-1/3" />
          <div className="h-32 shimmer rounded" />
          <div className="flex gap-3">
            <div className="h-10 shimmer rounded-full w-32" />
            <div className="h-10 shimmer rounded-full w-32" />
          </div>
        </div>
      </div>
    </div>
  );
}
