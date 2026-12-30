import type { Locale } from '@/config/site';
import { de } from './de';
import { en } from './en';
import { hr } from './hr';
import type { Dictionary } from './types';

const dictionaries: Record<Locale, Dictionary> = { hr, en, de };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export type { Dictionary };
