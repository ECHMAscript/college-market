export const photoUrl = (id: string, width: number) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=70&w=${width}`;

export const formatDistance = (miles: number) => (miles === 0 ? 'On campus' : `${miles} mi`);

export function formatAge(hours: number) {
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return days < 7 ? `${days}d ago` : `${Math.floor(days / 7)}w ago`;
}
