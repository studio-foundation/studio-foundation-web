import { Fraunces, Inter, JetBrains_Mono, Ubuntu } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  style: ['italic'],
  display: 'swap',
  axes: ['opsz'],
});

const ubuntu = Ubuntu({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-ubuntu',
  display: 'swap',
});

// Shared by the two documents: [locale]/layout.tsx and the root not-found.tsx.
export const fontVariables = `${inter.variable} ${jetbrainsMono.variable} ${fraunces.variable} ${ubuntu.variable}`;
