import type { Metadata } from 'next';
import { EnquiryBand } from '@/components/EnquiryBand';
import { MapEmbed } from '@/components/MapEmbed';
import { Photo } from '@/components/Photo';
import { site } from '@/config/site';
import { getDictionary } from '@/content';
import { distance } from '@/lib/format';
import { readLocale, type LocaleParams } from '@/lib/i18n';
import { alternates } from '@/lib/metadata';
import { paths } from '@/lib/paths';

// Walking times are shown for places closer than this
const walkableMetres = 1500;
const metresPerMinute = 80;

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = await readLocale(params);
  const t = getDictionary(locale);

  return {
    title: t.nav.location,
    description: t.location.intro,
    alternates: alternates(locale, paths.location),
  };
}

export default async function LocationPage({ params }: LocaleParams) {
  const locale = await readLocale(params);
  const t = getDictionary(locale);
  const text = t.location;

  return (
    <>
      <div className="wrap">
        <h1 className="mt-6 text-4xl md:mt-10 md:text-[3.25rem]">{t.nav.location}</h1>
        <p className="mt-3.5 max-w-xl">{text.intro}</p>

        <Photo
          id="valley"
          alt={t.photoAlt.valley}
          sizes="(min-width: 70rem) 66rem, 100vw"
          priority
          className="mt-6 aspect-[4/3] w-full rounded bg-slot object-cover md:aspect-[21/9]"
        />

        <div className="md:grid md:grid-cols-[2fr_3fr] md:gap-14">
          <section className="pt-10 md:pt-16">
            <h2 className="mb-3.5 text-[1.75rem] md:text-4xl">{text.distancesTitle}</h2>
            <dl className="rows">
              {site.distances.map(({ place, metres }) => (
                <div key={place}>
                  <dt>{t.places[place]}</dt>
                  <dd className="text-right">
                    <span className="font-display text-xl font-semibold">{distance(locale, metres)}</span>
                    {metres <= walkableMetres && (
                      <span className="block text-[0.95rem] text-muted">
                        {text.onFoot.replace('{min}', String(Math.ceil(metres / metresPerMinute)))}
                      </span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="pt-10 md:pt-16">
            <h2 className="mb-3.5 text-[1.75rem] md:text-4xl">{text.map.title}</h2>
            <MapEmbed labels={text.map} />
          </section>
        </div>

        <div className="md:grid md:grid-cols-[3fr_2fr] md:items-start md:gap-14">
          <section className="pt-10 md:pt-16">
            <h2 className="text-[1.75rem] md:text-4xl">{text.gettingHereTitle}</h2>
            {text.gettingHere.map((way) => (
              <div key={way.title} className="mt-5 max-w-xl">
                <h3 className="text-[1.25rem]">{way.title}</h3>
                <p className="mt-1">{way.text}</p>
              </div>
            ))}
          </section>

          <Photo
            id="beach"
            alt={t.photoAlt.beach}
            sizes="(min-width: 48rem) 40vw, 100vw"
            className="mt-10 aspect-[4/3] w-full rounded bg-slot object-cover md:mt-16 md:aspect-[3/4]"
          />
        </div>
      </div>

      <EnquiryBand locale={locale} t={t} />
    </>
  );
}
