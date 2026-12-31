# suneung-planner

2028학년도 수능(2027년 11월 18일)을 혼자 준비하는 도구 두 가지. 빌드 과정이 없는 웹 컴포넌트다.

- `<suneung-planner>`: 등급 차이로 만드는 47주 계획과 성적 추적
- `<suneung-game>`: 개념 수업, 문제, 실험, 듣기, 복습, 기출 채점, 실전 모의고사가 든 공부 게임 "시장 2층 수능반"

`index.html`은 둘을 합친 페이지다. https://kimjubo.github.io/suneung-planner/ 에서 바로 쓸 수 있다.

## 화면째 붙이기

`planner.js`와 `core.js`를 같은 폴더에 두고 불러온다.

```html
<script type="module" src="./suneung-planner/planner.js"></script>
<suneung-planner></suneung-planner>
```

| 속성 | 값 | 설명 |
|---|---|---|
| `view` | `week` `roadmap` `scores` `check` | 처음 보여 줄 화면 |
| `theme` | `light` `dark` | 없으면 기기 설정을 따른다 |
| `routing` | `hash` | 화면 이동을 주소의 #에 반영한다. 플래너만 있는 페이지에서만 쓴다 |
| `storage-key` | 문자열 | localStorage 키. 기본값 `suneung28` |

```js
const el = document.querySelector('suneung-planner');
el.go('scores');
el.state;                                  // 현재 기록의 복사본
el.addEventListener('planner-change', e => console.log(e.detail));
```

속성은 태그가 페이지에 붙을 때 한 번 읽는다. `theme`만 나중에 바꿔도 바로 적용된다.

## 저장소 바꾸기

기본은 이 브라우저의 localStorage다. 서버에 저장하려면 페이지에 붙이기 전에 `storage`를 넣는다. 이때 localStorage는 쓰지 않는다. `load`는 저장한 값을 그대로 돌려주고, 처음이면 `null`을 준다.

```js
import './suneung-planner/planner.js';
const el = document.createElement('suneung-planner');
el.storage = { load: async () => fetchMyPlan(), save: async data => saveMyPlan(data) };
document.body.append(el);
```

`load`가 실패하면 기존 기록을 덮어쓰지 않도록 저장을 멈춘다.

## 저장 파일

`index.html`의 "저장 파일"에서 게임과 플래너 기록을 JSON 파일 하나로 내려받고 다시 불러온다. 파일을 만들고 검사하는 코드는 `save.js`의 `pack`, `unpack`이다.

## 쉬운 개념 설명

단원마다 개념 메뉴가 있고, 하나를 누르면 그림과 쉬운 풀이가 한 장에 나온다. 글과 그림은 `game/data/easy`에 있고 단원을 열 때 불러온다. 그림은 `game/pic.js`의 함수로 그린다. 고친 뒤에는 `node tools/check-easy.mjs game/data/easy/파일이름.js`로 빠진 내용, 수식 오류, 그림 속 글자 겹침을 검사한다.

## 계산만 쓰기

`core.js`는 DOM을 쓰지 않아 Node에서도 돈다.

```js
import { weekPlan } from './suneung-planner/core.js';
weekPlan({
  who: 'g3',      // g3 고3, n N수
  route: 'js',    // gy 교과, jh 종합, ns 논술, js 정시
  wd: 4, we: 8,   // 평일·주말 하루 공부 시간
  cur: { k: 3, m: 5, e: 2, s: 3, c: 4 },   // 현재 등급: 국어 수학 영어 통합사회 통합과학
  tar: { k: 1, m: 1, e: 2, s: 2, c: 2 },   // 목표 등급
}, 0);            // 0~46주차. 0은 2026년 12월 28일이 있는 주
```

## 공부 게임

```html
<script type="module" src="./suneung-planner/game/game.js"></script>
<suneung-game></suneung-game>
```

`game/` 폴더와 `core.js`가 함께 있어야 한다. 속성은 `theme`과 `storage-key`(기본값 `suneung28-game`), 저장할 때 `game-change` 이벤트가 난다. 페이지에 붙이기 전에 아래 둘을 바꿔 넣을 수 있다.

```js
const el = document.createElement('suneung-game');
el.storage = { load: async () => saved, save: data => {} };
el.speaker = { speak: async (lines, rate, onLine) => {}, stop() {} };  // lines: [['W', 'Hello.'], ['M', 'Hi.']]
```

| 과목 | 단원 | 고정 문제 | 숫자가 바뀌는 문제 틀 |
|---|---|---|---|
| 국어 | 13 | 355(긴 지문 51편) | |
| 수학 | 기초 10, 대수·미적분Ⅰ·확률과 통계 13 | | 429 |
| 영어 | 8 | 177(듣기 34 포함), 낱말 1,000 | |
| 통합사회, 한국사 | 10 | 238 | 11 |
| 통합과학 | 10 | 218 | 32 |

단원마다 개념 정리가 있고, 손으로 움직이는 실험은 20개다. 긴 지문은 국어 독서가 1,500~1,900자, 영어 장문이 310~380단어다. 실제 수능 분량을 어림해서 맞춘 것이고 공식 수치는 아니다.

문제와 해설은 모두 AI가 새로 썼다. 다른 AI가 정답을 보지 않고 다시 풀어 맞춰 봤지만 사람 전문가의 감수는 받지 않았다. 수학 문제의 정답은 `npm test`에서 풀이와 다른 방법(수치 계산, 전수 세기)으로 다시 구해 비교한다. 평가원과 EBS 기출은 저작권 때문에 싣지 않고 공식 페이지로 연결한다.

"내 등급 재기"는 2027학년도 수능 국어·수학·영어 홀수형 답안을 채점한다. 정답과 배점은 평가원 정답표를 옮겼고, 문항별 단원은 직접 나눴다. 국어·수학 등급컷은 EBSi 가채점 추정치라 공식 값이 아니다. 자료는 `game/data/past.js`에 있다.

"수학 4점 훈련"은 단원마다 3개씩 모두 39개 틀로 숫자를 바꿔 문제를 낸다. 답은 풀이 공식을 쓰지 않는 전수 세기와 수치 계산(`game/data/more/math-top.check.js`)으로 다시 구해 맞춰 본다. 대부분 쉬운 4점 수준이고, 수능 22번이나 30번 수준은 없다.

"실전 모의고사"는 가진 문제로 국어 45문항 80분, 수학 30문항 100분, 영어 45문항 70분, 통합사회와 통합과학 각 25문항 40분 시험지를 짠다. 안 푼 문제를 먼저 쓴다. 난이도를 실제 수험생으로 재지 않아서 점수를 등급으로 바꾸지 않는다. 사회와 과학은 모든 문항을 2점으로 센다.

문제는 `game/data/`(처음 만든 것)와 `game/data/more/`(나중에 늘린 것)에 있고 `game/data/index.js`가 합친다. 문제를 고친 뒤에는 `node tools/check.mjs <자료 파일>`로 형식을 검사한다. `node tools/blind.mjs <자료 파일> <문제지> <정답>`은 정답을 뺀 문제지를 만든다.

문학 지문은 저작권이 끝난 작품이다. 그림은 Adobe Firefly로 만들었다. 수식은 KaTeX(MIT, `game/vendor/katex.LICENSE`)로 그린다.

## 실행과 테스트

```
npx serve .
npm test
```

## 일정 자료

시험과 접수 일정은 2026년 12월 29일에 언론과 입시업체 자료로 확인했다. 출처는 화면 아래에 있다. 바뀌면 `core.js`의 `EV`를 고친다. 시간 배분과 문제 수는 직접 정한 계산식이다.
