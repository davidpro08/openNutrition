# Search scripts

`searchKey()` keeps a small set of scripts in `search_text`, because a name written in one of them
has no spaces between words: dropping every non-ASCII character would produce an empty key and make
every such name look the same. The canonical ranges live in `src/modules/foods/scripts.ts`:

| Script | Status | Ranges |
|---|---|---|
| Han | active | iteration mark, extension A, unified ideographs, compatibility, extensions B-H/I |
| Kana | declared, not active | Hiragana, Katakana, phonetic extensions, halfwidth, supplement |
| Hangul | active | Jamo, compatibility Jamo, extended Jamo, syllables, halfwidth |

Han is active because the Simplified and Traditional Chinese packs are here, Hangul because the Korean
one is (migration `0022_search_text_hangul`). `searchKey()` composes the key again at the end (NFC):
stripping accents takes Hangul syllables apart, and a key of single jamo would be three times as long.
Kana is declared now so a Japanese pack does not have to rediscover the ranges; `searchKey()`
deliberately leaves it out until that pack exists, so nobody gets keys no locale can search.

## Enabling another script

1. Add or adjust the ranges in `SEARCH_SCRIPTS` and include the script in `searchKey()` (for example
   `scriptRegExp(['han', 'hangul', 'kana'], 'gu')` for Japanese, because `searchKey()` uses it with
   `String.replace` and needs every disallowed run replaced).
2. Add the next migration (the journal currently ends at `0022`). Its `[^...]` class must contain
   `scriptSqlClass(['han', 'hangul', 'kana'])`; SQL cannot import TypeScript, so the parity test compares the
   literal class in the migration with `scriptSqlClass()`.
3. Run `node scripts/local/gen.mjs` and normalize the escaped line endings if the working tree uses
   CRLF, so `local/migrations.gen.ts` carries the new SQL to the on-phone build.
4. Add tests for the new script to `tests/unit/search-scripts.test.ts` and a migration test that
   repairs an existing `search_text` (the 0021 test is the template).

The migration must use a **new tag and a new `when`**. Drizzle compares only the last applied
migration's `created_at` with the journal's `when`; editing SQL in an already-applied migration is
invisible to existing databases. `0021_search_text_han_ext` exists precisely because `0019` was
edited in place after it had been merged.
