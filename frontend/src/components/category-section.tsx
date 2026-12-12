import { useEffect, useRef, useState } from 'react'
import setCollectionImage from '../assets/categories/set-collection.webp'
import shirtCollectionImage from '../assets/categories/shirt-collection.webp'
import tshirtCollectionImage from '../assets/categories/t-shirt-collection.webp'
import './category-section.css'

const categories = [
  {
    name: 'Set Collection',
    itemCount: '35 items',
    image: setCollectionImage,
    imageAlt: 'Black shirt and trousers set',
  },
  {
    name: 'Shirt Outfit',
    itemCount: '25 items',
    image: shirtCollectionImage,
    imageAlt: 'Olive green shirt outfit',
  },
  {
    name: 'T-Shirt',
    itemCount: '20 items',
    image: tshirtCollectionImage,
    imageAlt: 'T-shirts in neutral colors on hangers',
  },
]

export default function CategorySection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [hasEnteredViewport, setHasEnteredViewport] = useState(
    () => typeof IntersectionObserver === 'undefined',
  )

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    if (typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasEnteredViewport(true)
          observer.disconnect()
        }
      },
      { threshold: 0.05 },
    )
    observer.observe(section)

    return () => observer.disconnect()
  }, [])

  return (
    <section
      aria-labelledby="category-section-title"
      className={`category-section mx-auto mt-12 w-full max-w-[1600px] px-4 pb-14 sm:px-6 md:px-9${hasEnteredViewport ? ' category-section--revealed' : ''}`}
      ref={sectionRef}
    >
      <h2
        className="mb-8 text-3xl font-semibold tracking-tight text-neutral-950 sm:text-4xl"
        id="category-section-title"
      >
        Our Category List
      </h2>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3">
        {categories.map((category) => (
          <a
            aria-label={`${category.name}, ${category.itemCount}`}
            className="category-section__card group relative block aspect-[19/20] overflow-hidden rounded-[24px] bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-950"
            href="#shop"
            key={category.name}
          >
            <img
              alt={category.imageAlt}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
              src={category.image}
            />
            <span className="absolute inset-0 flex flex-col items-center justify-center bg-black/10 text-center text-white">
              <span className="text-lg font-medium drop-shadow-md sm:text-xl">
                {category.name}
              </span>
              <span className="mt-1 text-xs drop-shadow-md sm:text-sm">
                {category.itemCount}
              </span>
            </span>
          </a>
        ))}
      </div>
    </section>
  )
}
