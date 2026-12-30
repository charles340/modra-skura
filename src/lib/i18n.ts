import { notFound } from 'next/navigation';
import { locales, type Locale } from '@/config/site';

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

// Pages and layouts under /[lang] get the language as a route parameter
export type LocaleParams = { params: Promise<{ lang: string }> };

export async function readLocale(params: LocaleParams['params']): Promise<Locale> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return lang;
}
