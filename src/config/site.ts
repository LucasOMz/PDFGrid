/**
 * Site configuration
 */
export function getReleaseRepository(): string {
  const repository = process.env.NEXT_PUBLIC_RELEASE_REPOSITORY?.trim() || '';
  return /^[\w.-]+\/[\w.-]+$/.test(repository) ? repository : '';
}

const releaseRepository = getReleaseRepository();

export const siteConfig = {
  name: 'PDFGrid',
  description: 'Professional PDF Tools - Free, Private & Browser-Based. Merge, split, compress, convert, and edit PDF files online without uploading to servers.',
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:8080').replace(/\/+$/, ''),
  ogImage: '/images/og-image.png',
  links: {
    github: releaseRepository ? `https://github.com/${releaseRepository}` : '',
    twitter: process.env.NEXT_PUBLIC_SOCIAL_URL || '',
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || '',
  },
  creator: 'PDFGrid Team',
  keywords: [
    'PDF tools',
    'PDF editor',
    'merge PDF',
    'split PDF',
    'compress PDF',
    'convert PDF',
    'free PDF tools',
    'online PDF editor',
    'browser-based PDF',
    'private PDF processing',
  ],
  // SEO-related settings
  seo: {
    titleTemplate: '%s | PDFGrid',
    defaultTitle: 'PDFGrid - Professional PDF Tools',
    locale: 'en_US',
  },
};

/**
 * Navigation configuration
 */
export const navConfig = {
  mainNav: [
    { title: 'Home', href: '/' },
    { title: 'Tools', href: '/tools' },
    { title: 'About', href: '/about' },
    { title: 'FAQ', href: '/faq' },
  ],
  footerNav: [
    { title: 'Privacy', href: '/privacy' },
    { title: 'Contact', href: '/contact' },
  ],
};
