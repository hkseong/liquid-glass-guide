묻거나 고칠 때 아래에서 올라오는 시트, 한 줄 알림, 버튼에서 자라나는 메뉴.

```
const body = LiquidGlass.sheet("기록", `<label class="fieldrow">책<input class="field"></label><button class="primary">저장</button>`);
LiquidGlass.closeSheet();
LiquidGlass.toast("지웠어요", () => restore());   // 두 번째 값을 주면 '되돌리기'가 붙는다
LiquidGlass.menu(button, [["12", "12월", "377쪽"]], "12", key => {});
```

- 본문은 HTML로 들어간다. 사용자가 적은 글은 반드시 `LiquidGlass.esc()`로 감싼다.
- 손잡이와 제목 줄을 끌어 내리면 닫힌다. 본문 위에서는 스크롤만 된다.
- 열린 채로 `sheet()`를 다시 부르면 다음 내용으로 넘어간다. 여러 건을 차례로 물을 때 쓴다.
- "정말 지울까요?"를 묻는 대신 지우고 되돌리기를 준다. 되돌릴 수 없는 일만 묻는다.
