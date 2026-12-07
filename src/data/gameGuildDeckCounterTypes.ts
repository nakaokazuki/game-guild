export type DeckCounterRecommended = {
  deckSlug: string;
  reason: string;
  tips: string[];
};

export type DeckCounterKeyCard = {
  name: string;
  body: string;
};

export type DeckCounterPlayStep = {
  title: string;
  body: string;
};

export type DeckCounterGuide = {
  targetSlug: string;
  whyHard: string[];
  breakPoints: string[];
  recommended: DeckCounterRecommended[];
  keyCards: DeckCounterKeyCard[];
  playPlan: DeckCounterPlayStep[];
};
