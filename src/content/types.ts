// The shape every language file has to fill in.
// Add a key here and TypeScript points at each language that still lacks it.

export type Dictionary = {
  meta: {
    // Browser tab and search results
    title: string;
    description: string;
  };
  home: {
    place: string;
    title: string;
    intro: string;
  };
};
