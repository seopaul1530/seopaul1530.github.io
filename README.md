# 삐까뻔쩍홈케어 AI/GEO 지역별 홈페이지

정적 HTML/CSS/JS 사이트입니다. `website/ppikka-homecare/` 폴더의 내용을 웹서버 루트(또는 원하는 하위 경로)에 업로드하면 바로 운영할 수 있습니다.

## 구성
- `index.html`: 메인 페이지 (브랜드 신뢰, 5대 강점, 시공 전후 갤러리, 전국 서비스 권역 허브, 이용 절차, FAQ, 상담 CTA)
- `regions/{slug}/index.html`: 지역별 전용 페이지 25곳 (광역·시 단위 17곳 + 세부 신도시·구 8곳: 인천 청라·검단·송도, 용인 기흥·수지, 화성 동탄, 성남 분당, 고양 일산)
- `assets/css/style.css`: 반응형 스타일
- `assets/js/main.js`: 모바일 메뉴, 갤러리 라이트박스, 헤더 스크롤 효과
- `assets/images/`: 촬영본 7장 + 파비콘
- `sitemap.xml`, `robots.txt`, `llms.txt`: 검색엔진·AI 크롤러 안내

## 배포 참고
- canonical, Open Graph URL, `sitemap.xml`의 기준 주소는 `https://xn--hl0bn72a9ibqyjesgiyh1vn.com/`로 작성되어 있습니다. 다른 도메인·하위 경로에 배포한다면 해당 주소로 일괄 변경해 주세요.
- 대표 연락처는 `010-5032-1530` 기준입니다.
- 이미지 파일은 용량 최적화를 위해 필요 시 WebP 변환 후 경로만 교체해도 됩니다.
- 페이지의 모든 상담 링크는 `tel:` 링크로 연결되어 있습니다.
