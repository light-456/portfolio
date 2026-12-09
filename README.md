# light-456 Portfolio

외부 라이브러리 없이 **순수 HTML / CSS / JavaScript**만으로 만든 반응형 포트폴리오 웹사이트입니다.
"사용자 이벤트 → 상태 변경 → 화면 업데이트" 흐름을 직접 구현하는 것을 목표로 했습니다.

- **배포 URL:** https://light-456.github.io/portfolio/
- **GitHub 저장소:** https://github.com/light-456/portfolio

## 스크린샷

| 데스크톱 | 모바일 | 다크 모드 |
| --- | --- | --- |
| ![데스크톱 화면](images/screenshot-desktop.png) | ![모바일 화면](images/screenshot-mobile.png) | ![다크 모드 화면](images/screenshot-dark.png) |

> 스크린샷 파일은 `images/` 폴더에 위 이름으로 저장하면 표시됩니다.

## 사용 기술

- HTML5 (시맨틱 마크업: `header`, `nav`, `main`, `section`, `article`, `footer`)
- CSS3 (CSS 변수, Flexbox, Grid, 미디어 쿼리, transition / animation)
- JavaScript ES6+ (화살표 함수, 템플릿 리터럴, 구조분해 할당, `map` / `filter` / `forEach`, `fetch` + `async/await`)
- GitHub REST API (`GET /users/light-456/repos`)
- 허용된 외부 리소스: Google Fonts(Noto Sans KR, JetBrains Mono), Font Awesome 아이콘

## 폴더 구조

```
.
├── index.html          # 메인 페이지
├── css/
│   └── style.css       # 모바일 퍼스트 스타일 (768px / 1024px 브레이크포인트)
├── js/
│   ├── theme-init.js   # 첫 화면 렌더 전 테마 적용 (깜빡임 방지)
│   └── main.js         # 인터랙션, API 연동, 폼 검증 (defer 로드)
└── images/             # 프로필 일러스트, 파비콘, 스크린샷
```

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
