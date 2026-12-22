맨 위에서 당겨 0.5초 버티고 놓으면 새로 받는 동작과 그 알림.

```
LiquidGlass.pullToSync({ onSync: async () => { await reload(); }, canStart: () => loggedIn })
```

- `onSync`가 `false`를 돌려주거나 오류를 내면 "동기화 실패"로 끝난다.
- 알림은 상태 표시줄 바로 아래, 상단 바 위 빈자리에 뜬다.
- 손가락 전용 동작이므로 새로고침 버튼도 따로 둔다.
- 초록 고리만으로 알리지 않고 문구를 같이 바꾼다.
