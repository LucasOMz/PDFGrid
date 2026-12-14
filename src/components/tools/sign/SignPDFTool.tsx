'use client';

import React, { useState, useCallback, useRef, useEffect } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { FileText, Info, PenLine, Upload } from 'lucide-react';
import { FileUploader } from '../FileUploader';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { withBasePath } from '@/lib/utils/path';
import { saveBlobFile } from '@/lib/tauri-bridge';
import { SignatureExtractorModal } from './SignatureExtractorModal';
import { SignatureLibraryModal } from './SignatureLibraryModal';
import { getSavedSignatures, saveSignature, dataUrlToBlob } from '@/lib/pdf/signature-storage';
import { loadSignatureImageFile } from '@/lib/pdf/signature-image';
import { protectSignatureAnnotations } from '@/lib/pdf/signature-protection';

export interface SignPDFToolProps {
  className?: string;
}

interface SignState {
  file: File | null;
  viewerReady: boolean;
}

type PdfViewerWindow = Window & {
  PDFViewerApplication?: {
    initializedPromise: Promise<void>;
    open: (args: { data: Uint8Array }) => Promise<void>;
    pdfDocument?: {
      annotationStorage: { size: number };
      saveDocument: () => Promise<Uint8Array | ArrayBuffer>;
    };
    pdfViewer?: {
      annotationEditorUIManager?: { commitOrRemove: () => void };
      annotationEditorMode: { mode: number };
    };
    eventBus?: {
      _on: (
        event: string,
        listener: () => void,
        options?: { once?: boolean }
      ) => void;
    };
  };
  pdfjsLib?: {
    AnnotationEditorType?: { NONE: number };
  };
  pdfgridImportSignature?: (blob: Blob, name?: string) => Promise<boolean>;
};

const VIEWER_HTML = withBasePath('/pdfjs-viewer/viewer.html');

/**
 * SignPDFTool Component
 * Uses PDF.js viewer with native signature editor for comprehensive signing support.
 * Supports: draw (handwritten), type, and image signatures.
 */
export function SignPDFTool({ className = '' }: SignPDFToolProps) {
  const locale = useLocale();
  const ui = useTranslations("signing");
  const t = useTranslations('common');
  const tTools = useTranslations('tools');

  const [signState, setSignState] = useState<SignState>({
    file: null,
    viewerReady: false,
  });
  const [error, setError] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  // Extractor & Library modals
  const [isExtractorOpen, setIsExtractorOpen] = useState(false);
  const [isLibraryOpen, setIsLibraryOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [savedSignatureCount, setSavedSignatureCount] = useState<number>(0);

  useEffect(() => {
    setSavedSignatureCount(getSavedSignatures().length);
  }, [isExtractorOpen, isLibraryOpen]);

  const handleSignatureExtracted = useCallback((res: { blob: Blob; dataUrl: string; name: string }) => {
    setSavedSignatureCount(getSavedSignatures().length);
    setToastMessage(ui("extractedNotice", { v0: res.name }));
    setTimeout(() => setToastMessage(null), 6000);
  }, []);

  const iframeRef = useRef<HTMLIFrameElement>(null);
  const fileRef = useRef<File | null>(null);
  const imageInputRef = useRef<HTMLInputElement | null>(null);

  const handleQuickImageUpload = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    let loaded;
    try {
      // Rasterizes SVG/WebP to PNG so the PDF.js signature editor can embed it.
      loaded = await loadSignatureImageFile(file);
    } catch (err) {
      console.error('Failed to load signature image:', err);
      setToastMessage(ui("unreadableImage", { v0: file.name }));
      setTimeout(() => setToastMessage(null), 6000);
      return;
    }

    const name = file.name.replace(/\.[^/.]+$/, '');
    const saved = saveSignature({
      name: name || ui("imageName"),
      dataUrl: loaded.dataUrl,
      width: loaded.width || 300,
      height: loaded.height || 150,
      sourceDoc: ui("localImage"),
    });
    setSavedSignatureCount(getSavedSignatures().length);

    if (iframeRef.current?.contentWindow && (iframeRef.current.contentWindow as any).pdfgridImportSignature) {
      const blob = dataUrlToBlob(loaded.dataUrl);
      await (iframeRef.current.contentWindow as any).pdfgridImportSignature(blob, saved.name);
      setToastMessage(ui("importedNotice", { v0: saved.name }));
    } else {
      setToastMessage(ui("storedNotice", { v0: saved.name }));
    }
    setTimeout(() => setToastMessage(null), 6000);
  }, []);

  /**
   * Handle file selected
   */
  const handleFilesSelected = useCallback((files: File[]) => {
    if (files.length > 0) {
      const file = files[0];
      fileRef.current = file;

      // Configure PDF.js preferences for signature editor
      try {
        const existingPrefsRaw = localStorage.getItem('pdfjs.preferences');
        const existingPrefs = existingPrefsRaw ? JSON.parse(existingPrefsRaw) : {};
        delete existingPrefs.annotationEditorMode;
        const newPrefs = {
          ...existingPrefs,
          enableSignatureEditor: true,
          enablePermissions: false,
        };
        localStorage.setItem('pdfjs.preferences', JSON.stringify(newPrefs));
      } catch (e) {
        console.warn('Could not set PDF.js preferences:', e);
      }

      setSignState({
        file,
        viewerReady: false,
      });
      setError(null);
    }
  }, []);

  /**
   * Handle file upload error
   */
  const handleUploadError = useCallback((errorMessage: string) => {
    setError(errorMessage);
  }, []);

  /**
   * Enable signature tools in the viewer UI
   */
  const enableSignatureTools = useCallback((viewerWindow: PdfViewerWindow) => {
    const app = viewerWindow.PDFViewerApplication;
    if (!app?.eventBus) return;

    const doc = viewerWindow.document;
    const { eventBus } = app;

    const enable = () => {
      const editorModeButtons = doc.getElementById('editorModeButtons');
      editorModeButtons?.classList.remove('hidden');

      const editorSignature = doc.getElementById('editorSignature');
      editorSignature?.removeAttribute('hidden');

      const editorSignatureButton = doc.getElementById('editorSignatureButton') as HTMLButtonElement | null;
      if (editorSignatureButton) {
        editorSignatureButton.disabled = false;
      }

      const editorStamp = doc.getElementById('editorStamp');
      editorStamp?.removeAttribute('hidden');

      const editorStampButton = doc.getElementById('editorStampButton') as HTMLButtonElement | null;
      if (editorStampButton) {
        editorStampButton.disabled = false;
      }
    };

    eventBus._on('annotationeditoruimanager', enable);
    enable();
  }, []);

  /**
   * Load PDF into viewer via ArrayBuffer (avoids blob: URL issues on HTTP)
   */
  const handleIframeLoad = useCallback(async () => {
    const file = fileRef.current;
    const iframe = iframeRef.current;
    if (!file || !iframe?.contentWindow) return;

    try {
      const viewerWindow = iframe.contentWindow as PdfViewerWindow;
      const app = viewerWindow.PDFViewerApplication;
      if (!app) return;

      await app.initializedPromise;

      let documentLoaded = false;
      const onDocumentLoaded = () => {
        if (documentLoaded) return;
        documentLoaded = true;
        setSignState(prev => ({ ...prev, viewerReady: true }));
        enableSignatureTools(viewerWindow);
      };

      app.eventBus?._on('documentloaded', onDocumentLoaded, { once: true });

      const pdfData = new Uint8Array(await file.arrayBuffer());
      await app.open({ data: pdfData });

      if (!documentLoaded && app.pdfDocument) {
        onDocumentLoaded();
      }
    } catch (e) {
      console.error('Could not load PDF in viewer:', e);
      setError('Failed to load PDF in the viewer. Please try again.');
    }
  }, [enableSignatureTools]);

  /**
   * Save signed PDF using PDF.js native save (embeds signatures into the file)
   */
  const handleSave = useCallback(async () => {
    if (!signState.viewerReady || !iframeRef.current) {
      setError('Viewer not ready. Please wait for the PDF to load.');
      return;
    }

    try {
      setIsProcessing(true);
      setError(null);

      const viewerWindow = iframeRef.current.contentWindow as PdfViewerWindow;
      const app = viewerWindow.PDFViewerApplication;

      if (!app?.pdfDocument) {
        setError('PDF viewer not initialized.');
        setIsProcessing(false);
        return;
      }

      const { pdfDocument, pdfViewer } = app;

      // Commit any signature still being placed/edited
      pdfViewer?.annotationEditorUIManager?.commitOrRemove();
      // Exit editor mode (PDF.js expects { mode }, not a raw number; DISABLE is invalid here)
      if (pdfViewer) {
        const editorNone =
          viewerWindow.pdfjsLib?.AnnotationEditorType?.NONE ?? 0;
        pdfViewer.annotationEditorMode = { mode: editorNone };
      }

      if (pdfDocument.annotationStorage.size === 0) {
        setError(
          'No signature found. Add a signature using the pen tool in the toolbar, then try again.'
        );
        setIsProcessing(false);
        return;
      }

      const rawPdfBytes = await pdfDocument.saveDocument();
      const pdfBytes =
        rawPdfBytes instanceof Uint8Array
          ? rawPdfBytes
          : new Uint8Array(rawPdfBytes);

      // Lock signature annotations according to ISO 32000-2 Table 167 (Print, ReadOnly, Locked, LockedContents)
      // so signatures cannot be moved, resized, or copied in external viewers (fixes Issue #244)
      const protectedPdfBytes = await protectSignatureAnnotations(pdfBytes);

      const blob = new Blob([protectedPdfBytes as unknown as BlobPart], { type: 'application/pdf' });
      const downloadName = `signed_${signState.file?.name || 'document.pdf'}`;
      await saveBlobFile(blob, downloadName);

      setIsProcessing(false);
    } catch (err) {
      console.error('Failed to save signed PDF:', err);
      const msg = err instanceof Error ? err.message : 'Please try again.';
      setError(`Failed to save signed PDF: ${msg}`);
      setIsProcessing(false);
    }
  }, [signState.viewerReady, signState.file]);

  /**
   * Clear and start over
   */
  const handleClear = useCallback(() => {
    fileRef.current = null;
    setSignState({
      file: null,
      viewerReady: false,
    });
    setError(null);
  }, []);

  return (
    <div className={`space-y-6 ${className}`.trim()}>
      {/* Toast Notification */}
      {toastMessage && (
        <div className="p-3 border border-brand-line bg-brand-surface text-foreground text-sm rounded-[var(--radius-md)] flex items-center justify-between shadow-xs animate-in fade-in duration-200">
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-primary shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span>{toastMessage}</span>
          </div>
          <button
            type="button"
            onClick={() => setToastMessage(null)}
            className="rounded-md px-2 py-1 text-muted-foreground hover:bg-card hover:text-primary"
          >
            ✕
          </button>
        </div>
      )}

      {/* File Upload Area - Only show when no file */}
      {!signState.file && (
        <FileUploader
          accept={['application/pdf', '.pdf']}
          multiple={false}
          maxFiles={1}
          onFilesSelected={handleFilesSelected}
          onError={handleUploadError}
          disabled={isProcessing}
          label={tTools('signPdf.uploadLabel') || 'Upload PDF File'}
          description={tTools('signPdf.uploadDescription') || 'Drag and drop a PDF file to sign.'}
        />
      )}

      <section aria-labelledby="signature-assets-heading" className="flex flex-col gap-4 rounded-xl border border-brand-line bg-brand-surface p-4 xl:flex-row xl:items-center xl:justify-between">
        <div className="flex min-w-0 items-start gap-3">
          <div className="grid size-10 shrink-0 place-items-center rounded-lg border border-brand-line bg-card text-primary">
            <PenLine size={19} aria-hidden="true" />
          </div>
          <div>
            <h3 id="signature-assets-heading" className="text-sm font-semibold text-foreground">{ui("extractTitle")}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{ui("extractDescription")}</p>
          </div>
        </div>

        <input
          ref={imageInputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp,image/svg+xml"
          className="hidden"
          onChange={handleQuickImageUpload}
        />

        <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
          <Button variant="outline" size="sm" onClick={() => setIsLibraryOpen(true)} className="inline-flex min-h-10 items-center justify-center gap-2">
            <span>{ui("library")}</span>
            {savedSignatureCount > 0 && (
              <span className="rounded-full bg-primary/10 px-1.5 py-0.5 text-xs font-medium text-primary">
                {savedSignatureCount}
              </span>
            )}
          </Button>
          <Button variant="outline" size="sm" onClick={() => imageInputRef.current?.click()} className="min-h-10">
            {ui("importImage")}
          </Button>
          <Button variant="primary" size="sm" onClick={() => setIsExtractorOpen(true)} className="inline-flex min-h-10 items-center justify-center gap-2">
            <Upload size={15} aria-hidden="true" />
            {ui("extractAction")}
          </Button>
        </div>
      </section>

      {/* Error Message */}
      {error && (
        <div
          className="rounded-md border border-destructive/40 bg-destructive/10 p-4 text-foreground"
          role="alert"
        >
          <p className="text-sm">{error}</p>
        </div>
      )}

      {/* PDF Viewer */}
      {signState.file && (
        <>
          {/* File Info & Clear Button */}
          <Card variant="outlined">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <FileText className="size-7 shrink-0 text-primary" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="break-all text-sm font-medium text-foreground">
                    {signState.file.name}
                  </p>
                  <p className="text-xs text-[hsl(var(--color-muted-foreground))]">
                    {(signState.file.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleClear}
                disabled={isProcessing}
              >
                {t('buttons.remove') || 'Remove'}
              </Button>
            </div>
          </Card>

          {/* Instructions */}
          <div className="rounded-xl border border-brand-line bg-brand-surface p-4">
            <div className="flex gap-3">
              <Info className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
              <div className="text-sm text-foreground">
                <p className="font-medium mb-1">{tTools('signPdf.instructionsTitle') || 'How to Sign'}</p>
                <ol className="list-inside list-decimal space-y-1 text-muted-foreground">
                  <li>{tTools('signPdf.instruction1') || ui("instructionTools")}</li>
                  <li>{tTools('signPdf.instruction2') || ui("instructionInput")}</li>
                  <li>{tTools('signPdf.instruction3') || ui("instructionPlace")}</li>
                  <li>{tTools('signPdf.instruction4') || ui("instructionSave")}</li>
                </ol>
              </div>
            </div>
          </div>

          {/* PDF.js Viewer Iframe */}
          <div className="border border-[hsl(var(--color-border))] rounded-[var(--radius-lg)] overflow-hidden">
            <iframe
              key={signState.file.name + signState.file.lastModified}
              ref={iframeRef}
              src={`${VIEWER_HTML}#locale=${encodeURIComponent(locale === 'pt' ? 'pt-BR' : locale)}`}
              onLoad={handleIframeLoad}
              className="block h-[70dvh] min-h-96 w-full border-0 bg-muted"
              title={locale === 'pt' ? 'Editor de assinatura de PDF' : 'PDF Signature Editor'}
            />
          </div>

          {/* Save Button */}
          <Card variant="outlined">
            <div className="flex justify-end">
              <Button
                variant="primary"
                size="md"
                className="w-full sm:w-auto"
                onClick={handleSave}
                disabled={!signState.viewerReady || isProcessing}
                loading={isProcessing}
              >
                {isProcessing
                  ? (t('status.processing') || 'Processing...')
                  : (tTools('signPdf.saveButton') || 'Save Signed PDF')
                }
              </Button>
            </div>
          </Card>
        </>
      )}

      {/* Signature Extractor Modal */}
      <SignatureExtractorModal
        isOpen={isExtractorOpen}
        onClose={() => setIsExtractorOpen(false)}
        viewerWindow={iframeRef.current?.contentWindow}
        onSignatureExtracted={handleSignatureExtracted}
      />

      {/* Signature Library Modal */}
      <SignatureLibraryModal
        isOpen={isLibraryOpen}
        onClose={() => setIsLibraryOpen(false)}
        viewerWindow={iframeRef.current?.contentWindow}
        onOpenExtractor={() => setIsExtractorOpen(true)}
      />
    </div>
  );
}

export default SignPDFTool;
