// The shape every language file has to fill in.
// Add a key here and TypeScript points at each language that still lacks it.

import type { PhotoId } from '@/config/photos';

export type Dictionary = {
  meta: {
    // Browser tab and search results
    title: string;
    description: string;
  };
  nav: {
    apartments: string;
    location: string;
    contact: string;
    privacy: string;
  };
  // Read out by screen readers, not shown on the page
  a11y: {
    skipToContent: string;
    mainNav: string;
    languages: string;
  };
  footer: {
    demoNote: string;
  };
  home: {
    place: string;
    title: string;
    intro: string;
  };
  // What each photo shows, for people who cannot see it
  photoAlt: Record<PhotoId, string>;
};
