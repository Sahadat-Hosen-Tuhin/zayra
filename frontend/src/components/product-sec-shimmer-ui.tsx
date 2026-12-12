export default function ProductSecShimmerUI() {
  return (
    <div
      aria-label="Loading products"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 md:grid-cols-3"
      role="status"
    >
      {Array.from({ length: 6 }, (_, index) => (
        <div
          aria-hidden="true"
          className="overflow-hidden rounded-2xl bg-white"
          key={index}
        >
          <div className="aspect-square bg-white p-3">
            <div className="h-full w-full animate-pulse rounded-lg bg-neutral-200 motion-reduce:animate-none" />
          </div>
          <div className="space-y-2 px-4 pb-4 pt-1 sm:px-5 sm:pb-5">
            <div className="h-4 w-[88%] animate-pulse rounded bg-neutral-200 motion-reduce:animate-none" />
            <div className="h-4 w-[64%] animate-pulse rounded bg-neutral-200 motion-reduce:animate-none" />
            <div className="mt-1 h-4 w-20 animate-pulse rounded bg-neutral-200 motion-reduce:animate-none" />
          </div>
        </div>
      ))}
    </div>
  )
}
