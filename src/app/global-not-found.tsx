import type { Metadata } from 'next';
import { defaultLocale, locales, site } from '@/config/site';
import { getDictionary } from '@/content';
import './globals.css';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export const metadata: Metadata = {
  title: `404 | ${site.name}`,
  robots: { index: false },
};

// A wrong address does not say which language the visitor reads,
// so the page answers in all of them.
export default function NotFound() {
  return (
    <html lang={defaultLocale}>
      <body>
        <main className="wrap flex min-h-dvh flex-col justify-center gap-8 py-12">
          {locales.map((locale) => {
            const t = getDictionary(locale);
            return (
              <div key={locale} lang={locale}>
                {locale === defaultLocale ? (
                  <h1 className="text-4xl">{t.notFound.title}</h1>
                ) : (
                  <p className="font-display text-2xl font-semibold">{t.notFound.title}</p>
                )}
                {/* A plain link: this page is served for any address, also outside the app */}
                <a href={`${basePath}/${locale}/`} className="text-link">
                  {t.notFound.home}
                </a>
              </div>
            );
          })}
        </main>
      </body>
    </html>
  );
}
