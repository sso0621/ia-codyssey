# 반응형 포트폴리오 웹사이트 (이소정)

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