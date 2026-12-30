import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { locales, site } from '@/config/site';
import { getDictionary } from '@/content';
import { readLocale, type LocaleParams } from '@/lib/i18n';
import '../globals.css';

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const t = getDictionary(await readLocale(params));

  return {
    metadataBase: new URL(site.url),
    title: {
      default: `${site.name} | ${t.meta.title}`,
      template: `%s | ${site.name}`,
    },
    description: t.meta.description,
    robots: site.noindex ? { index: false, follow: false } : undefined,
  };
}

export default async function LocaleLayout({ children, params }: LocaleParams & { children: ReactNode }) {
  const locale = await readLocale(params);

  return (
    <html lang={locale}>
      <body>{children}</body>
    </html>
  );
}
