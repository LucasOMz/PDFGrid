'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { BrandIcon } from '@/components/layout/BrandIcon';
import { NextIntlClientProvider, useMessages, useTranslations, type AbstractIntlMessages } from 'next-intl';
import { Home, Wrench, GitBranch } from 'lucide-react';
import { type Locale } from '@/lib/i18n/config';

function WorkflowLoading() {
    const t = useTranslations('common.status');
    return <div className="grid h-full place-items-center text-muted-foreground" role="status">{t('loading')}</div>;
}

const WorkflowEditor = dynamic(
    () => import('@/components/workflow/WorkflowEditor').then(mod => mod.WorkflowEditor),
    {
        ssr: false,
        loading: WorkflowLoading,
    }
);

interface WorkflowPageClientProps {
    locale: Locale;
    workflowCopy: {
        editor: AbstractIntlMessages;
        workflowTemplates: AbstractIntlMessages;
    };
}

export default function WorkflowPageClient({ locale, workflowCopy }: WorkflowPageClientProps) {
    const t = useTranslations('common');
    const tWorkflow = useTranslations('workflow');
    const messages = useMessages();
    const workflow = messages.workflow as AbstractIntlMessages;
    const editorMessages = {
        ...messages,
        workflow: {
            ...workflow,
            editor: workflowCopy.editor,
            workflowTemplates: {
                ...workflow.workflowTemplates as AbstractIntlMessages,
                ...workflowCopy.workflowTemplates,
            },
        },
    };

    return (
        <div className="h-screen flex flex-col bg-[hsl(var(--color-background))]">
            {/* Compact Top Navigation Bar - 48px */}
            <header className="h-12 flex-shrink-0 border-b border-[hsl(var(--color-border))] bg-[hsl(var(--color-background))] px-4 flex items-center justify-between">
                {/* Left: Logo and Title */}
                <div className="flex items-center gap-3">
                    <Link
                        href={`/${locale}`}
                        className="flex items-center gap-2 text-[hsl(var(--color-foreground))] hover:text-[hsl(var(--color-primary))] transition-colors"
                    >
                        <BrandIcon className="size-7" />
                        <span className="font-semibold text-sm hidden sm:inline">{t('brand')}</span>
                    </Link>

                    <span className="text-[hsl(var(--color-border))]">|</span>

                    <div className="flex items-center gap-1.5">
                        <GitBranch className="w-4 h-4 text-[hsl(var(--color-primary))]" />
                        <h1 className="text-sm font-medium text-[hsl(var(--color-foreground))]">
                            {tWorkflow('title') || 'PDF Workflow Builder'}
                        </h1>
                    </div>
                </div>

                {/* Right: Navigation Links */}
                <nav className="flex items-center gap-1">
                    <Link
                        href={`/${locale}`}
                        className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-[hsl(var(--color-muted-foreground))] hover:text-[hsl(var(--color-foreground))] hover:bg-[hsl(var(--color-muted))] rounded-md transition-colors"
                    >
                        <Home className="w-3.5 h-3.5" />
                        <span className="hidden md:inline">{t('navigation.home')}</span>
                    </Link>
                    <Link
                        href={`/${locale}/tools`}
                        className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-[hsl(var(--color-muted-foreground))] hover:text-[hsl(var(--color-foreground))] hover:bg-[hsl(var(--color-muted))] rounded-md transition-colors"
                    >
                        <Wrench className="w-3.5 h-3.5" />
                        <span className="hidden md:inline">{t('navigation.tools')}</span>
                    </Link>
                </nav>
            </header>

            {/* Workflow Editor - fills remaining height */}
            <main id="main-content" className="flex-1 overflow-hidden" tabIndex={-1}>
                <NextIntlClientProvider locale={locale} messages={editorMessages}>
                    <WorkflowEditor />
                </NextIntlClientProvider>
            </main>
        </div>
    );
}
