import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import '@arianeguay/design-system/styles';
import '../globals.css';
import { routing } from '@/i18n/routing';
import Header from '@/components/system/Header';
import Footer from '@/components/system/Footer';
import { fontVariables } from '@/lib/fonts';
import s from './layout.module.css';

interface LocaleLayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

// Any other first segment (/foo.php skips the proxy) 404s before this layout renders: a notFound()
// thrown from the layout that renders <html> would leave an empty error document.
export const dynamicParams = false;

// The document is rendered here, not in app/layout.tsx, so `<html lang>` comes from the route
// param: getLocale() above [locale] reads the request headers and makes every page dynamic.
export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();
  const t = await getTranslations('nav');

  return (
    <html
      lang={locale}
      data-theme="dark"
      className={fontVariables}
    >
      <body suppressHydrationWarning>
        {/* Only what client components read (the header, the /install copy button): each namespace
            here is serialized into the HTML of every page. */}
        <NextIntlClientProvider messages={{ nav: messages.nav, install: messages.install }}>
          <div data-theme="dark" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <a href="#main-content" className={s.skipLink}>
              {t('skip_to_content')}
            </a>
            <Header />
            <main id="main-content" className={s.main}>
              {children}
            </main>
            <Footer />
          </div>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
