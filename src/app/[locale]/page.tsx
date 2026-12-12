import type { Metadata } from 'next';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { locales, type Locale } from '@/lib/i18n/config';
import { generateHomeMetadata } from '@/lib/seo';
import { getToolById } from '@/config/tools';
import HomePageClient from './HomePageClient';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

interface HomePageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: HomePageProps): Promise<Metadata> {
  const { locale } = await params;
  const validLocale = locales.includes(locale as Locale) ? (locale as Locale) : 'en';
  const t = await getTranslations({ locale: validLocale, namespace: 'metadata' });

  return generateHomeMetadata(validLocale, {
    title: t('home.title'),
    description: t('home.description'),
  });
}

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;

  // Enable static rendering
  setRequestLocale(locale);

  const { getToolContent } = await import('@/config/tool-content');
  const validLocale = locale as Locale;
  const quickTools = ['edit-pdf', 'merge-pdf', 'split-pdf', 'compress-pdf', 'sign-pdf', 'word-to-pdf']
    .flatMap(id => {
      const tool = getToolById(id);
      if (!tool) return [];
      const title = validLocale === 'pt' || validLocale === 'en' ? undefined : getToolContent(validLocale, id)?.title;
      return [{ id, slug: tool.slug, icon: tool.icon, title }];
    });

  return <HomePageClient locale={validLocale} quickTools={quickTools} />;
}
