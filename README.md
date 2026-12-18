# 아큐메디 홈페이지 (GitHub Pages)

## 올리는 방법
1. 이 폴더 안의 파일을 **지금 쓰는 GitHub 저장소의 맨 위(루트)** 에 덮어씁니다.
   - 기존 `img/`, `pdf/` 폴더는 **지우지 마세요** (제품 사진과 설명서 PDF가 들어 있습니다).
   - 이전 파일 중 아래는 저장소에서 **삭제**합니다.
     `admin.html`(아이디·비밀번호가 노출돼 있음), `notice_write.html`, `memo_write.html`,
     `css/`, `js/` 폴더 (새 사이트는 `style.css`, `app.js`, `data.js`만 사용)
   - `CNAME` 파일(도메인 연결)은 그대로 둡니다.
2. 커밋 → 푸시하면 1~2분 뒤 https://thhealthcare.co.kr 에 반영됩니다.

## 기존 주소 유지
`about.html`, `01_products.html`, `jaepum1.html`, `notice.html` 등 예전 주소로 들어와도 새 페이지로 자동 이동합니다.
(검색 등록/외부 링크가 깨지지 않습니다.)

## 공지사항 / 자료실 글 올리기
`data.js` 맨 아래 `BOARDS`에 글을 추가하고 푸시하면 모든 방문자에게 보입니다. 작성 예시는 그 위 주석에 있습니다.
자료실 파일은 `pdf/` 폴더에 PDF를 넣고 `files: [{ name:'…', url:'pdf/…pdf' }]`로 연결합니다.

## 문의 메일
B2B 문의와 Q&A는 기존과 같은 EmailJS 설정(`data.js`의 `SITE.emailjs`)으로 회사 메일에 도착합니다.
- Q&A는 같은 템플릿에 `제목→상호명`, `작성자→대표자명`, `연락처/이메일→연락처` 칸으로 들어갑니다.
  메일 제목/본문에서 구분하고 싶으면 EmailJS에서 Q&A 전용 템플릿을 새로 만들고 `data.js`에 templateId를 추가하면 됩니다.

## 그 밖에 직접 채울 곳 (data.js / index.html)
- 쿠팡·네이버 구매 링크: `data.js`의 `BUY('', '')` 안
- (완료) 네이버·구글 소유권 확인 메타태그는 index.html에 이미 들어 있습니다.
