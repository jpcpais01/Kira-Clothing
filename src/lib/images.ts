export function unsplash(id: string, width = 1200) {
  return `https://images.unsplash.com/photo-${id}?w=${width}&auto=format&fit=crop&q=80`;
}
