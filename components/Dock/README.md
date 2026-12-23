탭 바와 그 옆에 따로 떨어진 동그란 버튼 하나. 자주 하는 일 하나(찾기나 적기)를 동그라미에 둔다.

```
<div class="fade"></div>
<div class="dock"><nav id="tabs"></nav><button class="orb" aria-label="적기">…</button></div>
const nav = LiquidGlass.tabBar(tabs, items, "log", key => { LiquidGlass.holdShrink(nav); show(key); });
LiquidGlass.shrinkOnScroll(nav);
```

- 탭은 2~4개. 할 일이 있을 때만 뜨는 것은 탭이 아니라 화면 맨 위의 `todo` 한 줄로.
- `fade`가 아래쪽 글자를 종이색으로 흐려 줘서 유리 밑이 어지럽지 않다.
- 넓은 화면에서는 왼쪽 잉크 아래로 저절로 옮겨 간다.
