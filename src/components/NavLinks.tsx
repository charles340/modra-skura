'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

type Props = {
  label: string;
  links: { href: string; label: string }[];
};

export function NavLinks({ label, links }: Props) {
  const pathname = usePathname();

  return (
    <nav aria-label={label} className="w-full border-t border-line">
      <ul className="-mx-2 flex gap-x-2 font-semibold">
        {links.map((link) => {
          const active = pathname.startsWith(link.href.replace(/\/$/, ''));
          return (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={active ? 'page' : undefined}
                className={
                  active
                    ? 'flex min-h-11 items-center px-2 text-ink underline decoration-paint decoration-2 underline-offset-[6px]'
                    : 'flex min-h-11 items-center px-2 text-ink no-underline hover:underline'
                }
              >
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
