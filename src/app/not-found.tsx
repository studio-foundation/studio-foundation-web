// Next's own 404 body, the one this site has always shown; next/error is not usable in a server component.
import DefaultNotFound from 'next/dist/client/components/builtin/not-found';
import '@arianeguay/design-system/styles';
import './globals.css';
import { fontVariables } from '@/lib/fonts';

// An unknown path renders here, outside [locale]/layout.tsx, so it needs its own document.
// lang is fixed: the body is Next's English text, and reading the locale from the request
// (getLocale) here would make every page dynamic again.
export default function NotFound() {
  return (
    <html lang="en" data-theme="dark" className={fontVariables}>
      <body suppressHydrationWarning>
        <DefaultNotFound />
      </body>
    </html>
  );
}
