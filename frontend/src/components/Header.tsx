import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import loginIcon from '../assets/header-icons/login.png'
import bagIcon from '../assets/header-icons/shopping-bag-cart-icon.png'
import searchIcon from '../assets/header-icons/search-interface-symbol.png'
import {
  footerColumns,
  footerLinkRoutes,
  socialLinks,
} from '../lib/site-navigation'

const topLinks = ['About Us', 'Contact', 'Blog', 'FAQ']
const categoryLinks = [
  'Products',
  'Clothing',
  'New Arrivals',
  'Sales',
  'Men',
  'Women',
  "Kid's",
  'Brand',
  'Shopping',
]

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  function closeMenu() {
    setIsMenuOpen(false)
  }

  return (
    <header className="relative z-50 w-full bg-[#f4f4f4] text-[#1b1d38]">
      <div className="mx-auto grid h-[76px] max-w-[1600px] grid-cols-[1fr_auto_1fr] items-center px-[clamp(16px,2.75vw,40px)]">
        <button
          aria-controls="site-menu"
          aria-expanded={isMenuOpen}
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          className="flex h-10 w-10 items-center justify-center justify-self-start rounded-full transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950"
          onClick={() => setIsMenuOpen((open) => !open)}
          type="button"
        >
          {isMenuOpen ? <X aria-hidden="true" size={22} /> : <Menu aria-hidden="true" size={22} />}
        </button>

        <Link
          aria-label="Zayra home"
          className="text-xl font-semibold tracking-[-0.06em] text-neutral-950 sm:text-2xl"
          onClick={closeMenu}
          to="/"
        >
          ZAYRA
        </Link>

        <nav
          aria-label="Utility navigation"
          className="flex items-center justify-self-end gap-3 sm:gap-5 md:gap-8"
        >
          <div className="hidden items-center gap-6 md:flex lg:gap-8">
            {topLinks.map((link) => (
              link === 'About Us' || link === 'Contact' || link === 'Blog' || link === 'FAQ' ? (
                <Link
                  className="text-[12px] font-medium hover:text-black"
                  key={link}
                  onClick={closeMenu}
                  to={
                    link === 'About Us'
                      ? '/about-us'
                      : link === 'Contact'
                        ? '/contact'
                        : link === 'Blog'
                          ? '/blog'
                          : '/faq'
                  }
                >
                  {link}
                </Link>
              ) : (
                <a
                  className="text-[12px] font-medium hover:text-black"
                  href="#"
                  key={link}
                >
                  {link}
                </a>
              )
            ))}
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              aria-label="Admin login"
              className="flex h-[38px] w-[38px] items-center justify-center rounded-full bg-white"
              onClick={closeMenu}
              to="/admin/login"
            >
              <img alt="" className="h-[20px] w-[20px] object-contain" src={loginIcon} />
            </Link>
            <button
              aria-label="Shopping bag"
              className="flex h-[38px] w-[38px] items-center justify-center rounded-full bg-white"
              type="button"
            >
              <img alt="" className="h-[20px] w-[20px] object-contain" src={bagIcon} />
            </button>
          </div>
        </nav>
      </div>

      <div className="border-t border-stone-200/70">
        <div className="mx-auto flex h-[54px] max-w-[1600px] items-center gap-4 px-[clamp(16px,2.75vw,40px)]">
          <div className="relative hidden shrink-0 items-center lg:flex lg:w-[clamp(180px,22vw,340px)] xl:w-[clamp(280px,30vw,420px)]">
            <input
              aria-label="Search cloth"
              className="h-[38px] w-full rounded-full bg-white px-5 pr-11 text-[12px] text-[#1b1d38] outline-none"
              placeholder="Search Cloth"
              type="search"
            />
            <img
              alt=""
              className="absolute right-4 h-[17px] w-[17px] object-contain"
              src={searchIcon}
            />
          </div>

          <nav
            aria-label="Categories"
            className="flex h-full min-w-0 flex-1 items-center justify-between gap-2 overflow-x-auto"
          >
            {categoryLinks.map((link) => (
              <Link
                className={`flex h-[38px] shrink-0 items-center justify-center rounded-full bg-white px-3 text-[11px] font-medium hover:text-black lg:px-4 lg:text-[13px] ${
                  link === 'Clothing' || link === 'Products'
                    ? 'min-w-[112px] justify-between lg:min-w-[136px]'
                    : ''
                }`}
                key={link}
                onClick={closeMenu}
                to={
                  link === 'Products'
                    ? '/products'
                    : link === 'Sales'
                      ? '/products?tag=sale'
                      : link === 'New Arrivals'
                        ? '/products?tag=new-arrival'
                        : link === 'Men' || link === 'Women' || link === "Kid's"
                          ? `/products?section=${encodeURIComponent(link === "Kid's" ? 'Kids' : link)}`
                          : '/products'
                }
              >
                {link}
                {(link === 'Clothing' || link === 'Products') && (
                  <svg
                    aria-hidden="true"
                    className="ml-2 h-[14px] w-[14px]"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    viewBox="0 0 20 20"
                  >
                    <path
                      d="m5 7.5 5 5 5-5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {isMenuOpen && (
        <div
          className="absolute inset-x-0 top-full border-t border-stone-200 bg-white shadow-xl"
          id="site-menu"
        >
          <div className="mx-auto max-w-[1600px] px-[clamp(16px,2.75vw,40px)] py-7 sm:py-9">
            <nav
              aria-label="Footer links"
              className="grid grid-cols-2 gap-x-6 gap-y-7 sm:grid-cols-3 md:grid-cols-5 md:gap-8"
            >
              {footerColumns.map((column) => (
                <section aria-labelledby={`menu-${column.title}`} key={column.title}>
                  <h2
                    className="text-sm font-semibold text-neutral-950"
                    id={`menu-${column.title}`}
                  >
                    {column.title}
                  </h2>
                  <ul className="mt-3 space-y-2.5">
                    {column.links.map((link) => {
                      const route = footerLinkRoutes[link]
                      return (
                        <li key={link}>
                          {route ? (
                          <Link
                            className="text-sm text-neutral-600 transition hover:text-neutral-950"
                            onClick={closeMenu}
                            to={route}
                          >
                            {link}
                          </Link>
                        ) : (
                          <a
                            className="text-sm text-neutral-600 transition hover:text-neutral-950"
                            href="#"
                            onClick={closeMenu}
                          >
                            {link}
                          </a>
                        )}
                        </li>
                      )
                    })}
                  </ul>
                </section>
              ))}

              <section aria-labelledby="menu-social-title">
                <h2
                  className="text-sm font-semibold text-neutral-950"
                  id="menu-social-title"
                >
                  Follow Us
                </h2>
                <ul className="mt-3 space-y-2.5">
                  {socialLinks.map((social) => (
                    <li key={social.name}>
                      <a
                        aria-label={social.name}
                        className="inline-flex items-center gap-2 text-sm text-neutral-600 transition hover:text-neutral-950"
                        href="#"
                        onClick={closeMenu}
                      >
                        <img alt="" className="h-4 w-4 object-contain" src={social.icon} />
                        {social.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            </nav>

            <div className="mt-7 border-t border-stone-200 pt-4">
              <Link
                className="text-sm text-neutral-600 transition hover:text-neutral-950"
                onClick={closeMenu}
                to="/privacy-policy"
              >
                Privacy Policy
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
