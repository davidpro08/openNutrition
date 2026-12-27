// Korean food words -> the English words USDA and most Open Food Facts records use, so "닭가슴살",
// "현미밥" or "그릭 요거트" finds "Chicken breast", "Rice, brown, cooked" and "Yogurt, Greek".
// Used for Korean searches only.
//
// Korean writes compounds together or apart ("닭가슴살", "닭 가슴살"). Apart, every word is a search
// word of its own; together, koreanFor reads the run longest word first, like chineseFor.
const KO: Record<string, string[]> = {
  // grains, bread, noodles
  쌀: ['rice'], 백미: ['rice white'], 흰쌀: ['rice white'], 밥: ['rice cooked'], 쌀밥: ['rice white cooked'], 흰쌀밥: ['rice white cooked'], 공기밥: ['rice white cooked'], 즉석밥: ['rice white cooked'], 햇반: ['rice white cooked'],
  현미: ['rice brown'], 현미밥: ['rice brown cooked'], 찹쌀: ['rice glutinous'], 잡곡밥: ['rice brown cooked'], 볶음밥: ['rice fried'], 죽: ['rice porridge', 'congee'], 누룽지: ['rice'],
  귀리: ['oats'], 오트밀: ['oats', 'oatmeal'], 오트: ['oats'], 보리: ['barley'], 메밀: ['buckwheat'], 수수: ['sorghum'], 기장: ['millet'], 퀴노아: ['quinoa'], 시리얼: ['cereal'], 콘플레이크: ['corn flakes'], 그래놀라: ['granola'],
  옥수수: ['corn'], 빵: ['bread'], 식빵: ['bread white', 'bread'], 통밀빵: ['bread whole wheat'], 통밀: ['whole wheat'], 호밀빵: ['bread rye'], 바게트: ['bread french', 'baguette'], 베이글: ['bagel'], 크루아상: ['croissant'], 크로와상: ['croissant'],
  토스트: ['toast', 'toasted'], 또띠아: ['tortilla'], 토르티야: ['tortilla'], 떡: ['rice cake'], 가래떡: ['rice cake'], 떡볶이: ['rice cake'],
  면: ['noodles'], 국수: ['noodles'], 소면: ['noodles'], 라면: ['ramen', 'noodles'], 우동: ['udon', 'noodles japanese'], 당면: ['noodles cellophane'], 쌀국수: ['rice noodles'], 냉면: ['noodles buckwheat', 'noodles soba'], 잡채: ['noodles cellophane'],
  파스타: ['pasta'], 스파게티: ['spaghetti'], 마카로니: ['macaroni'], 밀가루: ['flour wheat'], 부침가루: ['flour'], 전분: ['cornstarch', 'starch'],
  감자: ['potato'], 고구마: ['sweet potato'], 토란: ['taro'], 마: ['yam'], 단호박: ['squash winter', 'pumpkin'], 호박: ['squash', 'pumpkin'],
  // meat
  고기: ['meat'], 닭: ['chicken'], 닭고기: ['chicken'], 닭가슴살: ['chicken breast'], 가슴살: ['breast'], 닭다리: ['chicken drumstick', 'chicken leg'], 닭다리살: ['chicken thigh'], 닭안심: ['chicken breast tenders', 'chicken breast'], 닭날개: ['chicken wing'],
  다리살: ['thigh'], 치킨: ['chicken fried', 'chicken'], 삼계탕: ['soup chicken'], 칠면조: ['turkey'], 오리: ['duck'], 오리고기: ['duck'],
  소: ['beef'], 소고기: ['beef'], 쇠고기: ['beef'], 한우: ['beef'], 스테이크: ['steak'], 등심: ['sirloin', 'loin'], 안심: ['tenderloin'], 갈비: ['ribs'], 소갈비: ['beef ribs'], 양지: ['beef brisket'], 차돌박이: ['beef brisket'], 우둔살: ['beef round'], 불고기: ['beef'],
  다짐육: ['ground'], 다진고기: ['ground'], 다진: ['ground'], 돼지: ['pork'], 돼지고기: ['pork'], 돈육: ['pork'], 삼겹살: ['pork belly'], 목살: ['pork shoulder'], 돼지갈비: ['pork ribs'], 족발: ['pork feet'], 돈까스: ['pork breaded', 'pork'], 돈가스: ['pork breaded', 'pork'],
  양고기: ['lamb'], 베이컨: ['bacon'], 햄: ['ham'], 소시지: ['sausage'], 비엔나: ['sausage vienna', 'sausage'], 육포: ['beef jerky'], 순대: ['sausage blood'], 간: ['liver'],
  // fish and seafood
  생선: ['fish'], 연어: ['salmon'], 참치: ['tuna'], 고등어: ['mackerel'], 대구: ['cod'], 명태: ['pollock'], 동태: ['pollock'], 갈치: ['fish'], 멸치: ['anchovy'], 꽁치: ['saury', 'mackerel'], 장어: ['eel'], 조기: ['croaker'], 광어: ['halibut', 'flatfish'], 송어: ['trout'], 청어: ['herring'], 정어리: ['sardine'],
  새우: ['shrimp'], 게: ['crab'], 꽃게: ['crab'], 게맛살: ['surimi', 'crab imitation'], 맛살: ['surimi', 'crab imitation'], 오징어: ['squid'], 낙지: ['octopus'], 문어: ['octopus'], 주꾸미: ['octopus'], 조개: ['clam'], 바지락: ['clam'], 홍합: ['mussel'], 굴: ['oyster'], 전복: ['abalone'], 가리비: ['scallop'], 랍스터: ['lobster'], 어묵: ['fish cake', 'surimi'],
  // eggs, soy, dairy
  계란: ['egg'], 달걀: ['egg'], 흰자: ['egg white'], 노른자: ['egg yolk'], 삶은계란: ['egg hard boiled'], 삶은달걀: ['egg hard boiled'], 계란후라이: ['egg fried'], 달걀프라이: ['egg fried'], 계란말이: ['egg omelet'], 계란찜: ['egg'], 메추리알: ['egg quail'],
  두부: ['tofu'], 순두부: ['tofu soft', 'tofu'], 연두부: ['tofu soft', 'tofu'], 유부: ['tofu fried'], 두유: ['soymilk', 'soy milk'], 콩: ['beans', 'soybeans'], 대두: ['soybeans'], 검은콩: ['beans black'], 풋콩: ['edamame'], 낫또: ['natto'], 템페: ['tempeh'], 팥: ['beans adzuki'], 녹두: ['mung beans'],
  병아리콩: ['chickpeas'], 렌틸콩: ['lentils'], 강낭콩: ['beans kidney'], 완두콩: ['peas'], 콩나물: ['soybeans sprouted', 'bean sprouts'], 숙주: ['mung beans sprouted', 'bean sprouts'],
  우유: ['milk'], 저지방: ['lowfat', 'low fat', 'reduced fat'], 무지방: ['nonfat', 'skim', 'fat free'], 요거트: ['yogurt'], 요구르트: ['yogurt'], 그릭: ['greek'], 플레인: ['plain'], 치즈: ['cheese'], 모짜렐라: ['mozzarella'], 모차렐라: ['mozzarella'], 체다: ['cheddar'], 파마산: ['parmesan'], 리코타: ['ricotta'], 코티지: ['cottage'], 크림치즈: ['cream cheese'],
  버터: ['butter'], 생크림: ['cream whipping', 'cream'], 휘핑크림: ['cream whipping'], 크림: ['cream'], 연유: ['milk condensed'], 분유: ['milk dry'], 유청: ['whey'], 단백질: ['protein'], 프로틴: ['protein'], 케피어: ['kefir'],
  // vegetables, mushrooms, seaweed
  채소: ['vegetables'], 야채: ['vegetables'], 상추: ['lettuce'], 양상추: ['lettuce iceberg', 'lettuce'], 로메인: ['lettuce romaine'], 배추: ['cabbage chinese', 'cabbage napa'], 알배추: ['cabbage chinese', 'cabbage napa'], 양배추: ['cabbage'], 적양배추: ['cabbage red'], 김치: ['kimchi', 'cabbage kimchi'], 배추김치: ['kimchi', 'cabbage kimchi'], 깍두기: ['kimchi', 'radish'],
  시금치: ['spinach'], 케일: ['kale'], 청경채: ['pak choi', 'bok choy'], 부추: ['chives', 'leeks'], 깻잎: ['perilla'], 쑥갓: ['chrysanthemum'], 미나리: ['water dropwort', 'parsley'], 루꼴라: ['arugula'], 브로콜리: ['broccoli'], 콜리플라워: ['cauliflower'], 아스파라거스: ['asparagus'], 셀러리: ['celery'],
  오이: ['cucumber'], 피클: ['pickles'], 토마토: ['tomato'], 방울토마토: ['tomatoes cherry', 'tomatoes grape'], 당근: ['carrot'], 양파: ['onion'], 대파: ['onions spring', 'onions green', 'leeks'], 쪽파: ['onions spring', 'onions green'], 파: ['onions spring', 'onions green'], 마늘: ['garlic'], 생강: ['ginger'],
  고추: ['peppers hot chili', 'peppers chili'], 청양고추: ['peppers hot chili', 'peppers chili'], 풋고추: ['peppers hot chili green', 'peppers chili green'], 피망: ['peppers sweet green', 'peppers bell green'], 파프리카: ['peppers sweet', 'peppers bell'], 고춧가루: ['chili powder', 'pepper red'],
  애호박: ['squash zucchini', 'zucchini'], 주키니: ['zucchini'], 가지: ['eggplant'], 무: ['radish', 'daikon'], 비트: ['beets'], 연근: ['lotus root'], 우엉: ['burdock'], 도라지: ['balloon flower'], 고사리: ['fern', 'fiddlehead'], 죽순: ['bamboo shoots'],
  버섯: ['mushroom'], 표고버섯: ['mushrooms shiitake'], 양송이: ['mushrooms white'], 양송이버섯: ['mushrooms white'], 팽이버섯: ['mushrooms enoki'], 새송이버섯: ['mushrooms king oyster', 'mushrooms oyster'], 느타리버섯: ['mushrooms oyster'],
  김: ['seaweed laver', 'laver'], 미역: ['seaweed wakame', 'wakame'], 다시마: ['seaweed kelp', 'kelp'], 해조류: ['seaweed'], 아보카도: ['avocado'], 올리브: ['olives'],
  // fruit
  과일: ['fruit'], 사과: ['apple'], 바나나: ['banana'], 배: ['pear'], 오렌지: ['orange'], 귤: ['tangerine', 'mandarin'], 감귤: ['tangerine', 'mandarin'], 한라봉: ['tangerine', 'mandarin'], 레몬: ['lemon'], 라임: ['lime'], 자몽: ['grapefruit'], 포도: ['grapes'], 샤인머스캣: ['grapes'], 건포도: ['raisins'],
  딸기: ['strawberries'], 블루베리: ['blueberries'], 라즈베리: ['raspberries'], 산딸기: ['raspberries'], 블랙베리: ['blackberries'], 크랜베리: ['cranberries'], 체리: ['cherries'], 복숭아: ['peach'], 자두: ['plum'], 살구: ['apricot'], 매실: ['plum'], 감: ['persimmon'], 단감: ['persimmon'], 곶감: ['persimmon dried', 'persimmon'],
  수박: ['watermelon'], 참외: ['melon'], 멜론: ['melon', 'cantaloupe'], 파인애플: ['pineapple'], 망고: ['mango'], 키위: ['kiwifruit', 'kiwi'], 참다래: ['kiwifruit', 'kiwi'], 파파야: ['papaya'], 무화과: ['figs'], 석류: ['pomegranate'], 대추: ['jujube'], 코코넛: ['coconut'],
  // nuts, seeds, oils
  견과류: ['nuts'], 견과: ['nuts'], 아몬드: ['almonds'], 호두: ['walnuts'], 땅콩: ['peanuts'], 땅콩버터: ['peanut butter'], 피넛버터: ['peanut butter'], 캐슈넛: ['cashew'], 피스타치오: ['pistachio'], 마카다미아: ['macadamia'], 헤이즐넛: ['hazelnuts'], 피칸: ['pecans'], 잣: ['pine nuts'], 밤: ['chestnuts'],
  참깨: ['sesame seeds', 'sesame'], 깨: ['sesame'], 들깨: ['perilla'], 치아씨드: ['chia seeds'], 아마씨: ['flaxseed'], 해바라기씨: ['sunflower seeds', 'sunflower seed'], 호박씨: ['pumpkin seeds'],
  기름: ['oil'], 식용유: ['oil'], 올리브유: ['oil olive', 'olive oil'], 올리브오일: ['oil olive', 'olive oil'], 참기름: ['oil sesame', 'sesame oil'], 들기름: ['oil perilla', 'perilla oil'], 카놀라유: ['oil canola', 'canola oil'], 포도씨유: ['oil grapeseed'], 코코넛오일: ['oil coconut', 'coconut oil'], 마가린: ['margarine'], 마요네즈: ['mayonnaise'],
  // seasoning, sweets, snacks
  소금: ['salt'], 설탕: ['sugar'], 흑설탕: ['sugar brown'], 꿀: ['honey'], 잼: ['jam'], 딸기잼: ['jam'], 시럽: ['syrup'], 간장: ['soy sauce'], 된장: ['miso', 'soybean paste'], 고추장: ['gochujang', 'chili paste'], 쌈장: ['soybean paste'], 식초: ['vinegar'], 케첩: ['ketchup', 'catsup'], 머스터드: ['mustard'], 겨자: ['mustard'], 후추: ['pepper black'], 굴소스: ['oyster sauce', 'sauce oyster'], 카레: ['curry'],
  초콜릿: ['chocolate'], 다크초콜릿: ['chocolate dark'], 코코아: ['cocoa'], 사탕: ['candy'], 젤리: ['gummy', 'candies'], 케이크: ['cake'], 쿠키: ['cookies'], 과자: ['snacks', 'cookies'], 비스킷: ['biscuits', 'cookies'], 크래커: ['crackers'], 도넛: ['doughnut'], 머핀: ['muffin'], 와플: ['waffle'], 팬케이크: ['pancake'], 아이스크림: ['ice cream'], 감자칩: ['potato chips'], 팝콘: ['popcorn'],
  // drinks
  물: ['water'], 생수: ['water bottled', 'water'], 탄산수: ['water carbonated', 'water sparkling'], 커피: ['coffee'], 아메리카노: ['coffee brewed', 'coffee'], 에스프레소: ['espresso'], 라떼: ['latte'], 카페라떼: ['latte'], 카푸치노: ['cappuccino'], 차: ['tea'], 녹차: ['tea green'], 홍차: ['tea black'], 보리차: ['tea barley', 'tea'],
  주스: ['juice'], 오렌지주스: ['orange juice'], 사과주스: ['apple juice'], 토마토주스: ['tomato juice'], 콜라: ['cola'], 사이다: ['lemon-lime soda', 'soft drink'], 탄산음료: ['soft drink', 'carbonated beverage'], 이온음료: ['sports drink'], 스포츠음료: ['sports drink'], 에너지드링크: ['energy drink'], 스무디: ['smoothie'], 식혜: ['rice beverage'],
  맥주: ['beer'], 와인: ['wine'], 레드와인: ['wine red'], 화이트와인: ['wine white'], 막걸리: ['rice wine', 'beer'], 소주: ['soju', 'distilled'], 위스키: ['whiskey'],
  아몬드음료: ['almond milk'], 아몬드브리즈: ['almond milk'], 아몬드우유: ['almond milk'], 귀리우유: ['oat milk'], 오트밀크: ['oat milk'], 귀리음료: ['oat milk'],
  // dishes
  김밥: ['seaweed rice', 'sushi roll'], 비빔밥: ['bibimbap', 'rice'], 만두: ['dumpling'], 국: ['soup'], 수프: ['soup'], 스프: ['soup'], 찌개: ['stew'], 샐러드: ['salad'], 샌드위치: ['sandwich'], 햄버거: ['hamburger'], 버거: ['burger'], 피자: ['pizza'], 감자튀김: ['french fries', 'fries', 'potatoes fried'], 핫도그: ['hot dog', 'frankfurter'], 초밥: ['sushi'], 오믈렛: ['omelet'], 튀김: ['fried'], 볶음: ['fried'], 구이: ['grilled', 'roasted'],
  // preparation words
  생: ['raw'], 날것: ['raw'], 익힌: ['cooked'], 삶은: ['boiled', 'cooked'], 찐: ['steamed', 'boiled', 'cooked'], 구운: ['roasted', 'grilled', 'baked', 'broiled'], 볶은: ['fried', 'roasted'], 튀긴: ['fried'], 훈제: ['smoked'], 말린: ['dried'], 건조: ['dried', 'dry'], 냉동: ['frozen'], 통조림: ['canned'], 무가당: ['unsweetened'], 무염: ['unsalted', 'without salt'], 통곡물: ['whole grain'],
}

const KO_MAX = Object.keys(KO).reduce((n, k) => Math.max(n, k.length), 2)

/** One Hangul syllable is a whole food in Korean ("밥", "빵", "김"); one Latin letter is not. */
export const ONE_HANGUL = /^[가-힣]$/

/**
 * English alternatives for one Korean search word, longest word first: "닭가슴살샐러드" is chicken breast
 * and salad. A single syllable counts only as the whole word: 배 is a pear, but not inside 배달, and 감
 * is a persimmon, but not inside 감자탕.
 */
export function koreanFor(word: string): string[] {
  if (Object.hasOwn(KO, word)) return KO[word]
  const out = new Set<string>()
  for (let i = 0; i < word.length; ) {
    let n = Math.min(KO_MAX, word.length - i)
    while (n >= 2 && !Object.hasOwn(KO, word.slice(i, i + n))) n--
    if (n < 2) {
      i += 1
      continue
    }
    for (const en of KO[word.slice(i, i + n)]) out.add(en)
    i += n
  }
  return [...out]
}
