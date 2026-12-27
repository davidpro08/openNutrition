// Korean lines of food: the amount follows the food ("계란 2개", "밥 한 공기", "간장 2큰술") or stands in
// front of it ("200g 닭가슴살", "계란 두 개"). recipe.ts hands every line with Hangul in it to this parser.
import type { ParsedLine } from './recipe'

const NUMBERS: Record<string, number> = {
  한: 1, 하나: 1, 두: 2, 둘: 2, 세: 3, 셋: 3, 서: 3, 석: 3, 네: 4, 넷: 4, 너: 4, 넉: 4, 다섯: 5, 여섯: 6, 일곱: 7, 여덟: 8, 아홉: 9, 열: 10, 반: 0.5,
}
const UNITS: [string, string, number][] = [
  ['밀리그램|mg', 'g', 0.001],
  ['킬로그램|킬로|kg', 'g', 1000],
  ['그램|그람|g', 'g', 1],
  ['밀리리터|미리|ml|cc', 'ml', 1],
  ['리터|l', 'ml', 1000],
  ['큰술|큰스푼|밥숟가락|밥숟갈|숟가락|숟갈|테이블스푼|스푼|tbsp', 'tbsp', 1],
  ['작은술|작은스푼|찻숟가락|티스푼|tsp', 'tsp', 1],
  ['컵|cups?', 'cup', 1],
]
// Count words: the count stays a count ("계란 2개" is two eggs). 근 is 600 g for meat and 400 g for
// vegetables, so its number says nothing certain and the amount is left to the person.
const COUNTERS = '개입|개|알|쪽|조각|장|모|마리|줄|봉지|봉|캔|병|잔|공기|그릇|접시|인분|회분|팩|통|대|뿌리|포기|송이|톨|토막|덩어리|덩이|줌|꼬집|스쿱|판|단'
const UNSURE = '근'
const DIGITS = String.raw`(?:\d+\s+)?\d+\/\d+|\d+(?:\.\d+)?`
const WORDS = Object.keys(NUMBERS).sort((a, b) => b.length - a.length).join('|')
const AMOUNT = new RegExp(
  // a number, or a number word that starts a word (한우 and 두부 are foods: a word needs its unit after it)
  String.raw`(?:^|(?<=[\s가-힣(]))(?:약\s*)?(?:(${DIGITS})(?:\s*[~-]\s*\d+(?:\.\d+)?)?|(?<![가-힣])(${WORDS}))\s*` +
    String.raw`(${[...UNITS.map(([re]) => re), COUNTERS, UNSURE].join('|')})(\s*반(?![가-힣]))?(?:\s*(?:정도|쯤))?(?:의(?=\s))?(?=$|[\s)(,]|(?<=[a-z])[가-힣])`,
  'gi',
)
const NOISE = /(?<![가-힣])(?:약간|적당량|적당히|조금|소량|취향껏|선택|잘게|곱게|채썬|채 썬|썬|신선한|다진(?!\s*(?:소|돼지|닭|쇠|양|고기)))(?![가-힣])/g
const FRACTIONS: Record<string, number> = { '½': 0.5, '⅓': 1 / 3, '⅔': 2 / 3, '¼': 0.25, '¾': 0.75, '⅛': 0.125 }

const digits = (s: string) => {
  const m = /^(?:(\d+)\s+)?(\d+)\/(\d+)$/.exec(s)
  return m ? Number(m[1] ?? 0) + Number(m[2]) / Number(m[3]) : Number(s)
}

export const isKoreanLine = (line: string) => /[가-힣]/.test(line.normalize('NFC'))

export function parseKoreanLine(line: string): ParsedLine {
  let s = line.normalize('NFC').replace(/\s+/g, ' ').replace(/(\d),(\d{3})(?!\d)/g, '$1$2').replace(/(\d),(\d)/g, '$1.$2').trim()
  for (const [k, v] of Object.entries(FRACTIONS)) s = s.replace(new RegExp(`(\\d)\\s*${k}`), (_m, d) => String(Number(d) + v)).replace(k, String(v))
  const found: { amount: number | null; unit: string | null }[] = []
  let food = s.replace(AMOUNT, (_m, num: string | undefined, word: string | undefined, u: string, half: string | undefined) => {
    const n = (num ? digits(num) : NUMBERS[word!]) + (half ? 0.5 : 0)
    const unit = UNITS.find(([re]) => new RegExp(`^(?:${re})$`, 'i').test(u))
    found.push(u === UNSURE ? { amount: null, unit: null } : unit ? { amount: n * unit[2], unit: unit[1] } : { amount: n, unit: null })
    return ' '
  })
  if (!found.length) {
    // "계란 2", "2 계란": a bare number next to the food is a count
    const bare = /^(\d+(?:\.\d+)?)\s+(?=\D)|\s(\d+(?:\.\d+)?)$/.exec(food)
    if (bare) {
      found.push({ amount: Number(bare[1] ?? bare[2]), unit: null })
      food = food.replace(bare[0], ' ')
    }
  }
  // "두부 1모(300g)": the weight says more than the count
  const best = found.find((f) => f.unit === 'g' || f.unit === 'ml') ?? found.find((f) => f.unit) ?? found[0]
  food = food.replace(/\([^)]*\)/g, ' ').replace(NOISE, ' ').replace(/[^\p{L}\p{N}\s-]/gu, ' ').replace(/\s+/g, ' ').trim()
  return { line, amount: best?.amount == null ? null : Math.round(best.amount * 100) / 100, unit: best?.unit ?? null, food }
}

// 과 follows a syllable with a final consonant and 와 one without, so 사과 (apple) never splits; these end
// in 과 or 랑 after one and are foods or colours themselves.
const KEEP = /(?:견과|한과|약과|청과|정과|노랑)$/
const closed = (c: string) => (c.charCodeAt(0) - 0xac00) % 28 > 0

/** "계란 2개랑 밥 한 공기" -> ["계란 2개", "밥 한 공기"] */
export function splitKorean(text: string): string[] {
  return text
    .normalize('NFC')
    .split(/\n|;|,(?!\d)|、|\s+(?:그리고|및|또|하고|이랑|랑|과|와|and|with|plus|\+|&)\s+|\s*[+&]\s*/i)
    .flatMap((part) =>
      part
        .replace(/(\S*?)(이랑|랑|하고|과|와)(?=\s)/g, (m, start: string, tail: string) => {
          // 오이랑 is 오이 + 랑, 계란이랑 is 계란 + 이랑
          const inName = tail === '이랑' && /[가-힣]$/.test(start) && !closed(start.at(-1)!)
          const [before, particle] = inName ? [`${start}이`, '랑'] : [start, tail]
          const last = before.at(-1)
          if (!last || KEEP.test(m)) return m
          const wantsClosed = particle === '과' || particle === '이랑'
          if (particle !== '하고' && /[가-힣]/.test(last) && wantsClosed !== closed(last)) return m
          return `${before}\n`
        })
        .split('\n'),
    )
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 20)
}
