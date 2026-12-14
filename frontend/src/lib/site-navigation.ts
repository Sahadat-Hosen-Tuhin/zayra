export const footerColumns = [
  {
    title: 'About',
    links: ['Company', 'Leadership', 'Press', 'Careers'],
  },
  {
    title: 'Help',
    links: ['Help Center', 'Support Team', 'Community', 'FAQs'],
  },
  {
    title: 'Menu',
    links: ['Men', 'Women', 'Children', 'Popular'],
  },
  {
    title: 'Company',
    links: ['About Zayra', 'Contact', 'News & Blogs'],
  },
]

export const footerLinkRoutes: Record<string, string> = {
  Company: '/company',
  Leadership: '/leadership',
  Press: '/press',
  Careers: '/careers',
  'Help Center': '/help-center',
  'Support Team': '/support-team',
  Community: '/community',
  FAQs: '/faq',
  'About Zayra': '/about-us',
  Contact: '/contact',
  'News & Blogs': '/blog',
  Men: '/products?section=Men',
  Women: '/products?section=Women',
  Children: '/products?section=Kids',
  Popular: '/products',
}

export const socialLinks = [
  { name: 'Facebook', icon: '/Social-icon/facebook.png' },
  { name: 'Instagram', icon: '/Social-icon/instagram.png' },
  { name: 'LinkedIn', icon: '/Social-icon/linkedin.png' },
  { name: 'Twitter', icon: '/Social-icon/twitter.png' },
]
