# 틱택토

친구와 한 기기에서 번갈아 두는 2인용 틱택토 게임입니다. [웹에서 바로 플레이](https://jinkangjun11.github.io/tictactoe/)할 수 있으며, 라운드 점수는 브라우저의 `localStorage`에 저장됩니다.

## 실행

로컬에서 실행할 때는 프로젝트 폴더에서 간단한 웹 서버를 켜고 주소를 엽니다 (ES modules를 사용하므로 파일을 직접 열지 마세요).

```sh
python -m http.server 8000
```

그다음 `http://localhost:8000`에 접속하세요.

## 기능

- X/O 차례 표시 및 3칸 연속 승리 판정
- 무승부와 승리 조합 강조
- 라운드 점수 저장, 다음 라운드, 점수 초기화
- 키보드 조작 가능한 버튼과 화면 낭독기 상태 알림
- 모바일 대응 레이아웃

## 테스트

Node.js 18 이상에서 실행:

```sh
npm test
```

## 기술

바닐라 JavaScript (ES modules), HTML, CSS. 게임 규칙은 `src/game.js`에 분리되어 있습니다.
