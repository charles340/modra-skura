import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { localeTags, locales, site } from '@/config/site';
import { getDictionary } from '@/content';
import { readLocale, type LocaleParams } from '@/lib/i18n';
import '../globals.css';

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = await readLocale(params);
  const t = getDictionary(locale);

  return {
    metadataBase: new URL(site.url),
    title: {
      default: `${site.name} | ${t.meta.title}`,
      template: `%s | ${site.name}`,
    },
    description: t.meta.description,
    robots: site.noindex ? { index: false, follow: false } : undefined,
    openGraph: {
      type: 'website',
      siteName: site.name,
      locale: localeTags[locale].replace('-', '_'),
      images: [{ url: '/share.jpg', width: 1200, height: 630, alt: t.photoAlt.bay }],
    },
  };
}

export default async function LocaleLayout({ children, params }: LocaleParams & { children: ReactNode }) {
  const locale = await readLocale(params);
  const t = getDictionary(locale);

  return (
    <html lang={locale}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-10 focus:bg-paper focus:px-4 focus:py-3 focus:font-semibold"
        >
          {t.a11y.skipToContent}
        </a>
        <Header locale={locale} t={t} />
        <main id="content" className="flex-1">
          {children}
        </main>
        <Footer locale={locale} t={t} />
      </body>
    </html>
  );
}
