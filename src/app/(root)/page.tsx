import Link from 'next/link';
import { defaultLocale, localeNames, locales, site } from '@/config/site';

// A static site cannot read the Accept-Language header, so the address without
// a language sends the visitor on from the browser: to their own language if we
// have it, otherwise to English, and to the default language when scripts are off.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
const fallback = (locales as readonly string[]).includes('en') ? 'en' : defaultLocale;

const pickLanguage = `
(function () {
  var ours = ${JSON.stringify(locales)};
  var theirs = (navigator.languages || [navigator.language]).map(function (tag) {
    return tag.slice(0, 2).toLowerCase();
  });
  var match = theirs.filter(function (code) { return ours.indexOf(code) !== -1; })[0];
  location.replace('${basePath}/' + (match || '${fallback}') + '/');
})();
`;

export default function LanguageGate() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-6 p-8 text-center">
      <meta httpEquiv="refresh" content={`2; url=${basePath}/${defaultLocale}/`} />
      <script dangerouslySetInnerHTML={{ __html: pickLanguage }} />

      <h1 className="text-3xl">{site.name}</h1>
      <ul className="flex gap-2">
        {locales.map((locale) => (
          <li key={locale}>
            <Link
              href={`/${locale}/`}
              lang={locale}
              hrefLang={locale}
              className="inline-flex min-h-11 items-center px-3 font-semibold text-paint-dark underline"
            >
              {localeNames[locale]}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
