# 함명자 | 사람 안의 빛 — 포트폴리오

40년 소방관, 『사람 안의 빛』 저자 함명자를 **"삶을 만들어 가는 사람"** 으로 소개하는 반응형 웹사이트입니다.
책·웹 서비스·유튜브·블로그·논문처럼 직접 만든 것들을 소개합니다.

외부 라이브러리 없이 **순수 HTML / CSS / JavaScript**만으로 만들었고,
"사용자 이벤트 → 상태 변경 → 화면 업데이트" 흐름을 직접 구현하는 것을 목표로 했습니다.

- **배포 URL:** https://light-456.github.io/portfolio/
- **GitHub 저장소:** https://github.com/light-456/portfolio

## 스크린샷

| 데스크톱 | 모바일 | 다크 모드 |
| --- | --- | --- |
| ![데스크톱 화면](images/screenshot-desktop.png) | ![모바일 화면](images/screenshot-mobile.png) | ![다크 모드 화면](images/screenshot-dark.png) |

## 사용 기술

- HTML5 (시맨틱 마크업: `header`, `nav`, `main`, `section`, `article`, `footer`)
- CSS3 (CSS 변수, Flexbox, Grid, 미디어 쿼리, transition / animation)
- JavaScript ES6+ (화살표 함수, 템플릿 리터럴, 구조분해 할당, `map` / `filter` / `forEach`, `fetch` + `async/await`)
- GitHub REST API (`GET /users/light-456/repos`)
- 허용된 외부 리소스: Google Fonts(Gothic A1), Font Awesome 아이콘

## 폴더 구조

```
.
├── index.html          # 메인 페이지
├── css/
│   └── style.css       # 모바일 퍼스트 스타일 (768px / 1024px 브레이크포인트)
├── js/
│   ├── theme-init.js   # 첫 화면 렌더 전 테마 적용 (깜빡임 방지)
│   ├── papers.js       # 논문 찾기 데이터 (서지 정보 + 초록 요약)
│   ├── books.js        # 읽은 책 데이터 (블로그 책 후기 요약)
│   └── main.js         # 인터랙션, API 연동, 폼 검증 (defer 로드)
└── images/             # 프로필 그림, 책 표지, 파비콘, 스크린샷
```

## HTML 구조 설계: 시맨틱 태그를 쓴 이유와 선택 기준

### 왜 `div` 대신 시맨틱 태그를 쓰는가

- **접근성:** 스크린리더는 `header`·`nav`·`main`·`footer`를 "랜드마크"로 인식해, 사용자가 "주요 메뉴", "본문"으로 바로 건너뛸 수 있습니다. `div`만 쓰면 이 정보가 사라집니다.
- **SEO:** 검색 엔진은 `main` 안의 콘텐츠와 `h1`→`h2`→`h3` 제목 계층을 보고 페이지의 핵심 내용과 구조를 파악합니다.
- **유지보수:** 태그 이름만 봐도 역할이 드러나서, 클래스 이름에 의존하지 않고도 구조를 읽을 수 있습니다.

### 구조 설계 기준

페이지를 **"사이트 공통 영역 → 이 페이지의 본문 → 본문의 주제 단위 → 독립된 콘텐츠"** 순서로 나누고, 각 단계에 맞는 태그를 골랐습니다.

```
body
├── header            사이트 공통 상단 (로고 + 메뉴 + 테마 토글)
│   └── nav           사이트 내 이동 링크 묶음 (aria-label="주요 메뉴")
├── main              이 페이지만의 핵심 콘텐츠 (페이지에 1개)
│   ├── section#hero      인사말 + CTA       ← h1
│   ├── section#about     자기소개          ← h2
│   ├── section#skills    기술 스택 목록     ← h2
│   ├── section#projects  저장소 목록       ← h2
│   │   └── article.card  저장소 카드 1개   ← h3
│   └── section#contact   문의 폼           ← h2
└── footer            사이트 공통 하단 (저작권 + 소셜 링크)
```

| 태그 | 사용한 곳 | 선택 기준 |
| --- | --- | --- |
| `header` | 로고·메뉴·테마 토글 | 모든 섹션에 공통으로 붙는 사이트 상단 소개 영역이기 때문 |
| `nav` | 섹션 이동 링크 목록 | 페이지 안 **주요 이동 경로**의 묶음이라서. 단순 링크 모음(푸터 소셜 링크)에는 쓰지 않음 |
| `main` | Hero~Contact 전체 | 헤더·푸터를 뺀 **이 페이지 고유의 본문**. 페이지당 하나만 둠 |
| `section` | Hero, About, Skills, Projects, Contact | **제목(`h1`/`h2`)을 가진 주제 단위**이고, 내비게이션 앵커(`id`)의 목적지라서. 제목 없이 스타일용으로만 묶을 때는 `div` 사용 |
| `article` | GitHub 저장소 카드 | 페이지에서 떼어 내도 **그 자체로 의미가 완결되는 콘텐츠**(제목·설명·링크)라서. 반복되는 독립 항목에 적합 |
| `footer` | 저작권·소셜 링크 | 사이트 공통 하단 정보라서 |

함께 지킨 규칙:

- 제목은 `h1`(Hero) 1개 → 섹션마다 `h2` → 카드마다 `h3`로 건너뛰지 않고 내려갑니다.
- 기술 스택·메뉴·소셜 링크처럼 **나열된 항목은 `ul > li`** 로 표현했습니다.
- 페이지 이동은 `a`, 동작 실행(테마 전환, 메뉴 열기, 필터, 재시도)은 `button`으로 구분했습니다.
- 폼 입력은 `label for` ↔ `input id`로 연결해, 라벨을 클릭하거나 스크린리더로 읽을 때 어떤 입력인지 알 수 있게 했습니다.

## CSS 레이아웃: Flexbox와 Grid의 차이와 선택 이유

### 차이

| | Flexbox | Grid |
| --- | --- | --- |
| 방향 | **1차원**: 한 번에 가로 또는 세로 한 줄 | **2차원**: 행과 열을 동시에 |
| 크기 결정 | 콘텐츠 크기를 기준으로 공간을 나눔 (콘텐츠 우선) | 먼저 칸(트랙)을 정하고 콘텐츠를 배치 (레이아웃 우선) |
| 잘하는 일 | 한 줄 안에서 정렬, 간격 배분, 양 끝 배치 | 같은 크기의 카드를 여러 행·열로 맞춰 정렬 |

**선택 기준:** "한 줄로 늘어선 요소를 **정렬**한다" → Flexbox, "여러 행과 열의 **격자**에 맞춘다" → Grid.

### 이 프로젝트에서의 선택

| 영역 | 사용 | 이유 |
| --- | --- | --- |
| 내비게이션 (`.nav`) | Flexbox | 로고·메뉴·버튼이 **한 줄**에 놓이고, `justify-content: space-between`으로 로고는 왼쪽, 메뉴는 오른쪽에 붙이면 되므로. 항목 너비가 글자 길이에 따라 달라 콘텐츠 기준 배치가 맞음 |
| 모바일 메뉴 (`.nav__menu`) | Flexbox | 모바일에선 `column`, 768px부터 `row`로 **방향만 바꾸면** 되는 1차원 목록이라서 |
| Hero 버튼, 언어 필터 | Flexbox + `flex-wrap` | 개수가 달라지는 버튼을 가운데 정렬하고, 화면이 좁으면 다음 줄로 자연스럽게 넘기기 위해 |
| About (사진 + 글) | Flexbox | 요소가 2개뿐인 1차원 배치. 모바일 `column` → 태블릿 `row`로 방향만 전환 |
| 카드 내부, 푸터 | Flexbox | 카드 안 메타 정보(언어·별·포크)를 한 줄로 늘어놓고 줄바꿈시키는 1차원 정렬 |
| Projects 카드 목록 | Grid (`repeat(auto-fit, minmax(260px, 1fr))`) | 개수를 미리 모르는 카드를 **행과 열을 맞춰** 같은 너비로 배치해야 하므로. `auto-fit`+`minmax`가 화면 너비에 맞춰 열 수를 자동 계산해 **미디어 쿼리 없이** 1열→2열→3열로 바뀜. Flexbox로 하면 마지막 줄 카드 너비가 달라지는 문제가 생김 |
| Skills 목록 | Grid (`repeat(2→3→5, 1fr)`) | 아이콘 타일을 **같은 크기의 격자**로 맞추고, 브레이크포인트마다 열 수(모바일 2, 태블릿 3, 데스크톱 5)만 바꾸면 되므로 |

## 주요 기능

| 기능 | 설명 |
| --- | --- |
| 반응형 레이아웃 | 모바일 퍼스트. 768px(태블릿)부터 메뉴 노출, 1024px(데스크톱)에서 넓은 레이아웃 |
| 햄버거 메뉴 | 모바일에서 `classList.toggle('active')`로 메뉴 열기/닫기, 메뉴 클릭 시 자동 닫힘 |
| 부드러운 스크롤 | 내비 앵커 클릭 → `preventDefault()` 후 `scrollIntoView({ behavior: 'smooth' })` |
| 헤더 스타일 변경 | 스크롤 **60px** 이상에서 헤더 배경색 + 그림자 적용 |
| 스크롤 탑 버튼 | 스크롤 **300px** 이상에서 표시, 클릭 시 맨 위로 이동 |
| 스크롤 애니메이션 | Intersection Observer, **threshold 0.2** — 요소가 20% 보이면 나타남 |
| 다크 모드 | 토글 시 `data-theme` 변경, `localStorage`에 저장되어 새로고침 후에도 유지 |
| GitHub 프로젝트 | 로딩(스피너) / 성공(카드) / 에러(메시지 + 다시 시도) / 빈 상태 UI |
| 언어 필터 (보너스) | 저장소 언어별 필터 버튼, `array.filter()` 사용 |
| 타이핑 효과 (보너스) | Hero 섹션에 한 글자씩 입력/삭제되는 문구 |
| 시스템 다크 모드 (보너스) | 저장된 설정이 없으면 `prefers-color-scheme`을 따름 |
| 읽은 책 (뒤집히는 카드) | 읽은 책 68권. 주제 필터, 6권씩 "더 보기", 카드 클릭 시 3D로 뒤집혀 저자·출판사·감동·한 줄 평 표시 |
| 논문 찾기 | 심신통합·소방공무원 관련 논문을 낱말, 주제, 고민 버튼으로 검색. 찾는 논문이 없으면 검색어를 그대로 들고 학술 사이트로 이동 |
| 폼 유효성 검사 | 필수값, 이메일 형식, 메시지 10자 이상 검사. 에러는 각 필드 아래에 표시 |

## 기준값 (자유 변경 항목)

`js/main.js` 상단의 `CONFIG`에서 바꿀 수 있습니다.

| 항목 | 값 |
| --- | --- |
| 헤더 배경 변경 | `60px` |
| 스크롤 탑 버튼 표시 | `300px` |
| Intersection Observer threshold | `0.2` |
| API 응답 캐시 | `10분` (sessionStorage) |

## 상태 → 렌더링 흐름

1. **다크 모드:** 토글 클릭 → `theme` 상태 변경 + localStorage 저장 → `renderTheme()`가 `data-theme`와 아이콘 갱신
2. **GitHub API:** `fetchRepos()` → `projectState.status`가 `loading → success | error`로 변경 → `renderProjects()`가 섹션 다시 그림
3. **폼 검증:** `input` / `blur` 이벤트 → `formState[필드].error` 변경 → `renderField()`가 에러 메시지 표시/숨김
4. **필터:** 필터 버튼 클릭 → `projectState.filter` 변경 → 필터된 카드 목록 렌더링
5. **읽은 책:** 주제 버튼·더 보기 클릭 → `bookState.theme`·`visible` 변경 → `renderBooks()` / 카드 클릭 → `bookState.flipped` 변경 → `renderBookFlip()`
6. **논문 찾기:** 검색어 입력·주제 버튼 클릭 → `paperState.query`·`topic` 변경 → `renderPapers()`

모든 화면 변경은 "상태를 바꾸고 → 렌더 함수를 호출"하는 한 방향으로만 일어나며, 이것이 React의 `setState → render` 흐름의 기초입니다.

## GitHub API 레이트 리밋 대응

- 인증 없는 호출은 시간당 60회로 제한됩니다.
- 403 / 429 응답 또는 `x-ratelimit-remaining: 0`이면 에러 상태 UI에 한도 초과 메시지와 재시도 가능 시각을 표시합니다.
- 성공 응답은 10분간 sessionStorage에 캐시해, 개발 중 Live Server 새로고침으로 한도를 소모하지 않도록 했습니다. "다시 시도" 버튼은 캐시를 무시하고 새로 요청합니다.

## 로컬 실행

1. VS Code에서 폴더를 엽니다.
2. Live Server 확장을 설치한 뒤 `index.html`에서 **Open with Live Server**를 실행합니다.

## 배포 (GitHub Pages)

1. GitHub에 저장소를 만들고 이 폴더를 push 합니다.
2. 저장소 **Settings → Pages**에서 Source를 `Deploy from a branch`, 브랜치 `main` / `(root)`로 설정합니다.
3. 잠시 후 `https://light-456.github.io/portfolio/`에서 접속할 수 있습니다.
