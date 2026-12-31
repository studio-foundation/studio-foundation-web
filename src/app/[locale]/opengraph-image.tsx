import { getTranslations } from 'next-intl/server';
import { ImageResponse } from 'next/og';
import { routing } from '@/i18n/routing';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function OgImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'home.hero' });

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          justifyContent: 'flex-end',
          backgroundColor: '#2a2018',
          // Dot grid as a gradient: ImageResponse draws an SVG <pattern> at the wrong scale.
          // Stops in %, since it draws nothing for px ones: 5.3% is a 0.9px radius on this tile.
          backgroundImage: 'radial-gradient(circle at 12px 12px, rgba(234, 217, 212, 0.14) 5.3%, transparent 5.3%)',
          backgroundSize: '24px 24px',
          padding: '72px 80px',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        {/* Wordmark */}
        <div
          style={{
            display: 'flex',
            alignItems: 'baseline',
            marginBottom: '24px',
            fontSize: '84px',
            fontWeight: 700,
            letterSpacing: '-0.03em',
            lineHeight: 1,
          }}
        >
          <span style={{ color: '#ead9d4' }}>studio</span>
          <span style={{ color: '#c96442' }}>:</span>
        </div>

        {/* Tagline */}
        <div
          style={{
            fontSize: '28px',
            color: 'rgba(234, 217, 212, 0.6)',
            letterSpacing: '0.04em',
            fontFamily: 'monospace',
            textTransform: 'uppercase',
            marginBottom: '12px',
          }}
        >
          {t('title')}
        </div>

        {/* URL */}
        <div
          style={{
            fontSize: '16px',
            color: 'rgba(234, 217, 212, 0.35)',
            letterSpacing: '0.08em',
            fontFamily: 'monospace',
            textTransform: 'uppercase',
          }}
        >
          studio-foundation.org
        </div>
      </div>
    ),
    { ...size },
  );
}
