export const colors = {
  ink: '#0B2545',
  body: '#33475F',
  muted: '#5B6B80',
  line: '#DCE3EB',
  field: '#F1F5F9',
  white: '#FFFFFF',
  link: '#1C62A3',
  star: '#D99A00',
  heart: '#D42F4B',
};

export const fonts = {
  regular: 'Figtree_400Regular',
  medium: 'Figtree_500Medium',
  semibold: 'Figtree_600SemiBold',
  bold: 'Figtree_700Bold',
  title: 'SourceSerif4_700Bold',
  varsity: 'Graduate_400Regular',
};

/** Below `phone` we use the app layout (bottom tabs); from `desktop` up the filters sit in a sidebar. */
export const breakpoints = { phone: 700, desktop: 1024 };
export const maxWidth = 1360;

/** Pressable's web-only states are missing from React Native's own types. */
export type PressState = { pressed: boolean; hovered?: boolean };
