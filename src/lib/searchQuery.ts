/**
 * Is there enough typed to search? Two characters, or one Hangul syllable: 밥 (rice), 빵 (bread) and
 * 김 (laver) are whole words, while a single letter would match half the catalogue.
 */
export const canSearch = (q: string): boolean => q.length >= 2 || /^[가-힣]$/.test(q)
