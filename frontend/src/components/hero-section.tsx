import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import heroImage from '../assets/hero-section-image.webp'
import HeroSecShimmerUI from './hero-sec-shimmer-ui'
import './hero-section.css'

const customerAvatars = ['👩🏻', '👨🏻', '👩🏼', '👨🏽']

export default function HeroSection() {
  const [isImageLoaded, setIsImageLoaded] = useState(false)

  return (
    <section
      aria-busy={!isImageLoaded}
      aria-labelledby="hero-section-title"
      className={`hero-section${isImageLoaded ? ' hero-section--ready' : ''}`}
    >
      {!isImageLoaded && <HeroSecShimmerUI />}
      <div
        aria-hidden={!isImageLoaded}
        className="hero-section__copy"
      >
        <h1 id="hero-section-title">
          Unleash Your Style Shop the Latest Trends
        </h1>
        <p className="hero-section__description">
          Discover the latest trends &amp; express your style effortlessly. Shop
          exclusive collections with premium designs, just for you!
        </p>

        <Link className="hero-section__cta" to="/products">
          <span>Shop Now</span>
          <span className="hero-section__cta-icon" aria-hidden="true">
            <ArrowUpRight size={22} strokeWidth={1.8} />
          </span>
        </Link>

        <div className="hero-section__reviews">
          <div className="hero-section__review-copy">
            <h2>25 Million+</h2>
            <p>
              Real reviews from our happy customers!
              <br />
              See what fashion lovers are saying about
              <br />
              our quality, style, and service.
            </p>
          </div>
          <div className="hero-section__avatars" aria-label="Happy customers">
            {customerAvatars.map((avatar, index) => (
              <span
                className="hero-section__avatar"
                key={`${avatar}-${index}`}
                aria-hidden="true"
              >
                {avatar}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div
        aria-hidden={!isImageLoaded}
        className="hero-section__image"
      >
        <img
          alt="Model wearing a relaxed casual outfit"
          onError={() => setIsImageLoaded(true)}
          onLoad={() => setIsImageLoaded(true)}
          src={heroImage}
        />
      </div>
    </section>
  )
}
