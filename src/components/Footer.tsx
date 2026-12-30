import Link from 'next/link';
import { site, type Locale } from '@/config/site';
import type { Dictionary } from '@/content';
import { paths } from '@/lib/paths';

type Props = { locale: Locale; t: Dictionary };

const linkClass = 'inline-flex min-h-11 items-center text-paint-dark underline';

export function Footer({ locale, t }: Props) {
  const { contact } = site;

  return (
    <footer className="mt-16 border-t border-line">
      <div className="wrap flex flex-col gap-3 py-8 text-[0.95rem]">
        <address className="flex flex-col not-italic">
          <a href={`mailto:${contact.email}`} className={linkClass}>
            {contact.email}
          </a>
          <a href={`tel:${contact.phone.replace(/\s/g, '')}`} className={linkClass}>
            {contact.phone}
          </a>
          <span className="py-2">
            {contact.street}, {contact.postcode} {contact.town}
          </span>
        </address>

        <ul className="flex flex-wrap gap-x-5 font-semibold">
          <li>
            <Link href={paths.location(locale)} className={linkClass}>
              {t.nav.location}
            </Link>
          </li>
          <li>
            <Link href={paths.contact(locale)} className={linkClass}>
              {t.nav.contact}
            </Link>
          </li>
          <li>
            <Link href={paths.privacy(locale)} className={linkClass}>
              {t.nav.privacy}
            </Link>
          </li>
        </ul>

        {site.demo && <p className="text-sm text-muted">{t.footer.demoNote}</p>}
      </div>
    </footer>
  );
}
