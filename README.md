# suneung-planner

2028학년도 수능(2027년 11월 18일)용 단계별 학습 플래너. 태그 하나로 붙이는 웹 컴포넌트이고 의존성과 빌드 과정이 없다.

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

## 실행과 테스트

```
npx serve .
npm test
```

## 일정 자료

시험과 접수 일정은 2026년 12월 29일에 언론과 입시업체 자료로 확인했다. 출처는 화면 아래에 있다. 바뀌면 `core.js`의 `EV`를 고친다. 시간 배분과 문제 수는 직접 정한 계산식이다.
