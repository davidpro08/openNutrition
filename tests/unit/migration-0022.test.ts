import { readFileSync } from 'node:fs'
import { PGlite } from '@electric-sql/pglite'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { searchKey } from '@/modules/foods/text'

// 0022 gives rows named in Korean the key searchKey writes now; before, Hangul was dropped from it.
const statements = readFileSync(new URL('../../drizzle/0022_search_text_hangul.sql', import.meta.url), 'utf8')
  .split('--> statement-breakpoint')
  .map((s) => s.trim())
  .filter(Boolean)

const FOODS: [id: string, name: string, brand: string | null, names: Record<string, string>, old: string][] = [
  ['own', '닭가슴살 볶음', null, {}, ''],
  ['brand', '두부', 'Pulmuone', {}, 'pulmuone'],
  ['decomposed', '김치'.normalize('NFD'), null, {}, ''],
  ['named', 'Oat flakes', null, { ko: '귀리 플레이크' }, 'oat flakes'],
  ['alias', '우유', null, {}, 'milk'],
  ['mixed', 'Müsli 귀리', null, {}, 'musli'],
  ['english', 'Tofu, firm', null, {}, 'tofu, firm'],
  ['chinese', '鸡胸肉', null, {}, '鸡胸肉'],
]

let db: PGlite
beforeAll(async () => {
  db = new PGlite()
  await db.waitReady
  await db.exec(`
    CREATE TABLE "foods" ("id" text PRIMARY KEY, "name" text NOT NULL, "brand" text, "names" jsonb NOT NULL DEFAULT '{}'::jsonb, "search_text" text NOT NULL DEFAULT '');
    CREATE TABLE "supplements" ("id" text PRIMARY KEY, "name" text NOT NULL, "brand" text, "search_text" text NOT NULL DEFAULT '');
  `)
  for (const [id, name, brand, names, old] of FOODS) await db.query('INSERT INTO "foods" VALUES ($1,$2,$3,$4::jsonb,$5)', [id, name, brand, JSON.stringify(names), old])
  await db.query('INSERT INTO "supplements" VALUES ($1,$2,$3,$4)', ['s1', '오메가3', '종근당', '3'])
})
afterAll(async () => {
  await db.close()
})

const migrate = async () => {
  for (const s of statements) await db.exec(s)
}
const keys = async (table: string) => Object.fromEntries((await db.query<{ id: string; search_text: string }>(`SELECT "id", "search_text" FROM "${table}"`)).rows.map((r) => [r.id, r.search_text]))

describe('migration 0022', () => {
  it('gives Korean names their key, keeps aliases and leaves the other rows alone', async () => {
    await migrate()
    expect(await keys('foods')).toEqual({
      own: searchKey('닭가슴살 볶음'),
      brand: '두부 pulmuone',
      decomposed: '김치',
      named: 'oat flakes 귀리 플레이크',
      alias: '우유 milk',
      mixed: 'musli 귀리',
      english: 'tofu, firm',
      chinese: '鸡胸肉',
    })
    expect((await keys('supplements')).s1).toContain('오메가3 종근당')
  })

  it('is idempotent', async () => {
    const before = await keys('foods')
    await migrate()
    expect(await keys('foods')).toEqual(before)
  })
})
