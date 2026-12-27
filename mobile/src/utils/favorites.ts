// Preserve the persisted array of teachers and change only the selected id.
export function updateFavorites<T extends { id: number }>(
  favorites: readonly T[],
  teacher: T,
  favorited: boolean,
): T[] {
  if (!favorited) return favorites.filter(item => item.id !== teacher.id);
  if (favorites.some(item => item.id === teacher.id)) return [...favorites];
  return [...favorites, teacher];
}
