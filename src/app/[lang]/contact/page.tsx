import type { Metadata } from 'next';
import { EnquiryForm } from '@/components/EnquiryForm';
import { site } from '@/config/site';
import { getDictionary } from '@/content';
import { readLocale, type LocaleParams } from '@/lib/i18n';
import { alternates } from '@/lib/metadata';
import { paths } from '@/lib/paths';

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = await readLocale(params);
  const t = getDictionary(locale);

  return {
    title: t.nav.contact,
    description: t.contact.intro,
    alternates: alternates(locale, paths.contact),
  };
}

export default async function ContactPage({ params }: LocaleParams) {
  const locale = await readLocale(params);
  const t = getDictionary(locale);
  const text = t.contact;
  const { contact } = site;

  return (
    <div className="wrap pb-16 md:pb-24">
      <h1 className="mt-6 text-4xl md:mt-10 md:text-[3.25rem]">{t.nav.contact}</h1>
      <p className="mt-3.5 max-w-xl">{text.intro}</p>

      <div className="md:grid md:grid-cols-[3fr_2fr] md:items-start md:gap-14">
        <section className="mt-9 rounded-b border-t-[6px] border-paint bg-paper p-5 sm:p-7">
          <h2 className="text-[1.75rem]">{text.formTitle}</h2>
          <p className="mt-2 text-[0.95rem] text-muted">{text.formNote}</p>
          <EnquiryForm locale={locale} t={t} />
        </section>

        <section className="mt-10 md:mt-9">
          <h2 className="mb-3.5 text-[1.75rem]">{text.directTitle}</h2>
          <dl className="rows">
            <div>
              <dt>{text.email}</dt>
              <dd>
                <a href={`mailto:${contact.email}`} className="text-link min-h-0">
                  {contact.email}
                </a>
              </dd>
            </div>
            <div>
              <dt>{text.phone}</dt>
              <dd>
                <a href={`tel:${contact.phone.replace(/\s/g, '')}`} className="text-link min-h-0">
                  {contact.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt>WhatsApp</dt>
              <dd>
                <a href={`https://wa.me/${contact.whatsapp}`} className="text-link min-h-0" rel="noreferrer">
                  {contact.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt>{text.address}</dt>
              <dd className="text-right">
                {contact.street}
                <br />
                {contact.postcode} {contact.town}
              </dd>
            </div>
          </dl>
        </section>
      </div>
    </div>
  );
}
