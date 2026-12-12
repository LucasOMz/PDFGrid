import Image from 'next/image';
import { withBasePath } from '@/lib/utils/path';

export function BrandIcon({ className }: { className: string }) {
  return (
    <Image
      alt=""
      src={withBasePath('/images/icon-48.png')}
      width={48}
      height={48}
      unoptimized
      className={`shrink-0 rounded-md bg-white p-0.5 ${className}`}
    />
  );
}
