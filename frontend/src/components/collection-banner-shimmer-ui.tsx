export default function CollectionBannerShimmerUI() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 grid place-items-center bg-neutral-100"
    >
      <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-neutral-100 via-neutral-200 to-neutral-100 motion-reduce:animate-none" />
      <div className="relative flex w-full max-w-[72%] flex-col items-center gap-3 sm:max-w-none">
        <span className="h-8 w-40 animate-pulse rounded-lg bg-white/70 sm:h-10 sm:w-52 motion-reduce:animate-none" />
        <span className="h-3 w-36 animate-pulse rounded bg-white/60 sm:w-44 motion-reduce:animate-none" />
        <span className="h-3 w-28 animate-pulse rounded bg-white/60 sm:w-32 motion-reduce:animate-none" />
        <span className="mt-2 h-8 w-28 animate-pulse rounded-full bg-neutral-400/50 sm:mt-3 sm:h-10 sm:w-32 motion-reduce:animate-none" />
      </div>
    </div>
  )
}
