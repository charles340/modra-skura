import Link from 'next/link';
import type { ApartmentId, Locale } from '@/config/site';
import type { Dictionary } from '@/content';
import { paths } from '@/lib/paths';

type Props = { locale: Locale; t: Dictionary; apartment?: ApartmentId };

export function EnquiryBand({ locale, t, apartment }: Props) {
  return (
    <section className="on-paint mt-12 bg-paint text-white md:mt-20">
      <div className="wrap py-9 md:py-14">
        <h2 className="text-[1.75rem] md:text-4xl">{t.enquiryBand.title}</h2>
        <p className="mt-2.5 max-w-xl">{t.enquiryBand.text}</p>
        <Link href={paths.contact(locale, apartment)} className="button button-sun mt-5">
          {t.common.enquire}
        </Link>
      </div>
    </section>
  );
}
