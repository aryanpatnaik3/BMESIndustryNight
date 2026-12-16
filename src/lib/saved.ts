// Students' "my night" shortlist, kept in localStorage. Shared by the gallery island and the
// inline save button on company pages (which uses the same key).
export const SAVED_KEY = 'bmes-in-saved';

export function readSaved(): string[] {
  try {
    const v = JSON.parse(localStorage.getItem(SAVED_KEY) ?? '[]');
    return Array.isArray(v) ? v.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function writeSaved(slugs: string[]) {
  try {
    localStorage.setItem(SAVED_KEY, JSON.stringify(slugs));
  } catch {
    /* storage unavailable (private mode): the list just won't persist */
  }
}
