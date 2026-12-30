export const colors = {
  brand: '#12453A',
  brandDeep: '#0C332B',
  accent: '#F7BE38',
  tint: '#E2F0EA',
  ink: '#10241E',
  body: '#3A4C46',
  muted: '#5A6B65',
  line: '#D9E1DE',
  field: '#F0F4F2',
  link: '#17664F',
  star: '#C98A00',
  heart: '#D13A32',
};

/** Pennants are the only thing that changes per college. New colleges take the next pair. */
export const pennantColors: { felt: string; text: string }[] = [
  { felt: '#F7BE38', text: '#10241E' },
  { felt: '#D8452F', text: '#FFFFFF' },
  { felt: '#93CDEB', text: '#10241E' },
  { felt: '#FFFFFF', text: '#12453A' },
  { felt: '#F4AEBB', text: '#571A2B' },
  { felt: '#3767CE', text: '#FFFFFF' },
  { felt: '#C5DD82', text: '#10241E' },
  { felt: '#7D2F52', text: '#FFFFFF' },
];

export const fonts = {
  regular: 'Figtree_400Regular',
  medium: 'Figtree_500Medium',
  semibold: 'Figtree_600SemiBold',
  bold: 'Figtree_700Bold',
  varsity: 'Graduate_400Regular',
};

/** Below `phone` we use the app layout (bottom tabs); from `desktop` up the search sits in the header. */
export const breakpoints = { phone: 700, desktop: 1024 };
export const maxWidth = 1360;

/** Pressable's web-only states are missing from React Native's own types. */
export type PressState = { pressed: boolean; hovered?: boolean };
