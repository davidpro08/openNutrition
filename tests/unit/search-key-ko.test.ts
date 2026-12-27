// Search keys for Korean names: Hangul used to count as punctuation, so a food named in Korean had an
// empty key and no search could find it.
import { describe, expect, it } from 'vitest'
import { canSearch } from '@/lib/searchQuery'
import { englishFor } from '@/modules/foods/terms'
import { koreanFor } from '@/modules/foods/terms-ko'
import { dedupeKey, searchKey } from '@/modules/foods/text'

describe('search keys with Hangul', () => {
  it('keeps Korean names, as whole syllables however they were typed', () => {
    expect(searchKey('닭가슴살(생)', '하림')).toBe('닭가슴살 생 하림')
    expect(searchKey('김치'.normalize('NFD'))).toBe('김치'.normalize('NFC'))
    expect(searchKey('Müsli 귀리')).toBe('musli 귀리')
    expect(dedupeKey('두부', null)).not.toBe(dedupeKey('계란', null))
  })

  it('reads a run of Hangul into English words, longest word first', () => {
    expect(koreanFor('닭가슴살')).toEqual(['chicken breast'])
    expect(koreanFor('닭가슴살샐러드')).toEqual(['chicken breast', 'salad'])
    expect(koreanFor('현미밥')).toEqual(['rice brown cooked'])
    // a single syllable is a word only on its own: 배 is a pear, 배달 is a delivery
    expect(koreanFor('배')).toEqual(['pear'])
    expect(koreanFor('배달')).toEqual([])
    // the words apply to Korean searches only
    expect(englishFor('닭가슴살', 'ko')).toEqual(['chicken breast'])
    expect(englishFor('닭가슴살', 'en')).toEqual([])
    // English typed in a Korean app still searches as it is
    expect(englishFor('oats', 'ko')).toEqual([])
  })

  it('searches from one syllable on, but not from one letter', () => {
    expect(canSearch('밥')).toBe(true)
    expect(canSearch('ㅂ')).toBe(false)
    expect(canSearch('a')).toBe(false)
    expect(canSearch('ab')).toBe(true)
  })
})
