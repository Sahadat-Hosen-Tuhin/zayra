import './hero-section.css'
import './hero-sec-shimmer-ui.css'

export default function HeroSecShimmerUI() {
  return (
    <div
      aria-label="Loading hero section"
      className="hero-section__shimmer-overlay"
      role="status"
    >
      <div
        aria-hidden="true"
        className="hero-section__copy hero-section__copy--shimmer"
      >
        <div className="hero-shimmer-heading">
          <span className="hero-shimmer-block hero-shimmer-title-line hero-shimmer-title-line--one" />
          <span className="hero-shimmer-block hero-shimmer-title-line hero-shimmer-title-line--two" />
          <span className="hero-shimmer-block hero-shimmer-title-line hero-shimmer-title-line--three" />
          <span className="hero-shimmer-block hero-shimmer-title-line hero-shimmer-title-line--four" />
        </div>
        <div className="hero-shimmer-description">
          <span className="hero-shimmer-block hero-shimmer-description-line hero-shimmer-description-line--one" />
          <span className="hero-shimmer-block hero-shimmer-description-line hero-shimmer-description-line--two" />
        </div>
        <div className="hero-shimmer-cta">
          <span className="hero-shimmer-block hero-shimmer-cta-label" />
          <span className="hero-shimmer-block hero-shimmer-cta-icon" />
        </div>
        <div className="hero-section__reviews hero-section__reviews--shimmer">
          <div className="hero-shimmer-review-copy">
            <span className="hero-shimmer-block hero-shimmer-review-title" />
            <span className="hero-shimmer-block hero-shimmer-review-line" />
            <span className="hero-shimmer-block hero-shimmer-review-line hero-shimmer-review-line--short" />
          </div>
          <div className="hero-shimmer-avatars">
            {Array.from({ length: 4 }, (_, index) => (
              <span className="hero-shimmer-block hero-shimmer-avatar" key={index} />
            ))}
          </div>
        </div>
      </div>
      <div
        aria-hidden="true"
        className="hero-section__image hero-section__image--shimmer"
      />
    </div>
  )
}
