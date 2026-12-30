import type { Metadata } from 'next';
import { photoCredits, type PhotoId } from '@/config/photos';
import { site } from '@/config/site';
import { getDictionary } from '@/content';
import { longDate } from '@/lib/format';
import { readLocale, type LocaleParams } from '@/lib/i18n';
import { alternates } from '@/lib/metadata';
import { paths } from '@/lib/paths';

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = await readLocale(params);
  const t = getDictionary(locale);

  return {
    title: t.nav.privacy,
    description: t.privacy.description,
    alternates: alternates(locale, paths.privacy),
  };
}

export default async function PrivacyPage({ params }: LocaleParams) {
  const locale = await readLocale(params);
  const t = getDictionary(locale);
  const text = t.privacy;
  const { contact } = site;

  const fill = (paragraph: string) =>
    paragraph
      .replace('{name}', site.name)
      .replace('{address}', `${contact.street}, ${contact.postcode} ${contact.town}`)
      .replace('{email}', contact.email);

  // Photos marked 'own' need no credit
  const credits = (Object.keys(photoCredits) as PhotoId[]).flatMap((id) => {
    const credit = photoCredits[id];
    return credit === 'own' ? [] : [{ id, ...credit }];
  });

  return (
    <div className="wrap max-w-3xl pb-16 md:pb-24">
      <h1 className="mt-6 text-4xl md:mt-10 md:text-[3.25rem]">{t.nav.privacy}</h1>

      {!site.privacyReviewed && (
        <p className="mt-5 border-l-[6px] border-sun bg-paper px-4 py-3 font-semibold">{text.templateNote}</p>
      )}

      <p className="mt-5 text-[0.95rem] text-muted">
        {text.updated.replace('{date}', longDate(locale, site.privacyUpdated))}
      </p>

      {text.sections.map((section) => (
        <section key={section.title} className="mt-9">
          <h2 className="text-[1.5rem]">{section.title}</h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-2.5">
              {fill(paragraph)}
            </p>
          ))}
        </section>
      ))}

      {credits.length > 0 && (
        <section className="mt-9">
          <h2 className="text-[1.5rem]">{text.photosTitle}</h2>
          {site.demo && <p className="mt-2.5">{text.photosNote}</p>}
          <ul className="mt-2.5 text-[0.95rem]">
            {credits.map((credit) => (
              <li key={credit.id} className="py-1.5">
                <a href={credit.source} className="font-semibold text-paint-dark underline">
                  {t.photoAlt[credit.id]}
                </a>
                <br />
                {credit.author},{' '}
                <a href={credit.licenceUrl} className="text-paint-dark underline">
                  {credit.licence}
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
