import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { EnquiryBand } from '@/components/EnquiryBand';
import { Gallery } from '@/components/Gallery';
import { apartments, seasons, site } from '@/config/site';
import { getDictionary } from '@/content';
import { dayMonth, plural, price } from '@/lib/format';
import { readLocale } from '@/lib/i18n';
import { alternates } from '@/lib/metadata';
import { paths } from '@/lib/paths';

type Props = { params: Promise<{ lang: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return apartments.map((apartment) => ({ slug: apartment.id }));
}

async function readPage({ params }: Props) {
  const { slug } = await params;
  const apartment = apartments.find((a) => a.id === slug);
  if (!apartment) notFound();

  const locale = await readLocale(params);
  return { apartment, locale, t: getDictionary(locale) };
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { apartment, locale, t } = await readPage(props);
  const { name, description } = t.apartments[apartment.id];

  return {
    title: `${name}, ${plural(locale, apartment.guests, t.common.forGuests)}`,
    description,
    alternates: alternates(locale, (other) => paths.apartment(other, apartment.id)),
  };
}

export default async function ApartmentPage(props: Props) {
  const { apartment, locale, t } = await readPage(props);
  const { name, description } = t.apartments[apartment.id];
  const labels = t.apartment;

  const facts = [
    [labels.size, `${apartment.sizeM2} m²`],
    [labels.guests, apartment.guests],
    [labels.bedrooms, apartment.bedrooms],
    [labels.bathrooms, apartment.bathrooms],
    [labels.beds, apartment.beds.map((bed) => plural(locale, bed.count, t.beds[bed.type])).join(', ')],
    [labels.checkIn, labels.from.replace('{time}', site.checkIn)],
    [labels.checkOut, labels.until.replace('{time}', site.checkOut)],
  ] as const;

  return (
    <>
      <div className="wrap">
        <Link href={paths.apartments(locale)} className="text-link mt-2 text-[0.95rem]">
          {t.home.allApartments}
        </Link>

        <div className="mb-6 mt-3 flex items-center gap-3.5">
          <div className="plate" aria-hidden="true">
            {apartment.guests}
          </div>
          <div>
            <h1 className="text-4xl md:text-[3.25rem]">{name}</h1>
            <p className="mt-1 text-muted">
              {plural(locale, apartment.guests, t.common.forGuests)} · {apartment.sizeM2} m²
            </p>
          </div>
        </div>

        <Gallery
          photos={apartment.photos.map((id) => ({ id, alt: t.photoAlt[id] }))}
          labels={t.gallery}
        />

        <div className="md:grid md:grid-cols-[3fr_2fr] md:gap-14">
          <section className="pt-10 md:pt-16">
            <h2 className="text-[1.75rem] md:text-4xl">{labels.aboutTitle}</h2>
            <p className="mt-3.5 max-w-xl">{description}</p>

            <h2 className="mt-10 text-[1.75rem] md:text-4xl">{labels.amenitiesTitle}</h2>
            <ul className="mt-3.5 grid gap-x-8 gap-y-1.5 sm:grid-cols-2">
              {apartment.amenities.map((amenity) => (
                <li key={amenity} className="flex items-baseline gap-2.5">
                  <span className="size-2 shrink-0 rounded-[2px] bg-paint" aria-hidden="true" />
                  {t.amenities[amenity]}
                </li>
              ))}
            </ul>
          </section>

          <dl className="rows mt-10 md:mt-[4.6rem]">
            {facts.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd className="text-right font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <section className="pt-10 md:pt-16">
          <h2 className="text-[1.75rem] md:text-4xl">{labels.pricesTitle}</h2>
          <p className="mt-2 max-w-xl text-muted">{labels.pricesNote}</p>
          <table className="prices mt-4 max-w-3xl">
            <thead>
              <tr>
                <th scope="col">{labels.season}</th>
                <th scope="col">{labels.perNight}</th>
                <th scope="col">{labels.minStay}</th>
              </tr>
            </thead>
            <tbody>
              {seasons.map((season) => (
                <tr key={season.id}>
                  <th scope="row">
                    {t.seasons[season.id]}
                    {season.periods.map((dates) => (
                      <span key={dates.from} className="block text-[0.95rem] font-normal text-muted">
                        {dayMonth(locale, dates.from)} – {dayMonth(locale, dates.to)}
                      </span>
                    ))}
                  </th>
                  <td className="font-display text-xl font-semibold whitespace-nowrap">
                    {price(locale, apartment.pricePerNight[season.id])}
                  </td>
                  <td className="whitespace-nowrap">{plural(locale, apartment.minNights[season.id], t.nights)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>

      <EnquiryBand locale={locale} t={t} apartment={apartment.id} />
    </>
  );
}
