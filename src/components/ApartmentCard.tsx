import Link from 'next/link';
import { apartments, type Locale } from '@/config/site';
import type { Dictionary } from '@/content';
import { plural, price } from '@/lib/format';
import { paths } from '@/lib/paths';
import { Photo } from './Photo';

type Props = {
  apartment: (typeof apartments)[number];
  locale: Locale;
  t: Dictionary;
};

export function ApartmentCard({ apartment, locale, t }: Props) {
  const { name, feature } = t.apartments[apartment.id];
  const cover = apartment.photos[0];
  const lowestPrice = Math.min(...Object.values(apartment.pricePerNight));

  return (
    <article className="relative flex flex-col gap-3.5">
      <Photo
        id={cover}
        alt={t.photoAlt[cover]}
        sizes="(min-width: 48rem) 33vw, 100vw"
        className="aspect-[35/19] w-full rounded bg-slot object-cover md:aspect-[4/3]"
      />
      <div className="flex items-center gap-3.5">
        <div className="plate" aria-hidden="true">
          {apartment.guests}
        </div>
        <div>
          <h3 className="text-[1.375rem]">
            {/* The ::after layer makes the whole card a link target */}
            <Link href={paths.apartment(locale, apartment.id)} className="no-underline after:absolute after:inset-0">
              {name}
            </Link>
          </h3>
          <p className="text-[0.95rem] text-muted">
            {plural(locale, apartment.guests, t.common.forGuests)} · {apartment.sizeM2} m² · {feature}
          </p>
          <p className="text-[0.95rem] font-semibold">
            {t.common.fromPrice.replace('{price}', price(locale, lowestPrice))}
          </p>
        </div>
      </div>
    </article>
  );
}
