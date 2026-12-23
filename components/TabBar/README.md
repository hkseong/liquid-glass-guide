폰 화면 아래에 떠 있는 유리 탭 바. 탭하면 천천히 한 번 두근하고, 내리면 아이콘만 남는다.

```
const nav = LiquidGlass.tabBar(el, items, "home", key => { LiquidGlass.holdShrink(nav); show(key); });
LiquidGlass.shrinkOnScroll(nav);
```

- 탭은 3~5개, 이름은 두 글자.
- `items`는 `[key, "<svg>…</svg><span>이름</span>"]`.
- 탭을 바꾸며 스크롤 위치를 되돌리기 직전에 `holdShrink`를 부른다.
- 본문 아래에 탭 바 높이 68px과 10px의 여유를 둔다.
- 동그란 버튼과 나란히 두려면 [Dock](../Dock/README.md)에 넣는다. 카드 방식의 PC 화면에서는 쓰지 않는다.
