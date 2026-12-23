화면 위쪽의 요약 한 덩어리. 큰 숫자 하나, 문장 한 줄, 만질 수 있는 막대 하나만 둔다. 요약을 담는 한 가지 방법이다. 모든 앱이 이 모습일 필요는 없다([앱마다 자기 얼굴](../../docs/identity.md)).

```
<div class="deep">
  <header class="dbar"><button class="gbtn">12월</button><span class="peek">377쪽</span></header>
  <div class="hero"><p class="big">377<em>쪽</em></p><p class="say">지난달보다 <b class="down">208쪽 덜</b> 읽었어요</p></div>
  <div class="strip stick"><div id="bars"></div></div>
</div>
LiquidGlass.foldOnScroll(hero);
LiquidGlass.bars(el, { values, now, ticks, text: i => "…", onPick: (i, done) => {} });
```

- 라이트에서도 다크에서도 어둡다. 흐림을 쓰지 않는 단색이라 아이폰 상태 표시줄 밑에서도 안전하다.
- `strip`에 `stick`을 붙이면 내려도 막대가 남고, 숫자는 `peek`으로 줄어든다.
- 막대는 문지르고, 화살표 키로도 움직인다. 한 값이 너무 크면 상한을 두고 위를 끊어 표시한다.
