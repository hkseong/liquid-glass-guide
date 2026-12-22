선이나 표시 하나를 켜고 끄는 스위치. 켜면 그 대상의 색으로 차오른다.

```
<button class="swt" style="--c:var(--avg)">평단<i></i></button>
LiquidGlass.toggle(btn, true, on => { … })
```

- `--c`에 켜지는 대상의 색을 준다.
- 결과가 바로 화면에 보이는 것에만 쓴다.
- 꺼짐을 취소선이나 흐린 글자만으로 표현하지 않는다.
