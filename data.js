/* =====================================================================
   ACCUMEDI 사이트 데이터
   - 제품 / 게시판 / 연락처는 이 파일만 수정하면 화면에 자동 반영됩니다.
   - 이미지는 기존 홈페이지의 img/ 폴더를 그대로 사용합니다 (파일명 동일).
   ===================================================================== */

const SITE = {
  name: '아큐메디',
  tel: '062-233-6015',
  email: 'thhealthcare@naver.com',
  address: '전남광주통합특별시 동구 천변우로 453 (코밀빌딩) 4층 413호',
  // B2B / Q&A 문의 메일 발송 (EmailJS) - 기존 홈페이지와 동일한 설정입니다.
  // 공개키(publicKey)는 브라우저에 노출되도록 설계된 키라서 그대로 두셔도 됩니다.
  emailjs: {
    publicKey: 'uQovuRqpho-BUgMSv',
    serviceId: 'service_itd8j7i',
    templateId: 'template_fgmjz2y'
  }
};

/* ---------- 제품군 ---------- */
const CATEGORIES = [
  { id: 'doppler',   name: 'Fetal Doppler',               ko: '태아 도플러',          icon: 'fa-baby',             blurb: '임산부가 가정에서 태아 심장 박동을 확인할 수 있는 안전한 의료기기' },
  { id: 'nebulizer', name: 'Nebulizer',                   ko: '네블라이저, 흡입기',   icon: 'fa-lungs',            blurb: '호흡기 질환 환자의 치료와 관리에 필수적인 가정용/의료용 흡입기' },
  { id: 'oximeter',  name: 'Pulse Oximeter',              ko: '산소포화도 측정기',    icon: 'fa-heart-pulse',      blurb: '혈중 산소포화도와 맥박을 빠르고 정확하게 측정하는 의료기기' },
  { id: 'aspirator', name: 'Nasal Aspirator',             ko: '비강 흡인기',          icon: 'fa-wind',             blurb: '가정에서도 손쉽게 막힌 코를 빠르고 부드럽게 세정할 수 있는 영유아·어린이용 의료기기' },
  { id: 'itch',      name: 'Insect Bite Healer',          ko: '가려움 완화기',        icon: 'fa-bug',              blurb: '벌레에 물리거나 쏘였을 때 발생하는 가려움과 부기를 완화할 수 있는 의료기기' },
  { id: 'thermo',    name: 'Wearable Digital Thermometer', ko: '부착형 디지털 체온계', icon: 'fa-temperature-half', blurb: '비침습적 방식으로 체온을 측정할 수 있는 의료기기' }
];

/* ---------- 구매 링크 (TODO: 실제 상품 URL로 교체) ----------
   비워두면 "링크 준비중"으로 표시됩니다.                              */
const BUY = (coupang = '', naver = '') => ({ coupang, naver });

/* ---------- 공통 문구 ---------- */
const CERT_NOTE = '본 제품은 의료기기 인증을 받았으며 정기적 품질검수를 시행하고 있습니다.';
const PENDING_NOTE = '본 제품은 현재 허가 등록 준비중인 상품입니다. 해당 제품의 구매 및 견적 관련 문의는 고객센터 또는 홈페이지 내 B2B 문의 게시판을 이용해주시면 신속하고 친절하게 안내해 드리겠습니다. 이용에 불편을 드려 죄송합니다.';

const NEB_DESC = '본 제품은 진동 메쉬 기술을 이용하여 액체 약물을 고주파진동을 통해 극소 입자로 변환시키는 방식으로 작동합니다. 미세한 금속 메쉬를 통해 약물이 분사되며, 생성된 입자는 상기도 및 하기도로 효과적으로 전달되어 기관지 내 염증 완화 및 점액 제거 등 치료 효과를 유도합니다.';

const OXI_DESC = '본 기기는 혈액 내의 산소 포화도와 맥박수를 측정할 수 있는 비침습적 장치로, 손가락 끝에 부착되는 센서를 통해 작동합니다. 센서는 자외선과 적외선을 이용하여 혈액을 통과시키며, 이 과정에서 혈액 속의 헤모글로빈이 산소와 결합된 정도에 따라 빛을 다르게 흡수합니다. 헤모글로빈이 산소와 결합된 경우와 결합되지 않은 경우의 흡수량이 다르기 때문에, 이를 측정함으로써 혈액 내의 산소 포화도를 파악할 수 있으며, 혈액이 산소를 운반하는 속도와 관련이 있는 맥박수 역시 전자회로를 통해 처리되어 디스플레이에 산소 포화도와 맥박수로 표시됩니다.';

const OXI_FEATURES = [
  'SpO2 및 PR 실시간 측정',
  '관류지수(PI) 수치 및 맥박 파형 표시',
  '음향 알림 기능',
  '맥박수 측정 범위: 30bpm ~ 250bpm',
  '저전력 소비 및 자동 대기 모드',
  '화면 방향 자동 전환 기능'
];

const imgs = (prefix, n = 3) => Array.from({ length: n }, (_, i) => `img/${prefix}_${i + 1}.jpg`);

/* ---------- 제품 목록 ---------- */
const PRODUCTS = [
  {
    id: 'jaepum1', cat: 'doppler', model: 'CONTEC10A',
    title: 'Fetal Doppler (CONTEC10A)', label: '휴대용 태아심음측정기',
    principleTitle: '태아 초음파 측정기의 작동 원리 및 주요 기능',
    desc: '본 기기는 도플러 효과를 이용해 태아의 심장 소리를 듣고 심박수를 확인하는 장비입니다. 약 3MHz의 초음파를 복부에 보내면, 태아 심장에서 반사된 신호를 통해 심박수를 계산합니다. 측정된 심박수는 화면에 표시되고, 심장 소리는 스피커로 들을 수 있습니다.',
    featuresTitle: '태아 초음파 측정기의 주요 기능',
    features: ['태아 심음 감지 및 출력', '심박수 표시 (LCD 화면)', '볼륨 조절 기능', '배터리 전원 상태 표시'],
    images: ['img/doppler-img-1.png', 'img/doppler-img-2.png', 'img/doppler-img-3.png'],
    detail: [],
    pending: false, buy: BUY('https://www.coupang.com/vp/products/9692307646?itemId=28988844530&searchId=68507539c4814436b98fdcb424952306&sourceType=brandstore_sdp_atf-baseline_list&storeId=262368&subSourceType=brandstore_sdp_atf-baseline_list&vendorId=A01488223&vendorItemId=95240193898','https://smartstore.naver.com/accumedi/products/13398281633')
  },
  {
    id: 'jaepum2', cat: 'nebulizer', model: 'NE-M02',
    title: 'Nebulizer (NE-M02)', label: '네블라이저 (초음파 흡입기)',
    principleTitle: '네블라이저의 작동 원리 및 주요 기능',
    desc: NEB_DESC,
    featuresTitle: '네블라이저의 주요 기능',
    features: [
      '저소음 설계로 야간이나 어린이 사용에 적합',
      '약물 소진 시 자동 전원 차단 기능으로 과열 방지 및 에너지 절약',
      '원버튼 조작으로 간편한 사용',
      '휴대가 간편한 소형·경량 디자인',
      '분무 모드 설정 기능으로 사용 환경에 따라 분무량 조절 가능',
      '충전식 배터리 내장으로 전원 연결 없이 외출 시에도 편리하게 사용 가능'
    ],
    images: ['img/ne-m02-img-1.png', 'img/ne-m02-img-2.png', 'img/ne-m02-img-3.png'],
    detail: [],
    pending: false, buy: BUY('https://www.coupang.com/vp/products/9535408671?itemId=28439680379&searchId=64fa358813364a959a7475f1488163ba&sourceType=brandstore_sdp_atf-baseline_list&storeId=262368&subSourceType=brandstore_sdp_atf-baseline_list&vendorId=A01488223&vendorItemId=96495409442','https://smartstore.naver.com/accumedi/products/13485505336')
  },
  {
    id: 'jaepum3', cat: 'oximeter', model: 'CMS50-PRO-B',
    title: 'Pulse Oximeter (CMS50-PRO-B)', label: '산소포화도측정기',
    principleTitle: '산소포화도측정기의 작동 원리 및 주요 기능',
    desc: OXI_DESC,
    featuresTitle: '산소포화도측정기의 주요 기능',
    features: OXI_FEATURES,
    images: ['img/blue-img-1.png', 'img/blue-img-2.png', 'img/blue-img-3.png'],
    detail: [],
    pending: false, buy: BUY('https://www.coupang.com/vp/products/9560208093?itemId=28529109854&searchId=68507539c4814436b98fdcb424952306&sourceType=brandstore_sdp_atf-baseline_list&storeId=262368&subSourceType=brandstore_sdp_atf-baseline_list&vendorId=A01488223&vendorItemId=95256172641','https://smartstore.naver.com/accumedi/products/13407484548')
  },
  {
    id: 'jaepum4', cat: 'nebulizer', model: 'NE-M03',
    title: 'Nebulizer (NE-M03)', label: '네블라이저 (초음파 흡입기)',
    principleTitle: '네블라이저의 작동 원리 및 주요 기능',
    desc: NEB_DESC,
    featuresTitle: '네블라이저의 주요 기능',
    features: [
      '약물 소진 시 자동 전원 차단 기능으로 과열 방지 및 에너지 절약',
      '원버튼 조작으로 간편한 사용',
      '휴대가 간편한 소형·경량 디자인',
      '분무 모드 설정 기능으로 사용 환경에 따라 분무량 조절 가능',
      '충전식 배터리 내장으로 전원 연결 없이 외출 시에도 편리하게 사용 가능'
    ],
    images: ['img/ne-m03-img-1.png', 'img/ne-m03-img-2.png', 'img/ne-m03-img-3.png'],
    detail: [],
    pending: false, buy: BUY('https://www.coupang.com/vp/products/9498189245?itemId=28294406925&searchId=ea415e546d624678ba669d4d99c8f7ea&sourceType=brandstore_sdp_atf-baseline_list&storeId=262368&subSourceType=brandstore_sdp_atf-baseline_list&vendorId=A01488223&vendorItemId=95240195241','https://smartstore.naver.com/accumedi/products/13398400061')
  },
  {
    id: 'jaepum5', cat: 'oximeter', model: 'CMS50Q1-A',
    title: 'Pulse Oximeter (CMS50Q1-A)', label: '산소포화도측정기',
    principleTitle: '산소포화도측정기의 작동 원리 및 주요 기능',
    desc: OXI_DESC,
    featuresTitle: '산소포화도측정기의 주요 기능',
    features: OXI_FEATURES,
    images: ['img/q1-a-img-1.png','img/q1-a-img-2.png', 'img/q1-a-img-3.png'],
    detail: [],
    pending: false, buy: BUY('https://www.coupang.com/vp/products/9511765027?itemId=28345383243&searchId=509ebf223df348c3aa527f9faf0ba5b0&sourceType=brandstore_sdp_atf-baseline_list&storeId=262368&subSourceType=brandstore_sdp_atf-baseline_list&vendorId=A01488223&vendorItemId=95385294639','https://smartstore.naver.com/accumedi/products/13441539026')
  },
  {
    id: 'jaepum6', cat: 'oximeter', model: 'CMS50Q1-T',
    title: 'Pulse Oximeter (CMS50Q1-T)', label: '산소포화도측정기',
    principleTitle: '산소포화도측정기의 작동 원리 및 주요 기능',
    desc: OXI_DESC,
    featuresTitle: '산소포화도측정기의 주요 기능',
    features: OXI_FEATURES,
    images: ['img/q1-t-img-1.png', 'img/q1-t-img-2.png', 'img/q1-t-img-3.png'],
    detail: [],
    pending: false, buy: BUY('https://www.coupang.com/vp/products/9511765027?itemId=28345383242&searchId=509ebf223df348c3aa527f9faf0ba5b0&sourceType=brandstore_sdp_atf-baseline_list&storeId=262368&subSourceType=brandstore_sdp_atf-baseline_list&vendorId=A01488223&vendorItemId=95385294625','https://smartstore.naver.com/accumedi/products/13441539026')
  },
  {
    id: 'jaepum7', cat: 'oximeter', model: 'CMS50-PRO-W',
    title: 'Pulse Oximeter (CMS50-PRO-W)', label: '산소포화도측정기',
    principleTitle: '산소포화도측정기의 작동 원리 및 주요 기능',
    desc: OXI_DESC,
    featuresTitle: '산소포화도측정기의 주요 기능',
    features: OXI_FEATURES,
    images: ['img/white-img-1.png', 'img/white-img-2.png', 'img/white-img-3.png'],
    detail: [],
    pending: false, buy: BUY('https://www.coupang.com/vp/products/9560208093?itemId=28529109853&searchId=8bf2fc954586443fb8928df63625f31f&sourceType=brandstore_sdp_atf-baseline_list&storeId=262368&subSourceType=brandstore_sdp_atf-baseline_list&vendorId=A01488223&vendorItemId=95917464464','https://smartstore.naver.com/accumedi/products/13407594371')
  },
  {
    id: 'jaepum8', cat: 'aspirator', model: 'ASP-402',
    title: 'Nasal Aspirator (ASP-402)', label: '전동식 의료용 흡인기',
    principleTitle: '전동식 의료용 흡인기의 작동 원리 및 주요 기능',
    desc: '본 기기는 영유아 및 어린이의 비강 분비물과 점액을 제거하기 위한 용도로 제작되었습니다. 막힌 코를 빠르고 부드럽게 세정하는 데 도움을 줍니다. 5단계의 흡인 강도 조절 기능을 갖추고 있으며, 가정용으로만 사용해야 합니다. 전동식 의료용 흡인기를 사용하기 전에 모든 지침, 특히 기본적인 안전 정보를 반드시 읽어주시기 바랍니다.',
    featuresTitle: '전동식 의료용 흡인기의 주요 기능',
    features: ['5단계 흡인 강도 조절', '선명한 LED 스크린(현재 흡입 단계와 배터리 잔량 확인)', '안심 멜로디 기능', '보조 조명 및 저소음 설계'],
    images: ['img/asp402-img-1.png', 'img/asp402-img-2.png', 'img/asp402-img-3.png'],
    detail: [],
    pending: false, buy: BUY('https://www.coupang.com/vp/products/9793895080?itemId=29323981971&searchId=0865e9780d4d4fe5a12cb91b29370489&sourceType=brandstore_sdp_atf-baseline_list&storeId=262368&subSourceType=brandstore_sdp_atf-baseline_list&vendorId=A01488223&vendorItemId=96239114904','https://smartstore.naver.com/accumedi/products/13834186364')
  },
  {
    id: 'jaepum9', cat: 'itch', model: 'IBR50',
    title: 'Insect Bite Healer (IBR50)', label: '가려움완화기 (개인용 온열기)',
    principleTitle: '개인용 온열기의 작동 원리 및 주요 기능',
    desc: '본 기기는 열 에너지를 피부 표면에 전달하여 벌레 물림으로 인한 가려움과 불편함을 줄이거나 제거합니다. 벌레에 물린 부위의 피부 표면에 짧은 시간 동안 집중적으로 열을 가하면, 국소적인 고온이 피부 신경 말단을 자극하여 벌레의 타액에 포함된 조직 독소에 반응하게 됩니다. 동시에 온열 효과는 국소 혈액 순환을 촉진하고 독소의 대사 및 배출을 가속화하여 가려움과 불편함을 감소시킵니다.',
    featuresTitle: '개인용 온열기의 주요 기능',
    features: ['국소 온열 요법', '빠른 진정 효과', '온도제어기능: 최대 온도 50°C ±2°C'],
    images: ['img/ibr50-img-1.png', 'img/ibr50-img-2.png', 'img/ibr50-img-3.png'],
    detail: [],
    pending: false, buy: BUY('https://www.coupang.com/vp/products/9801887284?itemId=29351220309&searchId=a2ea12be5486434cab08a73d42e7664e&sourceType=brandstore_sdp_atf-baseline_list&storeId=262368&subSourceType=brandstore_sdp_atf-baseline_list&vendorId=A01488223&vendorItemId=96264361775','https://smartstore.naver.com/accumedi/products/13845407596')
  },
  {
    id: 'jaepum10', cat: 'thermo', model: 'T31',
    title: 'Wearable Digital Thermometer (T31)', label: '전자체온계',
    principleTitle: '전자체온계의 작동 원리 및 주요 기능',
    desc: '본 기기는 겨드랑이를 통해 체온을 실시간으로 측정하여 블루투스로 연결된 앱이나 수신기에 데이터를 전송하고 사용자 간 공유가 가능한 기기입니다. 사용자가 직접 설정한 고온 및 저온 임계값에 따라 알림을 제공하며, 물리적 스위치 없이 케이스 탈착만으로 전원이 자동 조절되어 편리한 사용이 가능합니다. 또한 케이스에서 꺼낸 후 1시간 동안 연결되지 않으면 배터리 보호를 위해 전원이 자동으로 차단되며, 다시 사용하려면 케이스에 넣었다가 꺼내어 활성화해야 합니다.',
    featuresTitle: '전자체온계의 주요 기능',
    features: ['데이터 표시 및 공유', '임계값 설정 및 알림 설정', '스마트 전원 관리'],
    images: ['img/t31-img-1.jpg', 'img/t31-img-2.jpg', 'img/t31-img-3.jpg'],
    detail: [],
    pending: true, buy: BUY()
  }
];

/* ---------- 게시판 (공지사항 / 자료실) ----------
   글을 올리는 방법: 아래 배열에 한 줄을 추가하고 GitHub에 올리면 모든 방문자에게 보입니다.
   { id, title, date: 'YYYY-MM-DD', author, content, files, pinned }
   - id는 겹치지 않게 (숫자), files는 자료실 첨부(선택): [{ name: '표시 이름', url: 'pdf/파일명.pdf' }]
   - pinned: true 이면 목록 맨 위에 📌 고정
   예) BOARDS.notice.push({ id: 1, title: '홈페이지 리뉴얼 안내', date: '2026-12-15', author: '아큐메디', content: '내용…' }) 처럼
       아래 notice: [ ... ] 안에 { ... }, 를 추가하세요.
   ※ Q&A는 게시판이 아니라 문의 폼입니다. 보내신 내용은 회사 메일로 접수됩니다. */
const BOARDS = {
  notice: [],
  memo: [
    { id: 9001, pinned: true, title: 'Fetal Doppler 제품 설명서', date: '2025-12-17', author: '관리자',
      content: '이 문서는 Fetal Doppler 제품의 자세한 사용설명서를 포함하고 있습니다. 다운로드 후 확인해 주세요.',
      files: [{ name: 'CONTEC10A 한글 설명서.pdf', url: 'pdf/CONTEC10A 한글 설명서.pdf' }] },
    { id: 9002, pinned: true, title: 'Nebulizer 제품 설명서', date: '2025-12-17', author: '관리자',
      content: '이 문서는 Nebulizer 제품의 자세한 사용설명서를 포함하고 있습니다. 다운로드 후 확인해 주세요.',
      files: [{ name: 'NE-M02 한글설명서.pdf', url: 'pdf/NE-M02 한글설명서.pdf' }, { name: 'NE-M03 한글설명서.pdf', url: 'pdf/NE-M03 한글설명서.pdf' }] },
    { id: 9003, pinned: true, title: 'Pulse Oximeter 제품 설명서', date: '2026-12-17', author: '관리자',
      content: '이 문서는 Pulse Oximeter 제품의 자세한 사용설명서를 포함하고 있습니다. 다운로드 후 확인해 주세요.',
      files: [{ name: 'CMS50-PRO-B 한글 설명서.pdf', url: 'pdf/CMS50-PRO-B 한글 설명서.pdf' }, { name: 'CMS50-PRO-W 한글 설명서.pdf', url: 'pdf/CMS50-PRO-W 한글 설명서.pdf' }, { name: 'CMS50Q1 한글 설명서.pdf', url: 'pdf/CMS50Q1 한글 설명서.pdf' }] },
    { id: 9004, pinned: true, title: 'ASP-402 제품 설명서', date: '2026-12-17', author: '관리자',
      content: '이 문서는 ASP-402 제품의 자세한 사용설명서를 포함하고 있습니다. 다운로드 후 확인해 주세요.',
      files: [{ name: 'ASP-402 한글 설명서.pdf', url: 'pdf/전동식 의료용 흡인기-설명서.pdf' }] },
    { id: 9005, pinned: true, title: 'IBR50 제품 설명서', date: '2025-12-17', author: '관리자',
      content: '이 문서는 IBR50 제품의 자세한 사용설명서를 포함하고 있습니다. 다운로드 후 확인해 주세요.',
      files: [{ name: 'IBR50 한글 설명서.pdf', url: 'pdf/개인용 온열기 설명서.pdf' }] },
    { id: 9006, pinned: true, title: 'T31 제품 설명서', date: '2026-12-17', author: '관리자',
      content: '이 문서는 T31 제품의 자세한 사용설명서를 포함하고 있습니다. 다운로드 후 확인해 주세요.',
      files: [{ name: 'T31 한글 설명서.pdf', url: 'pdf/체온계 설명서.pdf' }] }
  ]
};
