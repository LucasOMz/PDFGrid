'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getLanguagePreference } from '@/components/layout/LanguageSelector';

export default function RootPage() {
  const router = useRouter();

  useEffect(() => {
    try {
      router.replace(`/${getLanguagePreference() || 'pt'}`);
    } catch {
      router.replace('/pt');
    }
  }, [router]);

  // Render nothing while redirecting
  return null;
}
