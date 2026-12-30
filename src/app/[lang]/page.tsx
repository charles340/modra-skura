import type { Metadata } from 'next';
import Link from 'next/link';
import { ApartmentCard } from '@/components/ApartmentCard';
import { EnquiryBand } from '@/components/EnquiryBand';
import { Photo } from '@/components/Photo';
import { apartments, site } from '@/config/site';
import { getDictionary } from '@/content';
import { distance } from '@/lib/format';
import { readLocale, type LocaleParams } from '@/lib/i18n';
import { alternates } from '@/lib/metadata';
import { paths } from '@/lib/paths';

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  return { alternates: alternates(await readLocale(params), paths.home) };
}

export default async function HomePage({ params }: LocaleParams) {
  const locale = await readLocale(params);
  const t = getDictionary(locale);

  return (
    <>
      <div className="wrap">
        <div className="shutters mt-1 h-80 md:h-[30rem]">
          <div className="slats" aria-hidden="true" />
          <Photo
            id="bay"
            alt={t.photoAlt.bay}
            sizes="(min-width: 70rem) 60rem, (min-width: 48rem) 85vw, 430px"
            priority
          />
          <div className="slats" aria-hidden="true" />
        </div>

        <div className="md:mt-4 md:grid md:grid-cols-[3fr_2fr] md:items-start md:gap-14">
          <section className="pt-7">
            <p className="text-sm font-semibold text-muted">{t.home.place}</p>
            <h1 className="mt-2.5 text-4xl md:text-[3.25rem]">{t.home.title}</h1>
            <p className="mt-3.5 max-w-xl">{t.home.intro}</p>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
              <Link href={paths.contact(locale)} className="button">
                {t.common.enquire}
              </Link>
              <a href="#apartments" className="text-link">
                {t.home.allApartments}
              </a>
            </div>
          </section>

          <section className="mt-9 rounded-b border-t-[6px] border-paint bg-paper p-6">
            <h2 className="text-[1.375rem]">{t.home.welcome.title}</h2>
            <p className="mt-2.5">{t.home.welcome.text}</p>
            <p className="mt-3 text-[0.95rem] font-semibold text-muted">{t.home.welcome.signature}</p>
          </section>
        </div>

        <section id="apartments" className="scroll-mt-6 pt-11 md:pt-20">
          <h2 className="text-[1.75rem] md:text-4xl">{t.nav.apartments}</h2>
          <p className="mt-1.5 text-muted">{t.home.apartmentsIntro}</p>
          <div className="mt-5 grid gap-7 md:mt-8 md:grid-cols-3">
            {apartments.map((apartment) => (
              <ApartmentCard key={apartment.id} apartment={apartment} locale={locale} t={t} />
            ))}
          </div>
        </section>

        <div className="md:grid md:grid-cols-2 md:gap-14">
          <section className="pt-11 md:pt-20">
            <h2 className="mb-3.5 text-[1.75rem] md:text-4xl">{t.home.nearbyTitle}</h2>
            <dl className="rows">
              {site.distances.map(({ place, metres }) => (
                <div key={place}>
                  <dt>{t.places[place]}</dt>
                  <dd className="font-display text-xl font-semibold">{distance(locale, metres)}</dd>
                </div>
              ))}
            </dl>
            <Link href={paths.location(locale)} className="text-link mt-2">
              {t.nav.location}
            </Link>
          </section>

          <section className="pt-11 md:pt-20">
            <h2 className="mb-3.5 text-[1.75rem] md:text-4xl">{t.home.includedTitle}</h2>
            <ul className="rows">
              {t.home.included.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      <EnquiryBand locale={locale} t={t} />
    </>
  );
}
