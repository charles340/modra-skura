// The rules the enquiry form checks before it writes the message.
// Dates are 'YYYY-MM-DD' strings, the way a date field gives them,
// so they can be compared as text.
import { apartments, seasons, type ApartmentId, type SeasonId } from '@/config/site';
import type { Dictionary } from '@/content';

export type Enquiry = {
  apartment: ApartmentId;
  arrival: string;
  departure: string;
  guests: string;
  name: string;
  message: string;
};

export type EnquiryErrors = Partial<
  Record<'arrival' | 'departure' | 'guests' | 'name', keyof Dictionary['contact']['errors']>
>;

const periods = seasons.flatMap((season) => season.periods.map((dates) => ({ ...dates, season: season.id })));

// First and last day of the year the house takes guests, as 'MM-DD'
export const openFrom = periods.map((p) => p.from).sort()[0] ?? '01-01';
export const openTo = periods.map((p) => p.to).sort().at(-1) ?? '12-31';

export function getApartment(id: ApartmentId) {
  return apartments.find((apartment) => apartment.id === id) ?? apartments[0];
}

export function seasonOf(date: string): SeasonId | undefined {
  const monthDay = date.slice(5);
  return periods.find((p) => p.from <= monthDay && monthDay <= p.to)?.season;
}

export function nightsBetween(arrival: string, departure: string) {
  const day = 24 * 60 * 60 * 1000;
  return Math.round((Date.parse(departure) - Date.parse(arrival)) / day);
}

// The shortest stay is set by the season of the arrival day
export function minNights(enquiry: Enquiry) {
  const season = seasonOf(enquiry.arrival);
  return season ? getApartment(enquiry.apartment).minNights[season] : 1;
}

export function checkEnquiry(enquiry: Enquiry, today: string): EnquiryErrors {
  const { arrival, departure } = enquiry;
  const errors: EnquiryErrors = {};

  if (!arrival) errors.arrival = 'arrivalMissing';
  else if (arrival < today) errors.arrival = 'arrivalPast';
  else if (!seasonOf(arrival)) errors.arrival = 'closed';

  if (!departure) errors.departure = 'departureMissing';
  else if (arrival && departure <= arrival) errors.departure = 'departureBeforeArrival';
  else if (arrival && nightsBetween(arrival, departure) < minNights(enquiry)) errors.departure = 'tooShort';

  const guests = Number(enquiry.guests);
  if (!Number.isInteger(guests) || guests < 1) errors.guests = 'guestsMissing';
  else if (guests > getApartment(enquiry.apartment).guests) errors.guests = 'tooManyGuests';

  if (!enquiry.name.trim()) errors.name = 'nameMissing';

  return errors;
}
