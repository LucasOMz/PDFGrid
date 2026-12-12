'use client';

import { useRef, useState, type DragEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { ArrowRight, FileUp, FolderOpen, LockKeyhole, SquarePen } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { getToolIcon } from '@/config/icons';
import type { Locale } from '@/lib/i18n/config';

interface HomePageClientProps {
  locale: Locale;
  quickTools: { id: string; slug: string; icon: string; title?: string }[];
}

export default function HomePageClient({ locale, quickTools }: HomePageClientProps) {
  const t = useTranslations('home.workspace');
  const router = useRouter();
  const picker = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [invalid, setInvalid] = useState(false);

  function openFiles(files: FileList) {
    if (!files.length) return;
    const file = files[0];
    const isValid = files.length === 1 && (file.type === 'application/pdf' || /\.pdf$/i.test(file.name));
    setInvalid(!isValid);
    if (!isValid) return;
    window.__PDFGRID_PENDING_EDIT_FILE__ = file;
    router.push(`/${locale}/tools/edit-pdf`);
  }

  function dropFiles(event: DragEvent<HTMLElement>) {
    event.preventDefault();
    setDragging(false);
    openFiles(event.dataTransfer.files);
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header locale={locale} />
      <main id="main-content" tabIndex={-1} className="mx-auto w-full max-w-5xl flex-1 px-4 pb-14 pt-28 sm:px-6 sm:pt-32">
        <section aria-labelledby="workspace-title" className="grid items-center gap-7 rounded-2xl border border-brand-line bg-brand-surface p-5 sm:p-9 md:grid-cols-[1fr_1.05fr] md:gap-10">
          <div>
            <h1 id="workspace-title" className="max-w-md text-4xl font-semibold leading-tight tracking-tight text-primary sm:text-5xl">
              {t('title')}
            </h1>
            <p className="mt-3 max-w-sm text-base leading-relaxed text-muted-foreground">{t('description')}</p>
            <p className="mt-5 flex items-center gap-2 text-sm text-muted-foreground">
              <LockKeyhole size={16} className="shrink-0 text-primary" aria-hidden="true" />
              {t('local')}
            </p>
          </div>

          <div
            className={`flex min-h-52 flex-col items-center justify-center rounded-xl border border-dashed px-4 py-7 text-center transition-colors ${dragging ? 'border-primary bg-primary/10' : 'border-primary/45 bg-card'}`}
            onDragOver={event => { event.preventDefault(); setDragging(true); }}
            onDragLeave={event => { if (!(event.relatedTarget instanceof Node) || !event.currentTarget.contains(event.relatedTarget)) setDragging(false); }}
            onDrop={dropFiles}
          >
            <div className="mb-3 grid size-11 place-items-center rounded-lg border border-brand-line bg-brand-surface text-primary">
              <FileUp size={22} aria-hidden="true" />
            </div>
            <input
              ref={picker}
              type="file"
              accept="application/pdf,.pdf"
              hidden
              onChange={event => {
                if (event.currentTarget.files) openFiles(event.currentTarget.files);
                event.currentTarget.value = '';
              }}
            />
            <button
              type="button"
              onClick={() => picker.current?.click()}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-primary px-5 font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
            >
              <FolderOpen size={18} aria-hidden="true" />
              {t('open')}
            </button>
            <p className="mt-2 text-sm text-muted-foreground">{t('drop')}</p>
            {invalid && <p role="alert" className="mt-2 text-sm font-medium text-destructive">{t('invalid')}</p>}
          </div>
        </section>

        <section aria-labelledby="quick-tools" className="mt-10">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h2 id="quick-tools" className="text-xl font-semibold tracking-tight">{t('quickTools')}</h2>
            <Link href={`/${locale}/tools`} className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
              {t('allTools')}
              <ArrowRight size={16} aria-hidden="true" className="rtl:rotate-180" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-6">
            {quickTools.map(tool => {
              const Icon = tool.id === 'edit-pdf' ? SquarePen : getToolIcon(tool.icon);
              return (
                <Link key={tool.id} href={`/${locale}/tools/${tool.slug}`} className="flex min-h-24 flex-col items-start justify-between gap-3 rounded-xl border bg-card p-3.5 transition-colors hover:border-primary/45 hover:bg-brand-surface">
                  <span className="grid size-9 place-items-center rounded-md bg-brand-surface text-primary">
                    <Icon size={19} aria-hidden="true" />
                  </span>
                  <span className="text-sm font-medium leading-snug">{tool.title || t(`toolNames.${tool.id}`)}</span>
                </Link>
              );
            })}
          </div>
        </section>
      </main>
      <Footer locale={locale} />
    </div>
  );
}
