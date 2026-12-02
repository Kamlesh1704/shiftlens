export interface Highlight {
  readonly id: string;
  readonly title: string;
  readonly text: string;
}

export const HIGHLIGHTS: readonly Highlight[] = [
  { id: 'delivery', title: 'Fast delivery', text: 'Most orders leave the warehouse the same day.' },
  { id: 'returns', title: 'Easy returns', text: 'Changed your mind? Send it back within 30 days.' },
  { id: 'support', title: 'Real support', text: 'Talk to a person, not a script, any weekday.' },
];
