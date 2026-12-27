import { scriptRegExp } from './scripts'

// Han and Hangul are active; kana is declared in scripts.ts for a Japanese pack, but keeping it before
// that pack exists would make keys that no locale can search.
const DROP = scriptRegExp(['han', 'hangul'], 'gu')

/** Lowercase, strip accents and punctuation, collapse whitespace, keep Han and Hangul: the form stored in search_text. */
export function searchKey(...parts: (string | null | undefined)[]): string {
  return parts
    .filter(Boolean)
    .join(' ')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/ß/g, 'ss')
    // đ has no accent to strip under NFD, so it would be dropped as punctuation ("đậu" -> " au")
    .replace(/đ/g, 'd')
    // CJK names carry no separators, so dropping Han left the key empty and gave every Chinese name
    // the same (useless) key. Keep all of Han, including the astral extensions, not only the BMP.
    .replace(DROP, ' ')
    // NFD took Hangul syllables apart into jamo; put them back together, so a key stays short and reads
    // like the name. Nothing else that is left composes: the accents are gone.
    .normalize('NFC')
    .replace(/\s+/g, ' ')
    .trim()
}

/** Name + brand key for duplicate detection: punctuation-free, word-sorted. */
export function dedupeKey(name: string, brand: string | null | undefined): string {
  return searchKey(brand, name).split(' ').filter(Boolean).sort().join(' ')
}
