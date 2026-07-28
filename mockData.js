/**
 * 청주중학교 급식 알리미 - 샘플 힐링 급식 데이터 (오프라인 / API 키 미입력 시 릴레이 동작)
 * NEIS API 식단 포맷: DDISH_NM 내에 1.2.3. 형태의 알레르기 번호 포함
 */

export const CHEONGJU_MID_SCHOOL_INFO = {
  ATPT_OFCDC_SC_CODE: 'M10',
  ATPT_OFCDC_SC_NM: '충청북도교육청',
  SD_SCHUL_CODE: '8000047',
  SCHUL_NM: '청주중학교',
  ENG_SCHUL_NM: 'Cheongju Middle School',
  LCTN_SC_NM: '충청북도 청주시'
};

export const ALLERGY_LIST = [
  { id: 1, name: '난류', code: '1', emoji: '🥚', category: '축산물' },
  { id: 2, name: '우유', code: '2', emoji: '🥛', category: '유제품' },
  { id: 3, name: '메밀', code: '3', emoji: '🌾', category: '곡류' },
  { id: 4, name: '땅콩', code: '4', emoji: '🥜', category: '견과류' },
  { id: 5, name: '대두', code: '5', emoji: '🫘', category: '두류' },
  { id: 6, name: '밀', code: '6', emoji: '🍞', category: '곡류' },
  { id: 7, name: '고등어', code: '7', emoji: '🐟', category: '수산물' },
  { id: 8, name: '게', code: '8', emoji: '🦀', category: '수산물' },
  { id: 9, name: '새우', code: '9', emoji: '🦐', category: '수산물' },
  { id: 10, name: '돼지고기', code: '10', emoji: '🐖', category: '육류' },
  { id: 11, name: '복숭아', code: '11', emoji: '🍑', category: '과일류' },
  { id: 12, name: '토마토', code: '12', emoji: '🍅', category: '채소/과일' },
  { id: 13, name: '아황산류', code: '13', emoji: '🍷', category: '첨가물' },
  { id: 14, name: '호두', code: '14', emoji: '🪵', category: '견과류' },
  { id: 15, name: '닭고기', code: '15', emoji: '🍗', category: '육류' },
  { id: 16, name: '쇠고기', code: '16', emoji: '🥩', category: '육류' },
  { id: 17, name: '오징어', code: '17', emoji: '🦑', category: '수산물' },
  { id: 18, name: '조개류', code: '18', emoji: '🦪', category: '수산물' },
  { id: 19, name: '잣', code: '19', emoji: '🌰', category: '견과류' }
];

export function getMockMealData(dateStr) {
  const year = dateStr.substring(0, 4);
  const month = dateStr.substring(4, 6);
  const day = dateStr.substring(6, 8);
  const dayNum = parseInt(day, 10);

  const menus = [
    {
      mmealScNm: '중식',
      calInfo: '685.4 Kcal',
      dishes: [
        { name: '친환경 차조밥', allergies: [] },
        { name: '한우 소고기 미역국', allergies: [5, 6, 16] },
        { name: '수제 돼지갈비찜', allergies: [5, 6, 10, 13] },
        { name: '치즈 야채 계란말이', allergies: [1, 2, 5] },
        { name: '아삭 콩나물무침', allergies: [5] },
        { name: '배추김치', allergies: [9, 13] },
        { name: '청주 명품 샤인머스캣', allergies: [] }
      ],
      origin: '쌀: 국내산(무농약), 쇠고기: 국내산(한우), 돼지고기: 국내산(한돈), 김치: 국내산',
      nutr: '탄수화물(g): 92.5, 단백질(g): 34.2, 지방(g): 18.6, 칼슘(mg): 240.1, 철분(mg): 4.8'
    },
    {
      mmealScNm: '중식',
      calInfo: '712.0 Kcal',
      dishes: [
        { name: '수제 햄버거 라이스', allergies: [1, 2, 5, 6, 10, 12, 16] },
        { name: '유부 미소시루국', allergies: [5, 6] },
        { name: '바삭바삭 크리스피 닭강정', allergies: [4, 5, 6, 13, 15] },
        { name: '콘슬로우 샐러드', allergies: [1, 5, 12] },
        { name: '깍두기', allergies: [9, 13] },
        { name: '유기농 우유 (또는 두유)', allergies: [2, 5] }
      ],
      origin: '닭고기: 국내산, 돼지고기: 국내산, 쇠고기: 호주산, 쌀: 국내산',
      nutr: '탄수화물(g): 101.3, 단백질(g): 38.5, 지방(g): 22.4, 칼슘(mg): 310.0, 철분(mg): 3.9'
    },
    {
      mmealScNm: '중식',
      calInfo: '640.8 Kcal',
      dishes: [
        { name: '통들깨 산채비빔밥 & 약고추장', allergies: [5, 6, 16] },
        { name: '시원한 맑은 콩나물국', allergies: [5] },
        { name: '오징어 튀김 & 칠리소스', allergies: [5, 6, 12, 17] },
        { name: '수제 단호박전', allergies: [1, 5, 6] },
        { name: '열무김치', allergies: [9, 13] },
        { name: '생과일 에이드 (토마토/복숭아 택1)', allergies: [11, 12] }
      ],
      origin: '오징어: 국내산, 쇠고기: 국내산(한우), 쌀: 국내산, 배추: 국내산',
      nutr: '탄수화물(g): 88.0, 단백질(g): 28.9, 지방(g): 15.1, 칼슘(mg): 195.4, 철분(mg): 5.1'
    },
    {
      mmealScNm: '중식',
      calInfo: '750.2 Kcal',
      dishes: [
        { name: '클래식 짜장밥', allergies: [5, 6, 10] },
        { name: '해물 짬뽕국', allergies: [5, 6, 8, 9, 17, 18] },
        { name: '찹쌀 탕수육 & 과일소스', allergies: [1, 5, 6, 10, 11, 13] },
        { name: '단무지 야채무침', allergies: [13] },
        { name: '배추김치', allergies: [9, 13] },
        { name: '달콤 포도 푸딩', allergies: [13] }
      ],
      origin: '돼지고기: 국내산, 게/새우/오징어: 국내산, 쌀: 국내산',
      nutr: '탄수화물(g): 110.2, 단백질(g): 32.1, 지방(g): 21.0, 칼슘(mg): 180.2, 철분(mg): 3.4'
    },
    {
      mmealScNm: '중식',
      calInfo: '665.0 Kcal',
      dishes: [
        { name: '발아현미 흑미밥', allergies: [] },
        { name: '얼큰 등갈비 김치찌개', allergies: [5, 9, 10, 13] },
        { name: '삼치 데리야끼 구이', allergies: [5, 6, 7, 13] },
        { name: '시금치 나물무침', allergies: [5] },
        { name: '총각김치', allergies: [9, 13] },
        { name: '수제 호두 견과류 파이', allergies: [1, 2, 4, 5, 6, 14, 19] }
      ],
      origin: '돼지고기: 국내산, 삼치: 국내산, 쌀: 국내산, 배추: 국내산',
      nutr: '탄수화물(g): 89.4, 단백질(g): 36.8, 지방(g): 16.9, 칼슘(mg): 210.5, 철분(mg): 4.2'
    }
  ];

  const selectedIndex = (dayNum + parseInt(year, 10) + parseInt(month, 10)) % menus.length;
  const menu = menus[selectedIndex];

  const ddishNm = menu.dishes.map(d => {
    if (d.allergies.length === 0) return d.name;
    return `${d.name}${d.allergies.join('.')}.`;
  }).join('<br/>');

  return {
    mealServiceDietInfo: [
      { head: [{ list_total_count: 1 }, { RESULT: { CODE: 'INFO-000', MESSAGE: '정상 처리되었습니다.' } }] },
      {
        row: [
          {
            ATPT_OFCDC_SC_CODE: 'M10',
            ATPT_OFCDC_SC_NM: '충청북도교육청',
            SD_SCHUL_CODE: '8000047',
            SCHUL_NM: '청주중학교',
            MMEAL_SC_CODE: '2',
            MMEAL_SC_NM: menu.mmealScNm,
            MLSV_YMD: dateStr,
            MLSV_FND_YMD: dateStr,
            DDISH_NM: ddishNm,
            ORGP_INFO: menu.origin,
            CAL_INFO: menu.calInfo,
            NUTR_INFO: menu.nutr
          }
        ]
      }
    ]
  };
}
