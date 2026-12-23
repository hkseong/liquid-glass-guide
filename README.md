# 리퀴드 글라스 앱 디자인 가이드

> 중요한 것은 잉크로 남고, 기록은 종이에 쌓이고, 손은 유리를 만진다.

개인용 웹앱을 만들 때 가져다 쓰는 디자인 철학, 색과 간격, 부품, 견본 앱. 라이브러리 없이 HTML·CSS·JS만 쓴다.

**이 가이드는 참고만 한다.** 원칙과 손맛은 따르되, 견본의 생김새는 베끼지 않는다. 앱마다 그 앱만의 디자인을 새로 만든다. 방법은 **[앱마다 자기 얼굴](docs/identity.md)**에 있다.

| 재질 | 담는 것 | 부품 |
| --- | --- | --- |
| **잉크** | 요약 하나. 큰 숫자, 문장 한 줄, 막대 하나 | [Ink](components/Ink/README.md) |
| **종이** | 기록과 목록. 상자 없음 | [Paper](components/Paper/README.md) |
| **유리** | 누르는 것만 | [Dock](components/Dock/README.md) · [Sheet·알림·메뉴](components/Sheet/README.md) · [SegmentedControl](components/SegmentedControl/README.md) |

왜 이렇게 하는지는 **[디자인 철학](docs/philosophy.md)**에 있다. 부품보다 먼저 읽는다. 위 표의 모습은 한 가지 보기이고, 앱에 따라 달라져도 된다.

## 새 앱에 쓰는 순서

1. **묻는 것 셋을 적는다.** 이 앱을 왜 여는지 세 가지 안으로. 탭과 화면의 순서가 여기서 나온다.
2. **앱의 얼굴을 정한다.** 그 앱에만 있는 것에서 첫 화면, 색, 대표 그림을 꺼낸다([앱마다 자기 얼굴](docs/identity.md)). 서로 다른 안을 셋 그려 보고, 견본과 닮은 것은 버린다.
3. **부품을 가져간다.** `tokens.css`, `components/bundle.css`, `components/bundle.js`를 새 프로젝트로 복사한다. `starter/`는 부품이 어떻게 움직이는지 보는 용도다. 화면을 그대로 가져가지 않는다.
4. **요약을 채운다.** 탭마다 큰 숫자 하나, 문장 하나, 그림 하나. 셋을 못 정하겠으면 1번으로 돌아간다. 한 색으로 갈 앱이면 `--hue` 숫자만 바꿔도 글자 대비가 4.5:1 이상으로 맞춰진다.
5. **종이를 채운다.** 기록은 날짜별로, 비교는 구역(`sec`)별로. 카드에 담지 않는다.
6. **유리를 얹는다.** 탭 2~4개, 동그란 버튼 하나, 고칠 때는 시트.
7. **[마지막 점검](docs/checklist.md)**을 한다. 막히면 [겪었던 문제](docs/pitfalls.md)를 먼저 찾는다.

가져간 파일은 그 앱의 것이다. 이 저장소를 불러다 쓰지 않으므로, 여기를 고쳐도 이미 만든 앱은 바뀌지 않는다. 앱을 만들다 더 나은 방법을 찾으면 여기에 옮겨 적는다.

AI에게 맡길 때는 이렇게 말하면 된다.

> 이 저장소의 README.md, docs/philosophy.md, docs/identity.md를 읽고 ○○ 앱을 만들어줘. 가이드는 참고만 하고, starter의 화면을 베끼지 말고 이 앱만의 디자인을 만들어줘. 먼저 서로 다른 첫 화면을 세 가지 제안해줘. 누르는 부품은 components/bundle을 쓰되 생김새는 앱에 맞게 바꾸고, 끝나면 docs/checklist.md대로 확인해줘.

## 최소한의 틀

부품이 돌아가는 데 필요한 뼈대다. 이 배치가 정답이라는 뜻은 아니다.

```html
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="bundle.css">
<style>:root { --hue: 250; }</style>
<body class="lg-app">
  <div class="shell">
    <div class="deep"><header class="dbar">…</header><div class="hero">…</div><div class="strip stick">…</div></div>
    <main class="paper">…</main>
  </div>
  <div class="fade"></div>
  <div class="dock"><nav id="tabs"></nav><button class="orb">…</button></div>
  <script src="bundle.js"></script>
</body>
```

- 스크립트를 넣으면 `window.LiquidGlass`가 생긴다. 함수 목록은 [components/index.d.ts](components/index.d.ts).
- 다크는 `<html data-theme="dark">`. 시스템 설정을 따르려면 `LiquidGlass.followTheme()`.
- `index.html`을 브라우저로 열면 견본 앱과 부품을 한눈에 볼 수 있다.

## 색

| 이름 | 쓰임 |
| --- | --- |
| `ink` `sub` | 중요한 글자, 곁들인 글자 |
| `deep` `lit` | 잉크 바탕, 잉크 위의 강조 |
| `paper` `fill` `fill2` `line` | 종이, 그 위의 옅은 면과 선 |
| `tint` `on-tint` | 주 버튼과 고른 것 |
| `up` `down` | 늘었음(빨강), 줄었음(파랑). 한국식이므로 해외용이면 먼저 확인한다 |
| `warn` | 사용자가 확인할 것에만 |
| `t-orange` … `t-gray` | 종류 색 12가지 |

위 네 줄은 `--hue`를 따라 바뀌고, 뜻이 있는 색(`up` `down` `warn` `t-*`)은 앱이 달라도 그대로다. 값을 바꿀 때는 `tokens.css`와 `tokens.json`을 함께 고친다. `tokens.json`에는 `--hue: 285`일 때의 값이 적혀 있다.

## 글꼴, 간격, 아이콘

- Pretendard Variable 한 가족. 숫자는 `tnum`으로 폭을 맞춘다. 파일은 들어 있지 않으므로 웹에서 1.3.9 가변 subset을 불러온다.
- 간격은 4 · 8 · 12 · 16 · 20 · 24(`s1`~`s6`)에서만. 화면 좌우는 `side`.
- 누르는 것은 전부 캡슐이나 원. 누를 자리는 44px 이상.
- 아이콘은 24×24 선 아이콘, 끝은 둥글게, 굵기 1.8~2.1, 색은 `currentColor`.

## 대시보드라면

서로 다른 지표 여럿을 PC 한 화면에 늘어놓는 앱에는 카드 방식이 낫다. `body`에 `lg-app` 대신 `lg-bg`를 주고 [GlassCard](components/GlassCard/README.md)와 [TopBar](components/TopBar/README.md)를 쓴다. 한 앱에서 두 방식을 섞지 않는다.

## 문서

- [디자인 철학](docs/philosophy.md) · [앱마다 자기 얼굴](docs/identity.md) · [화면 구성](docs/layout.md) · [유리 만들기](docs/glass.md) · [움직임](docs/motion.md) · [첫 모습과 실루엣](docs/loading.md) · [겪었던 문제와 해결](docs/pitfalls.md) · [마지막 점검](docs/checklist.md)
- 그 밖의 부품: [TabBar](components/TabBar/README.md) · [Switch](components/Switch/README.md) · [Chips](components/Chips/README.md) · [ListRow](components/ListRow/README.md) · [PullToSync](components/PullToSync/README.md)
