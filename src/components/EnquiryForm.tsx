'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { apartments, site, type ApartmentId, type Locale } from '@/config/site';
import type { Dictionary } from '@/content';
import {
  checkEnquiry,
  getApartment,
  minNights,
  openFrom,
  openTo,
  type Enquiry,
  type EnquiryErrors,
} from '@/lib/enquiry';
import { dayMonth, longDate, plural } from '@/lib/format';

type Props = { locale: Locale; t: Dictionary };

const empty: Enquiry = {
  apartment: apartments[0].id,
  arrival: '',
  departure: '',
  guests: '',
  name: '',
  message: '',
};

function today() {
  const now = new Date();
  const two = (n: number) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${two(now.getMonth() + 1)}-${two(now.getDate())}`;
}

export function EnquiryForm({ locale, t }: Props) {
  const text = t.contact;
  const form = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [sent, setSent] = useState<'email' | 'whatsapp' | null>(null);

  const apartment = getApartment(values.apartment);

  // Links from an apartment page end in ?apartment=attic
  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get('apartment');
    const found = apartments.find((a) => a.id === wanted);
    if (found) setValues((v) => ({ ...v, apartment: found.id }));
  }, []);

  // After a failed try, go to the first field that needs fixing
  useEffect(() => {
    form.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
  }, [errors]);

  function set(field: keyof Enquiry, value: string) {
    setValues((v) => ({ ...v, [field]: value }));
  }

  function message() {
    const lines = [
      text.message.greeting,
      '',
      `${text.fields.apartment}: ${t.apartments[apartment.id].name}`,
      `${text.fields.arrival}: ${longDate(locale, values.arrival)}`,
      `${text.fields.departure}: ${longDate(locale, values.departure)}`,
      `${text.fields.guests}: ${values.guests}`,
      `${text.fields.name}: ${values.name.trim()}`,
    ];
    if (values.message.trim()) lines.push('', values.message.trim());
    return lines.join('\n');
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const found = checkEnquiry(values, today());
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setSent(null);
      return;
    }

    // Enter in a text field counts as the first button, which is email
    const button = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const via = button?.value === 'whatsapp' ? 'whatsapp' : 'email';

    if (via === 'whatsapp') {
      const url = `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(message())}`;
      window.open(url, '_blank', 'noopener');
    } else {
      const subject = text.message.subject
        .replace('{apartment}', t.apartments[apartment.id].name)
        .replace('{arrival}', longDate(locale, values.arrival))
        .replace('{departure}', longDate(locale, values.departure));
      // Mail programs expect Windows line ends in a mailto link
      const body = message().replaceAll('\n', '\r\n');
      const url = `mailto:${site.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.open(url, '_self');
    }
    setSent(via);
  }

  // The props an input needs so its error is announced with it
  function field(name: keyof EnquiryErrors) {
    return {
      id: name,
      name,
      value: values[name],
      'aria-invalid': errors[name] ? true : undefined,
      'aria-describedby': errors[name] ? `${name}-error` : undefined,
    };
  }

  // The error under a field, if the last try found one
  function problem(name: keyof EnquiryErrors) {
    const key = errors[name];
    if (!key) return null;

    const sentence = text.errors[key]
      .replace('{from}', dayMonth(locale, openFrom))
      .replace('{to}', dayMonth(locale, openTo))
      .replace('{nights}', plural(locale, minNights(values), t.nights))
      .replace('{forGuests}', plural(locale, apartment.guests, t.common.forGuests));

    return (
      <p id={`${name}-error`} className="error">
        {sentence}
      </p>
    );
  }

  return (
    <form ref={form} onSubmit={onSubmit} noValidate className="mt-5 grid gap-5 sm:grid-cols-2">
      <div className="field sm:col-span-2">
        <label htmlFor="apartment">{text.fields.apartment}</label>
        <select
          id="apartment"
          name="apartment"
          value={values.apartment}
          onChange={(e) => set('apartment', e.target.value as ApartmentId)}
        >
          {apartments.map((a) => (
            <option key={a.id} value={a.id}>
              {t.apartments[a.id].name} ({plural(locale, a.guests, t.common.forGuests)})
            </option>
          ))}
        </select>
      </div>

      <div className="field">
        <label htmlFor="arrival">{text.fields.arrival}</label>
        <input type="date" {...field('arrival')} onChange={(e) => set('arrival', e.target.value)} />
        {problem('arrival')}
      </div>

      <div className="field">
        <label htmlFor="departure">{text.fields.departure}</label>
        <input type="date" {...field('departure')} onChange={(e) => set('departure', e.target.value)} />
        {problem('departure')}
      </div>

      <div className="field">
        <label htmlFor="guests">{text.fields.guests}</label>
        <input
          type="number"
          inputMode="numeric"
          min={1}
          max={apartment.guests}
          {...field('guests')}
          onChange={(e) => set('guests', e.target.value)}
        />
        {problem('guests')}
      </div>

      <div className="field">
        <label htmlFor="name">{text.fields.name}</label>
        <input type="text" autoComplete="name" {...field('name')} onChange={(e) => set('name', e.target.value)} />
        {problem('name')}
      </div>

      <div className="field sm:col-span-2">
        <label htmlFor="message">{text.fields.message}</label>
        <textarea
          id="message"
          name="message"
          rows={4}
          value={values.message}
          onChange={(e) => set('message', e.target.value)}
        />
      </div>

      <div className="flex flex-wrap gap-3 sm:col-span-2">
        <button type="submit" value="email" className="button">
          {text.sendEmail}
        </button>
        <button type="submit" value="whatsapp" className="button button-plain">
          {text.sendWhatsApp}
        </button>
      </div>

      <p role="status" className="sm:col-span-2">
        {sent && `${text.sent[sent]} ${text.sent.fallback.replace('{email}', site.contact.email)}`}
      </p>
    </form>
  );
}
