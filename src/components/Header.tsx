import Link from 'next/link';
import { site, type Locale } from '@/config/site';
import type { Dictionary } from '@/content';
import { paths } from '@/lib/paths';
import { LanguageSwitch } from './LanguageSwitch';
import { Logo } from './Logo';
import { NavLinks } from './NavLinks';

type Props = { locale: Locale; t: Dictionary };

export function Header({ locale, t }: Props) {
  const links = [
    { href: paths.apartments(locale), label: t.nav.apartments },
    { href: paths.location(locale), label: t.nav.location },
    { href: paths.contact(locale), label: t.nav.contact },
  ];

  return (
    <header className="wrap flex flex-wrap items-center justify-between pt-2">
      <Link
        href={paths.home(locale)}
        className="flex min-h-11 items-center gap-2.5 font-display text-[1.3rem] font-bold tracking-tight no-underline"
      >
        <Logo />
        {site.name}
      </Link>
      <LanguageSwitch current={locale} label={t.a11y.languages} />
      <NavLinks label={t.a11y.mainNav} links={links} />
    </header>
  );
}
