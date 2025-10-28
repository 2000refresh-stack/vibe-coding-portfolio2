# Squarespace Template Selector

Squarespace 스타일의 템플릿 선택 페이지 웹사이트입니다.

## 📁 파일 구조

```
HTML-CSS-JS-DEMO/
├── index.html              # 메인 HTML 파일
├── README.md               # 프로젝트 설명서
├── css/                    # CSS 폴더
│   ├── reset.css          # 기본 리셋 및 그리드 레이아웃
│   ├── header.css         # 상단 헤더 (검은 배경)
│   ├── sidebar.css         # 왼쪽 사이드바 메뉴
│   ├── preview.css         # 오른쪽 미리보기 영역
│   └── responsive.css      # 반응형 디자인
└── js/                     # JavaScript 폴더
    ├── animations.js      # 페이지 로드 애니메이션
    ├── interactions.js    # 사용자 인터랙션
    └── script.js          # 메인 파일 (선택사항)
```

## ✨ 디자인 특징

### 레이아웃
- **상단 헤더 (검은색 배경)**:
  - 왼쪽: Squarespace 로고 ('S' + "SQUARESPACE")
  - 중앙: PRODUCTS, TEMPLATES, RESOURCES 메뉴 (드롭다운 아이콘 포함)
  - 오른쪽: LOG IN 링크, GET STARTED 버튼

- **왼쪽 사이드바**:
  - 검은색 배경
  - 웹사이트 카테고리 목록
  - 현재 선택: "Portfolio" (흰색, 밑줄)
  - 하단: "EXPLORE ALL TEMPLATES" 링크

- **오른쪽 미리보기**:
  - 흰색 카드 형태의 미리보기
  - 상단 네비게이션: "KEVIN MATSUYA" + Overview/People/Things/Contact
  - 메이슨리 그리드 레이아웃의 이미지 갤러리 (8개 이미지)

### 색상 팔레트
- 배경: 검은색 (#000)
- 헤더/사이드바: 검은색 (#000)
- 미리보기 카드: 흰색 (#fff)
- 텍스트: 흰색 (#fff), 회색 (#999)
- 버튼: 흰색 배경에 검은 텍스트
- 활성 링크: 흰색

## 📱 반응형 디자인

### 데스크톱 (1024px 이상)
- 2열 그리드 레이아웃 (사이드바 + 미리보기)
- 왼쪽 사이드바 300px 너비
- 오른쪽 메이슨리 그리드 (2열)

### 태블릿 (768px ~ 1024px)
- 사이드바 250px로 축소
- 미리보기 그리드 2열 유지

### 모바일 (768px 이하)
- 사이드바 숨김
- 미리보기 전면 표시
- 그리드를 1열로 변경
- 헤더 메뉴는 햄버거 아이콘으로

## 🚀 사용 방법

1. `index.html` 파일을 브라우저에서 엽니다
2. 바로 웹사이트가 표시됩니다

## 📝 파일별 역할

### CSS 파일들
- **reset.css**: 기본 리셋 및 메인 그리드 레이아웃
- **header.css**: 검은색 헤더, 로고, 네비게이션 링크, GET STARTED 버튼
- **sidebar.css**: 왼쪽 카테고리 메뉴, 활성 상태 스타일
- **preview.css**: 미리보기 카드, 네비게이션, 메이슨리 이미지 그리드
- **responsive.css**: 모든 반응형 미디어 쿼리

### JavaScript 파일들
- **animations.js**: 그리드 이미지 순차 페이드인 애니메이션
- **interactions.js**: 사이드바 클릭 이벤트, 이미지 호버 효과, 스크롤 효과

## 🎨 주요 기능

### 애니메이션
- 페이지 로드시 그리드 이미지 순차 등장
- 이미지 호버시 확대 효과

### 인터랙션
- 사이드바 메뉴 클릭으로 활성 상태 변경
- 이미지 호버시 z-index 조정으로 겹침 효과
- 스크롤시 헤더 반투명 효과

## 🔧 커스터마이징

### 텍스트 변경
`index.html`에서 텍스트를 직접 수정하세요.

### 이미지 교체
`index.html`의 이미지 URL을 교체하세요. Unsplash의 다양한 이미지 URL을 사용하거나 자신의 이미지 경로를 지정하세요.

### 색상 변경
각 CSS 파일에서 색상 코드를 수정하세요.

## 🌐 브라우저 호환성

- Chrome (권장)
- Firefox
- Safari
- Edge

## 💡 기술 스택

- **HTML5**: 시맨틱 마크업
- **CSS3**: Grid, Flexbox, Transitions
- **Vanilla JavaScript**: 순수 JS로 구현 (프레임워크 없음)

## 📌 참고사항

- 이 프로젝트는 교육 목적으로 제작되었습니다
- 실제 Squarespace 웹사이트의 간소화된 버전입니다
- 이미지는 Unsplash를 통해 제공되며 placeholder 이미지가 사용됩니다

