'use client';

import Link from 'next/link';
import { useLocale } from 'next-intl';
import { getPathname, usePathname } from '@/i18n/navigation';

export default function LangSwitch() {
  const locale = useLocale();
  const pathname = usePathname();
  const otherLocale = locale === 'en' ? 'fr' : 'en';

  // next-intl's Link would point English at /en/..., a redirect to the unprefixed URL.
  return (
    <Link href={getPathname({ href: pathname, locale: otherLocale })} className="t-mono-label" style={{ opacity: 0.7 }}>
      {otherLocale.toUpperCase()}
    </Link>
  );
}
