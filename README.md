# 👾 Let's start the Weather Monster Game!

## Weather Monster (skala-vue) Overview

Weather Monster는 사용자가 원하는 도시의 날씨 정보를 조회하고 관리할 수 있는 Vue 3 기반 날씨 웹 애플리케이션입니다.

픽셀 게임 스타일의 UI를 적용하여 날씨 조회 과정을 게임을 플레이하는 경험처럼 표현했습니다.

- Framework: Vue 3 + Vite
- State Management: Pinia
- Routing: Vue Router
- API: OpenWeather API
- UI: NES.css
- Icons: Font Awesome

## 구현한 기능 목록

- OpenWeatherMap API로 다수 도시의 실시간 날씨 정보를 조회
- 검색 기능으로 원하는 도시 날씨 추가 조회 (목록에 없는 도시도 검색 가능)
- 픽셀 게임 스타일 UI와 NES 스타일 커서 적용
- Vue Router로 Home과 About 페이지 분리
- `gh-pages`를 사용해 GitHub Pages로 배포

## 실행 방법

```sh
npm install
npm run dev
```

### 배포 빌드

```sh
npm run build
```

### GitHub Pages 배포

```sh
npm run deploy
```

### ESLint 검사

```sh
npm run lint
```

## 4일간 어려웠던 점과 해결 과정

1. `nes.css`를 가져오면 커서와 글꼴이 변경되어 원하지 않는 스타일이 적용됨
   - `main.css`에 `font-family: 'Courier New', Courier, monospace !important;`를 추가하여 원하는 폰트와 기본 커서를 복원했습니다.
2. 배포 스크립트가 없어서 자동 배포가 곤란했음
   - `gh-pages` 패키지를 설치하고 `predeploy`, `deploy` 스크립트를 추가했습니다.
3. Vue Router 경로가 GitHub Pages 배포 경로와 충돌할 수 있음
   - `vite.config.js`에 `base: '/skala-vue/'`를 설정해 GitHub Pages에서 올바르게 라우팅되게 했습니다.

## 셀프 코드 리뷰

- 컴포넌트가 한 가지 역할만 하고 있나요?
  - `WeatherCard`, `SearchBar`, `UnitToggler` 등 컴포넌트가 각각 UI와 기능을 분리해 단일 책임을 지키려 했습니다.
- 굳이 반응형으로 만들지 않아도 되는 부분까지 남용하지 않았나요?
  - 모든 데이터를 반응형으로 만들기보다 실제 UI 변경이 필요한 데이터만 ref, computed를 사용했습니다.
- API 요청 중 실패 상황을 사용자가 알 수 있게 처리했나요?
  - 검색 중 로딩 상태와 실패 시 콘솔 로그를 남겼습니다. 또한, API 요청 상태를 관리하여 아래와 같이 표시하도록 처리했습니다.
    요청 중 → Loading UI 표시
    요청 성공 → 날씨 정보 표시
    요청 실패 → 오류 안내 화면 표시
- 변수 혹은 함수 이름만 보고 무엇을 하는지 알 수 있나요?
  - `getCurrentWeather`, `searchWeather`, `weatherList` 같은 이름을 사용해 의도를 알기 쉽게 작성했습니다.
