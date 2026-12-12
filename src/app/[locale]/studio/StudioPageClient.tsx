'use client';

import dynamic from 'next/dynamic';
import { useTranslations } from 'next-intl';
import { type Locale } from '@/lib/i18n/config';

function StudioLoading() {
  const t = useTranslations('common.status');
  return <div className="grid min-h-screen place-items-center text-muted-foreground" role="status">{t('loading')}</div>;
}

const PDFStudio = dynamic(
  () => import('@/components/studio/PDFStudio').then((mod) => mod.PDFStudio),
  {
    ssr: false,
    loading: StudioLoading,
  }
);

interface StudioPageClientProps {
  locale?: Locale;
}

export default function StudioPageClient({ locale = 'en' }: StudioPageClientProps) {
  return <PDFStudio locale={locale} />;
}
