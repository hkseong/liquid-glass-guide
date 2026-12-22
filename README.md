# 리퀴드 글라스 앱 디자인 가이드

화면은 두 층이다. 내용은 반투명 카드에 담고, 누르는 것은 그 위에 뜬 맑은 유리로 만든다. 움직임은 부드럽고 약간 통통 튀되, 읽는 것을 방해하면 줄인다.

## 원칙

1. **유리는 조작 요소의 재질이다.** 상단 바, 탭 바, 선택 박스가 유리다. 카드는 뒤가 은은하게 비치는 정도(`card`)에서 멈춘다.
2. **상자 안에 상자를 겹치지 않는다.** 카드 안에서는 여백과 `line` 한 줄로 나눈다. 타일은 짧은 숫자 몇 개를 나란히 둘 때만 쓴다.
3. **누르면 화면이 덜컥거리지 않는다.** 모드나 기간을 바꿔도 카드 높이는 같다. 숨길 것은 자리를 남기고, 빈자리는 짧은 설명으로 채운다.
4. **글자는 어떤 순간에도 한 벌만 보인다.** 유리 박스가 움직이는 동안에도 겹치거나 번지거나 깜빡이지 않는다.
5. **스크롤은 확실하게 있거나 아예 없다.** 몇 px만 움직이는 화면을 만들지 않는다.
6. **움직임은 한 번, 천천히.** 두근은 탭마다 한 번이면 된다.

## 글

- 한국어 존댓말, 짧은 명사구. 탭 이름은 두 글자로 맞춘다: 홈 · 보유 · 종목 · 기록.
- 이름은 그 안에 무엇이 있는지 바로 말한다. "차트" 대신 "종목", "월간" 대신 "기록".
- 조작 방법을 길게 설명하지 않는다. "1초간 유지" 대신 "동기화"와 차오르는 고리로 보여 준다.
- 이모지는 쓰지 않는다. 부연 설명은 제목 옆 작은 `i` 버튼에 넣는다.

## 색

- 글자는 `ink`, 보조는 `sub`. 의미가 있는 색은 `up`, `down`과 차트 계열색뿐이다.
- `up`은 빨강, `down`은 파랑이다(한국식). 해외 사용자용 앱이면 의미를 먼저 확인한다. 색만으로 알리지 않고 +/− 기호를 붙인다.
- 스위치는 자기가 켜는 선의 색으로 차오른다.
- 배경의 `blob1`~`blob4`는 유리가 비칠 거리를 주려고 있다. 글자나 버튼에 쓰지 않는다.
- 라이트와 다크를 항상 같이 만든다. 사용 중에 테마가 바뀌면 차트 색도 다시 칠한다.

## 글꼴

- Pretendard Variable 한 가족만 쓴다. 숫자는 `font-feature-settings: "tnum"`으로 폭을 맞춘다.
- 글꼴 파일은 여기에 들어 있지 않다. 웹에서는 Pretendard 1.3.9의 가변 dynamic subset 스타일시트를 불러오고, 없으면 시스템 한글 글꼴로 보인다.
- 한 화면에 `hero-number`는 하나만.

## 간격과 모서리

- 간격은 4 · 8 · 12 · 16 · 20 · 24(`s1`~`s6`)에서만 고른다. 카드 안쪽은 `pad`, 카드 사이는 `gap`.
- 누르는 것은 전부 캡슐(`r-pill`). 카드 안 상자는 **바깥 반경 − 안쪽 여백**(`r-inner`)으로 모서리를 나란히 맞춘다.

## 아이콘

- 24×24 칸의 선 아이콘. 끝과 모서리는 둥글게, 굵기 2~2.2, 색은 `currentColor`.
- 탭 바에서는 29px, 작아진 탭 바에서는 30px, 상단 버튼에서는 18px.
- 로고는 없다. 앱 이름은 `app-name`으로 적는다.

## 상태

- 선택: `ink` 글자에 굵기 600. 누르는 중: 0.94배로 살짝 눌림. 유리 박스가 있는 버튼 묶음은 박스가 대신 반응하므로 눌림 효과를 넣지 않는다.
- 탭할 때의 회색 깜빡임은 끈다(`-webkit-tap-highlight-color: transparent`).
- 키보드 초점은 `ink` 2px 테두리. 알약 선택칸은 눌러서 열 때 테두리를 그리지 않고 키보드일 때만 그린다.
- 접근성 설정을 따른다: 동작 줄이기면 스프링 없음, 투명도 줄이기면 `panel` 불투명, 대비 높이기면 `sub` 테두리.

## 쓰는 법

```html
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="components/bundle.css">
<script src="components/bundle.js"></script>
```

- 라이브러리는 필요 없다. 스크립트를 넣으면 `window.LiquidGlass`가 생기고, 함수 목록은 `components/index.d.ts`에 있다.
- 다크는 `<html data-theme="dark">`로 켠다. 시스템 설정을 따르게 하려면 `prefers-color-scheme`이 바뀔 때 이 속성을 바꾼다.
- 유리 배경이 필요한 화면은 `body`에 `lg-bg` 클래스를 준다.
- `index.html`을 열면 부품을 한눈에 볼 수 있다.
- 값을 바꿀 때는 `tokens.json`과 `tokens.css`를 함께 고친다.

## 문서

- [유리 만들기](docs/glass.md)
- [움직임](docs/motion.md)
- [화면 구성](docs/layout.md)
- [겪었던 문제와 해결](docs/pitfalls.md)
- [마지막 점검](docs/checklist.md)
- 부품: [GlassCard](components/GlassCard/README.md) · [TopBar](components/TopBar/README.md) · [SegmentedControl](components/SegmentedControl/README.md) · [TabBar](components/TabBar/README.md) · [Switch](components/Switch/README.md) · [Chips](components/Chips/README.md) · [ListRow](components/ListRow/README.md) · [PullToSync](components/PullToSync/README.md)
