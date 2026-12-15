import type { Metadata } from 'next';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import '@arianeguay/design-system/styles';
import '../globals.css';
import { routing } from '@/i18n/routing';
import Header from '@/components/system/Header';
import Footer from '@/components/system/Footer';
import { SITE_URL } from '@/lib/site';
import { fontVariables } from '@/lib/fonts';

interface LocaleLayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const isFr = locale === 'fr';
  const canonical = isFr ? `${SITE_URL}/fr` : SITE_URL;

  return {
    alternates: {
      canonical,
      languages: {
        en: SITE_URL,
        fr: `${SITE_URL}/fr`,
        'x-default': SITE_URL,
      },
    },
  };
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

  return (
    <html
      lang={locale}
      data-theme="dark"
      className={fontVariables}
    >
      <body suppressHydrationWarning>
        <NextIntlClientProvider messages={messages}>
          <div data-theme="dark" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <Header />
            <main style={{ flex: 1 }}>
              {children}
            </main>
            <Footer />
          </div>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
