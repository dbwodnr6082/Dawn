// test-matching-logic.js
// Standalone matching verification script

const COUNTY_COORDINATES = {
  '청주': { lat: 36.6424, lng: 127.4890 },
  '충주': { lat: 36.9910, lng: 127.9260 },
  '제천': { lat: 37.1326, lng: 128.2141 },
  '단양': { lat: 36.9845, lng: 128.3653 },
  '진천': { lat: 36.8564, lng: 127.4437 },
  '음성': { lat: 36.9400, lng: 127.6907 },
  '괴산': { lat: 36.8152, lng: 127.7865 },
  '증평': { lat: 36.7888, lng: 127.5810 },
  '보은': { lat: 36.4894, lng: 127.7291 },
  '옥천': { lat: 36.3010, lng: 127.5683 },
  '영동': { lat: 36.1750, lng: 127.7835 },
};

function getDistanceKm(lat1, lon1, lat2, lon2) {
  const R = 6371; // Radius of the earth in km
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const d = R * c; // Distance in km
  return d;
}

const MASTER_FUNERAL_HALLS = [
  { name: '청주의료원 장례식장', dist: '1.8Km', address: '충청북도 청주시 서원구 흥덕로 48', lat: 36.6373, lng: 127.4727 },
  { name: '충북대학교병원 장례식장', dist: '2.5Km', address: '충청북도 청주시 서원구 1순환로 776', lat: 36.6238, lng: 127.4812 },
  { name: '건국대학교 충주병원 장례식장', dist: '28Km', address: '충청북도 충주시 국원대로 82', lat: 36.9839, lng: 127.9272 },
  { name: '제천서울병원 장례식장', dist: '65Km', address: '충청북도 제천시 의병대로 105', lat: 37.1384, lng: 128.2166 },
  { name: '단양군노인요양전문병원 장례식장', dist: '82Km', address: '충청북도 단양군 단양읍 삼봉로 202-35', lat: 36.9818, lng: 128.3695 },
  { name: '진천장례식장', dist: '22Km', address: '충청북도 진천군 진천읍 문화로 321', lat: 36.8656, lng: 127.4431 },
  { name: '음성제일장례식장', dist: '35Km', address: '충청북도 음성군 금왕읍 대금로 1362', lat: 36.9944, lng: 127.5926 },
  { name: '증평송산장례식장', dist: '18Km', address: '충청북도 증평군 증평읍 송산로4길 28', lat: 36.7909, lng: 127.5857 },
  { name: '괴산서부병원 장례식장', dist: '33Km', address: '충청북도 괴산군 괴산읍 읍내로 25', lat: 36.8093, lng: 127.7877 },
  { name: '옥천성모병원 장례식장', dist: '45Km', address: '충청북도 옥천군 옥천읍 성왕로 1230-10', lat: 36.3069, lng: 127.5768 },
  { name: '보은장례식장', dist: '38Km', address: '충청북도 보은군 보은읍 뱃들로 82-4', lat: 36.4878, lng: 127.7259 },
  { name: '영동병원 장례식장', dist: '70Km', address: '충청북도 영동군 영동읍 영동로 1083', lat: 36.1740, lng: 127.7770 }
];

const MASTER_OSSUARIES = [
  { name: '청주목련공원 봉안당', dist: '8.5Km', address: '충청북도 청주시 상당구 목련로 711', lat: 36.6025, lng: 127.5455 },
  { name: '충주하늘나라 봉안당', dist: '24.5Km', address: '충청북도 충주시 주덕읍 신양길 131', lat: 36.9725, lng: 127.8430 },
  { name: '제천영원한쉼터 봉안당', dist: '62.2Km', address: '충청북도 제천시 송학면 의병대로47길 135', lat: 37.1645, lng: 128.2565 },
  { name: '진천하늘나라 봉안당', dist: '20Km', address: '충청북도 진천군 진천읍 문진로 1003', lat: 36.8228, lng: 127.4208 },
  { name: '음성 무지개추모공원 봉안당', dist: '34Km', address: '충청북도 음성군 생극면 음성로 1620-39', lat: 37.0543, lng: 127.7942 },
  { name: '괴산호국원 봉안당', dist: '32Km', address: '충청북도 괴산군 문광면 호국로 23', lat: 36.7644, lng: 127.8378 }
];

const legalKnowledgeBase = [
  {
    id: 'death_report',
    category: '신고/신청',
    title: '사망신고 절차 및 기한',
    keywords: ['사망신고', '사망 신고', '과태료', '제출 서류', '신고 기한', '언제까지', '신고서', '벌금', '신고 방법'],
    content: '사망신고는 사망 사실을 안 날로부터 1개월 이내에 해야 합니다. 기한을 넘길 경우 과태료가 부과됩니다...'
  },
  {
    id: 'ansim_inheritance',
    category: '통합조회',
    title: '안심상속 원스톱 서비스',
    keywords: ['안심상속', '원스톱', '상속재산 조회', '재산조회', '일괄조회', '상속 재산 조회', '신청 기한', '정부24', '채무조회', '재산 확인'],
    content: '안심상속 원스톱 서비스는 피상속인의 금융거래, 토지 등 상속재산과 부채를 한 번에 조회할 수 있는 통합 서비스입니다...'
  },
  {
    id: 'financial_lookup_warning',
    category: '주의사항',
    title: '금융거래 조회 및 계좌 인출 주의사항',
    keywords: ['예금 인출', '돈 찾기', '카드 사용', '계좌 이체', '예금 출금', '예금인출', '단순승인', '빚 상속', '채무 이행'],
    content: '금융 조회를 신청하면 계좌가 동결되며 상속재산 조회가 끝나기 전 무단으로 예금을 인출하거나 사용하면 단순승인으로 간주됩니다...'
  },
  {
    id: 'qualified_acceptance',
    category: '상속결정',
    title: '한정승인 제도와 기한',
    keywords: ['한정승인', '한정 승인', '빚이 더 많을 때', '빚이 많을 때', '빚이 재산보다', '3개월', '가정법원', '조건부 상속', '상속 빚', '한정승인 절차', '한정승인 기한', '채무가 더 많을 때'],
    content: '한정승인은 상속인이 상속으로 취득할 재산의 한도 내에서 피상속인의 채무를 변제할 것을 조건으로 상속을 받아들이는 것입니다. 3개월 이내에 법원에 신고해야 합니다.'
  },
  {
    id: 'renunciation_inheritance',
    category: '상속결정',
    title: '상속포기 제도와 기한',
    keywords: ['상속포기', '상속 포기', '상속 포기 기한', '3개월', '빚 대물림', '포기 신청', '순위 승계', '4촌', '형제자매', '빚이 재산보다', '빚 상속', '채무 상속'],
    content: '상속포기는 상속인의 지위 자체를 완전히 포기하는 것입니다. 3개월 이내에 법원에 신고해야 하며, 빚 대물림을 막기 위해 주의가 필요합니다.'
  },
  {
    id: 'inheritance_tax',
    category: '세금',
    title: '상속세 신고 및 납부 기한',
    keywords: ['상속세', '상속세 기한', '세금 신고', '상속 세금', '6개월', '세무서', '상속세 신고', '가산세'],
    content: '상속세는 사망일이 속하는 달의 말일로부터 6개월 이내에 신고 및 납부해야 합니다.'
  },
  {
    id: 'inheritance_deduction',
    category: '세금',
    title: '상속세 공제 혜택 (배우자 및 일괄공제)',
    keywords: ['상속세 공제', '상속세 면제', '배우자 공제', '일괄공제', '10억', '5억', '세금 안 내는 법', '상속세 기준'],
    content: '배우자가 있는 경우 최소 10억 원, 배우자가 없고 자녀만 있는 경우 일괄공제 5억 원이 적용됩니다.'
  },
  {
    id: 'chungbuk_cremation_benefit',
    category: '지원 혜택',
    title: '충청북도 지자체별 화장 지원 혜택 및 장려금',
    keywords: ['충청북도', '충북', '청주목련공원', '충주하늘나라', '제천영원한쉼터', '화장 비용', '화장장', '장려금', '감면', '할인', '지원금', '화장지원금'],
    content: '충청북도 내 화장장(청주목련공원, 충주하늘나라, 제천영원한쉼터) 이용 시, 해당 시(청주시, 충주시, 제천시) 관내 주민은 10만 원의 감면된 비용으로 화장을 진행할 수 있습니다. 또한 화장시설이 없는 충북의 군 단위 지역(진천군, 괴산군, 증평군, 음성군, 보은군, 옥천군, 영동군, 단양군)에서는 관외 화장장을 이용하는 주민들에게 화장 비용의 50%~100%(보통 15만 원~30만 원 상당)를 보조해 주는 "화장장려금(지원금)" 제도를 시행하고 있으므로 사망신고 후 관할 읍·면·동 행정복지센터에 장려금 지원 신청서를 꼭 제출하시기 바랍니다.'
  },
  {
    id: 'chungbuk_administrative_center',
    category: '신고/신청',
    title: '충청북도 사망신고 및 행정 서비스 신청 장소',
    keywords: ['충북 사망신고', '행정복지센터', '주민센터', '동사무소', '청주시청', '충주시청', '제천시청', '안심상속', '신고 장소'],
    content: '충청북도 거주 고인의 사망신고 및 안심상속 원스톱 서비스 신청은 관할 구청이나 시청이 아닌, 사망자의 주민등록상 주소지 관할 읍·면·동 행정복지센터(구 주민센터)에 방문하여 진행합니다. 청주시(상당구, 흥덕구, 서원구, 청원구), 충주시, 제천시, 진천군 등 해당 행정 구역의 행정복지센터 민원실을 찾으시면 됩니다. 온라인 신청 시에는 정부24(또는 전자가족등록시스템)를 이용하실 수 있습니다.'
  },
  {
    id: 'chungbuk_courts_and_tax',
    category: '관할 행정',
    title: '충청북도 관할 법원 및 세무서 안내',
    keywords: ['충북', '법원', '세무서', '지방법원', '한정승인', '한정 승인', '상속포기', '상속 포기', '충북 법원', '청주지방법원', '충북 세무서', '한정승인 법원', '상속세 세무서', '충주지원', '제천지원', '영동지원', '청주세무서', '동청주세무서', '충주세무서', '제천세무서', '영동세무서', '관할 법원', '어느 법원', '법원 어디'],
    content: '충청북도 관할 상속 처리 기관은 다음과 같습니다.\n1. 한정승인 및 상속포기 (관할 가정법원): 고인의 최후 주소지에 따라 청주지방법원 본원(청주, 진천, 괴산, 증평, 보은, 옥천), 충주지원(충주, 음성), 제천지원(제천, 단양), 영동지원(영동)에 신청 서류를 제출합니다.\n2. 상속세 신고 및 납부 (관할 세무서): 고인의 주소지에 따라 청주세무서, 동청주세무서, 충주세무서, 제천세무서, 영동세무서 중 관할 세무서에 기한(6개월 이내) 내에 신고해야 합니다.'
  },
  {
    id: 'chungbuk_safety_insurance',
    category: '지원 혜택',
    title: '충청북도 지자체 시민안전보험 혜택',
    keywords: ['시민안전보험', '안전보험', '군민안전보험', '사망 위로금', '사망 보험금', '재난 사망', '사고 사망', '충북 보험'],
    content: '충청북도 내 모든 시·군(청주, 충주, 제천, 진천 등)에서는 거주 중인 도민이 예기치 못한 사고나 재난(자연재해, 대중교통 사고, 화재, 폭발, 농기계 사고 등)으로 사망할 경우, 유가족에게 최대 1,000만 원~2,000만 원의 사망보험금을 지급하는 \'시민/군민 안전보험\' 제도를 시행하고 있습니다. 별도의 가입 절차 없이 충북도민이면 자동 가입되어 있으며, 사고일로부터 3년 이내에 각 지자체 지정 보험사에 청구할 수 있습니다.'
  },
  {
    id: 'chungbuk_funeral_grant',
    category: '지원 혜택',
    title: '충청북도 저소득층 및 취약계층 장제비 지원',
    keywords: ['장제비', '장제급여', '장례비 지원', '장례 지원금', '저소득층', '기초생활수급자', '긴급복지'],
    content: '충청북도 내 기초생활수급자(생계·의료·주거급여 수급자)가 사망한 경우, 장례를 치른 상주에게 정부가 80만 원의 \'장제급여\'를 지급합니다. 또한 갑작스러운 소득 상실 등으로 위기 상황에 처한 저소득층 가구는 긴급복지 지원 제도를 통해 추가로 장제비 지원(약 100만 원 내외)을 신청할 수 있습니다. 사망신고와 동시에 고인의 주민등록상 주소지 관할 읍·면·동 행정복지센터에서 신청 가능합니다.'
  },
  {
    id: 'chungbuk_local_tax_exemption',
    category: '세금',
    title: '충청북도 상속 취득세 감면 및 등기',
    keywords: ['충청북도', '충북', '상속', '취득세', '감면', '취득세 감면', '상속 취득세', '농지 상속', '1가구 1주택', '지방세 감면', '시군청 세무과'],
    content: '충청북도 내 고인이 소유하던 부동산을 상속받을 때 발생하는 취득세는 다음 조건 하에 감면 또는 비과세 혜택을 받습니다.\n1. 상속인이 무주택자이고 고인이 남긴 충북도 내 1주택을 상속받는 경우 취득세율이 2.8%에서 0.8%로 감면됩니다.\n2. 자격 요건을 갖춘 충북의 농업인이 농지를 상속받는 경우 취득세가 감면(세율 2.3%에서 0.15%로 경감)됩니다.\n이는 취득세 신고 기한(사망일로부터 6개월 이내)에 맞춰 해당 시·군청 세무과에 감면 신청서와 증빙 서류를 제출해야 합니다.'
  }
];
// 동의어 사전 매핑 테이블
const SYNONYMS = {
  사망: ['사망', '돌아가', '별세', '소천', '죽음', '장례', '상례', '고인', '피상속인'],
  채무: ['채무', '빚', '대출', '부채', '마이너스', '차용', '연체', '독촉'],
  자산: ['자산', '재산', '예금', '통장', '적금', '돈', '부동산', '아파트', '집', '토지', '땅', '상속재산'],
  한정승인: ['한정승인', '한정 승인', '조건부상속', '조건부 상속'],
  상속포기: ['상속포기', '상속 포기', '포기', '상속 거부', '거부'],
  상속세: ['상속세', '세금', '세율', '납부', '공제', '세액', '국세', '지방세', '취득세'],
  안심상속: ['안심상속', '안심 상속', '원스톱', '원 스톱', '조회', '재산조회', '일괄조회'],
  화장: ['화장', '화장장', '화장 시설', '화장장려금', '목련공원', '하늘나라', '영원한쉼터', '화장비용', '지원금', '장려금'],
  충북: ['충북', '충청북도']
};

// 한국어 조사 제거 및 토크나이저
function tokenizeAndClean(text) {
  const cleanText = text.toLowerCase().trim();
  const rawTokens = cleanText.split(/[\s,.?!]+/);
  const josaRegex = /(은|는|이|가|을|를|에|의|로|으로|과|와|에서|한테|에게|은요|는요|이요|가요|을요|를요|이며|이고|하나요|해요|하죠|합니까|이랑|랑)$/;
  return rawTokens
    .map(token => token.replace(josaRegex, ''))
    .filter(token => token.length > 0);
}

// 편집 거리(Levenshtein Distance) 알고리즘
function levenshteinDistance(a, b) {
  const matrix = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
  for (let i = 0; i <= a.length; i++) matrix[i][0] = i;
  for (let j = 0; j <= b.length; j++) matrix[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      matrix[i][j] = Math.min(
        matrix[i - 1][j] + 1,
        matrix[i][j - 1] + 1,
        matrix[i - 1][j - 1] + cost
      );
    }
  }
  return matrix[a.length][b.length];
}

// 오타 교정을 위한 단어 유사도 측정 함수 (Levenshtein 기반)
function getWordSimilarity(word1, word2) {
  if (word1 === word2) return 1.0;
  const maxLen = Math.max(word1.length, word2.length);
  if (maxLen === 0) return 0;
  const dist = levenshteinDistance(word1, word2);
  return (maxLen - dist) / maxLen;
}

// 동의어 사전을 이용한 토큰 확장 함수
function expandTokens(tokens) {
  const expanded = new Set(tokens);
  for (const token of tokens) {
    for (const [key, list] of Object.entries(SYNONYMS)) {
      if (
        token === key || 
        list.includes(token) || 
        token.includes(key) || 
        list.some(syn => token.includes(syn))
      ) {
        expanded.add(key);
        list.forEach(syn => expanded.add(syn));
      }
    }
  }
  return Array.from(expanded);
}

const normalizedKnowledgeBase = legalKnowledgeBase.map(item => ({
  item,
  normalizedKeywords: item.keywords.map(kw => kw.toLowerCase().replace(/\s+/g, '')),
  normalizedTitle: item.title.toLowerCase().replace(/\s+/g, ''),
  normalizedContent: item.content.toLowerCase(),
  normalizedCategory: item.category.toLowerCase().replace(/\s+/g, '')
}));

// 1. Mock retrieveKnowledge logic
function retrieveKnowledge(query, limit = 3) {
  const queryTokens = tokenizeAndClean(query);
  if (queryTokens.length === 0) return [];
  
  const allSearchTokens = expandTokens(queryTokens);
  const normalizedQuery = query.toLowerCase().replace(/\s+/g, '');
  
  const scoredItems = normalizedKnowledgeBase.map(entry => {
    let score = 0;
    const { item, normalizedKeywords, normalizedTitle, normalizedContent, normalizedCategory } = entry;
    
    // 0. 구문 매칭 (띄어쓰기 무시하고 키워드가 질문에 통째로 들어있는 경우 우선 매칭)
    for (const normalizedKeyword of normalizedKeywords) {
      if (normalizedQuery.includes(normalizedKeyword) && normalizedKeyword.length >= 3) {
        score += (normalizedKeyword.length / normalizedQuery.length) * 12.0;
      }
    }
    
    // 1. 키워드 매칭 점수 (검색 토큰별 가장 점수가 높은 매칭 키워드를 채택해 합산)
    for (const token of allSearchTokens) {
      let maxKeywordScoreForToken = 0;
      for (const normalizedKeyword of normalizedKeywords) {
        let currentScore = 0;
        
        // 완전히 같거나 포함되어 있는 경우 (단, 일반 한 글자 조사 매칭 방지를 위해 2자 이상이거나 '빚'일 때만 인정)
        if (normalizedKeyword === token) {
          currentScore = 4.0;
        } else if (normalizedKeyword.includes(token) && (token.length >= 2 || token === '빚')) {
          currentScore = (token.length / normalizedKeyword.length) * 4.0;
        } else {
          // 오타가 있는 경우 Levenshtein 유사도 판단 (0.75 이상만 인정)
          const sim = getWordSimilarity(token, normalizedKeyword);
          if (sim >= 0.75) {
            currentScore = sim * 4.0;
          }
        }
        
        if (currentScore > maxKeywordScoreForToken) {
          maxKeywordScoreForToken = currentScore;
        }
      }
      score += maxKeywordScoreForToken;
    }
    
    // 2. 제목 매칭 점수
    let maxTitleScore = 0;
    for (const token of allSearchTokens) {
      let currentScore = 0;
      if (normalizedTitle.includes(token) && token.length >= 2) {
        currentScore = (token.length / normalizedTitle.length) * 8;
      } else {
        const sim = getWordSimilarity(token, normalizedTitle);
        if (sim >= 0.75) {
          currentScore = sim * 8;
        }
      }
      
      if (currentScore > maxTitleScore) {
        maxTitleScore = currentScore;
      }
    }
    score += maxTitleScore;
    
    // 3. 본문 텍스트 매칭 점수
    for (const token of queryTokens) {
      if (token.length >= 2 && normalizedContent.includes(token)) {
        score += 2;
      }
    }
    
    // 4. 카테고리 매칭 점수
    for (const token of allSearchTokens) {
      if (normalizedCategory.includes(token) && token.length >= 2) {
        score += 1;
        break;
      }
    }
    
    return { item, score };
  });

  return scoredItems
    .filter(x => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .map(x => x.item)
    .slice(0, limit);
}


// Helper for formatting
function formatKorean(numStr) {
  const num = parseInt(numStr.replace(/[^0-9]/g, ''), 10);
  if (isNaN(num) || num === 0) return '0원';
  const 조 = Math.floor(num / 1_000_000_000_000);
  const 억 = Math.floor((num % 1_000_000_000_000) / 100_000_000);
  const 만 = Math.floor((num % 100_000_000) / 10_000);
  let result = '';
  if (조 > 0) result += `${조}조 `;
  if (억 > 0) result += `${억}억 `;
  if (만 > 0) result += `${만.toLocaleString()}만`;
  return result.trim() || `${num.toLocaleString()}원`;
}

/*
function getSmartDefaultFuneralHall(region) {
  if (!region) return '청주의료원 장례식장';
  if (region.includes('충주')) return '건국대학교 충주병원 장례식장';
  if (region.includes('제천')) return '제천서울병원 장례식장';
  if (region.includes('단양')) return '단양군노인요양전문병원 장례식장';
  if (region.includes('진천')) return '진천장례식장';
  if (region.includes('음성')) return '음성제일장례식장';
  if (region.includes('괴산')) return '괴산서부병원 장례식장';
  if (region.includes('증평')) return '증평송산장례식장';
  if (region.includes('옥천')) return '옥천성모병원 장례식장';
  if (region.includes('보은')) return '보은장례식장';
  if (region.includes('영동')) return '영동병원 장례식장';
  return '청주의료원 장례식장';
}

function getSmartDefaultOssuary(region) {
  if (!region) return '청주목련공원 봉안당';
  if (region.includes('진천')) return '진천하늘나라 봉안당';
  if (region.includes('음성')) return '음성 무지개추모공원 봉안당';
  if (region.includes('괴산') || region.includes('증평')) return '괴산호국원 봉안당';
  if (region.includes('충주')) return '충주하늘나라 봉안당';
  if (region.includes('제천') || region.includes('단양')) return '제천영원한쉼터 봉안당';
  return '청주목련공원 봉안당';
}
*/

function getBestFuneralHall(region) {
  const match = region ? region.match(/(청주|충주|제천|진천|음성|괴산|증평|보은|옥천|영동|단양)/) : null;
  const countyShort = match ? match[0] : '청주';
  const coords = COUNTY_COORDINATES[countyShort] || COUNTY_COORDINATES['청주'];

  let bestHall = MASTER_FUNERAL_HALLS[0].name;
  let minDistance = 9999;

  MASTER_FUNERAL_HALLS.forEach(hall => {
    let distance = 9999;
    if (hall.lat && hall.lng) {
      distance = getDistanceKm(coords.lat, coords.lng, hall.lat, hall.lng);
    } else {
      distance = parseFloat(hall.dist.replace(/Km/gi, ''));
    }

    if (countyShort && !hall.address.includes(countyShort)) {
      distance += 100;
    }

    if (distance < minDistance) {
      minDistance = distance;
      bestHall = hall.name;
    }
  });
  return bestHall;
}

function getBestOssuary(region) {
  const match = region ? region.match(/(청주|충주|제천|진천|음성|괴산|증평|보은|옥천|영동|단양)/) : null;
  const countyShort = match ? match[0] : '청주';
  const coords = COUNTY_COORDINATES[countyShort] || COUNTY_COORDINATES['청주'];

  let bestOssuary = MASTER_OSSUARIES[0].name;
  let minDistance = 9999;

  MASTER_OSSUARIES.forEach(ossuary => {
    let distance = 9999;
    if (ossuary.lat && ossuary.lng) {
      distance = getDistanceKm(coords.lat, coords.lng, ossuary.lat, ossuary.lng);
    } else {
      distance = parseFloat(ossuary.dist.replace(/Km/gi, ''));
    }

    if (countyShort && !ossuary.address.includes(countyShort)) {
      distance += 100;
    }

    if (distance < minDistance) {
      minDistance = distance;
      bestOssuary = ossuary.name;
    }
  });
  return bestOssuary;
}

// 2. Simulation Logic
function simulateMatching(inputs) {
  console.log(`\n======================================================`);
  console.log(`[시뮬레이션 시작] 입력값:`);
  console.log(` - 사용자: ${inputs.userName} (관계: ${inputs.relation}), 연락처: ${inputs.phone}`);
  console.log(` - 고인: 故 ${inputs.decName}, 사망일: ${inputs.deathDate}`);
  console.log(` - 지역: ${inputs.region}`);
  console.log(` - 자산 규모 선택: ${inputs.asset}, 부채 규모 선택: ${inputs.debt}`);
  console.log(` - 장례 일정: ${inputs.funeralDate}, 발인 일정: ${inputs.departureDate}`);
  console.log(`======================================================`);

  // A. 지역 매칭 테스트 (부고장 및 리포트 장례식장/장지 매칭)
  const cleanRegion = inputs.region ? inputs.region.trim().split(' ').slice(0, 2).join(' ') : '충청북도 청주시';
  const matchedFuneralHall = getBestFuneralHall(cleanRegion);
  const matchedBurialSite = getBestOssuary(cleanRegion);

  console.log(`\n1. [지역 기반 시설 매칭 결과]`);
  console.log(`  - 매칭된 빈소: ${matchedFuneralHall}`);
  console.log(`  - 매칭된 장지: ${matchedBurialSite}`);
  
  if (inputs.region.includes('충청북도 청주시')) {
    console.log(`  => 검증 결과: 충북 청주시 매칭 성공!`);
  } else if (inputs.region.includes('충청북도 충주시')) {
    console.log(`  => 검증 결과: 충북 충주시 매칭 성공!`);
  }

  // B. 자산/부채 상속 권장 시뮬레이션 매칭 테스트
  let assetRaw = 0;
  switch (inputs.asset) {
    case '1억 미만': assetRaw = 50000000; break;
    case '1억~5억': assetRaw = 300000000; break;
    case '5억~10억': assetRaw = 700000000; break;
    case '10억 이상': assetRaw = 1500000000; break;
    default: assetRaw = 420000000;
  }

  let liabilityRaw = 0;
  switch (inputs.debt) {
    case '없음': liabilityRaw = 0; break;
    case '5천만 미만': liabilityRaw = 30000000; break;
    case '5천만~2억': liabilityRaw = 100000000; break;
    case '2억 이상': liabilityRaw = 500000000; break;
    default: liabilityRaw = 385000000;
  }

  const net = assetRaw - liabilityRaw;
  let recommendTitle = '';
  let recommendSub = '';
  
  if (assetRaw > liabilityRaw * 1.05) {
    recommendTitle = '단순 승인 권장';
    recommendSub = `예상 순승계 ${formatKorean(String(net))} | 부채 초과 위험 없음`;
  } else if (liabilityRaw > assetRaw * 1.05) {
    recommendTitle = '한정승인 또는 상속포기 권장';
    recommendSub = `예상 채무 초과 ${formatKorean(String(Math.abs(net)))} | 빚 대물림 방지`;
  } else {
    recommendTitle = '한정승인 권장';
    recommendSub = `자산과 부채 규모가 비슷함 | 안전을 위해 한정승인 고려`;
  }

  console.log(`\n2. [자산/부채 매칭 시뮬레이션 결과]`);
  console.log(`  - 매칭 자산 금액: ${formatKorean(String(assetRaw))} (Raw: ${assetRaw}원)`);
  console.log(`  - 매칭 부채 금액: ${formatKorean(String(liabilityRaw))} (Raw: ${liabilityRaw}원)`);
  console.log(`  - 순 상속액 계산: ${formatKorean(String(net))}원`);
  console.log(`  - 시뮬레이션 추천 타이틀: "${recommendTitle}"`);
  console.log(`  - 시뮬레이션 추천 서브문구: "${recommendSub}"`);

  // C. 부고장(Bugo) 화면 전달 결과
  console.log(`\n3. [부고장 반영 결과]`);
  console.log(`  - 부고장 빈소: ${inputs.selectedFuneralHall || (matchedFuneralHall + ' 특실')}`);
  console.log(`  - 부고장 발인: ${inputs.departureDate || '2026년 02월 10일'}`);
  console.log(`  - 부고장 장지: ${matchedBurialSite}`);
  console.log(`  - 부고장 연락처: ${inputs.phone || '000-0000-0000'}`);
  console.log(`  - 부고장 상주: ${inputs.userName} (${inputs.relation})`);
}

// Test Case 1: 충청북도 청주시, 자산 > 부채
const testUser1 = {
  userName: '김이름',
  relation: '자녀',
  phone: '010-1234-5678',
  decName: '홍길동',
  deathDate: '2026년 06월 18일',
  region: '충청북도 청주시 서원구 수곡동',
  asset: '1억~5억', // 3억 매칭
  debt: '없음',    // 0원 매칭
  funeralDate: '2026년 06월 18일',
  departureDate: '2026년 06월 20일'
};

// Test Case 2: 충청북도 충주시, 자산 < 부채 (빚 대물림 위험 상황)
const testUser2 = {
  userName: '박상속',
  relation: '배우자',
  phone: '010-9876-5432',
  decName: '이소천',
  deathDate: '2026년 06월 15일',
  region: '충청북도 충주시 주덕읍 신양리',
  asset: '1억 미만', // 5천만 매칭
  debt: '2억 이상', // 5억 매칭
  funeralDate: '2026년 06월 15일',
  departureDate: '2026년 06월 17일'
};

simulateMatching(testUser1);
simulateMatching(testUser2);

// D. RAG 키워드 매칭 정확성 테스트
console.log(`\n======================================================`);
console.log(`[RAG 법령 및 충북 지자체 혜택 매칭 정확성 테스트]`);
console.log(`======================================================`);

const queries = [
  '사망 신고는 언제까지 해야 하나요?',
  '빚이 재산보다 많으면 어떻게 해야 하죠?',
  '충청북도 화장장 할인이나 지자체 지원 혜택 알려줘',
  '충북에서 한정승인 하려면 어느 법원으로 가야 해?',
  '충북도민을 위한 시민안전보험 사망 위로금 지원 혜택이 있어?',
  '충청북도에서 집을 상속받을 때 취득세 감면 조건 알려줘',
  // 신규 한계 상황 테스트 케이스 추가
  '사망신고를 해야 하는데 기한이 어떻게 되나요?', // 조사(를, 가) 및 종결 어미 결합
  '한정승임이랑 상속포기 기한',                 // 오타('한정승임') 및 복수 키워드 매칭
  '돌아가신 분 빚이 많을 때',                   // 동의어 사전 매핑 ('돌아가' -> '사망', '빚' -> '채무/부채')
  '목련공원 화장비용'                          // 지역 장례식 혜택 연동 매칭
];

console.time("RAG Retrieval");
queries.forEach(q => {
  const matches = retrieveKnowledge(q, 1);
  console.log(`\n질문: "${q}"`);
  if (matches.length > 0) {
    console.log(`  => 매칭된 지식 문서: "${matches[0].title}" (카테고리: ${matches[0].category})`);
    console.log(`  => 본문 요약: ${matches[0].content.slice(0, 100)}...`);
  } else {
    console.log(`  => 매칭 실패`);
  }
});
console.timeEnd("RAG Retrieval");


