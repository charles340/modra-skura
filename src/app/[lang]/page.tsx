import { getDictionary } from '@/content';
import { readLocale, type LocaleParams } from '@/lib/i18n';

export default async function HomePage({ params }: LocaleParams) {
  const t = getDictionary(await readLocale(params));

  return (
    <section className="wrap py-8">
      <p className="text-sm font-semibold text-muted">{t.home.place}</p>
      <h1 className="mt-2 text-4xl">{t.home.title}</h1>
      <p className="mt-4">{t.home.intro}</p>
    </section>
  );
}
