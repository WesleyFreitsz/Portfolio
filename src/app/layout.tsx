import type { Metadata, Viewport } from 'next';
import { Archivo } from 'next/font/google';
import type { ReactNode } from 'react';
import './globals.css';

const text = Archivo({ subsets: ['latin'], variable: '--text', axes: ['wdth'] });

const site = process.env.SITE_URL ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3109');
const title = 'Wesley Junior, desenvolvedor full stack';
const description = 'Software que dá gosto de usar. Dez projetos com site no ar e código aberto, em Angular, React, NestJS e Python.';

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title,
  description,
  alternates: { canonical: '/' },
  openGraph: { type: 'website', locale: 'pt_BR', url: '/', title, description, images: '/previa.jpg' },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = { themeColor: '#050505' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className={text.variable}>
      <body>{children}</body>
    </html>
  );
}
