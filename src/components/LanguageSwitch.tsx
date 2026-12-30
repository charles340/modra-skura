'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { localeNames, locales, type Locale } from '@/config/site';

type Props = { current: Locale; label: string };

// Links to the same page in the other languages
export function LanguageSwitch({ current, label }: Props) {
  const pathname = usePathname();
  const pageWithoutLanguage = pathname.replace(/^\/[^/]+/, '') || '/';

  return (
    <nav aria-label={label}>
      <ul className="-mr-2 flex text-[0.95rem] font-semibold">
        {locales.map((locale) => {
          const active = locale === current;
          return (
            <li key={locale}>
              <Link
                href={`/${locale}${pageWithoutLanguage}`}
                lang={locale}
                hrefLang={locale}
                prefetch={false}
                aria-current={active ? 'true' : undefined}
                className={
                  active
                    ? 'flex min-h-11 items-center px-2 text-ink underline decoration-2 underline-offset-[6px]'
                    : 'flex min-h-11 items-center px-2 text-muted no-underline hover:text-ink'
                }
              >
                {locale.toUpperCase()}
                <span className="sr-only">, {localeNames[locale]}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
