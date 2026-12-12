'use client';

import Link from 'next/link';
import { BrandIcon } from '@/components/layout/BrandIcon';
import { useTranslations } from 'next-intl';
import type { Locale } from '@/lib/i18n/config';
import { LanguageSelector } from './LanguageSelector';

export interface FooterProps {
  locale: Locale;
}

export function Footer({ locale }: FooterProps) {
  const t = useTranslations('common');

  return (
    <footer className="border-t border-brand-line bg-card" role="contentinfo">
      <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-x-5 gap-y-3 px-4 py-4 text-sm sm:px-6">
        <Link href={`/${locale}`} className="inline-flex items-center gap-2 font-semibold" data-testid="footer-brand-name">
          <BrandIcon className="size-6" />
          {t('brand')}
        </Link>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-muted-foreground">
          <Link href={`/${locale}/privacy`} className="hover:underline">{t('navigation.privacy')}</Link>
          <LanguageSelector currentLocale={locale} position="above" />
        </div>
      </div>
    </footer>
  );
}

export default Footer;
