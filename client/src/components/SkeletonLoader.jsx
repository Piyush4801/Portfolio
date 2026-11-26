export const SkeletonBox = ({ className = '' }) => (
  <div
    className={`animate-pulse rounded-xl bg-canvas-elevated border border-line/60 ${className}`}
  />
);

export const PageLoadingSkeleton = () => (
  <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20 space-y-12">
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
      <div className="lg:col-span-7 space-y-5">
        <SkeletonBox className="h-7 w-48 rounded-full" />
        <SkeletonBox className="h-14 w-full max-w-xl" />
        <SkeletonBox className="h-8 w-72" />
        <SkeletonBox className="h-20 w-full max-w-lg" />
        <div className="flex gap-3">
          <SkeletonBox className="h-11 w-36" />
          <SkeletonBox className="h-11 w-40" />
        </div>
      </div>
      <div className="lg:col-span-5">
        <SkeletonBox className="h-80 w-full rounded-2xl" />
      </div>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <SkeletonBox className="h-56" />
      <SkeletonBox className="h-56" />
      <SkeletonBox className="h-56" />
    </div>
  </div>
);
