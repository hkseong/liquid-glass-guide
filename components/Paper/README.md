기록이 쌓이는 곳. 상자에 담지 않고 여백과 가는 선으로만 나눈다.

```
<main class="paper">
  <div class="day"><h3>오늘</h3><span>41쪽</span></div>
  <button class="it"><span class="glyph t-pink">…</span><span class="tx"><b>이름</b><small>종류</small></span><span class="am">41쪽<small class="up">+28</small></span></button>
  <section class="sec"><header><h2>종류</h2><small>무엇과 비교</small></header>…</section>
</main>
```

- 이름과 값은 굵고 진하게, 나머지는 `small`로 흐리게. 한 줄에 진한 것은 둘까지.
- 종류 색은 `t-orange`~`t-gray` 12가지. `glyph`나 그 부모에 붙이면 아이콘과 `track` 막대가 같이 물든다.
- `glyph ask`는 사용자가 확인해야 할 것에만. `it off`는 세지 않는 기록(지우지 말고 흐리게 남긴다).
