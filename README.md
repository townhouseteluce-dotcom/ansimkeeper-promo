# 시험장 안심지키미 스마트 AI 탐지기 — 랜딩페이지

넥스터 주식회사 (Nextor × YK법무법인 | 스마트 AI 탐지기 사업본부)의 「시험장 안심지키미 스마트 AI 탐지기」 전용 정적 반응형 랜딩페이지입니다.

## 폴더 구조 (상대 경로, GitHub Pages 등 어디든 그대로 업로드 가능)

```
ai-detector-landing/
├── index.html                  # 단일 페이지 (히어로 · why · 4단계 식별 · 3종 라인업(Gate Pro·Wand AI·시험장 전파차단기) · 보안장비 세트 · 시연출장 · 파트너십 · FAQ · 문의)
├── README.md
├── assets/
│   ├── favicon.svg
│   ├── css/style.css
│   ├── js/main.js              # 헤더 스크롤, 모바일 메뉴, 스크롤 리빌, 이미지 라이트박스, 문의 메일(mailto) 폼
│   ├── img/
│   │   ├── card-gate.jpg / card-wand.jpg   # LINEUP 01·02 카드 (제안서 p5 제품 사진 가공)
│   │   ├── card-blocker.jpg   # LINEUP 03 시험장 전파차단기 카드 (제안서 p9 보안장비 세트 포스터의 신호차단기 가공)
│   │   ├── exam-still.jpg      # ‘왜 필요한가’ 시험장 예시 사진 (연출)
│   │   ├── proposal-p3.jpg     # 최신 3쪽(사용자 친화적) 문서 썸네일 · 라이트박스
│   │   ├── security-set.jpg    # 제안서 p9 보안장비 세트 포스터
│   │   ├── demo-visit.jpg      # 시연출장 배너 (Gemini 별표/워터마크 제거본)
│   │   ├── video-poster.jpg    # 홍보영상 v2 포스터 프레임 (0.05초)
│   │   └── og-image.jpg        # OG/Twitter 카드 이미지 1200×630
│   └── video/ansimkeeper-promo.mp4   # 홍보영상 v2 웹 경량본 (720×1280, 35.85초, 약 3.1MB, +faststart)
```

검수 스크린샷과 `report.json`은 사이트 폴더 밖 `work/ai-detector-landing-qa/`에 있습니다 (배포 대상 아님).

## 표기 기준

- 전화 `02-854-5804` · 이메일 `cys1@nextor.ai` · 웹 `www.ansimkeeper.com` · 담당자 최윤수
- 사업 주체 `Nextor × YK법무법인 | 스마트 AI 탐지기 사업본부` · `넥스터 주식회사`
- 제안서 원본의 오타 문구는 쓰지 않고 최신본의 `사용자 친화적`만 사용
- `010-4825-7879`, 하우스링/부동산 문구, “100% 적발” 같은 과장 표현 없음

## SEO

- `<title>`, `<meta name="description">`, `canonical`, Open Graph, Twitter Card
- JSON-LD `@graph`: Organization · WebSite · Product · Service · FAQPage (FAQ 문구는 화면과 1:1 일치)
- `canonical` / `og:url` / `og:image` / JSON-LD URL 은 현재 배포 주소(`https://townhouseteluce-dotcom.github.io/ansimkeeper-promo/`) 기준으로 수정(2026-12-21). 새 도메인을 연결하면 이 값들을 실제 도메인으로 바꿔 주세요. 화면 하단의 공식 웹사이트 문구(`www.ansimkeeper.com`)는 제안서 표지 기준이라 그대로 유지.
- `sitemap.xml` 추가(2026-12-21). github.io 하위 경로라 루트 `robots.txt`는 둘 수 없음.

## 문의 폼 동작

서버가 없는 정적 페이지이므로 입력값을 `cys1@nextor.ai` 수신으로 하는 `mailto:` 링크를 만들어 사용자의 메일 앱을 엽니다. (자동 발송 아님 · 브라우저 밖으로 데이터 전송 없음)

## 참고 자료

- 사업제안서 v0.6 (11쪽): `attachments/2026-12-18/시험장_안심지키미_스마트_AI_탐지기_사업제안서v0.6-50c347b6044a49ecaf0bf19d1915a17e.pdf`
- 최신 3쪽·시연출장 배너 원본: `attachments/2026-12-18/temp_1797570734604*.jpg`, `temp_1797570744638*.jpg`
- 클린 가공 이미지 원본: `work/ai-detector-20261218/assets/`
- 홍보영상 원본: `work/ai-detector-20261218/nextor-ansimkeeper-final-v2.mp4` (1080×1920, 53MB) → 웹용 720×1280 경량본으로 변환
