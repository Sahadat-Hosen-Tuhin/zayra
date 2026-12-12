export default function FeaturedCollectionsShimmerUI() {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 animate-pulse rounded-[24px] bg-gradient-to-br from-neutral-200 via-neutral-100 to-neutral-300 motion-reduce:animate-none"
    >
      <span className="absolute bottom-4 left-4 flex flex-col gap-1 sm:bottom-5 sm:left-5">
        <span className="h-4 w-28 rounded bg-white/70" />
        <span className="h-4 w-14 rounded bg-white/60" />
      </span>
      <span className="absolute bottom-4 right-4 h-9 w-9 rounded-full bg-white/80 sm:bottom-5 sm:right-5" />
    </span>
  )
}
