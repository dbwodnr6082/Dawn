const express = require('express');
const axios = require('axios');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// 🔑 공공데이터포털 일반 인증키 (인코딩/디코딩 방지를 위해 RAW 변수로 일원화)
const RAW_API_KEY = process.env.PUBLIC_API_KEY || '80f67cbbcbd66a7b84e82b1959a7e2972ac2bfc0176a77240d931ebd3452942d';
const DECODED_API_KEY = decodeURIComponent(RAW_API_KEY);

// 🔗 공공데이터포털 엔드포인트 설정 (상세 기능 오퍼레이션 경로 반영)
// 🔗 공공데이터포털 엔드포인트 설정 (가이드 문서 반영)
const FUNERAL_API_URL = 'https://apis.data.go.kr/6430000/funerFacStatService/getFunerFacStat';
const INHERIT_API_URL = 'https://apis.data.go.kr/1741000/OneStopServiceSafeInheritance/getSafeInheritanceList'; 
const CREMATION_API_URL = 'https://api.odcloud.kr/api/15143493/v1/uddi:46539735-5085-4630-8d54-ba8ac92aeecb'; 

// 💡 [안심상속] 백업 데이터
const BACKUP_STAT_DATA = [
    { year: "2015", useCnt: "37,411", deathCnt: "134,227", rate: "27.9" },
    { year: "2016", useCnt: "108,227", deathCnt: "279,027", rate: "38.8" },
    { year: "2017", useCnt: "127,723", deathCnt: "285,542", rate: "44.7" },
    { year: "2018", useCnt: "152,503", deathCnt: "302,604", rate: "50.4" },
    { year: "2019", useCnt: "168,952", deathCnt: "298,495", rate: "56.6" },
    { year: "2020", useCnt: "186,532", deathCnt: "307,764", rate: "60.6" },
    { year: "2021", useCnt: "206,650", deathCnt: "318,423", rate: "64.9" },
    { year: "2022", useCnt: "251,335", deathCnt: "372,631", rate: "67.4" },
    { year: "2023", useCnt: "261,474", deathCnt: "353,920", rate: "73.8" },
    { year: "2024", useCnt: "285,550", deathCnt: "360,757", rate: "79.1" }
];

// 💡 [장례식장] 백업 데이터
const BACKUP_FUNERAL_DATA = [
    { sigungu: "음성군", fcltNm: "음성감곡장례식장", addr: "충청북도 음성군 감곡면 장감로 162", telno: "043-881-4444", gubun: "사설", operType: "전문" },
    { sigungu: "청주시 상당구", fcltNm: "청주시장례식장", addr: "충청북도 청주시 상당구 목련로 731 (월오동)", telno: "043-291-4444", gubun: "공설", operType: "전문" },
    { sigungu: "청주시 서원구", fcltNm: "참사랑병원장례식장", addr: "충청북도 청주시 서원구 청남로 1910 (미평동)", telno: "043-298-9200", gubun: "사설", operType: "병원" },
    { sigungu: "제천시", fcltNm: "제천노인병원장례식장", addr: "충청북도 제천시 Book부로13길 94 (천남동, 제천병원)", telno: "043-651-4444", gubun: "사설", operType: "병원" },
    { sigungu: "괴산군", fcltNm: "괴산성모병원장례식장", addr: "충청북도 괴산군 괴산읍 임꺽정로 116 (서부리)", telno: "043-833-4411", gubun: "사설", operType: "병원" },
    { sigungu: "괴산군", fcltNm: "괴산동부장례식장", addr: "충청북도 괴산군 괴산읍 괴강로 144 (동부리)", telno: "043-834-4040", gubun: "사설", operType: "전문" },
    { sigungu: "충주시", fcltNm: "탄금장례식장", addr: "충청북도 충주시 탄금대로 336 (칠금동)", telno: "043-842-4444", gubun: "사설", operType: "전문" },
    { sigungu: "보은군", fcltNm: "금강장례식장", addr: "충청북도 보은군 보은읍 남부로 4693 (강산리)", telno: "043-543-0002", gubun: "사설", operType: "전문" },
    { sigungu: "증평군", fcltNm: "증평대한장례식장", addr: "충청북도 증평군 증평읍 인삼로 323 (미암리)", telno: "043-836-7002", gubun: "사설", operType: "전문" },
    { sigungu: "제천시", fcltNm: "제천제일장례식장", addr: "충청북도 제천시 내토로10길 21 (천남동)", telno: "043-645-4114", gubun: "사설", operType: "전문" },
    { sigungu: "증평군", fcltNm: "의)증평휴장례식장", addr: "충청북도 증평군 증평읍 중앙로 114지하1층 (초중리)", telno: "043-838-6663", gubun: "사설", operType: "병원" }
];

// 💡 [화장시설] 백업 데이터
const BACKUP_CREMATION_DATA = [
    { sigungu: "청주시 상당구", fcltNm: "목련공원 화장장", addr: "충청북도 청주시 상당구 목련로 731 (월오동)", telno: "043-270-8578", gubun: "공설" },
    { sigungu: "제천시", fcltNm: "영원한쉼터 화장장", addr: "충청북도 제천시 내토로 3길 12 (천남동)", telno: "043-641-4444", gubun: "공설" },
    { sigungu: "충주시", fcltNm: "충주시설관리공단 화장장", addr: "충청북도 충주시 종민동 533", telno: "043-870-7867", gubun: "공설" }
];

// [임무 2-1] 보건복지부 전국 장례식장 데이터 제공 API
app.get('/api/government/funeral-halls', async (req, res) => {
    const region = req.query.region ? String(req.query.region).trim() : '';

    try {
        console.log(`[요청 시작] 장례식장 API 호출 중... (검색 지역: "${region}")`);
        
        const response = await axios.get(FUNERAL_API_URL, {
            params: {
                serviceKey: DECODED_API_KEY,
                currentPage: 1,  // 💡 pageNo 대신 가이드 문서 표준 적용
                perPage: 50      // 💡 numOfRows 대신 가이드 문서 표준 적용
            },
            headers: { 'User-Agent': 'Mozilla/5.0' },
            timeout: 3000
        });
        
        const rawData = response.data;
        let items = [];

        // 문서상 데이터 구조가 body 배열 안에 들어오는 형태입니다.
        if (rawData && rawData.body) {
            items = Array.isArray(rawData.body) ? rawData.body : [rawData.body];
        }

        // 공공 API에서 내려온 필드명(LOCPLC: 소재지, FCLTY_NM: 시설명) 매핑 및 충북 필터링
        let chungbukItems = items.map(item => ({
            sigungu: item.SIGUN || '',
            fcltNm: item.FCLTY_NM || '',
            addr: item.LOCPLC || '',
            telno: '', // 제공되지 않는 항목은 공백 처리
            gubun: item.PBLC_PVTESBL_SE || '',
            operType: item.KND || ''
        })).filter(item => 
            item.addr.includes('충청북도') || item.addr.includes('충북')
        );

        let isBackupUsed = false;
        if (chungbukItems.length === 0) {
            chungbukItems = [...BACKUP_FUNERAL_DATA];
            isBackupUsed = true;
        }
        
        // 검색어 필터링 (충주, 음성 등 단어가 주소나 시설명에 포함되어 있는지)
        if (region) {
            const keywords = region.split(' ');
            const mainKeyword = keywords.length > 1 ? keywords[1] : keywords[0];

            chungbukItems = chungbukItems.filter(item => 
                item.addr.includes(mainKeyword) || 
                item.fcltNm.includes(mainKeyword) ||
                item.sigungu.includes(mainKeyword)
            );
        }

        res.json({ success: true, isBackup: isBackupUsed, data: chungbukItems });

    } catch (error) {
        console.error("❌ 장례식장 공공 API 연동 실패 (백업 가동):", error.message);
        
        let fallbackData = [...BACKUP_FUNERAL_DATA];
        if (region) {
            const keywords = region.split(' ');
            const mainKeyword = keywords.length > 1 ? keywords[1] : keywords[0];

            fallbackData = fallbackData.filter(item => 
                item.addr.includes(mainKeyword) || 
                item.fcltNm.includes(mainKeyword)
            );
        }
        res.json({ success: true, isBackup: true, data: fallbackData });
    }
});

// 🔥 오픈데이터광장(ODCloud) 기반 충청북도 화장시설 데이터 제공 API
app.get('/api/government/cremation-facilities', async (req, res) => {
    // 💡 방어 코드: 문자열 처리 및 양끝 공백 제거
    const region = req.query.region ? String(req.query.region).trim() : '';

    try {
        console.log(`[요청 시작] 화장시설 ODCloud API 호출 중... (검색 지역: "${region}")`);
        const requestUrl = `${CREMATION_API_URL}?serviceKey=${RAW_API_KEY}&perPage=100&page=1`;
        
        const response = await axios.get(requestUrl, {
            headers: { 'User-Agent': 'Mozilla/5.0' },
            timeout: 5000 // 💡 공공 서버 지연을 대비해 타임아웃을 5초로 소폭 늘려 안정성 확보
        });

        const rawData = response.data;
        let items = [];

        if (rawData && rawData.data && Array.isArray(rawData.data)) {
            items = rawData.data.map(item => {
                const fullAddr = item['주소'] || item['도로명주소'] || item['소재지도로명주소'] || '';
                const addrParts = fullAddr.split(' ');
                const computedSigungu = addrParts.length > 1 ? `${addrParts[0]} ${addrParts[1]}` : (addrParts[0] || '');
                const facilityName = item['시설명'] || item['화장시설명'] || (addrParts.length > 2 ? `${addrParts[1]} 화장장` : '공설 화장장');

                return {
                    sigungu: computedSigungu,                                    
                    fcltNm: facilityName, 
                    addr: fullAddr,                                                               
                    telno: item['전화번호'] || '',                                
                    gubun: item['공·사설 구분'] || item['공-사설 구분'] || '공설' 
                };
            });
        }

        // 1. 충청북도 데이터만 1차 필터링
        let chungbukItems = items.filter(item => 
            (item.addr || '').includes('충청북도') || (item.addr || '').includes('충북')
        );

        // 2. 공공 API 결과가 없거나 비어있다면 안전하게 백업 데이터 가동
        let isBackupUsed = false;
        if (chungbukItems.length === 0) {
            chungbukItems = [...BACKUP_CREMATION_DATA];
            isBackupUsed = true;
        }

        // 3. 사용자 검색어 세부 필터링 (유연한 매칭을 위해 분할 검색 적용)
        if (region) {
            const keywords = region.split(' ');
            // "충북 충주시 ..." 형태로 들어올 경우 핵심 키워드('충주' 등)를 유연하게 뽑아내기 위함
            const mainKeyword = keywords.length > 1 ? keywords[1] : keywords[0];

            chungbukItems = chungbukItems.filter(item => 
                (item.addr || '').includes(mainKeyword) || 
                (item.fcltNm || '').includes(mainKeyword) ||
                (item.sigungu || '').includes(mainKeyword)
            );
        }

        res.json({ success: true, isBackup: isBackupUsed, data: chungbukItems });
    } catch (error) {
        // 🚨 서버다운 없이 오류 발생 즉시 백업 데이터를 0초 만에 반환하는 안전장치
        console.error("❌ 화장시설 공공 API 연동 실패 (즉시 백업 데이터 가동):", error.message);
        
        let fallbackData = [...BACKUP_CREMATION_DATA];
        if (region) {
            const keywords = region.split(' ');
            const mainKeyword = keywords.length > 1 ? keywords[1] : keywords[0];

            fallbackData = fallbackData.filter(item => 
                (item.addr || '').includes(mainKeyword) || 
                (item.fcltNm || '').includes(mainKeyword) ||
                (item.sigungu || '').includes(mainKeyword)
            );
        }
        res.json({ success: true, isBackup: true, data: fallbackData });
    }
});

// [임무 2-2] 안심상속 서비스 통계 데이터 제공 API
app.get('/api/government/safe-inheritance', async (req, res) => {
    try {
        console.log(`[요청 시작] 안심상속 API 호출 중...`);
        
        const response = await axios.get(INHERIT_API_URL, {
            params: {
                serviceKey: DECODED_API_KEY,
                numOfRows: 20,
                pageNo: 1,
                _type: 'json'
            },
            headers: { 'User-Agent': 'Mozilla/5.0' },
            timeout: 3500
        });
        const rawData = response.data;
        let items = [];

        if (rawData && rawData.response && rawData.response.body) {
            const jsonItems = rawData.response.body.items?.item || [];
            items = Array.isArray(jsonItems) ? jsonItems : [jsonItems];
        }

        if (items.length === 0) {
            return res.json({ success: true, isBackup: true, data: BACKUP_STAT_DATA });
        }
        res.json({ success: true, isBackup: false, data: items });
    } catch (error) {
        console.error("❌ 안심상속 공공 API 연동 실패 (백업 가동):", error.message);
        res.json({ success: true, isBackup: true, data: BACKUP_STAT_DATA });
    }
});

// [임무 3] 프론트엔드 중개 API 및 세법 개정안 요약 API
app.post('/api/ai/analyze-assets', (req, res) => res.json({ success: true }));

app.get('/api/file/tax-reform-summary', (req, res) => {
    const summaryData = [
        { title: "세율 및 과세표준", content: "최고세율 40%로 인하, 10% 과세표준 구간을 2억원 이하로 확대하여 세부담 적정화 유도" },
        { title: "상속세 자녀공제", content: "기존 1인당 5,000만 원 공제에서 1인당 5억 원으로 대폭 상향" },
        { title: "최대주주 할증 폐지", content: "기업 승계 지원을 위해 최대주주 보유주식 평가 시 적용되던 20% 할증평가 제도 전면 폐지" },
        { title: "밸류업 우수기업 우대", content: "기업가치 제고 및 고용 유지 시 가업상속공제 한도를 최대 1,200억 원 우대" },
        { title: "친족 범위 합리화", content: "기타 친족 공제 적용 대상을 6촌 이내 혈족에서 4촌 이내 혈족으로 축소 변경" }
    ];
    res.json({ success: true, title: "2024년 세법개정안 정부안", summary: summaryData });
});

// 기본 헬스체크용 루트
app.get('/', (req, res) => {
    res.json({ 
        message: "여밈(YEOMIM) API 서버가 정상 동작 중입니다.",
        endpoints: {
            funeralHalls: "/api/government/funeral-halls",
            cremationFacilities: "/api/government/cremation-facilities",
            safeInheritance: "/api/government/safe-inheritance",
            taxSummary: "/api/file/tax-reform-summary"
        }
    });
});

app.listen(PORT, () => {
    console.log(`🚀 안전망 시스템 가동: http://localhost:${PORT}`);
});