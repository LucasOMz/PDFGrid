import type { Metadata } from 'next';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { locales, type Locale } from '@/lib/i18n/config';
import { generateBaseMetadata } from '@/lib/seo';
import englishWorkflowCopy from '../../../../messages/workflow/en.json';
import portugueseWorkflowCopy from '../../../../messages/workflow/pt.json';
import WorkflowPageClient from './WorkflowPageClient';

export function generateStaticParams() {
    return locales.map((locale) => ({ locale }));
}

interface WorkflowPageProps {
    params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: WorkflowPageProps): Promise<Metadata> {
    const { locale } = await params;
    const validLocale = locales.includes(locale as Locale) ? (locale as Locale) : 'en';
    const t = await getTranslations({ locale: validLocale, namespace: 'common' });

    return generateBaseMetadata({
        locale: validLocale,
        path: '/workflow',
        title: t('navigation.workflow') || 'Workflow',
        description: t('tagline') || 'Professional, secure, and free PDF tools for everyone.',
    });
}

export default async function WorkflowPage({ params }: WorkflowPageProps) {
    const { locale } = await params;

    // Enable static rendering
    setRequestLocale(locale);

    const workflowCopy = locale === 'pt' ? portugueseWorkflowCopy : englishWorkflowCopy;
    return <WorkflowPageClient locale={locale as Locale} workflowCopy={workflowCopy} />;
}
