/**
 * Web App Manifest Generation
 * Configures PWA settings for the application
 * 
 * @see https://nextjs.org/docs/app/api-reference/file-conventions/metadata/manifest
 */

import { MetadataRoute } from 'next';
import { siteConfig } from '@/config/site';
import { withBasePath } from '@/lib/utils/path';

// Required for static export
export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: 'PDFGrid',
    description: siteConfig.description,
    start_url: withBasePath('/'),
    display: 'standalone',
    background_color: '#f7f5ef',
    theme_color: '#285748',
    orientation: 'portrait-primary',
    categories: ['productivity', 'utilities'],
    icons: [
      {
        src: withBasePath('/images/icon-192.png'),
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: withBasePath('/images/logo.png'),
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
    ],
    shortcuts: [
      {
        name: 'Merge PDF',
        short_name: 'Merge',
        description: 'Combine multiple PDF files',
        url: withBasePath('/en/tools/merge-pdf'),
        icons: [{ src: withBasePath('/images/icon-192.png'), sizes: '192x192', type: 'image/png' }],
      },
      {
        name: 'Split PDF',
        short_name: 'Split',
        description: 'Split PDF into multiple files',
        url: withBasePath('/en/tools/split-pdf'),
        icons: [{ src: withBasePath('/images/icon-192.png'), sizes: '192x192', type: 'image/png' }],
      },
      {
        name: 'Compress PDF',
        short_name: 'Compress',
        description: 'Reduce PDF file size',
        url: withBasePath('/en/tools/compress-pdf'),
        icons: [{ src: withBasePath('/images/icon-192.png'), sizes: '192x192', type: 'image/png' }],
      },
    ],
  };
}
