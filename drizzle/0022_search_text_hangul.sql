-- 0022 turns Hangul on in search_text, for the Korean language pack: until now searchKey dropped it as
-- punctuation, so a food named in Korean had an empty key and no search could find it. Stored rows get
-- the key searchKey writes today; the syllables NFD took apart are put back together (NFC).
--
-- The class mirrors scriptSqlClass(['han', 'hangul']) in src/modules/foods/scripts.ts (a test compares
-- them). Only rows with Hangul in a name are touched.
--
-- Idempotent: the second CASE keeps an old key that already contains the new key, so a second run
-- does not duplicate aliases. Run with the app stopped, as 0021: docs/backup-restore.md, Upgrades.
WITH "food_candidates" AS (
  SELECT "id",
    normalize(btrim(regexp_replace(regexp_replace(translate(replace(lower(regexp_replace(normalize(concat_ws(' ', "name", "brand", (SELECT string_agg(v, ' ') FROM jsonb_each_text("names") AS t(k, v) WHERE v <> "name")), NFD),
      '[̀-ͯ]', '', 'g')), 'ß', 'ss'), 'đĐ', 'dd'),
      '[^a-z0-9%.,+ 々㐀-䶿一-鿿豈-﫿𠀀-𲎯ᄀ-ᇿ㄰-㆏ꥠ-꥿가-힯ힰ-퟿ﾠ-ￜ]+', ' ', 'g'), '[[:space:]]+', ' ', 'g')), NFC) AS "new_key",
    normalize(btrim(regexp_replace(regexp_replace(translate(replace(lower(regexp_replace(normalize("search_text", NFD),
      '[̀-ͯ]', '', 'g')), 'ß', 'ss'), 'đĐ', 'dd'),
      '[^a-z0-9%.,+ 々㐀-䶿一-鿿豈-﫿𠀀-𲎯ᄀ-ᇿ㄰-㆏ꥠ-꥿가-힯ힰ-퟿ﾠ-ￜ]+', ' ', 'g'), '[[:space:]]+', ' ', 'g')), NFC) AS "old_key"
  FROM "foods"
  WHERE concat_ws(' ', "name", "brand", "names"::text) ~ '[ᄀ-ᇿ㄰-㆏ꥠ-꥿가-힯ힰ-퟿ﾠ-ￜ]'
)
UPDATE "foods" AS f
SET "search_text" = left(
  CASE
    WHEN btrim(c."old_key") = '' OR position(' ' || btrim(c."old_key") || ' ' in ' ' || c."new_key" || ' ') > 0 THEN c."new_key"
    WHEN position(' ' || btrim(c."new_key") || ' ' in ' ' || btrim(c."old_key") || ' ') > 0 THEN c."old_key"
    ELSE btrim(c."new_key" || ' ' || c."old_key")
  END, 2000)
FROM "food_candidates" AS c
WHERE f."id" = c."id";
--> statement-breakpoint
WITH "supplement_candidates" AS (
  SELECT "id",
    normalize(btrim(regexp_replace(regexp_replace(translate(replace(lower(regexp_replace(normalize(concat_ws(' ', "name", "brand"), NFD),
      '[̀-ͯ]', '', 'g')), 'ß', 'ss'), 'đĐ', 'dd'),
      '[^a-z0-9%.,+ 々㐀-䶿一-鿿豈-﫿𠀀-𲎯ᄀ-ᇿ㄰-㆏ꥠ-꥿가-힯ힰ-퟿ﾠ-ￜ]+', ' ', 'g'), '[[:space:]]+', ' ', 'g')), NFC) AS "new_key",
    normalize(btrim(regexp_replace(regexp_replace(translate(replace(lower(regexp_replace(normalize("search_text", NFD),
      '[̀-ͯ]', '', 'g')), 'ß', 'ss'), 'đĐ', 'dd'),
      '[^a-z0-9%.,+ 々㐀-䶿一-鿿豈-﫿𠀀-𲎯ᄀ-ᇿ㄰-㆏ꥠ-꥿가-힯ힰ-퟿ﾠ-ￜ]+', ' ', 'g'), '[[:space:]]+', ' ', 'g')), NFC) AS "old_key"
  FROM "supplements"
  WHERE concat_ws(' ', "name", "brand") ~ '[ᄀ-ᇿ㄰-㆏ꥠ-꥿가-힯ힰ-퟿ﾠ-ￜ]'
)
UPDATE "supplements" AS s
SET "search_text" = left(
  CASE
    WHEN btrim(c."old_key") = '' OR position(' ' || btrim(c."old_key") || ' ' in ' ' || c."new_key" || ' ') > 0 THEN c."new_key"
    WHEN position(' ' || btrim(c."new_key") || ' ' in ' ' || btrim(c."old_key") || ' ') > 0 THEN c."old_key"
    ELSE btrim(c."new_key" || ' ' || c."old_key")
  END, 2000)
FROM "supplement_candidates" AS c
WHERE s."id" = c."id";
