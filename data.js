/* Global Trip Cost & Spot Planner — reference data
 * All prices are planning estimates in USD (per person / per room as labelled),
 * collected December 2026. They are NOT live quotes. Exchange rates are fixed
 * reference rates for display only.
 */
window.TRIP_DATA = {
  updated: "2026-12-18",
  usdToKrw: 1450,
  currencies: {
    USD: { name: { en: "US dollar", ko: "미국 달러" }, perUSD: 1 },
    KRW: { name: { en: "Korean won", ko: "대한민국 원" }, perUSD: 1450 },
    JPY: { name: { en: "Japanese yen", ko: "일본 엔" }, perUSD: 155 },
    THB: { name: { en: "Thai baht", ko: "태국 바트" }, perUSD: 34 },
    VND: { name: { en: "Vietnamese dong", ko: "베트남 동" }, perUSD: 26000 },
    TWD: { name: { en: "New Taiwan dollar", ko: "대만 달러" }, perUSD: 32 },
    SGD: { name: { en: "Singapore dollar", ko: "싱가포르 달러" }, perUSD: 1.35 },
    EUR: { name: { en: "Euro", ko: "유로" }, perUSD: 0.92 },
    GBP: { name: { en: "British pound", ko: "영국 파운드" }, perUSD: 0.79 },
    CZK: { name: { en: "Czech koruna", ko: "체코 코루나" }, perUSD: 23 },
    AUD: { name: { en: "Australian dollar", ko: "호주 달러" }, perUSD: 1.55 }
  },
  countries: [
    {
      id: "japan", name: { en: "Japan", ko: "일본" }, flag: "🇯🇵", currency: "JPY",
      cities: [
        {
          id: "tokyo", name: { en: "Tokyo", ko: "도쿄" },
          flight: [480, 1150], lodging: { value: 70, mid: 140, lux: 320 }, food: 45, transport: 12,
          spots: [
            { id: "tyo-sensoji", name: { en: "Senso-ji Temple", ko: "센소지 절" }, desc: { en: "Tokyo's oldest temple in Asakusa, with the Kaminarimon lantern gate and Nakamise shopping street.", ko: "아사쿠사의 도쿄에서 가장 오래된 절. 가미나리몬 큰 등과 나카미세 상점가가 유명합니다." }, fee: 0 },
            { id: "tyo-shibuya", name: { en: "Shibuya Crossing & Shibuya Sky", ko: "시부야 교차로 & 시부야 스카이" }, desc: { en: "The world's busiest crossing, plus a 230 m open-air observatory above it.", ko: "세계에서 가장 붐비는 교차로와 그 위 230m 야외 전망대." }, fee: 18 },
            { id: "tyo-skytree", name: { en: "Tokyo Skytree", ko: "도쿄 스카이트리" }, desc: { en: "634 m broadcast tower with a glass-floored observation deck over the city.", ko: "634m 방송탑. 유리 바닥 전망대에서 도시가 한눈에 보입니다." }, fee: 22 },
            { id: "tyo-meiji", name: { en: "Meiji Jingu", ko: "메이지 신궁" }, desc: { en: "A forested Shinto shrine a few minutes from Harajuku station.", ko: "하라주쿠역에서 걸어 들어가는 숲속 신사." }, fee: 0 },
            { id: "tyo-teamlab", name: { en: "teamLab Planets Tokyo", ko: "팀랩 플래닛 도쿄" }, desc: { en: "Immersive digital art museum where you walk barefoot through water and light.", ko: "맨발로 물과 빛 속을 걷는 몰입형 디지털 아트 미술관." }, fee: 25 },
            { id: "tyo-gyoen", name: { en: "Shinjuku Gyoen National Garden", ko: "신주쿠 교엔" }, desc: { en: "Large park mixing Japanese, English and French gardens — best in cherry-blossom season.", ko: "일식·영식·프랑스식 정원이 어우러진 큰 공원. 벚꽃철에 특히 좋습니다." }, fee: 3 },
            { id: "tyo-akiba", name: { en: "Akihabara Electric Town", ko: "아키하바라" }, desc: { en: "Electronics, anime and retro-game district — free to wander.", ko: "전자·애니·레트로 게임 거리. 구경만 해도 재미있습니다." }, fee: 0 },
            { id: "tyo-disney", name: { en: "Tokyo DisneySea", ko: "도쿄 디즈니씨" }, desc: { en: "Disney's most elaborate park, built around a volcano lagoon.", ko: "화산 모양 라군을 중심으로 지어진 디즈니 테마파크." }, fee: 65 }
          ]
        },
        {
          id: "osaka", name: { en: "Osaka", ko: "오사카" },
          flight: [450, 1100], lodging: { value: 55, mid: 110, lux: 260 }, food: 40, transport: 10,
          spots: [
            { id: "osa-castle", name: { en: "Osaka Castle", ko: "오사카성" }, desc: { en: "16th-century castle keep with a museum and a moat-side park.", ko: "16세기 천수각과 박물관, 해자 공원." }, fee: 9 },
            { id: "osa-dotonbori", name: { en: "Dotonbori", ko: "도톤보리" }, desc: { en: "Neon canal district famous for takoyaki, okonomiyaki and the Glico sign.", ko: "타코야키·오코노미야키와 글리코 간판으로 유명한 네온 운하 거리." }, fee: 0 },
            { id: "osa-usj", name: { en: "Universal Studios Japan", ko: "유니버설 스튜디오 재팬" }, desc: { en: "Full-day theme park with Super Nintendo World and Harry Potter.", ko: "슈퍼 닌텐도 월드와 해리 포터가 있는 하루 코스 테마파크." }, fee: 62 },
            { id: "osa-umeda", name: { en: "Umeda Sky Building", ko: "우메다 스카이 빌딩" }, desc: { en: "Twin towers joined by a floating-garden observatory 173 m up.", ko: "173m 상공에 떠 있는 정원 전망대가 두 타워를 잇습니다." }, fee: 11 },
            { id: "osa-kuromon", name: { en: "Kuromon Market", ko: "구로몬 시장" }, desc: { en: "Covered market of seafood stalls, fruit and street food.", ko: "해산물·과일·길거리 음식이 가득한 재래시장." }, fee: 0 },
            { id: "osa-shinsekai", name: { en: "Shinsekai & Tsutenkaku", ko: "신세카이 & 쓰텐카쿠" }, desc: { en: "Retro Showa-era district with the Tsutenkaku tower and kushikatsu.", ko: "쓰텐카쿠 타워와 쿠시카쓰의 쇼와 레트로 거리." }, fee: 0 },
            { id: "osa-todaiji", name: { en: "Todai-ji Temple (Nara day trip)", ko: "도다이지(나라 당일치기)" }, desc: { en: "Great Buddha hall in Nara Park, about 45 minutes by train.", ko: "기차로 45분, 나라 공원의 대불전." }, fee: 5 },
            { id: "osa-sumiyoshi", name: { en: "Sumiyoshi Taisha", ko: "스미요시 다이샤" }, desc: { en: "One of Japan's oldest shrines, known for its arched drum bridge.", ko: "아치형 다리로 유명한 일본에서 가장 오래된 신사 중 하나." }, fee: 0 }
          ]
        },
        {
          id: "fukuoka", name: { en: "Fukuoka", ko: "후쿠오카" },
          flight: [350, 850], lodging: { value: 50, mid: 100, lux: 230 }, food: 35, transport: 8,
          spots: [
            { id: "fuk-dazaifu", name: { en: "Dazaifu Tenmangu", ko: "다자이후 텐만구" }, desc: { en: "Grand shrine to the god of learning, 30 minutes from the city.", ko: "학문의 신을 모신 큰 신사. 시내에서 30분." }, fee: 0 },
            { id: "fuk-canal", name: { en: "Canal City Hakata", ko: "캐널시티 하카타" }, desc: { en: "Shopping complex with an indoor canal and fountain shows.", ko: "실내 운하와 분수 쇼가 있는 대형 쇼핑 타운." }, fee: 0 },
            { id: "fuk-ohori", name: { en: "Ohori Park", ko: "오호리 공원" }, desc: { en: "Lakeside park with a looping island path and a Japanese garden.", ko: "호수를 한 바퀴 도는 산책로와 일본 정원." }, fee: 0 },
            { id: "fuk-tower", name: { en: "Fukuoka Tower", ko: "후쿠오카 타워" }, desc: { en: "123 m seaside tower with a 360° observation deck.", ko: "바다를 마주한 123m 타워의 360도 전망대." }, fee: 6 },
            { id: "fuk-yatai", name: { en: "Nakasu Yatai Stalls", ko: "나카스 포장마차" }, desc: { en: "Riverside food stalls serving ramen and yakitori at night.", ko: "밤마다 라멘과 야키토리를 파는 강변 노점." }, fee: 0 },
            { id: "fuk-sumiyoshi", name: { en: "Sumiyoshi Shrine", ko: "스미요시 신사" }, desc: { en: "Ancient seaside shrine at the start of the old silk road route.", ko: "옛 실크로드가 시작되던 바닷가의 오래된 신사." }, fee: 0 },
            { id: "fuk-nokonoshima", name: { en: "Nokonoshima Island Park", ko: "노코노시마 섬 공원" }, desc: { en: "Flower island reached by a 10-minute ferry.", ko: "배로 10분, 꽃이 가득한 섬 공원." }, fee: 4 },
            { id: "fuk-marine", name: { en: "Marine World Uminonakamichi", ko: "마린월드 우미노나카미치" }, desc: { en: "Seaside aquarium with a huge dolphin and sea-lion stadium.", ko: "돌고래·바다사자 공연장이 있는 바다 아쿠아리움." }, fee: 18 }
          ]
        },
        {
          id: "sapporo", name: { en: "Sapporo", ko: "삿포로" },
          flight: [500, 1150], lodging: { value: 55, mid: 105, lux: 250 }, food: 38, transport: 8,
          spots: [
            { id: "sap-odori", name: { en: "Odori Park", ko: "오도리 공원" }, desc: { en: "Green strip through downtown, home of the Snow Festival in February.", ko: "도심을 가로지르는 공원. 2월 눈축제가 열립니다." }, fee: 0 },
            { id: "sap-clock", name: { en: "Sapporo Clock Tower", ko: "삿포로 시계탑" }, desc: { en: "Wooden 1878 clock tower and small museum.", ko: "1878년 목조 시계탑과 작은 박물관." }, fee: 2 },
            { id: "sap-susukino", name: { en: "Susukino", ko: "스스키노" }, desc: { en: "Nightlife district famous for miso ramen and lamb BBQ.", ko: "미소 라멘과 양고기 구이로 유명한 번화가." }, fee: 0 },
            { id: "sap-moiwa", name: { en: "Mt. Moiwa Ropeway", ko: "모이와산 로프웨이" }, desc: { en: "Cable car and ropeway to a night-view summit over the city.", ko: "케이블카와 로프웨이로 오르는 야경 명소." }, fee: 12 },
            { id: "sap-shiroi", name: { en: "Shiroi Koibito Park", ko: "시로이 코이비토 파크" }, desc: { en: "Cookie factory museum with gardens and a chocolate workshop.", ko: "과자 공장 박물관과 정원, 초콜릿 체험." }, fee: 5 },
            { id: "sap-hokkaido", name: { en: "Hokkaido Shrine", ko: "홋카이도 신궁" }, desc: { en: "Forest shrine in Maruyama Park, a local favourite in cherry season.", ko: "마루야마 공원 숲속 신사. 벚꽃철 명소." }, fee: 0 },
            { id: "sap-otaru", name: { en: "Otaru Canal (day trip)", ko: "오타루 운하(당일치기)" }, desc: { en: "Gas-lamp canal town with glass shops and sushi, 40 minutes by train.", ko: "기차로 40분, 가스등 운하와 스시의 항구 마을." }, fee: 0 },
            { id: "sap-asahiyama", name: { en: "Asahiyama Zoo (day trip)", ko: "아사히야마 동물원(당일치기)" }, desc: { en: "Polar bears and penguins in a hillside zoo about 2.5 hours away.", ko: "북극곰과 펭귄으로 유명한 동물원. 차로 약 2시간 30분." }, fee: 7 }
          ]
        }
      ]
    },
    {
      id: "thailand", name: { en: "Thailand", ko: "태국" }, flag: "🇹🇭", currency: "THB",
      cities: [
        {
          id: "bangkok", name: { en: "Bangkok", ko: "방콕" },
          flight: [400, 950], lodging: { value: 30, mid: 65, lux: 170 }, food: 20, transport: 5,
          spots: [
            { id: "bkk-grandpalace", name: { en: "Grand Palace", ko: "왕궁" }, desc: { en: "Gilded royal palace complex and the Emerald Buddha temple.", ko: "금빛 왕궁과 에메랄드 사원이 있는 복합 유적." }, fee: 15 },
            { id: "bkk-watpho", name: { en: "Wat Pho", ko: "왓 포" }, desc: { en: "Reclining Buddha temple, also a centre for traditional Thai massage.", ko: "와불이 있는 사원이자 태국 전통 마사지 학교." }, fee: 8 },
            { id: "bkk-watarun", name: { en: "Wat Arun", ko: "왓 아룬" }, desc: { en: "Riverside temple of dawn decorated with porcelain mosaic.", ko: "도자기 모자이크로 장식된 강변의 새벽 사원." }, fee: 3 },
            { id: "bkk-chatuchak", name: { en: "Chatuchak Weekend Market", ko: "짜뚜짝 주말시장" }, desc: { en: "One of the world's largest markets — thousands of stalls.", ko: "세계 최대 규모 시장 중 하나. 수천 개 노점." }, fee: 0 },
            { id: "bkk-asiatique", name: { en: "Asiatique The Riverfront", ko: "아시아티크" }, desc: { en: "Riverside night market with a Ferris wheel and ferry.", ko: "관람차와 페리가 있는 강변 야시장." }, fee: 0 },
            { id: "bkk-jimthompson", name: { en: "Jim Thompson House", ko: "짐 톰슨 하우스" }, desc: { en: "Teak house museum of the American silk entrepreneur.", ko: "미국인 실크 사업가의 티크 목조 저택 박물관." }, fee: 6 },
            { id: "bkk-boat", name: { en: "Chao Phraya Express Boat", ko: "짜오프라야 수상버스" }, desc: { en: "One-way ride along the river past temples and markets.", ko: "사원과 시장을 지나는 편도 수상버스." }, fee: 3 },
            { id: "bkk-lumpini", name: { en: "Lumphini Park", ko: "룸피니 공원" }, desc: { en: "Shaded city park with a lake and early-morning tai chi.", ko: "호수와 아침 태극권으로 유명한 도심 공원." }, fee: 0 }
          ]
        },
        {
          id: "chiangmai", name: { en: "Chiang Mai", ko: "치앙마이" },
          flight: [420, 950], lodging: { value: 20, mid: 45, lux: 120 }, food: 15, transport: 4,
          spots: [
            { id: "cnx-doisuthep", name: { en: "Wat Phra That Doi Suthep", ko: "왓 프라탓 도이수텝" }, desc: { en: "Mountain temple with a gilded chedi and views over the city.", ko: "언덕 위 금탑 사원에서 도시가 내려다보입니다." }, fee: 2 },
            { id: "cnx-oldcity", name: { en: "Old City Temples", ko: "올드시티 사원" }, desc: { en: "Brick walls and moat around dozens of historic temples.", ko: "성벽과 해자 안에 수십 개의 고찰." }, fee: 2 },
            { id: "cnx-bazaar", name: { en: "Night Bazaar", ko: "나이트 바자" }, desc: { en: "Nightly market of handicrafts, clothes and street food.", ko: "공예품·의류·길거리 음식을 파는 매일 야시장." }, fee: 0 },
            { id: "cnx-elephant", name: { en: "Elephant Nature Park", ko: "엘리펀트 네이처 파크" }, desc: { en: "Ethical sanctuary day visit — feed and observe rescued elephants.", ko: "구조된 코끼리를 돌보는 윤리적 보호구역 당일 방문." }, fee: 80 },
            { id: "cnx-sunday", name: { en: "Sunday Walking Street", ko: "일요 워킹 스트리트" }, desc: { en: "Sunday evening craft and food market along Ratchadamnoen Road.", ko: "일요일 저녁 라차담넌 길을 채우는 공예·먹거리 시장." }, fee: 0 },
            { id: "cnx-nimman", name: { en: "Nimmanhaemin Road", ko: "님만해민 거리" }, desc: { en: "Café and boutique street in the stylish west of town.", ko: "카페와 편집숍이 모인 감성 거리." }, fee: 0 },
            { id: "cnx-cooking", name: { en: "Thai Cooking Class", ko: "태국 요리 교실" }, desc: { en: "Half-day market tour and cooking class with a local chef.", ko: "시장 투어와 현지 셰프의 요리 수업." }, fee: 30 },
            { id: "cnx-zoo", name: { en: "Chiang Mai Zoo", ko: "치앙마이 동물원" }, desc: { en: "Hillside zoo at the foot of Doi Suthep.", ko: "도이수텝 기슭의 동물원." }, fee: 6 }
          ]
        },
        {
          id: "phuket", name: { en: "Phuket", ko: "푸켓" },
          flight: [450, 1050], lodging: { value: 35, mid: 85, lux: 260 }, food: 22, transport: 8,
          spots: [
            { id: "hkt-patong", name: { en: "Patong Beach", ko: "빠통 해변" }, desc: { en: "Phuket's busiest beach with bars, water sports and sunsets.", ko: "수상 스포츠와 바, 일몰이 있는 가장 번화한 해변." }, fee: 0 },
            { id: "hkt-buddha", name: { en: "Big Buddha", ko: "빅 부다" }, desc: { en: "45 m white marble Buddha on a hilltop viewpoint.", ko: "언덕 위 45m 흰 대리석 불상과 전망대." }, fee: 0 },
            { id: "hkt-oldtown", name: { en: "Old Phuket Town", ko: "푸켓 올드타운" }, desc: { en: "Sino-Portuguese shophouses and street murals.", ko: "시노-포르투갈풍 상점가와 벽화." }, fee: 0 },
            { id: "hkt-phiphi", name: { en: "Phi Phi Islands Speedboat Tour", ko: "피피섬 스피드보트 투어" }, desc: { en: "Day trip to Maya Bay, snorkelling spots and Bamboo Island.", ko: "마야 베이·스노클링·대나무섬 당일 투어." }, fee: 45 },
            { id: "hkt-jamesbond", name: { en: "James Bond Island Tour", ko: "제임스 본드 섬 투어" }, desc: { en: "Long-tail boat tour of Phang Nga Bay's limestone islets.", ko: "팡아만 석회암 섬을 도는 롱테일 보트 투어." }, fee: 40 },
            { id: "hkt-promthep", name: { en: "Promthep Cape", ko: "프롬텝 곶" }, desc: { en: "Southern headland known for its sunset views.", ko: "일몰 명소로 유명한 남쪽 곶." }, fee: 0 },
            { id: "hkt-watchalong", name: { en: "Wat Chalong", ko: "왓 차롱" }, desc: { en: "Phuket's most visited Buddhist temple with a tall pagoda.", ko: "높은 탑이 있는 푸켓 최고 인기 사원." }, fee: 0 },
            { id: "hkt-elephant", name: { en: "Elephant Sanctuary Half Day", ko: "코끼리 보호구역 반일" }, desc: { en: "Feeding and a mud spa with rescued elephants — no riding.", ko: "구조된 코끼리 먹이 주기와 진흙 목욕. 승마 없음." }, fee: 80 }
          ]
        }
      ]
    },
    {
      id: "vietnam", name: { en: "Vietnam", ko: "베트남" }, flag: "🇻🇳", currency: "VND",
      cities: [
        {
          id: "danang", name: { en: "Da Nang", ko: "다낭" },
          flight: [400, 950], lodging: { value: 25, mid: 55, lux: 150 }, food: 15, transport: 4,
          spots: [
            { id: "dad-mykhe", name: { en: "My Khe Beach", ko: "미케 해변" }, desc: { en: "Long city beach with soft sand and sunrise views.", ko: "도시 바로 앞으로 이어진 긴 백사장. 일출 명소." }, fee: 0 },
            { id: "dad-bana", name: { en: "Ba Na Hills & Golden Bridge", ko: "바나힐 & 골든브리지" }, desc: { en: "Cable-car mountain resort with the Giant Hand Bridge.", ko: "거인의 손 다리로 유명한 케이블카 산악 리조트." }, fee: 38 },
            { id: "dad-hoian", name: { en: "Hoi An Ancient Town (day trip)", ko: "호이안 구시가지(당일치기)" }, desc: { en: "Lantern-lit trading town 45 minutes south.", ko: "차로 45분, 초롱불이 켜지는 옛 항구 마을." }, fee: 5 },
            { id: "dad-marble", name: { en: "Marble Mountains", ko: "오행산" }, desc: { en: "Five marble hills with caves, pagodas and a summit view.", ko: "동굴과 사원, 전망대가 있는 대리석 봉우리 다섯 개." }, fee: 2 },
            { id: "dad-dragon", name: { en: "Dragon Bridge", ko: "용다리" }, desc: { en: "Dragon-shaped bridge that breathes fire and water on weekend nights.", ko: "주말 밤 불과 물을 뿜는 용 모양 다리." }, fee: 0 },
            { id: "dad-sontra", name: { en: "Son Tra Peninsula", ko: "썬짜 반도" }, desc: { en: "Forested headland with beaches and the Linh Ung Pagoda.", ko: "해변과 린응 사원이 있는 숲 반도." }, fee: 0 },
            { id: "dad-cham", name: { en: "Museum of Cham Sculpture", ko: "참 조각 박물관" }, desc: { en: "World-class collection of 7th–15th century Cham stone art.", ko: "7~15세기 참파 석조 예술품 컬렉션." }, fee: 3 },
            { id: "dad-hanriver", name: { en: "Han River Cruise", ko: "한강 유람선" }, desc: { en: "Evening boat ride under the city's lit bridges.", ko: "불빛 다리 아래를 지나는 저녁 유람선." }, fee: 5 }
          ]
        },
        {
          id: "nhatrang", name: { en: "Nha Trang", ko: "나트랑" },
          flight: [420, 980], lodging: { value: 25, mid: 50, lux: 140 }, food: 14, transport: 4,
          spots: [
            { id: "nha-beach", name: { en: "Nha Trang Beach", ko: "나트랑 해변" }, desc: { en: "Six-kilometre palm-lined city beach.", ko: "야자수가 이어진 6km 도심 해변." }, fee: 0 },
            { id: "nha-vinwonders", name: { en: "VinWonders Nha Trang", ko: "빈원더스 나트랑" }, desc: { en: "Island theme park reached by cable car, with an aquarium and water park.", ko: "케이블카로 가는 섬 테마파크. 수족관과 워터파크." }, fee: 35 },
            { id: "nha-ponagar", name: { en: "Po Nagar Towers", ko: "포나가르 탑" }, desc: { en: "Eighth-century Cham temple complex on a hill.", ko: "언덕 위 8세기 참파 사원." }, fee: 2 },
            { id: "nha-honmun", name: { en: "Hon Mun Snorkelling Tour", ko: "혼문 스노클링 투어" }, desc: { en: "Boat trip for snorkelling around coral islands.", ko: "산호섬 스노클링 보트 투어." }, fee: 30 },
            { id: "nha-longson", name: { en: "Long Son Pagoda", ko: "롱선 사원" }, desc: { en: "Hilltop temple with a large seated white Buddha.", ko: "큰 흰 좌불이 있는 언덕 위 사원." }, fee: 0 },
            { id: "nha-thapba", name: { en: "Thap Ba Hot Springs", ko: "탑바 온천" }, desc: { en: "Mud bath and mineral hot-spring centre.", ko: "진흙 목욕과 미네랄 온천 센터." }, fee: 10 },
            { id: "nha-tranphu", name: { en: "Tran Phu Beachfront", ko: "쩐푸 해안로" }, desc: { en: "Evening promenade with food stalls and sea breeze.", ko: "해산물 노점과 바닷바람이 있는 저녁 산책로." }, fee: 0 },
            { id: "nha-dam", name: { en: "Dam Market", ko: "담 시장" }, desc: { en: "City market for dried seafood, coffee and souvenirs.", ko: "건어물·커피·기념품을 파는 재래시장." }, fee: 0 }
          ]
        },
        {
          id: "hanoi", name: { en: "Hanoi", ko: "하노이" },
          flight: [420, 980], lodging: { value: 25, mid: 50, lux: 130 }, food: 15, transport: 4,
          spots: [
            { id: "han-hoankiem", name: { en: "Hoan Kiem Lake", ko: "호안끼엠 호수" }, desc: { en: "Sword lake at the heart of the old city, with Ngoc Son temple.", ko: "옛 도심 한가운데 호수와 응옥손 사원." }, fee: 0 },
            { id: "han-oldquarter", name: { en: "Old Quarter", ko: "올드쿼터" }, desc: { en: "36-street maze of shophouses, motorbikes and street food.", ko: "36개 거리 골목의 상점·오토바이·길거리 음식." }, fee: 0 },
            { id: "han-mausoleum", name: { en: "Ho Chi Minh Mausoleum", ko: "호찌민 묘소" }, desc: { en: "Granite mausoleum on Ba Dinh Square (mornings only).", ko: "바딘 광장의 화강암 묘소(오전만 개방)." }, fee: 0 },
            { id: "han-literature", name: { en: "Temple of Literature", ko: "문묘" }, desc: { en: "Vietnam's first university, founded in 1070.", ko: "1070년에 세워진 베트남 최초의 대학." }, fee: 3 },
            { id: "han-halong", name: { en: "Halong Bay Day Cruise", ko: "하롱베이 당일 크루즈" }, desc: { en: "Full-day cruise among limestone islands, with cave and kayak stops.", ko: "석회암 섬 사이를 도는 당일 크루즈. 동굴과 카약." }, fee: 55 },
            { id: "han-train", name: { en: "Train Street", ko: "기찻길 마을" }, desc: { en: "A working railway line running past café doors.", ko: "카페 앞으로 기차가 지나가는 골목." }, fee: 0 },
            { id: "han-puppet", name: { en: "Thang Long Water Puppet Show", ko: "탕롱 수상 인형극" }, desc: { en: "One-hour traditional puppet theatre on water.", ko: "물 위에서 펼쳐지는 1시간 전통 인형극." }, fee: 5 },
            { id: "han-onepillar", name: { en: "One Pillar Pagoda", ko: "일주사" }, desc: { en: "Small wooden pagoda standing on a single stone pillar.", ko: "돌기둥 하나 위에 세워진 작은 목조 사원." }, fee: 0 }
          ]
        }
      ]
    },
    {
      id: "taiwan", name: { en: "Taiwan", ko: "대만" }, flag: "🇹🇼", currency: "TWD",
      cities: [
        {
          id: "taipei", name: { en: "Taipei", ko: "타이베이" },
          flight: [320, 800], lodging: { value: 45, mid: 95, lux: 230 }, food: 22, transport: 5,
          spots: [
            { id: "tpe-101", name: { en: "Taipei 101 Observatory", ko: "타이베이 101 전망대" }, desc: { en: "Tower with an 89th-floor observatory and a famous tuned mass damper.", ko: "89층 전망대와 제진장치로 유명한 초고층 빌딩." }, fee: 19 },
            { id: "tpe-palace", name: { en: "National Palace Museum", ko: "국립고궁박물원" }, desc: { en: "World's largest collection of Chinese imperial art.", ko: "중국 황실 예술품 최대 컬렉션." }, fee: 12 },
            { id: "tpe-shilin", name: { en: "Shilin Night Market", ko: "스린 야시장" }, desc: { en: "Taipei's biggest night market for oyster omelette and bubble tea.", ko: "굴 오믈렛과 버블티로 유명한 타이베이 최대 야시장." }, fee: 0 },
            { id: "tpe-cks", name: { en: "Chiang Kai-shek Memorial Hall", ko: "중정기념당" }, desc: { en: "White hall with gardens and an hourly honour-guard change.", ko: "정원과 매시 교대식이 있는 흰색 기념당." }, fee: 0 },
            { id: "tpe-longshan", name: { en: "Longshan Temple", ko: "롱산 사원" }, desc: { en: "1738 Buddhist temple buzzing with worshippers and incense.", ko: "1738년 창건. 향과 기도로 붐비는 사원." }, fee: 0 },
            { id: "tpe-beitou", name: { en: "Beitou Hot Springs", ko: "베이터우 온천" }, desc: { en: "Sulphur hot springs and the Hot Spring Museum.", ko: "유황 온천과 온천 박물관." }, fee: 15 },
            { id: "tpe-jiufen", name: { en: "Jiufen Old Street (day trip)", ko: "지우펀 옛거리(당일치기)" }, desc: { en: "Mountainside tea town said to have inspired Spirited Away.", ko: "센과 치히로의 무대가 된 산골 찻집 마을." }, fee: 0 },
            { id: "tpe-yangming", name: { en: "Yangmingshan National Park", ko: "양밍산 국립공원" }, desc: { en: "Volcanic hills with hot springs, trails and flower seasons.", ko: "온천과 산책로, 꽃 명소가 있는 화산 지대." }, fee: 0 }
          ]
        }
      ]
    },
    {
      id: "singapore", name: { en: "Singapore", ko: "싱가포르" }, flag: "🇸🇬", currency: "SGD",
      cities: [
        {
          id: "singapore", name: { en: "Singapore", ko: "싱가포르" },
          flight: [450, 1100], lodging: { value: 75, mid: 160, lux: 380 }, food: 30, transport: 8,
          spots: [
            { id: "sin-gardens", name: { en: "Gardens by the Bay", ko: "가든스 바이 더 베이" }, desc: { en: "Futuristic Supertree park with the Cloud Forest and Flower Dome (domes ticket).", ko: "슈퍼트리 정원과 클라우드 포레스트·플라워 돔." }, fee: 20 },
            { id: "sin-skypark", name: { en: "Marina Bay Sands SkyPark", ko: "마리나베이 샌즈 스카이파크" }, desc: { en: "57th-floor observation deck over the Marina Bay skyline.", ko: "마리나베이 전경이 보이는 57층 전망대." }, fee: 24 },
            { id: "sin-sentosa", name: { en: "Sentosa & Universal Studios", ko: "센토사 & 유니버설 스튜디오" }, desc: { en: "Island resort of beaches and rides — Universal Studios day ticket.", ko: "해변과 놀이기구의 센토사 섬. 유니버설 스튜디오 티켓." }, fee: 62 },
            { id: "sin-merlion", name: { en: "Merlion Park", ko: "머라이언 공원" }, desc: { en: "Iconic half-lion, half-fish statue by the bay.", ko: "만 앞의 사자·물고기 동상." }, fee: 0 },
            { id: "sin-zoo", name: { en: "Singapore Zoo", ko: "싱가포르 동물원" }, desc: { en: "Open-concept rainforest zoo with an orangutan area.", ko: "오랑우탄 구역이 있는 개방형 열대 동물원." }, fee: 36 },
            { id: "sin-orchard", name: { en: "Orchard Road", ko: "오차드로드" }, desc: { en: "Shopping boulevard of malls and food courts.", ko: "쇼핑몰과 푸드코트가 이어진 쇼핑 거리." }, fee: 0 },
            { id: "sin-chinatown", name: { en: "Chinatown & Little India", ko: "차이나타운 & 리틀 인디아" }, desc: { en: "Temple-fronted shophouses and hawker food in two cultural quarters.", ko: "사원과 노점 음식이 있는 두 문화 지구." }, fee: 0 },
            { id: "sin-nightsafari", name: { en: "Night Safari", ko: "나이트 사파리" }, desc: { en: "Tram ride through a nocturnal wildlife park after dark.", ko: "밤에 떠나는 야행성 동물 트램 투어." }, fee: 42 }
          ]
        }
      ]
    },
    {
      id: "france", name: { en: "France", ko: "프랑스" }, flag: "🇫🇷", currency: "EUR",
      cities: [
        {
          id: "paris", name: { en: "Paris", ko: "파리" },
          flight: [600, 1500], lodging: { value: 90, mid: 190, lux: 480 }, food: 45, transport: 12,
          spots: [
            { id: "par-eiffel", name: { en: "Eiffel Tower (summit)", ko: "에펠탑(정상)" }, desc: { en: "Iron tower with a summit lift ticket over Paris.", ko: "파리 전경이 보이는 정상 엘리베이터 티켓." }, fee: 32 },
            { id: "par-louvre", name: { en: "Louvre Museum", ko: "루브르 박물관" }, desc: { en: "The world's most visited museum — Mona Lisa and ancient galleries.", ko: "세계 최대 미술관. 모나리자와 고대 유물." }, fee: 24 },
            { id: "par-orsay", name: { en: "Musée d'Orsay", ko: "오르세 미술관" }, desc: { en: "Impressionist masterpieces in a converted railway station.", ko: "기차역을 개조한 인상파 미술관." }, fee: 18 },
            { id: "par-notredame", name: { en: "Notre-Dame Cathedral", ko: "노트르담 대성당" }, desc: { en: "Restored Gothic cathedral on the Île de la Cité (entry free).", ko: "시테섬의 복원된 고딕 성당(입장 무료)." }, fee: 0 },
            { id: "par-montmartre", name: { en: "Montmartre & Sacré-Cœur", ko: "몽마르트르 & 사크레쾨르" }, desc: { en: "Artists' hill with the white basilica and city views.", ko: "화가들의 언덕과 흰 성당, 파리 전경." }, fee: 0 },
            { id: "par-seine", name: { en: "Seine River Cruise", ko: "센강 유람선" }, desc: { en: "One-hour boat ride past the city's riverside landmarks.", ko: "강변 명소를 지나는 1시간 유람선." }, fee: 18 },
            { id: "par-versailles", name: { en: "Palace of Versailles", ko: "베르사유 궁전" }, desc: { en: "Royal palace and gardens about 45 minutes by RER train.", ko: "RER 기차로 45분, 왕궁과 정원." }, fee: 24 },
            { id: "par-arc", name: { en: "Arc de Triomphe", ko: "개선문" }, desc: { en: "Monumental arch with a rooftop terrace over the Champs-Élysées.", ko: "샹제리제가 내려다보이는 루프탑 개선문." }, fee: 15 }
          ]
        }
      ]
    },
    {
      id: "uk", name: { en: "United Kingdom", ko: "영국" }, flag: "🇬🇧", currency: "GBP",
      cities: [
        {
          id: "london", name: { en: "London", ko: "런던" },
          flight: [550, 1400], lodging: { value: 100, mid: 200, lux: 480 }, food: 50, transport: 15,
          spots: [
            { id: "lon-british", name: { en: "British Museum", ko: "대영박물관" }, desc: { en: "Free museum of world history, including the Rosetta Stone.", ko: "로제타석을 포함한 세계사 무료 박물관." }, fee: 0 },
            { id: "lon-tower", name: { en: "Tower of London", ko: "런던 탑" }, desc: { en: "Historic castle and the Crown Jewels.", ko: "왕관 보석이 있는 역사적 성채." }, fee: 40 },
            { id: "lon-eye", name: { en: "London Eye", ko: "런던 아이" }, desc: { en: "135 m observation wheel on the South Bank.", ko: "사우스뱅크의 135m 대관람차." }, fee: 40 },
            { id: "lon-abbey", name: { en: "Westminster Abbey", ko: "웨스트민스터 사원" }, desc: { en: "Coronation church of English monarchs.", ko: "영국 왕실 대관식이 열린 교회." }, fee: 30 },
            { id: "lon-buckingham", name: { en: "Buckingham Palace", ko: "버킹엄 궁전" }, desc: { en: "Royal residence — watch the Changing of the Guard outside (free).", ko: "국왕 거처. 밖에서 위병 교대식은 무료." }, fee: 0 },
            { id: "lon-tate", name: { en: "Tate Modern", ko: "테이트 모던" }, desc: { en: "Modern art in a converted power station, free entry.", ko: "발전소를 개조한 현대 미술관. 무료." }, fee: 0 },
            { id: "lon-harrypotter", name: { en: "Warner Bros. Studio Tour London", ko: "해리 포터 스튜디오 투어" }, desc: { en: "The Making of Harry Potter sets, 35 minutes by train.", ko: "기차로 35분, 해리 포터 세트 투어." }, fee: 65 },
            { id: "lon-kew", name: { en: "Kew Gardens", ko: "큐 왕립식물원" }, desc: { en: "UNESCO botanical garden with glasshouses.", ko: "유리 온실이 있는 유네스코 식물원." }, fee: 15 }
          ]
        }
      ]
    },
    {
      id: "italy", name: { en: "Italy", ko: "이탈리아" }, flag: "🇮🇹", currency: "EUR",
      cities: [
        {
          id: "rome", name: { en: "Rome", ko: "로마" },
          flight: [620, 1500], lodging: { value: 80, mid: 170, lux: 420 }, food: 40, transport: 10,
          spots: [
            { id: "rom-colosseum", name: { en: "Colosseum & Roman Forum", ko: "콜로세움 & 포로 로마노" }, desc: { en: "Combined ticket for the amphitheatre and the ancient forum.", ko: "원형경기장과 고대 포럼 통합 티켓." }, fee: 20 },
            { id: "rom-vatican", name: { en: "Vatican Museums & Sistine Chapel", ko: "바티칸 박물관 & 시스티나 예배당" }, desc: { en: "Renaissance galleries leading to Michelangelo's ceiling.", ko: "미켈란젤로 천장화가 있는 르네상스 갤러리." }, fee: 22 },
            { id: "rom-pantheon", name: { en: "Pantheon", ko: "판테온" }, desc: { en: "2,000-year-old temple with the world's largest unreinforced concrete dome.", ko: "2천 년 된 사원. 세계 최대 무보강 콘크리트 돔." }, fee: 5 },
            { id: "rom-trevi", name: { en: "Trevi Fountain", ko: "트레비 분수" }, desc: { en: "Baroque fountain where visitors toss a coin to return.", ko: "동전을 던지며 재방문을 비는 바로크 분수." }, fee: 0 },
            { id: "rom-stpeter", name: { en: "St. Peter's Basilica", ko: "성 베드로 대성당" }, desc: { en: "Largest church in the world — free entry, dress code applies.", ko: "세계 최대 성당. 무료 입장, 복장 규정 있음." }, fee: 0 },
            { id: "rom-spanish", name: { en: "Spanish Steps", ko: "스페인 광장 계단" }, desc: { en: "18th-century staircase and the Trinità dei Monti church.", ko: "18세기 계단과 트리니타 데이 몬티 성당." }, fee: 0 },
            { id: "rom-trastevere", name: { en: "Trastevere Food Walk", ko: "트라스테베레 미식 산책" }, desc: { en: "Cobbled neighbourhood for an evening walk and aperitivo.", ko: "저녁 산책과 아페리티보에 좋은 자갈길 동네." }, fee: 0 },
            { id: "rom-castel", name: { en: "Castel Sant'Angelo", ko: "카스텔 산탄젤로" }, desc: { en: "Emperor Hadrian's fortress-mausoleum with a rooftop view.", ko: "하드리아누스 황제의 요새 묘소와 옥상 전망." }, fee: 16 }
          ]
        }
      ]
    },
    {
      id: "spain", name: { en: "Spain", ko: "스페인" }, flag: "🇪🇸", currency: "EUR",
      cities: [
        {
          id: "barcelona", name: { en: "Barcelona", ko: "바르셀로나" },
          flight: [600, 1450], lodging: { value: 75, mid: 160, lux: 400 }, food: 38, transport: 10,
          spots: [
            { id: "bcn-sagrada", name: { en: "Sagrada Família", ko: "사그라다 파밀리아" }, desc: { en: "Gaudí's unfinished basilica with stained-glass light shows.", ko: "가우디가 설계한 미완성 대성당과 스테인드글라스 빛." }, fee: 30 },
            { id: "bcn-parkguell", name: { en: "Park Güell", ko: "구엘 공원" }, desc: { en: "Gaudí mosaic park with city panoramas.", ko: "모자이크 정원과 도시 전경을 보는 가우디 공원." }, fee: 12 },
            { id: "bcn-batllo", name: { en: "Casa Batlló", ko: "카사 바트요" }, desc: { en: "Gaudí's dragon-house apartment with an immersive tour.", ko: "가우디의 드래곤 하우스 몰입형 투어." }, fee: 30 },
            { id: "bcn-rambla", name: { en: "La Rambla", ko: "람블라스 거리" }, desc: { en: "Leafy pedestrian boulevard through the old town.", ko: "구시가를 가로지르는 나무 그늘 보행자 거리." }, fee: 0 },
            { id: "bcn-gothic", name: { en: "Gothic Quarter", ko: "고딕 지구" }, desc: { en: "Medieval alleys around the cathedral.", ko: "성당 주변 중세 골목." }, fee: 0 },
            { id: "bcn-barceloneta", name: { en: "Barceloneta Beach", ko: "바르셀로네타 해변" }, desc: { en: "City beach with a long seafront promenade.", ko: "해안 산책로가 이어진 도심 해변." }, fee: 0 },
            { id: "bcn-campnou", name: { en: "Spotify Camp Nou Tour", ko: "캄프 누 투어" }, desc: { en: "Stadium tour of FC Barcelona (reopened 2026).", ko: "FC 바르셀로나 홈구장 투어(2026 재개장)." }, fee: 30 },
            { id: "bcn-magic", name: { en: "Magic Fountain of Montjuïc", ko: "몽주익 마법의 분수" }, desc: { en: "Evening fountain show with music and lights (free).", ko: "음악과 조명이 어우러진 저녁 분수 쇼(무료)." }, fee: 0 }
          ]
        }
      ]
    },
    {
      id: "czechia", name: { en: "Czechia", ko: "체코" }, flag: "🇨🇿", currency: "CZK",
      cities: [
        {
          id: "prague", name: { en: "Prague", ko: "프라하" },
          flight: [600, 1400], lodging: { value: 55, mid: 120, lux: 300 }, food: 28, transport: 7,
          spots: [
            { id: "prg-castle", name: { en: "Prague Castle", ko: "프라하 성" }, desc: { en: "Giant castle complex with St. Vitus Cathedral.", ko: "성 비투스 대성당이 있는 거대한 성곽." }, fee: 12 },
            { id: "prg-bridge", name: { en: "Charles Bridge", ko: "카를교" }, desc: { en: "14th-century stone bridge lined with statues.", ko: "조각상이 늘어선 14세기 돌다리." }, fee: 0 },
            { id: "prg-square", name: { en: "Old Town Square & Astronomical Clock", ko: "구시가지 광장 & 천문시계" }, desc: { en: "Medieval square and the hourly clock procession.", ko: "중세 광장과 매시 정각 천문시계 퍼레이드." }, fee: 0 },
            { id: "prg-jewish", name: { en: "Jewish Quarter", ko: "유대인 지구" }, desc: { en: "Historic synagogues and the old cemetery.", ko: "오래된 회당과 공동묘지." }, fee: 15 },
            { id: "prg-petrin", name: { en: "Petřín Hill & Lookout Tower", ko: "페트르진 언덕 & 전망탑" }, desc: { en: "Funicular hill with a mirror maze and tower.", ko: "케이블카 언덕의 거울 미로와 전망탑." }, fee: 9 },
            { id: "prg-vltava", name: { en: "Vltava River Cruise", ko: "블타바강 유람선" }, desc: { en: "One-hour river cruise under the Charles Bridge.", ko: "카를교 아래를 지나는 1시간 유람선." }, fee: 15 },
            { id: "prg-vysehrad", name: { en: "Vyšehrad", ko: "비셰흐라트" }, desc: { en: "Fortress with a basilica and river views.", ko: "성당과 강 전망이 있는 요새." }, fee: 0 },
            { id: "prg-dancing", name: { en: "Dancing House", ko: "춤추는 집" }, desc: { en: "Curved 1996 Deconstructivist landmark.", ko: "1996년 지어진 곡선형 해체주의 건물." }, fee: 0 }
          ]
        }
      ]
    },
    {
      id: "usa", name: { en: "United States", ko: "미국" }, flag: "🇺🇸", currency: "USD",
      cities: [
        {
          id: "newyork", name: { en: "New York", ko: "뉴욕" },
          flight: [700, 1600], lodging: { value: 150, mid: 280, lux: 650 }, food: 60, transport: 15,
          spots: [
            { id: "nyc-liberty", name: { en: "Statue of Liberty & Ellis Island", ko: "자유의 여신상 & 엘리스 섬" }, desc: { en: "Ferry ticket to the statue and the immigration museum.", ko: "여신상과 이민 박물관 페리 티켓." }, fee: 25 },
            { id: "nyc-centralpark", name: { en: "Central Park", ko: "센트럴 파크" }, desc: { en: "843-acre park with lakes, bridges and rowboats.", ko: "호수와 다리, 보트가 있는 대형 공원." }, fee: 0 },
            { id: "nyc-met", name: { en: "The Met", ko: "메트로폴리탄 미술관" }, desc: { en: "One of the world's great encyclopaedic art museums.", ko: "세계 최대 종합 미술관 중 하나." }, fee: 30 },
            { id: "nyc-empire", name: { en: "Empire State Building", ko: "엠파이어 스테이트 빌딩" }, desc: { en: "102-storey Art Deco tower with an 86th-floor deck.", ko: "86층 전망대가 있는 102층 아르데코 타워." }, fee: 44 },
            { id: "nyc-rock", name: { en: "Top of the Rock", ko: "탑 오브 더 록" }, desc: { en: "Rockefeller Center deck with the Empire State in view.", ko: "엠파이어 스테이트 빌딩이 보이는 록펠러 전망대." }, fee: 40 },
            { id: "nyc-timessquare", name: { en: "Times Square", ko: "타임스퀘어" }, desc: { en: "Neon billboard crossroads — always free to see.", ko: "네온 광고판이 가득한 교차로. 언제나 무료." }, fee: 0 },
            { id: "nyc-brooklynbridge", name: { en: "Brooklyn Bridge", ko: "브루클린 브리지" }, desc: { en: "Walk the 1883 suspension bridge at sunset.", ko: "일몰에 걸어볼 만한 1883년 현수교." }, fee: 0 },
            { id: "nyc-911", name: { en: "9/11 Memorial & Museum", ko: "9·11 추모 박물관" }, desc: { en: "Memorial pools and a museum beneath the plaza.", ko: "추모 연못과 지하 박물관." }, fee: 33 }
          ]
        },
        {
          id: "losangeles", name: { en: "Los Angeles", ko: "로스앤젤레스" },
          flight: [650, 1500], lodging: { value: 120, mid: 230, lux: 550 }, food: 50, transport: 25,
          spots: [
            { id: "lax-hollywood", name: { en: "Hollywood Walk of Fame", ko: "할리우드 명예의 거리" }, desc: { en: "Stars on the pavement by TCL Chinese Theatre.", ko: "TCL 차이니즈 극장 앞 명예의 별." }, fee: 0 },
            { id: "lax-griffith", name: { en: "Griffith Observatory", ko: "그리피스 천문대" }, desc: { en: "Free observatory with planetarium shows and skyline views.", ko: "천체투영관과 전망을 갖춘 무료 천문대." }, fee: 0 },
            { id: "lax-universal", name: { en: "Universal Studios Hollywood", ko: "유니버설 스튜디오 할리우드" }, desc: { en: "Studio tram tour and movie-ride theme park.", ko: "스튜디오 트램 투어와 영화 테마파크." }, fee: 110 },
            { id: "lax-santamonica", name: { en: "Santa Monica Pier", ko: "산타모니카 부두" }, desc: { en: "Ferris wheel over the Pacific and Route 66's end sign.", ko: "태평양 위 관람차와 66번 국도 종착 표지판." }, fee: 0 },
            { id: "lax-getty", name: { en: "The Getty Center", ko: "게티 센터" }, desc: { en: "Free art museum on a hill with city views (parking extra).", ko: "전망 좋은 언덕 위 무료 미술관(주차비 별도)." }, fee: 0 },
            { id: "lax-venice", name: { en: "Venice Beach", ko: "베니스 비치" }, desc: { en: "Boardwalk of murals, skate bowl and Muscle Beach.", ko: "벽화·스케이트 볼·머슬 비치의 해안 산책로." }, fee: 0 },
            { id: "lax-disneyland", name: { en: "Disneyland Park", ko: "디즈니랜드" }, desc: { en: "The original 1955 theme park in Anaheim.", ko: "1955년에 문을 연 최초의 디즈니랜드." }, fee: 104 },
            { id: "lax-grandcentral", name: { en: "Grand Central Market & Downtown", ko: "그랜드 센트럴 마켓" }, desc: { en: "Historic food hall in downtown LA.", ko: "다운타운 LA의 오래된 푸드 홀." }, fee: 0 }
          ]
        },
        {
          id: "honolulu", name: { en: "Honolulu (Hawaii)", ko: "호놀룰루(하와이)" },
          flight: [750, 1700], lodging: { value: 160, mid: 300, lux: 700 }, food: 55, transport: 20,
          spots: [
            { id: "hnl-waikiki", name: { en: "Waikiki Beach", ko: "와이키키 해변" }, desc: { en: "Waikiki's famous surf beach in front of the skyline.", ko: "고층빌딩 앞으로 펼쳐진 서핑 해변." }, fee: 0 },
            { id: "hnl-diamondhead", name: { en: "Diamond Head", ko: "다이아몬드 헤드" }, desc: { en: "Volcanic crater trail with a coastal overlook.", ko: "해안 전망이 나오는 화산 분화구 등산로." }, fee: 5 },
            { id: "hnl-pearlharbor", name: { en: "Pearl Harbor", ko: "진주만" }, desc: { en: "Historic site with the USS Arizona Memorial.", ko: "USS 애리조나 추모관이 있는 역사 유적." }, fee: 35 },
            { id: "hnl-hanauma", name: { en: "Hanauma Bay", ko: "하나우마 만" }, desc: { en: "Protected snorkelling bay inside a volcanic crater.", ko: "화산 분화구 안 보호된 스노클링 만." }, fee: 25 },
            { id: "hnl-polynesian", name: { en: "Polynesian Cultural Center", ko: "폴리네시안 컬처 센터" }, desc: { en: "Island-village shows and a luau on the north shore.", ko: "북부 해안의 섬마을 공연과 루아우." }, fee: 70 },
            { id: "hnl-manoa", name: { en: "Manoa Falls Trail", ko: "마노아 폭포 산책로" }, desc: { en: "Rainforest walk to a 45 m waterfall.", ko: "45m 폭포로 이어지는 열대우림 산책로." }, fee: 0 },
            { id: "hnl-northshore", name: { en: "North Shore", ko: "노스 쇼어" }, desc: { en: "Big-wave beaches and shrimp trucks — drive the coast.", ko: "큰 파도 해변과 새우 트럭. 해안 드라이브." }, fee: 0 },
            { id: "hnl-kualoa", name: { en: "Kualoa Ranch", ko: "쿠알로아 목장" }, desc: { en: "Film-location valley with ATV and zipline tours.", ko: "영화 촬영지 계곡. ATV·짚라인 투어." }, fee: 60 }
          ]
        }
      ]
    },
    {
      id: "australia", name: { en: "Australia", ko: "호주" }, flag: "🇦🇺", currency: "AUD",
      cities: [
        {
          id: "sydney", name: { en: "Sydney", ko: "시드니" },
          flight: [700, 1650], lodging: { value: 110, mid: 220, lux: 520 }, food: 50, transport: 15,
          spots: [
            { id: "syd-opera", name: { en: "Sydney Opera House", ko: "시드니 오페라 하우스" }, desc: { en: "World Heritage performing arts centre — free to walk around, tours extra.", ko: "세계유산 공연장. 주변 산책 무료, 투어 별도." }, fee: 30 },
            { id: "syd-bridge", name: { en: "Sydney Harbour Bridge Pylon Lookout", ko: "시드니 하버 브리지 파일런 전망대" }, desc: { en: "Bridge-arch museum and lookout (the full climb costs much more).", ko: "다리 아치 박물관과 전망대(브리지 클라임은 별도 고가)." }, fee: 13 },
            { id: "syd-bondi", name: { en: "Bondi Beach", ko: "본다이 해변" }, desc: { en: "Australia's most famous surf beach and coastal walk.", ko: "호주 최고의 서핑 해변과 해안 산책로." }, fee: 0 },
            { id: "syd-taronga", name: { en: "Taronga Zoo", ko: "타로가 동물원" }, desc: { en: "Harbour-view zoo with a ferry from Circular Quay.", ko: "서컬러 키에서 페리로 가는 항구 전망 동물원." }, fee: 28 },
            { id: "syd-botanic", name: { en: "Royal Botanic Garden", ko: "왕립 식물원" }, desc: { en: "Harbour-side gardens beside the Opera House.", ko: "오페라 하우스 옆 항구 정원." }, fee: 0 },
            { id: "syd-rocks", name: { en: "The Rocks", ko: "더 록스" }, desc: { en: "Historic sandstone quarter with weekend markets.", ko: "주말 시장이 열리는 오래된 사암 지구." }, fee: 0 },
            { id: "syd-manly", name: { en: "Manly Ferry", ko: "맨리 페리" }, desc: { en: "30-minute harbour ferry ride to Manly Beach.", ko: "맨리 해변까지 30분 항구 페리." }, fee: 5 },
            { id: "syd-bluemountains", name: { en: "Blue Mountains Day Trip", ko: "블루마운틴 당일치기" }, desc: { en: "Three Sisters rock formation and bush trails, 90 minutes by train.", ko: "기차로 90분, 쓰리 시스터즈 바위와 숲길." }, fee: 60 }
          ]
        }
      ]
    },
    {
      id: "korea", name: { en: "South Korea", ko: "대한민국" }, flag: "🇰🇷", currency: "KRW",
      cities: [
        {
          id: "seoul", name: { en: "Seoul", ko: "서울" },
          flight: [450, 1100], lodging: { value: 60, mid: 120, lux: 300 }, food: 35, transport: 7,
          spots: [
            { id: "sel-gyeongbok", name: { en: "Gyeongbokgung Palace", ko: "경복궁" }, desc: { en: "Joseon dynasty palace with a guard-changing ceremony.", ko: "수문장 교대식이 있는 조선 왕궁." }, fee: 2 },
            { id: "sel-bukchon", name: { en: "Bukchon Hanok Village", ko: "북촌한옥마을" }, desc: { en: "Hillside lanes of traditional hanok houses.", ko: "한옥이 모여 있는 언덕 골목." }, fee: 0 },
            { id: "sel-myeongdong", name: { en: "Myeongdong", ko: "명동" }, desc: { en: "Shopping streets and street-food stalls in the city centre.", ko: "도심의 쇼핑 거리와 길거리 음식." }, fee: 0 },
            { id: "sel-nseoul", name: { en: "N Seoul Tower", ko: "N서울타워" }, desc: { en: "Namsan tower with a 360° observatory over the city.", ko: "도시가 360도로 보이는 남산 전망대." }, fee: 16 },
            { id: "sel-hangang", name: { en: "Hangang Park", ko: "한강공원" }, desc: { en: "Riverside parks for picnics and ramyeon by the water.", ko: "피크닉과 라면 먹방으로 유명한 강변 공원." }, fee: 0 },
            { id: "sel-insadong", name: { en: "Insadong", ko: "인사동" }, desc: { en: "Tea houses, galleries and craft shops on one street.", ko: "찻집·화랑·공예품 가게가 있는 거리." }, fee: 0 },
            { id: "sel-hongdae", name: { en: "Hongdae", ko: "홍대" }, desc: { en: "Youth culture, buskers and nightlife near the art university.", ko: "젊은 문화와 버스킹, 밤거리." }, fee: 0 },
            { id: "sel-dmz", name: { en: "DMZ Tour", ko: "DMZ 투어" }, desc: { en: "Half-day guided tour to the Demilitarized Zone.", ko: "비무장지대 반일 가이드 투어." }, fee: 50 }
          ]
        },
        {
          id: "busan", name: { en: "Busan", ko: "부산" },
          flight: [420, 1050], lodging: { value: 45, mid: 90, lux: 230 }, food: 28, transport: 6,
          spots: [
            { id: "pus-haeundae", name: { en: "Haeundae Beach", ko: "해운대 해변" }, desc: { en: "Busan's best-known city beach and boardwalk.", ko: "부산을 대표하는 도심 해변과 산책로." }, fee: 0 },
            { id: "pus-gamcheon", name: { en: "Gamcheon Culture Village", ko: "감천문화마을" }, desc: { en: "Pastel hillside village of murals and small galleries.", ko: "벽화와 작은 갤러리가 가득한 알록달록 언덕 마을." }, fee: 0 },
            { id: "pus-jagalchi", name: { en: "Jagalchi Market", ko: "자갈치시장" }, desc: { en: "Korea's largest seafood market — pick fish and eat upstairs.", ko: "국내 최대 수산시장. 생선을 골라 위층에서 먹습니다." }, fee: 0 },
            { id: "pus-yonggungsa", name: { en: "Haedong Yonggungsa Temple", ko: "해동용궁사" }, desc: { en: "Seaside temple built on coastal rocks.", ko: "바닷가 바위 위에 세워진 사원." }, fee: 0 },
            { id: "pus-gwangalli", name: { en: "Gwangalli Beach", ko: "광안리 해변" }, desc: { en: "Beach facing the Gwangan Bridge light show.", ko: "광안대교 야경을 마주하는 해변." }, fee: 0 },
            { id: "pus-cinema", name: { en: "Busan Cinema Center", ko: "영화의전당" }, desc: { en: "Home of the Busan International Film Festival.", ko: "부산국제영화제가 열리는 곳." }, fee: 0 },
            { id: "pus-taejongdae", name: { en: "Taejongdae", ko: "태종대" }, desc: { en: "Cliffside park with a lighthouse and sea views.", ko: "등대와 바다 전망이 있는 절벽 공원." }, fee: 2 },
            { id: "pus-songdo", name: { en: "Songdo Marine Cable Car", ko: "송도 해상케이블카" }, desc: { en: "Cable car across the bay with glass-floor cabins.", ko: "유리 바닥 캐빈이 있는 해상 케이블카." }, fee: 13 }
          ]
        },
        {
          id: "jeju", name: { en: "Jeju", ko: "제주" },
          flight: [400, 1000], lodging: { value: 45, mid: 95, lux: 240 }, food: 30, transport: 20,
          spots: [
            { id: "cju-hallasan", name: { en: "Hallasan National Park", ko: "한라산 국립공원" }, desc: { en: "Korea's highest peak with crater-lake trails.", ko: "백록담 코스가 있는 한국 최고봉." }, fee: 0 },
            { id: "cju-seongsan", name: { en: "Seongsan Ilchulbong", ko: "성산일출봉" }, desc: { en: "Tuff cone crater famous for sunrise over the sea.", ko: "바다 위 일출로 유명한 분화구." }, fee: 4 },
            { id: "cju-manjanggul", name: { en: "Manjanggul Cave", ko: "만장굴" }, desc: { en: "Lava tube cave with a 7.6 m lava column.", ko: "7.6m 용암 기둥이 있는 용암동굴." }, fee: 3 },
            { id: "cju-cheonjiyeon", name: { en: "Cheonjiyeon Waterfall", ko: "천지연폭포" }, desc: { en: "23 m waterfall in a wooded gorge.", ko: "숲 계곡의 23m 폭포." }, fee: 2 },
            { id: "cju-udo", name: { en: "Udo Island", ko: "우도" }, desc: { en: "Small island of peanut ice cream and coral beaches, by ferry.", ko: "땅콩 아이스크림과 산호 해변의 작은 섬." }, fee: 7 },
            { id: "cju-hamdeok", name: { en: "Hamdeok Beach", ko: "함덕 해변" }, desc: { en: "Turquoise shallow beach popular with families.", ko: "에메랄드빛 얕은 물의 가족 해변." }, fee: 0 },
            { id: "cju-teddy", name: { en: "Teddy Bear Museum", ko: "테디베어 뮤지엄" }, desc: { en: "Toy-bear museum in the Jungmun resort area.", ko: "중문 관광단지의 곰 인형 박물관." }, fee: 8 },
            { id: "cju-jusangjeolli", name: { en: "Jusangjeolli Cliff", ko: "주상절리대" }, desc: { en: "Hexagonal basalt columns by the sea.", ko: "바닷가 육각형 현무암 주상절리." }, fee: 2 }
          ]
        }
      ]
    }
  ]
};
