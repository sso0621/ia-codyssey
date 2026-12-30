# 반응형 포트폴리오 웹사이트 (이소정)

https://sso0621.github.io/ia-codyssey/portfolio/

순수 HTML, CSS, JavaScript만으로 구현한 반응형 포트폴리오 웹사이트입니다.  
"사용자 이벤트 → 상태 변경 → 화면 업데이트" 흐름을 이해하고, GitHub API 연동을 통해 비동기 상태(로딩/성공/에러/빈 상태)를 처리했습니다.


## 사용 기술
- HTML5 (시맨틱 마크업)
- CSS3 (CSS 변수, Flexbox, Grid, 모바일 퍼스트 반응형)
- JavaScript (ES6+, DOM 조작, Fetch API, async/await, Intersection Observer, localStorage)

## 주요 기능 및 설정 기준값
- **다크 모드:** 토글 버튼 클릭 시 테마 전환 및 `localStorage` 저장
- **네비게이션 스타일 변경:** 스크롤 `60px` 이상일 때 배경색 및 그림자 적용
- **스크롤 탑 버튼:** 스크롤 `300px` 이상일 때 버튼 표시
- **스크롤 애니메이션:** `IntersectionObserver` 임계값(`threshold`) `0.2` 적용
- **GitHub API 연동:** `https://api.github.com/users/sso0621/repos` 호출 및 로딩/성공/에러/빈 상태 UI 처리
- **Contact 폼 유효성 검사:** 필수값 및 이메일 형식 검증

## 스크린샷
### 데스크톱
![데스크톱 화면](images/desktop.png)

### 다크 모드
![다크 모드 화면](images/dark.png)

### 모바일
![모바일 화면](images/mobile.png)


## 설계 기준 및 구현 이유

### 1. 시맨틱 태그 선택 이유
- `header` / `nav`: 상단 고정 로고와 섹션 이동 메뉴를 명확히 구분해 접근성과 검색 엔진 최적화(SEO)를 높이기 위해 사용했습니다.
- `main`: 페이지의 핵심 콘텐츠 영역임을 명시하기 위해 Hero부터 Contact까지 감쌌습니다.
- `section`: Hero, About, Skills, Projects, Contact 등 독립적인 주제별 구획을 나누기 위해 사용했습니다.
- `article`: GitHub API로 불러오는 개별 프로젝트 카드는 각각 독립된 정보 단위이므로 `article`로 구성했습니다.
- `footer`: 저작권 정보와 소셜 링크 등 페이지 하단 부가 정보를 담기 위해 사용했습니다.

### 2. CSS 변수(`:root`)에 색상과 폰트를 함께 묶은 이유
- 색상(`--bg-color`, `--text-color` 등)과 폰트(`--font-main`)를 `:root` 변수로 중앙 관리하면, 다크 모드 전환 시 `[data-theme="dark"]`에서 값만 덮어써서 전체 화면에 일관되게 반영할 수 있고, 추후 디자인 변경 시 수정 범위를 최소화할 수 있습니다.

### 3. 인라인 이벤트 대신 `addEventListener`를 사용한 이유와 이벤트 위임
- HTML(구조)과 JavaScript(동작)를 분리해 유지보수성을 높이기 위해 인라인 `onclick` 대신 `addEventListener`를 사용했습니다. 하나의 요소에 여러 이벤트를 유연하게 연결할 수 있습니다.
- **이벤트 위임(Event Delegation) 활용 기준과 장점:** GitHub API로 불러오는 프로젝트 카드나 `다시 시도` 버튼처럼 **동적으로 생성·삭제되는 요소**나 **많은 자식 요소에 같은 이벤트를 연결해야 할 때**는 개별 요소마다 리스너를 붙이지 않고 상위 부모 요소(`#project-list` 등)에 리스너를 한 번만 등록해 처리할 수 있습니다. 이를 통해 메모리 사용량을 줄이고, 요소가 추가될 때마다 리스너를 다시 연결해야 하는 번거로움을 없애 유지보수성을 높일 수 있습니다.

### 4. Flexbox와 Grid 선택 기준
- **Flexbox:** 상단 네비게이션(`.nav`), 버튼 그룹(`.hero-buttons`) 등 **1차원(가로 또는 세로 한 방향)** 정렬이 필요한 곳에 사용했습니다.
- **Grid:** Projects 섹션(`.project-grid`)처럼 화면 크기에 따라 행과 열이 자동으로 재배치되는 **2차원 카드 레이아웃**에 `repeat(auto-fit, minmax(260px, 1fr))`을 적용해 사용했습니다.

### 5. 모바일 퍼스트(Mobile-First) 채택 이유
- 모바일 환경의 작은 화면과 제한된 성능에 맞춰 가벼운 기본 스타일을 먼저 로드하고, `@media (min-width: 768px)`, `1024px` 미디어쿼리로 태블릿·데스크톱 레이아웃을 확장하는 방식으로 불필요한 스타일 덮어쓰기를 줄이고 렌더링 효율을 높였습니다.

### 6. 보너스 미션 구현 및 상태 관리
- **초기 테마 결정 로직:** `localStorage.getItem('theme') || 'light'`로 저장된 설정을 우선 적용하고, 없으면 라이트 모드로 시작합니다.
- **저장소 선별 기준 (`filter`):** `repos.filter((repo) => !repo.fork)`를 통해 포크(fork)된 저장소를 제외하고 직접 작성한 저장소만 렌더링합니다.
- **비동기 분기 처리 (`try/catch/finally`):** `try`에서 `response.ok`로 정상 응답 여부를 확인하고(403 레이트 리밋 포함), `catch`에서 `state.error`를 갱신해 에러 메시지와 재시도 버튼을 표시하며, `finally`에서 `state.isLoading`을 해제하고 화면을 갱신합니다.
- **파일 책임 분리:** `index.html`(시맨틱 구조), `css/style.css`(디자인·반응형·다크 모드 변수), `js/script.js`(상태 관리·이벤트·API 연동)로 역할을 분리해 유지보수성을 높였습니다.
