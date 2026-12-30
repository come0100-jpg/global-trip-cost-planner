/* Global Trip Cost & Spot Planner — app.js
 * Static, dependency-free. All maths run in the browser.
 * EN/KR (default EN, ?lang=ko / ?lang=en takes priority), dark mode, PWA.
 */
(function () {
  'use strict';

  var DATA = window.TRIP_DATA;
  if (!DATA) return;

  var KRW_RATE = DATA.usdToKrw;
  var STORAGE_LANG = 'gtcp-lang';
  var STORAGE_THEME = 'gtcp-theme';
  var PAGE_URL = 'https://come0100-jpg.github.io/global-trip-cost-planner/';

  /* ------------------------------------------------------------------ i18n */

  var I18N = {
    en: {
      docTitle: 'Global Trip Cost & Spot Planner — Estimate Flights, Hotels, Food & Sights for 24 Cities',
      docDesc: 'Free trip cost estimator for 24 popular cities in 13 countries: pick a city, choose nights and hotel style, tick the sights you want and see flights, lodging, meals, transport and tickets in USD, KRW and the local currency. Every price is editable.',
      skipLink: 'Skip to the planner',
      brand: 'Global Trip Cost & Spot Planner',
      brandTag: 'by Everyday Smart Living',
      langBtn: '한국어',
      themeToggle: 'Dark',
      themeAria: 'Switch to dark theme',
      themeAriaBack: 'Switch to light theme',
      heroEyebrow: 'Free · No sign-up · 100% in your browser',
      heroTitle: 'Know the cost of your trip, <em>before you book.</em>',
      heroLede: 'Pick a country and city, choose your nights and hotel style, tick the sights you want — and watch flights, lodging, meals, transport and tickets add up in USD, KRW and the local currency. Every price is a starting estimate you can edit.',
      chip1: '24 cities · 13 countries',
      chip2: '8 sights per city',
      chip3: 'Editable prices',
      chip4: 'Copy & print summary',
      chip5: 'Works offline (PWA)',
      estimateNote: 'Planning estimates — not live prices. Every unit price can be edited.',
      step1: '1 · Destination',
      step1Sub: 'Pick a country, then a city. Reference prices fill in automatically.',
      countryLabel: 'Country',
      cityLabel: 'City',
      factCurrency: 'Currency',
      factRate: 'Reference rate',
      factFlight: 'Round-trip flight (ref.)',
      factSpots: 'Sights listed',
      factSpotsVal: '{n} sights',
      factFlightVal: '{lo} – {hi} / person',
      factRateVal: 'USD 1 = {local} · KRW 1,450',
      ratesNote: 'Fixed reference exchange rates (Dec 2026) — for display only, not live rates.',
      step2: '2 · Trip length & style',
      adultsLabel: 'Adults',
      nightsLabel: 'Nights',
      roomsLabel: 'Rooms',
      tierLabel: 'Hotel style',
      tierValue: 'Value',
      tierMid: '3-star',
      tierLux: '4–5 star',
      adultsUnit: 'travelers',
      nightsUnit: 'nights',
      roomsUnit: 'rooms',
      tripSummaryFmt: '{nights} nights · {days} days · {adults} travelers · {rooms} room(s) · {tier} hotel',
      step3: '3 · Travel costs (edit any price)',
      step3Sub: "Prices start from this city's reference values. Change any number to match the quote you found.",
      priceCurrencyLabel: 'Show prices in',
      flightLabel: 'Round-trip flights (per person)',
      lodgingLabel: 'Hotel (per room / night)',
      foodLabel: 'Meals (per person / day)',
      transportLabel: 'Local transport (per person / day)',
      contingencyLabel: 'Contingency buffer',
      resetBtn: 'Reset to reference prices',
      hintFlight: 'Reference round trip: {lo} – {hi} per person. Set your own fare here.',
      hintLodging: 'Reference for {tier}: {amt} per room per night. Value {v} · 3-star {m} · 4–5 star {l}.',
      hintFood: 'Reference: about {amt} per person per day for three casual meals.',
      hintTransport: 'Reference: about {amt} per person per day for metro, bus or a ride share.',
      step4: '4 · Sights & experiences to include',
      step4Sub: 'Tick what you want to do — each fee is added once per traveler. Free places still go on your plan.',
      customTitle: 'Add your own item',
      customNamePlaceholder: 'Activity name (e.g. sumo show)',
      customFeePlaceholder: 'Ticket cost',
      addCustomBtn: 'Add',
      yourItem: 'Your item',
      freeLabel: 'Free',
      feeFmt: '+{amt}',
      removeLabel: 'Remove',
      calcBtn: 'Calculate trip cost',
      calcNote: 'Results update live as you change anything. The button logs the estimate and jumps to the totals.',
      resultEyebrow: 'Your estimate',
      curColCurrency: 'Currency',
      curColTotal: 'Total',
      curColPer: 'Per person',
      totalLabel: 'Total trip cost',
      perPersonLabel: 'Per person',
      breakdownTitle: 'What makes up the total',
      rowFlights: 'Flights',
      rowLodging: 'Lodging',
      rowFood: 'Meals',
      rowTransport: 'Local transport',
      rowSights: 'Sights & tickets',
      rowContingency: 'Contingency',
      rowTotal: 'Total',
      detailFlights: '{adults} travelers × {unit} round trip',
      detailLodging: '{nights} nights × {rooms} room(s) × {unit}',
      detailFood: '{days} days × {adults} travelers × {unit}',
      detailTransport: '{days} days × {adults} travelers × {unit}',
      detailSightsNone: 'No sights selected yet',
      detailSights: '{n} selected sight(s) · {unit} per person',
      detailContingency: '{pct}% of {base}',
      detailTotal: '{nights} nights · {days} days · {adults} travelers',
      inCurrenciesTitle: 'Same total in three currencies',
      copyBtn: 'Copy summary',
      printBtn: 'Print summary',
      copiedMsg: 'Summary copied to clipboard.',
      copyFailMsg: 'Copy did not work — select and copy the summary text instead.',
      resultFootnote: 'Planning estimate only — not a live quote. Edit any price above to match your own research.',
      notIncluded: 'Not included: travel insurance, visas, shopping and drinks.',
      bookKicker: 'Compare real prices',
      bookText: 'This estimate uses reference prices. Compare current tour, attraction ticket and hotel rates for your destination on Klook before you book.',
      bookCta: 'Compare tour, ticket & hotel prices on Klook',
      bookDisclosure: 'Affiliate disclosure: we may earn a commission from Klook bookings made through this link, at no extra cost to you.',
      howTitle: 'How to read these numbers',
      howNo: 'HOW IT WORKS',
      how1Title: 'Reference, not live prices',
      how1Body: 'Flights, hotels, meals, transport and tickets are approximate planning figures gathered in December 2026. They are not quotes from any booking site.',
      how2Title: 'Every price is editable',
      how2Body: 'Change any unit price, the contingency rate, or the number of travelers, nights and rooms — the total recalculates instantly in your browser.',
      how3Title: 'Currencies',
      how3Body: 'Totals are shown in USD, KRW and the destination’s local currency using fixed reference rates (USD 1 = ₩1,450). Check today’s rate before you book.',
      how4Title: 'Meals and transport',
      how4Body: 'Meals and local transport are counted for each night plus one travel day (days = nights + 1). Sights are charged once per selected traveler.',
      faqTitle: 'Quick answers',
      faq1Q: 'Are these trip costs live prices?',
      faq1A: 'No. They are reference estimates gathered in December 2026 from typical fares, hotel rates, meal prices and attraction tickets. Treat them as a starting point and replace any number with the price you actually find.',
      faq2Q: 'Can I plan a trip to a city that is not listed?',
      faq2A: 'This version covers 24 popular cities in 13 countries. For anywhere else, pick the closest listed city and overwrite the flight, hotel, food and transport prices — and add your own sights with their ticket cost.',
      faq3Q: 'How is the contingency calculated?',
      faq3A: 'Contingency is a percentage of everything above it (flights, hotel, meals, transport and sights) and is added last. 10% is a common buffer for SIM cards, taxis, snacks and surprises.',
      faq4Q: 'Is anything I type sent to a server?',
      faq4A: 'No. All calculations run in your browser; nothing you enter leaves your device. Only anonymous page-view counts are collected through Google Analytics (G-DNGVSZ3SN9).',
      faq5Q: 'Can I install this as an app and use it offline?',
      faq5A: 'Yes. Use your browser’s “Add to Home Screen” or “Install app” option. The pages and city data are cached on your device, so the planner keeps working without a connection.',
      gearTitle: 'Travel essentials that earn their place',
      gearNo: 'GEAR',
      gearSub: 'Low-cost, pocket-sized gear that makes a trip smoother — a universal adapter, compression packing cubes, a memory-foam neck pillow, a leather passport wallet and a digital luggage scale, shipped from AliExpress.',
      gear1Cat: 'Universal adapter',
      gear1Name: 'Universal Travel Adapter (4 outlets, USB-C PD 65W)',
      gear1Desc: 'One adapter for EU, UK, US and AU sockets, with 2 USB-A and 2 USB-C PD ports to charge a phone and a laptop from a single outlet.',
      gear2Cat: 'Packing cubes',
      gear2Name: 'Compressible Packing Cubes Set (4–6 pcs)',
      gear2Desc: 'Zip-down compression cubes that squash a week of clothes into carry-on size — pair them with your nights counter above.',
      gear3Cat: 'Neck pillow',
      gear3Name: 'Memory Foam U-Shaped Travel Neck Pillow',
      gear3Desc: 'Slow-rebound memory foam that supports your neck on long flights and night buses, with a washable cover.',
      gear4Cat: 'Passport wallet',
      gear4Name: 'Leather Passport Wallet (RFID, card & ticket slots)',
      gear4Desc: 'Keep passport, boarding passes, cards and coins in one zipped, RFID-blocking wallet.',
      gear5Cat: 'Luggage scale',
      gear5Name: 'Digital Luggage Scale (50 kg / 110 lb)',
      gear5Desc: 'Weigh your suitcase before the airport and avoid excess-baggage fees at check-in.',
      gearCta: 'View on AliExpress ↗',
      disclosure: 'Disclosure: As an AliExpress Affiliate and a Travelpayouts partner (Klook), we earn from qualifying purchases at no extra cost to you.',
      footerText1: 'Trip cost & sight planner from the',
      footerShop: 'Digital downloads & templates',
      footerShopNote: 'Printable planners, 4K wallpapers and video loops made by the same studio.',
      browseStore: 'Browse the whole store',
      footerAlso: 'Also from Everyday Smart Living',
      footerNote: 'Calculations run entirely in your browser — nothing you enter is uploaded. Shop links open Gumroad, gear links open AliExpress and booking links open Klook; nothing you type is shared with them. Only anonymous page-view and interaction counts are collected through Google Analytics (G-DNGVSZ3SN9).',
      footerTagline: 'Plan once, travel smarter.',
      printTitle: 'Trip cost estimate',
      printGenerated: 'Generated',
      printDisclaimer: 'Planning estimate based on December 2026 reference prices — not a live quote.',
      printPlanner: 'Global Trip Cost & Spot Planner',
      printBreakdown: 'Breakdown',
      printSights: 'Sights included',
      printCurrencies: 'Currencies',
      none: 'None'
    },
    ko: {
      docTitle: 'Global Trip Cost & Spot Planner — 도시별 항공·숙박·식비·명소 여행경비 계산기',
      docDesc: '13개국 24개 인기 도시의 여행경비를 계산하세요. 도시·숙박 일수·호텔 등급을 고르고 가고 싶은 명소를 체크하면 항공·숙박·식비·교통·입장료가 원화·달러·현지 통화로 나옵니다. 모든 단가는 직접 수정할 수 있습니다.',
      skipLink: '계산기로 건너뛰기',
      brand: 'Global Trip Cost & Spot Planner',
      brandTag: 'Everyday Smart Living 제공',
      langBtn: 'English',
      themeToggle: '다크',
      themeAria: '다크 테마로 전환',
      themeAriaBack: '라이트 테마로 전환',
      heroEyebrow: '무료 · 가입 없음 · 브라우저에서 바로 계산',
      heroTitle: '예약하기 전에, <em>여행 경비부터 확인하세요.</em>',
      heroLede: '국가와 도시를 고르고, 숙박 일수와 호텔 등급을 정하고, 가고 싶은 명소를 체크하세요. 항공·숙박·식비·교통·입장료 합계가 원화·달러·현지 통화로 바로 나옵니다. 모든 단가는 내가 고친 값으로 바꿀 수 있습니다.',
      chip1: '24개 도시 · 13개국',
      chip2: '도시별 명소 8곳',
      chip3: '단가 직접 수정',
      chip4: '요약 복사·인쇄',
      chip5: '오프라인 사용(PWA)',
      estimateNote: '참고용 추정치이며 실시간 가격이 아닙니다. 모든 단가는 직접 수정할 수 있습니다.',
      step1: '1 · 목적지',
      step1Sub: '국가를 고른 뒤 도시를 선택하세요. 참고 단가가 자동으로 채워집니다.',
      countryLabel: '국가',
      cityLabel: '도시',
      factCurrency: '현지 통화',
      factRate: '참고 환율',
      factFlight: '왕복 항공권 (참고)',
      factSpots: '수록 명소',
      factSpotsVal: '명소 {n}곳',
      factFlightVal: '1인 {lo} – {hi}',
      factRateVal: 'USD 1 = {local} · KRW 1,450',
      ratesNote: '고정 참고 환율(2026년 12월 기준)입니다. 실시간 환율이 아닌 표시용입니다.',
      step2: '2 · 일정과 스타일',
      adultsLabel: '성인 수',
      nightsLabel: '숙박 일수',
      roomsLabel: '객실 수',
      tierLabel: '숙박 등급',
      tierValue: '가성비',
      tierMid: '3성',
      tierLux: '4~5성',
      adultsUnit: '명',
      nightsUnit: '박',
      roomsUnit: '실',
      tripSummaryFmt: '{nights}박 {days}일 · 성인 {adults}명 · 객실 {rooms}실 · {tier} 숙소',
      step3: '3 · 비용 단가 (직접 수정)',
      step3Sub: '이 도시의 참고 단가로 시작합니다. 실제로 찾은 가격이 있으면 숫자를 고쳐 보세요.',
      priceCurrencyLabel: '단가 표시 통화',
      flightLabel: '왕복 항공권 (1인)',
      lodgingLabel: '숙박 (1박 · 1실)',
      foodLabel: '식비 (1인 · 1일)',
      transportLabel: '현지 교통 (1인 · 1일)',
      contingencyLabel: '예비비',
      resetBtn: '참고 단가로 되돌리기',
      hintFlight: '왕복 항공권 참고 범위: 1인 {lo} – {hi}. 내 항공권 값으로 바꿔 보세요.',
      hintLodging: '{tier} 참고: 1박 1실 {amt}. 가성비 {v} · 3성 {m} · 4~5성 {l}.',
      hintFood: '참고: 하루 세 끼 기준 1인 약 {amt}.',
      hintTransport: '참고: 지하철·버스·택시 기준 하루 1인 약 {amt}.',
      step4: '4 · 포함할 명소와 체험',
      step4Sub: '가고 싶은 곳을 체크하세요. 입장료는 1인 기준으로 더해집니다. 무료 명소도 체크해 두면 목록에 남습니다.',
      customTitle: '직접 항목 추가',
      customNamePlaceholder: '체험 이름 (예: 스모 관람)',
      customFeePlaceholder: '입장·체험비',
      addCustomBtn: '추가',
      yourItem: '내 항목',
      freeLabel: '무료',
      feeFmt: '+{amt}',
      removeLabel: '삭제',
      calcBtn: '여행 경비 계산하기',
      calcNote: '입력값을 바꾸면 결과가 바로 갱신됩니다. 버튼을 누르면 계산 결과가 기록되고 합계로 이동합니다.',
      resultEyebrow: '예상 경비',
      curColCurrency: '통화',
      curColTotal: '총액',
      curColPer: '1인당',
      totalLabel: '총 여행 경비',
      perPersonLabel: '1인당 비용',
      breakdownTitle: '항목별 내역',
      rowFlights: '항공권',
      rowLodging: '숙박',
      rowFood: '식비',
      rowTransport: '현지 교통',
      rowSights: '명소·입장료',
      rowContingency: '예비비',
      rowTotal: '합계',
      detailFlights: '성인 {adults}명 × 왕복 {unit}',
      detailLodging: '{nights}박 × {rooms}실 × {unit}',
      detailFood: '{days}일 × {adults}명 × {unit}',
      detailTransport: '{days}일 × {adults}명 × {unit}',
      detailSightsNone: '아직 선택한 명소가 없습니다',
      detailSights: '선택한 명소 {n}곳 · 1인 {unit}',
      detailContingency: '합계 {base}의 {pct}%',
      detailTotal: '{nights}박 {days}일 · 성인 {adults}명',
      inCurrenciesTitle: '세 가지 통화로 보기',
      copyBtn: '요약 복사',
      printBtn: '요약 인쇄',
      copiedMsg: '요약을 클립보드에 복사했습니다.',
      copyFailMsg: '복사하지 못했습니다. 요약 문구를 직접 선택해 복사해 주세요.',
      resultFootnote: '참고용 추정치이며 실제 예약 가격이 아닙니다. 위 단가를 실제 가격으로 바꿔 사용하세요.',
      notIncluded: '제외 항목: 여행자 보험, 비자, 쇼핑, 음료.',
      bookKicker: '실제 가격 확인하기',
      bookText: '이 계산기는 참고 단가로 추정합니다. 예약 전에 클룩(Klook)에서 투어·입장권·호텔의 현재 가격을 비교해 보세요.',
      bookCta: '클룩에서 투어·입장권·호텔 가격 비교하기',
      bookDisclosure: '제휴 고지: 이 링크를 통해 클룩에서 예약하시면 추가 비용 없이 일정 수수료를 받을 수 있습니다.',
      howTitle: '숫자를 읽는 방법',
      howNo: '이용 안내',
      how1Title: '실시간 가격이 아닌 참고치',
      how1Body: '항공권·숙박·식비·교통·입장료는 2026년 12월 기준으로 모은 대략적인 참고 금액입니다. 어떤 예약 사이트의 실시간 견적도 아닙니다.',
      how2Title: '모든 단가를 직접 수정',
      how2Body: '단가·예비비율·인원·숙박 일수·객실 수를 바꾸면 총액이 브라우저 안에서 즉시 다시 계산됩니다.',
      how3Title: '통화 표시',
      how3Body: '총액은 USD·KRW·현지 통화로 표시되며, USD 1 = ₩1,450의 고정 참고 환율을 씁니다. 예약 전에는 오늘 환율로 단가를 확인하세요.',
      how4Title: '식비와 교통 계산',
      how4Body: '식비와 현지 교통은 숙박 일수에 이동일 하루를 더해 계산합니다(일수 = 숙박 + 1). 입장료는 선택한 명소마다 성인 1인당 한 번씩 더해집니다.',
      faqTitle: '자주 묻는 질문',
      faq1Q: '이 여행 경비는 실시간 가격인가요?',
      faq1A: '아니요. 2026년 12월 기준의 일반적인 항공권·호텔 요금·식비·입장료를 모은 참고 추정치입니다. 출발점으로만 쓰고, 실제로 찾은 가격으로 숫자를 바꿔 주세요.',
      faq2Q: '목록에 없는 도시도 계획할 수 있나요?',
      faq2A: '이 버전에는 13개국 24개 도시가 들어 있습니다. 다른 도시는 가장 비슷한 도시를 고른 뒤 항공·숙박·식비·교통 단가를 고쳐 쓰고, 직접 항목 추가로 명소를 넣으면 됩니다.',
      faq3Q: '예비비는 어떻게 계산되나요?',
      faq3A: '예비비는 그 위 모든 항목(항공·숙박·식비·교통·명소)의 합에 비율을 곱해 마지막에 더합니다. SIM 카드, 택시, 간식, 돌발 지출을 위해 10% 정도가 흔합니다.',
      faq4Q: '입력한 내용이 서버로 전송되나요?',
      faq4A: '아니요. 모든 계산은 브라우저 안에서만 이뤄지고 입력값은 기기를 떠나지 않습니다. Google Analytics(G-DNGVSZ3SN9)로 익명 페이지 조회·상호작용 횟수만 집계합니다.',
      faq5Q: '앱처럼 설치해서 오프라인에서도 쓸 수 있나요?',
      faq5A: '네. 브라우저의 “홈 화면에 추가” 또는 “앱 설치”를 쓰면 됩니다. 페이지와 도시 데이터가 기기에 캐시되어 인터넷이 없어도 계산기가 동작합니다.',
      gearTitle: '짐 싸는 데 진짜 도움이 되는 여행 필수품',
      gearNo: '여행 용품',
      gearSub: '여행을 편하게 만드는 저렴하고 가벼운 소품 — 멀티 어댑터, 압축 파우치, 메모리폼 목베개, 가죽 여권 지갑, 휴대용 수하물 저울을 알리익스프레스에서 배송합니다.',
      gear1Cat: '멀티 어댑터',
      gear1Name: '유니버설 여행용 멀티 어댑터 (4구, USB-C PD 65W)',
      gear1Desc: 'EU·영국·미국·호주 콘센트를 하나로 해결. USB-A 2개와 USB-C PD 2개로 휴대폰과 노트북을 한 콘센트에서 충전합니다.',
      gear2Cat: '압축 파우치',
      gear2Name: '압축 캐리어 파우치 세트 (4~6개입)',
      gear2Desc: '지퍼로 압축해 일주일 분 옷을 기내 가방에 넣는 파우치. 위의 숙박 일수만큼 짐이 줄어듭니다.',
      gear3Cat: '목베개',
      gear3Name: '메모리폼 U자형 여행용 목베개',
      gear3Desc: '장거리 비행과 밤버스에서 목을 받쳐 주는 저반발 메모리폼. 커버는 세탁할 수 있습니다.',
      gear4Cat: '여권 지갑',
      gear4Name: '가죽 여권 지갑 (RFID 차단, 카드·티켓 수납)',
      gear4Desc: '여권·탑승권·카드·동전을 지퍼 하나로 정리하는 RFID 차단 지갑.',
      gear5Cat: '수하물 저울',
      gear5Name: '디지털 휴대용 수하물 저울 (50kg / 110lb)',
      gear5Desc: '공항 가기 전에 캐리어 무게를 재어 초과 수하물 요금을 피하세요.',
      gearCta: '알리익스프레스에서 보기 ↗',
      disclosure: '제휴 고지: 이 페이지는 알리익스프레스 제휴 프로그램 및 Travelpayouts(Klook) 파트너의 일환으로, 링크를 통해 구매·예약하시면 추가 비용 없이 일정 수수료를 받을 수 있습니다.',
      footerText1: '여행 경비·명소 플래너 —',
      footerShop: '디지털 다운로드 & 템플릿',
      footerShopNote: '같은 스튜디오가 만든 출력용 플래너, 4K 배경화면, 영상 루프.',
      browseStore: '스토어 전체 보기',
      footerAlso: 'Everyday Smart Living의 다른 도구',
      footerNote: '모든 계산은 브라우저 안에서만 이뤄지며 입력한 내용은 업로드되지 않습니다. 상점 링크는 Gumroad, 장비 링크는 알리익스프레스, 예약 링크는 클룩으로 열리며 입력값은 전달되지 않습니다. Google Analytics(G-DNGVSZ3SN9)로 익명 조회·상호작용 수만 집계합니다.',
      footerTagline: '한 번 계획하고, 더 현명하게 떠나세요.',
      printTitle: '여행 경비 추정',
      printGenerated: '생성',
      printDisclaimer: '2026년 12월 참고 단가 기준의 추정치이며 실제 견적이 아닙니다.',
      printPlanner: 'Global Trip Cost & Spot Planner',
      printBreakdown: '항목별 내역',
      printSights: '포함한 명소',
      printCurrencies: '통화 환산',
      none: '없음'
    }
  };

  /* ------------------------------------------------------------- utilities */

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  var state = {
    lang: 'en',
    theme: null,
    countryId: 'japan',
    cityId: 'tokyo',
    adults: 2,
    nights: 5,
    rooms: 1,
    tier: 'mid',
    inputCurrency: 'USD',
    resultCurrency: 'USD',
    costs: { flight: 0, lodging: 0, food: 0, transport: 0 },
    contingency: 10,
    checked: {},
    customSpots: [],
    customSeq: 0
  };

  var FLAT = []; // [{country, city}]
  DATA.countries.forEach(function (country) {
    country.cities.forEach(function (city) { FLAT.push({ country: country, city: city }); });
  });

  function findEntry(cityId) {
    for (var i = 0; i < FLAT.length; i++) if (FLAT[i].city.id === cityId) return FLAT[i];
    return FLAT[0];
  }
  function currentEntry() { return findEntry(state.cityId); }
  function currentCity() { return currentEntry().city; }
  function currentCountry() { return currentEntry().country; }

  function t(key, vars) {
    var dict = I18N[state.lang] || I18N.en;
    var s = dict[key];
    if (s === undefined) s = I18N.en[key];
    if (s === undefined) s = key;
    if (vars) {
      Object.keys(vars).forEach(function (k) { s = s.split('{' + k + '}').join(String(vars[k])); });
    }
    return s;
  }

  function clampNum(v, min, max, fallback) {
    v = parseFloat(v);
    if (!isFinite(v)) return fallback;
    return Math.min(max, Math.max(min, v));
  }

  function rateOf(code) {
    if (code === 'USD') return 1;
    if (code === 'KRW') return KRW_RATE;
    var c = DATA.currencies[code];
    return c ? c.perUSD : 1;
  }

  function money(usd, code) {
    code = code || 'USD';
    var loc = state.lang === 'ko' ? 'ko-KR' : 'en-US';
    try {
      return new Intl.NumberFormat(loc, {
        style: 'currency', currency: code, maximumFractionDigits: 0, minimumFractionDigits: 0
      }).format(usd * rateOf(code));
    } catch (e) {
      return code + ' ' + Math.round(usd * rateOf(code)).toLocaleString(loc);
    }
  }

  function resCode() {
    if (state.resultCurrency === 'local') return currentCountry().currency;
    return state.resultCurrency;
  }

  function resultCodes() {
    var local = currentCountry().currency;
    var list = ['USD', 'KRW'];
    if (list.indexOf(local) === -1) list.push(local);
    return list;
  }

  function inputRate() { return state.inputCurrency === 'KRW' ? KRW_RATE : 1; }

  function tierLabel(tier) {
    if (tier === 'value') return t('tierValue');
    if (tier === 'lux') return t('tierLux');
    return t('tierMid');
  }

  function track(name, params) {
    try {
      if (typeof window.gtag === 'function') window.gtag('event', name, params || {});
    } catch (e) { /* ignore */ }
  }

  /* -------------------------------------------------------- static i18n */

  function applyStatic() {
    $all('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      var val = t(key);
      if (val !== undefined && val !== key) el.textContent = val;
    });
    $all('[data-i18n-html]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-html');
      el.innerHTML = t(key);
    });
    $all('[data-i18n-placeholder]').forEach(function (el) {
      el.setAttribute('placeholder', t(el.getAttribute('data-i18n-placeholder')));
    });
    $all('[data-i18n-aria]').forEach(function (el) {
      el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria')));
    });
    document.title = t('docTitle');
    document.documentElement.lang = state.lang === 'ko' ? 'ko' : 'en';
    var md = $('meta[name="description"]');
    if (md) md.setAttribute('content', t('docDesc'));
    var langBtn = $('#lang-label');
    if (langBtn) langBtn.textContent = t('langBtn');
    var themeLabel = $('#theme-label');
    if (themeLabel) themeLabel.textContent = t('themeToggle');
    var themeBtn = $('#theme-toggle');
    if (themeBtn) {
      var dark = isDark();
      themeBtn.setAttribute('aria-label', dark ? t('themeAriaBack') : t('themeAria'));
    }
  }

  /* --------------------------------------------------------------- theme */

  function isDark() {
    var attr = document.documentElement.getAttribute('data-theme');
    if (attr === 'dark') return true;
    if (attr === 'light') return false;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  function applyTheme(theme) {
    state.theme = theme;
    if (theme === 'dark' || theme === 'light') document.documentElement.setAttribute('data-theme', theme);
    else document.documentElement.removeAttribute('data-theme');
    var themeBtn = $('#theme-toggle');
    if (themeBtn) {
      var dark = isDark();
      themeBtn.setAttribute('aria-label', dark ? t('themeAriaBack') : t('themeAria'));
    }
  }

  /* --------------------------------------------------------------- selects */

  function renderCountryOptions() {
    var sel = $('#country');
    sel.innerHTML = '';
    DATA.countries.forEach(function (c) {
      var opt = document.createElement('option');
      opt.value = c.id;
      opt.textContent = c.flag + ' ' + c.name[state.lang];
      sel.appendChild(opt);
    });
    sel.value = state.countryId;
  }

  function renderCityOptions() {
    var sel = $('#city');
    var country = currentCountry();
    sel.innerHTML = '';
    country.cities.forEach(function (c) {
      var opt = document.createElement('option');
      opt.value = c.id;
      opt.textContent = c.name[state.lang];
      sel.appendChild(opt);
    });
    sel.value = state.cityId;
  }

  /* ---------------------------------------------------------------- inputs */

  function syncCostInputs() {
    var cur = state.inputCurrency;
    var r = inputRate();
    var round = cur === 'KRW' ? 100 : 1;
    function disp(usd) { return Math.round(usd * r / round) * round; }
    $('#in-flight').value = disp(state.costs.flight);
    $('#in-lodging').value = disp(state.costs.lodging);
    $('#in-food').value = disp(state.costs.food);
    $('#in-transport').value = disp(state.costs.transport);
    $('#in-contingency').value = Math.round(state.contingency);
    $all('[data-unit]').forEach(function (el) { el.textContent = cur; });
    $all('[data-incur]').forEach(function (btn) {
      var on = btn.getAttribute('data-incur') === cur;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    $('#adults').value = state.adults;
    $('#nights').value = state.nights;
    $('#rooms').value = state.rooms;
    $all('[data-tier]').forEach(function (btn) {
      var on = btn.getAttribute('data-tier') === state.tier;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    // step labels
    $('#unit-adults').textContent = t('adultsUnit');
    $('#unit-nights').textContent = t('nightsUnit');
    $('#unit-rooms').textContent = t('roomsUnit');
  }

  function syncFacts() {
    var entry = currentEntry();
    var city = entry.city;
    var country = entry.country;
    var curName = DATA.currencies[country.currency].name[state.lang];
    var rc = resCode();
    $('#fact-currency').textContent = country.currency + ' · ' + curName;
    $('#fact-rate').textContent = t('factRateVal', { local: money(1, country.currency) });
    $('#fact-flight').textContent = t('factFlightVal', { lo: money(city.flight[0], rc), hi: money(city.flight[1], rc) });
    $('#fact-spots').textContent = t('factSpotsVal', { n: city.spots.length });

    $('#hint-flight').textContent = t('hintFlight', { lo: money(city.flight[0], rc), hi: money(city.flight[1], rc) });
    $('#hint-lodging').textContent = t('hintLodging', {
      tier: tierLabel(state.tier),
      amt: money(city.lodging[state.tier], rc),
      v: money(city.lodging.value, rc), m: money(city.lodging.mid, rc), l: money(city.lodging.lux, rc)
    });
    $('#hint-food').textContent = t('hintFood', { amt: money(city.food, rc) });
    $('#hint-transport').textContent = t('hintTransport', { amt: money(city.transport, rc) });
  }

  function syncTripSummary() {
    $('#trip-summary').textContent = t('tripSummaryFmt', {
      nights: state.nights, days: state.nights + 1, adults: state.adults,
      rooms: state.rooms, tier: tierLabel(state.tier)
    });
  }

  /* ----------------------------------------------------------------- spots */

  function getSpotList() {
    var city = currentCity();
    var list = city.spots.map(function (s) {
      return { id: s.id, name: s.name[state.lang], desc: s.desc[state.lang], fee: s.fee, checked: !!state.checked[s.id], custom: false };
    });
    state.customSpots.forEach(function (s) {
      list.push({ id: s.id, name: s.name, desc: t('yourItem'), fee: s.fee, checked: !!s.checked, custom: true });
    });
    return list;
  }

  function renderSpots() {
    var ul = $('#spot-list');
    var rc = resCode();
    var spots = getSpotList();
    ul.innerHTML = '';
    spots.forEach(function (s) {
      var li = document.createElement('li');
      li.className = 'spot-item' + (s.checked ? ' is-checked' : '');
      var label = document.createElement('label');
      label.className = 'spot-label';
      var cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.className = 'spot-check';
      cb.setAttribute('data-spot-id', s.id);
      cb.checked = s.checked;
      var text = document.createElement('span');
      text.className = 'spot-text';
      var head = document.createElement('span');
      head.className = 'spot-head';
      var name = document.createElement('span');
      name.className = 'spot-name';
      name.textContent = s.name;
      var fee = document.createElement('span');
      fee.className = 'spot-fee' + (s.fee === 0 ? ' is-free' : '');
      fee.textContent = s.fee === 0 ? t('freeLabel') : t('feeFmt', { amt: money(s.fee, rc) });
      head.appendChild(name);
      head.appendChild(fee);
      var desc = document.createElement('span');
      desc.className = 'spot-desc';
      desc.textContent = s.desc;
      text.appendChild(head);
      text.appendChild(desc);
      label.appendChild(cb);
      label.appendChild(text);
      li.appendChild(label);
      if (s.custom) {
        var rm = document.createElement('button');
        rm.type = 'button';
        rm.className = 'custom-remove';
        rm.setAttribute('data-remove-id', s.id);
        rm.setAttribute('aria-label', t('removeLabel') + ': ' + s.name);
        rm.textContent = '×';
        li.appendChild(rm);
      }
      ul.appendChild(li);
    });
  }

  /* ------------------------------------------------------------ calculation */

  function calc() {
    var days = state.nights + 1;
    var c = state.costs;
    var flights = c.flight * state.adults;
    var lodging = c.lodging * state.nights * state.rooms;
    var food = c.food * state.adults * days;
    var transport = c.transport * state.adults * days;
    var spots = getSpotList();
    var selected = spots.filter(function (s) { return s.checked; });
    var spotFeePerPerson = selected.reduce(function (a, s) { return a + (Number(s.fee) || 0); }, 0);
    var sights = spotFeePerPerson * state.adults;
    var subtotal = flights + lodging + food + transport + sights;
    var contingency = subtotal * state.contingency / 100;
    var total = subtotal + contingency;
    return {
      days: days, flights: flights, lodging: lodging, food: food, transport: transport,
      sights: sights, spotCount: selected.length, spotFeePerPerson: spotFeePerPerson,
      subtotal: subtotal, contingency: contingency, total: total,
      perPerson: total / state.adults
    };
  }

  function setText(id, text) {
    var el = document.getElementById(id);
    if (el) el.textContent = text;
  }

  function renderResult() {
    var r = calc();
    var rc = resCode();
    var city = currentCity();

    // currency buttons — rebuild only when the set of currencies changes, so a
    // click that blurs an input never loses its target node mid-click
    var box = $('#res-currencies');
    var sig = resultCodes().join(',');
    if (box.getAttribute('data-sig') !== sig) {
      box.innerHTML = '';
      resultCodes().forEach(function (code) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'pill-btn';
        btn.setAttribute('data-rcur', code === currentCountry().currency ? 'local' : code);
        btn.textContent = code;
        box.appendChild(btn);
      });
      box.setAttribute('data-sig', sig);
    }
    $all('[data-rcur]', box).forEach(function (btn) {
      var v = btn.getAttribute('data-rcur');
      var codeVal = v === 'local' ? currentCountry().currency : v;
      var on = codeVal === rc;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });

    setText('res-total', money(r.total, rc));
    setText('res-per', money(r.perPerson, rc));
    var others = resultCodes().filter(function (c) { return c !== rc; });
    setText('res-total-alt', others.map(function (c) { return money(r.total, c); }).join(' · '));

    var rows = [
      { key: 'flights', val: r.flights, detail: t('detailFlights', { adults: state.adults, unit: money(state.costs.flight, rc) }) },
      { key: 'lodging', val: r.lodging, detail: t('detailLodging', { nights: state.nights, rooms: state.rooms, unit: money(state.costs.lodging, rc) }) },
      { key: 'food', val: r.food, detail: t('detailFood', { days: r.days, adults: state.adults, unit: money(state.costs.food, rc) }) },
      { key: 'transport', val: r.transport, detail: t('detailTransport', { days: r.days, adults: state.adults, unit: money(state.costs.transport, rc) }) },
      { key: 'sights', val: r.sights, detail: r.spotCount === 0 ? t('detailSightsNone') : t('detailSights', { n: r.spotCount, unit: money(r.spotFeePerPerson, rc) }) },
      { key: 'contingency', val: r.contingency, detail: t('detailContingency', { pct: state.contingency, base: money(r.subtotal, rc) }) }
    ];
    rows.forEach(function (row) {
      setText('bd-' + row.key + '-amount', money(row.val, rc));
      setText('bd-' + row.key + '-detail', row.detail);
      var bar = document.getElementById('bd-' + row.key + '-bar');
      if (bar) bar.style.width = (r.total > 0 ? Math.max(0, Math.min(100, row.val / r.total * 100)) : 0).toFixed(1) + '%';
    });
    setText('bd-total-amount', money(r.total, rc));
    setText('bd-total-detail', t('detailTotal', { nights: state.nights, days: r.days, adults: state.adults }));

    // currencies table
    var ct = $('#cur-table');
    ct.innerHTML = '';
    resultCodes().forEach(function (code) {
      var tr = document.createElement('tr');
      var th = document.createElement('th');
      th.scope = 'row';
      th.textContent = code + ' · ' + DATA.currencies[code].name[state.lang];
      var td = document.createElement('td');
      td.textContent = money(r.total, code);
      var td2 = document.createElement('td');
      td2.textContent = money(r.perPerson, code);
      tr.appendChild(th); tr.appendChild(td); tr.appendChild(td2);
      ct.appendChild(tr);
    });

    // update spots fees (currency may have changed)
    return r;
  }

  function trackCalc(r, source) {
    var city = currentCity();
    track('trip_calculate', {
      source: source || 'button',
      city: state.cityId,
      city_name: city.name.en,
      country: state.countryId,
      adults: state.adults,
      nights: state.nights,
      hotel_tier: state.tier,
      currency: resCode(),
      total_usd: Math.round(r.total),
      per_person_usd: Math.round(r.perPerson)
    });
  }

  function refreshAll() {
    syncCostInputs();
    syncTripSummary();
    syncFacts();
    renderSpots();
    renderResult();
  }

  /* ----------------------------------------------------------- city changes */

  function loadCityDefaults() {
    var city = currentCity();
    state.costs.flight = Math.round((city.flight[0] + city.flight[1]) / 2);
    state.costs.lodging = city.lodging[state.tier];
    state.costs.food = city.food;
    state.costs.transport = city.transport;
  }

  function selectCity(cityId) {
    var entry = findEntry(cityId);
    state.countryId = entry.country.id;
    state.cityId = entry.city.id;
    state.checked = {};
    state.customSpots = [];
    loadCityDefaults();
    renderCityOptions();
    refreshAll();
    track('trip_calculate', {
      source: 'city_change',
      city: state.cityId,
      city_name: entry.city.name.en,
      country: state.countryId,
      adults: state.adults,
      nights: state.nights,
      hotel_tier: state.tier,
      currency: resCode(),
      total_usd: Math.round(calc().total)
    });
  }

  /* ------------------------------------------------------------- summaries */

  function selectedSpotNames() {
    return getSpotList().filter(function (s) { return s.checked; }).map(function (s) { return s.name; });
  }

  function buildSummaryText() {
    var r = calc();
    var city = currentCity();
    var country = currentCountry();
    var rc = resCode();
    var m = function (usd) { return money(usd, rc); };
    var lines = [];
    if (state.lang === 'ko') {
      lines.push(city.name.ko + ' 여행 경비 요약 — ' + t('brand'));
      lines.push(country.name.ko + ' ' + city.name.ko + ' · ' + t('tripSummaryFmt', {
        nights: state.nights, days: r.days, adults: state.adults, rooms: state.rooms, tier: tierLabel(state.tier)
      }));
      lines.push('');
      lines.push(t('rowFlights') + ' (' + t('detailFlights', { adults: state.adults, unit: m(state.costs.flight) }) + '): ' + m(r.flights));
      lines.push(t('rowLodging') + ' (' + t('detailLodging', { nights: state.nights, rooms: state.rooms, unit: m(state.costs.lodging) }) + '): ' + m(r.lodging));
      lines.push(t('rowFood') + ' (' + t('detailFood', { days: r.days, adults: state.adults, unit: m(state.costs.food) }) + '): ' + m(r.food));
      lines.push(t('rowTransport') + ' (' + t('detailTransport', { days: r.days, adults: state.adults, unit: m(state.costs.transport) }) + '): ' + m(r.transport));
      lines.push(t('rowSights') + ' (' + (r.spotCount === 0 ? t('detailSightsNone') : t('detailSights', { n: r.spotCount, unit: m(r.spotFeePerPerson) })) + '): ' + m(r.sights));
      lines.push(t('rowContingency') + ' (' + state.contingency + '%): ' + m(r.contingency));
      lines.push(t('rowTotal') + ': ' + m(r.total));
      lines.push(t('perPersonLabel') + ': ' + m(r.perPerson));
      var eq = resultCodes().map(function (c) { return money(r.total, c); }).join(' / ');
      lines.push(t('inCurrenciesTitle') + ': ' + eq);
      var names = selectedSpotNames();
      lines.push(t('printSights') + ': ' + (names.length ? names.join(', ') : t('none')));
      lines.push('');
      lines.push(I18N.ko.printDisclaimer);
      lines.push(PAGE_URL);
    } else {
      lines.push(city.name.en + ' trip cost summary — ' + t('brand'));
      lines.push(country.name.en + ' · ' + t('tripSummaryFmt', {
        nights: state.nights, days: r.days, adults: state.adults, rooms: state.rooms, tier: tierLabel(state.tier)
      }));
      lines.push('');
      lines.push(t('rowFlights') + ' (' + t('detailFlights', { adults: state.adults, unit: m(state.costs.flight) }) + '): ' + m(r.flights));
      lines.push(t('rowLodging') + ' (' + t('detailLodging', { nights: state.nights, rooms: state.rooms, unit: m(state.costs.lodging) }) + '): ' + m(r.lodging));
      lines.push(t('rowFood') + ' (' + t('detailFood', { days: r.days, adults: state.adults, unit: m(state.costs.food) }) + '): ' + m(r.food));
      lines.push(t('rowTransport') + ' (' + t('detailTransport', { days: r.days, adults: state.adults, unit: m(state.costs.transport) }) + '): ' + m(r.transport));
      lines.push(t('rowSights') + ' (' + (r.spotCount === 0 ? t('detailSightsNone') : t('detailSights', { n: r.spotCount, unit: m(r.spotFeePerPerson) })) + '): ' + m(r.sights));
      lines.push(t('rowContingency') + ' (' + state.contingency + '%): ' + m(r.contingency));
      lines.push(t('rowTotal') + ': ' + m(r.total));
      lines.push(t('perPersonLabel') + ': ' + m(r.perPerson));
      var eq2 = resultCodes().map(function (c) { return money(r.total, c); }).join(' / ');
      lines.push(t('inCurrenciesTitle') + ': ' + eq2);
      var names2 = selectedSpotNames();
      lines.push(t('printSights') + ': ' + (names2.length ? names2.join(', ') : t('none')));
      lines.push('');
      lines.push(I18N.en.printDisclaimer);
      lines.push(PAGE_URL);
    }
    return lines.join('\n');
  }

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function buildPrintSummary() {
    var r = calc();
    var city = currentCity();
    var country = currentCountry();
    var rc = resCode();
    var m = function (usd) { return money(usd, rc); };
    var html = '';
    html += '<div class="print-head"><p class="print-brand">' + esc(t('brand')) + '</p>';
    html += '<h1>' + esc(city.name[state.lang]) + ' — ' + esc(t('printTitle')) + '</h1>';
    html += '<p>' + esc(country.name[state.lang]) + ' · ' + esc(t('tripSummaryFmt', {
      nights: state.nights, days: r.days, adults: state.adults, rooms: state.rooms, tier: tierLabel(state.tier)
    })) + '</p>';
    html += '<p class="print-date">' + esc(t('printGenerated')) + ': ' + esc(new Date().toLocaleString(state.lang === 'ko' ? 'ko-KR' : 'en-US')) + '</p></div>';
    html += '<table class="print-table"><thead><tr><th>' + esc(t('printBreakdown')) + '</th><th>' + esc(rc) + '</th><th>' + esc(t('perPersonLabel')) + '</th></tr></thead><tbody>';
    var rows = [
      [t('rowFlights'), r.flights, r.flights / state.adults, t('detailFlights', { adults: state.adults, unit: m(state.costs.flight) })],
      [t('rowLodging'), r.lodging, r.lodging / state.adults, t('detailLodging', { nights: state.nights, rooms: state.rooms, unit: m(state.costs.lodging) })],
      [t('rowFood'), r.food, r.food / state.adults, t('detailFood', { days: r.days, adults: state.adults, unit: m(state.costs.food) })],
      [t('rowTransport'), r.transport, r.transport / state.adults, t('detailTransport', { days: r.days, adults: state.adults, unit: m(state.costs.transport) })],
      [t('rowSights'), r.sights, r.sights / state.adults, r.spotCount === 0 ? t('detailSightsNone') : t('detailSights', { n: r.spotCount, unit: m(r.spotFeePerPerson) })],
      [t('rowContingency'), r.contingency, r.contingency / state.adults, t('detailContingency', { pct: state.contingency, base: m(r.subtotal) })]
    ];
    rows.forEach(function (row) {
      html += '<tr><td>' + esc(row[0]) + '<br><small>' + esc(row[3]) + '</small></td><td>' + esc(m(row[1])) + '</td><td>' + esc(m(row[2])) + '</td></tr>';
    });
    html += '<tr class="print-total"><td>' + esc(t('rowTotal')) + '</td><td>' + esc(m(r.total)) + '</td><td>' + esc(m(r.perPerson)) + '</td></tr>';
    html += '</tbody></table>';
    var names = selectedSpotNames();
    html += '<h2>' + esc(t('printSights')) + '</h2><p>' + esc(names.length ? names.join(', ') : t('none')) + '</p>';
    html += '<h2>' + esc(t('printCurrencies')) + '</h2><table class="print-table"><tbody>';
    resultCodes().forEach(function (code) {
      html += '<tr><td>' + esc(code + ' · ' + DATA.currencies[code].name[state.lang]) + '</td><td>' + esc(money(r.total, code)) + '</td><td>' + esc(money(r.perPerson, code)) + '</td></tr>';
    });
    html += '</tbody></table>';
    html += '<p class="print-foot">' + esc(t('printDisclaimer')) + ' · ' + esc(PAGE_URL) + '</p>';
    $('#print-summary').innerHTML = html;
  }

  function copySummary() {
    var text = buildSummaryText();
    var msg = $('#copy-msg');
    function ok() {
      msg.textContent = t('copiedMsg');
      msg.classList.add('is-ok');
      track('copy_summary', { city: state.cityId });
      setTimeout(function () { msg.textContent = ''; msg.classList.remove('is-ok'); }, 3000);
    }
    function fail() {
      msg.textContent = t('copyFailMsg');
      msg.classList.remove('is-ok');
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(ok).catch(function () { legacyCopy(text) ? ok() : fail(); });
    } else {
      legacyCopy(text) ? ok() : fail();
    }
  }

  function legacyCopy(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-1000px';
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (e) { return false; }
  }

  /* ---------------------------------------------------------------- events */

  function bind() {
    $('#country').addEventListener('change', function (e) {
      var country = DATA.countries.filter(function (c) { return c.id === e.target.value; })[0] || DATA.countries[0];
      state.countryId = country.id;
      renderCityOptions();
      // pick the first city of the new country
      selectCity(country.cities[0].id);
    });

    $('#city').addEventListener('change', function (e) { selectCity(e.target.value); });

    $('#adults').addEventListener('input', function (e) {
      state.adults = Math.round(clampNum(e.target.value, 1, 30, 1));
      state.rooms = Math.max(1, Math.ceil(state.adults / 2));
      $('#rooms').value = state.rooms;
      syncTripSummary();
      renderResult();
    });
    $('#nights').addEventListener('input', function (e) {
      state.nights = Math.round(clampNum(e.target.value, 1, 90, 1));
      syncTripSummary();
      renderResult();
    });
    $('#rooms').addEventListener('input', function (e) {
      state.rooms = Math.round(clampNum(e.target.value, 1, 15, 1));
      syncTripSummary();
      renderResult();
    });
    $('#adults').addEventListener('blur', function () { syncCostInputs(); });
    $('#nights').addEventListener('blur', function () { syncCostInputs(); });
    $('#rooms').addEventListener('blur', function () { syncCostInputs(); });

    $all('[data-tier]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.tier = btn.getAttribute('data-tier');
        state.costs.lodging = currentCity().lodging[state.tier];
        refreshAll();
      });
    });

    $all('[data-incur]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var cur = btn.getAttribute('data-incur');
        if (cur === state.inputCurrency) return;
        state.inputCurrency = cur;
        syncCostInputs();
        renderSpots();
        renderResult();
      });
    });

    ['flight', 'lodging', 'food', 'transport'].forEach(function (key) {
      $('#in-' + key).addEventListener('input', function (e) {
        var v = parseFloat(e.target.value);
        if (!isFinite(v) || v < 0) v = 0;
        state.costs[key] = v / inputRate();
        renderResult();
      });
      $('#in-' + key).addEventListener('blur', function () { syncCostInputs(); });
    });

    $('#in-contingency').addEventListener('input', function (e) {
      state.contingency = clampNum(e.target.value, 0, 50, 0);
      renderResult();
    });
    $('#in-contingency').addEventListener('blur', function () { syncCostInputs(); });

    $('#reset-costs').addEventListener('click', function () {
      var city = currentCity();
      state.costs.flight = Math.round((city.flight[0] + city.flight[1]) / 2);
      state.costs.lodging = city.lodging[state.tier];
      state.costs.food = city.food;
      state.costs.transport = city.transport;
      state.contingency = 10;
      syncCostInputs();
      renderSpots();
      renderResult();
    });

    $('#spot-list').addEventListener('change', function (e) {
      var cb = e.target;
      if (!cb.classList || !cb.classList.contains('spot-check')) return;
      var id = cb.getAttribute('data-spot-id');
      state.checked[id] = cb.checked;
      state.customSpots.forEach(function (s) { if (s.id === id) s.checked = cb.checked; });
      var li = cb.closest ? cb.closest('.spot-item') : null;
      if (li) li.classList.toggle('is-checked', cb.checked);
      var spot = getSpotList().filter(function (s) { return s.id === id; })[0];
      track('spot_toggle', {
        spot_id: id,
        spot_name: spot ? (spot.name.en || spot.name) : id,
        checked: cb.checked,
        city: state.cityId
      });
      renderResult();
    });

    $('#spot-list').addEventListener('click', function (e) {
      var btn = e.target.closest ? e.target.closest('.custom-remove') : null;
      if (!btn) return;
      var id = btn.getAttribute('data-remove-id');
      state.customSpots = state.customSpots.filter(function (s) { return s.id !== id; });
      delete state.checked[id];
      renderSpots();
      renderResult();
    });

    $('#add-custom').addEventListener('click', function () {
      var nameEl = $('#custom-name');
      var feeEl = $('#custom-fee');
      var name = (nameEl.value || '').trim();
      if (!name) { nameEl.focus(); return; }
      var fee = parseFloat(feeEl.value);
      if (!isFinite(fee) || fee < 0) fee = 0;
      state.customSeq += 1;
      var id = 'custom-' + state.customSeq;
      state.customSpots.push({ id: id, name: name, fee: fee / inputRate(), checked: true });
      state.checked[id] = true;
      nameEl.value = '';
      feeEl.value = '';
      renderSpots();
      renderResult();
      track('custom_spot_add', { name: name, fee_usd: Math.round(fee / inputRate()), city: state.cityId });
    });

    $('#calc-btn').addEventListener('click', function () {
      var r = calc();
      renderResult();
      trackCalc(r, 'button');
      var target = $('#result');
      if (target && target.scrollIntoView) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    $('#res-currencies').addEventListener('click', function (e) {
      var btn = e.target.closest ? e.target.closest('[data-rcur]') : null;
      if (!btn) return;
      var v = btn.getAttribute('data-rcur');
      state.resultCurrency = v === 'local' ? 'local' : v;
      syncFacts();
      renderSpots();
      renderResult();
    });

    $('#copy-btn').addEventListener('click', copySummary);

    $('#print-btn').addEventListener('click', function () {
      buildPrintSummary();
      track('print_summary', { city: state.cityId });
      window.print();
    });
    window.addEventListener('beforeprint', buildPrintSummary);

    $all('.gear-card').forEach(function (a) {
      a.addEventListener('click', function () {
        var id = a.getAttribute('data-affiliate') || 'gear';
        track('affiliate_click', { item: id, url: a.getAttribute('href') });
      });
    });
    $all('a[data-klook]').forEach(function (a) {
      a.addEventListener('click', function () {
        track('affiliate_click', {
          item: 'klook-' + (a.getAttribute('data-klook') || 'trip-planner'),
          placement: 'result',
          url: a.getAttribute('href')
        });
      });
    });
    $all('a[href*="comealive8.gumroad.com"]').forEach(function (a) {
      a.addEventListener('click', function () {
        var item = a.getAttribute('data-gumroad') || (a.textContent || '').trim().slice(0, 60);
        track('gumroad_click', { item: item, url: a.getAttribute('href') });
      });
    });

    $('#lang-toggle').addEventListener('click', function () {
      setLang(state.lang === 'ko' ? 'en' : 'ko', true);
    });
    $('#theme-toggle').addEventListener('click', function () {
      var next = isDark() ? 'light' : 'dark';
      try { localStorage.setItem(STORAGE_THEME, next); } catch (e) { /* ignore */ }
      applyTheme(next);
    });

    var mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
    if (mq && mq.addEventListener) {
      mq.addEventListener('change', function () { applyTheme(state.theme); });
    }
  }

  /* ------------------------------------------------------------------ lang */

  function setLang(lang, store) {
    state.lang = lang === 'ko' ? 'ko' : 'en';
    if (store) { try { localStorage.setItem(STORAGE_LANG, state.lang); } catch (e) { /* ignore */ } }
    applyStatic();
    renderCountryOptions();
    renderCityOptions();
    refreshAll();
  }

  /* ------------------------------------------------------------------- init */

  function init() {
    var params = new URLSearchParams(window.location.search);
    var urlLang = params.get('lang');
    var storedLang = null;
    try { storedLang = localStorage.getItem(STORAGE_LANG); } catch (e) { /* ignore */ }
    if (urlLang === 'ko' || urlLang === 'en') state.lang = urlLang;
    else if (storedLang === 'ko' || storedLang === 'en') state.lang = storedLang;
    else state.lang = 'en';

    var storedTheme = null;
    try { storedTheme = localStorage.getItem(STORAGE_THEME); } catch (e) { /* ignore */ }
    applyTheme(storedTheme === 'dark' || storedTheme === 'light' ? storedTheme : null);

    // default currency views follow the language
    if (state.lang === 'ko') { state.inputCurrency = 'KRW'; state.resultCurrency = 'KRW'; }
    else { state.inputCurrency = 'USD'; state.resultCurrency = 'USD'; }

    var entry = currentEntry();
    state.countryId = entry.country.id;
    state.cityId = entry.city.id;

    applyStatic();
    renderCountryOptions();
    renderCityOptions();
    loadCityDefaults();
    bind();
    refreshAll();

    var year = $('#year');
    if (year) year.textContent = String(new Date().getFullYear());

    // Service worker (PWA / offline)
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', function () {
        navigator.serviceWorker.register('./sw.js').then(function (reg) {
          window.__gtcpSW = reg;
        }).catch(function (err) {
          if (window.console && console.warn) console.warn('Service worker registration failed:', err);
        });
      });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
