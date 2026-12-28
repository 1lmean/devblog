---
title: ESM(ECMAScript Modules) 구조와 정적 분석
date: '2026-02-22'
category: FE
tags:
  - ESM
---

> 자바스크립트는 처음부터 모듈 시스템을 전제로 설계된 언어가 아니라, 초기에는 단순한 스크립트 언어였고 파일 분리는 있어도 모듈 개념이 부재했음.  
> 따라서, 현재 우리가 사용하는 `import`, `export` 는 단순한 문법 추가가 아니라, 자바스크립트를 대규모 애플리케이션 언어로 확장하기 위한 구조적 변화였음.


## ESM의 등장


초기 브라우저 환경에서는 아래와 같은 script 태그 방식을 사용하여 다른 파일을 불러왔음.


```javascript
<script src="a.js"></script>
<script src="b.js"></script>
```


이 방식은 실행 컨텍스트가 하나로 공유되기 때문에, 모든 파일이 하나의 전역 객체(`window`)를 공유하는 구조가 된다는 문제가 있었음.


또한, 의존성이 코드 내에 명시되지 않은 채로 html이 의존성 그래프의 역할을 수행하기 때문에
유지보수 시 파악이 어렵다는 단점이 있었음.


## ESM의 특징

- **정적 구조 (Static Structure)**

    import/export는 코드 실행 전에 결정됨을 의미함.


    ```javascript
    if (true) {
      import { add } from './math.js'; // ❌ 불가능
    }
    ```


    이를 통해, 번들러는

    1. **코드 실행 전에 의존성 분석**이 가능하며,
    2. 사용하지 않는 코드를 최종 번들에서 제거하는 최적화 기법인 **Tree Shaking**이 가능함.
- **모듈 스코프**

    ESM 파일은 자동적으로 독립된 스코프를 가짐.


    ```javascript
    // aaa.js
    const a = 10;
    ```


    → aaa.js에서 선언한 변수 a는 다른 파일에서의 접근이 불가함.

- **strict mode**

    ESM 내부는 "use strict"; 를 사용하지 않아도 자동적으로 엄격 모드임.


    ```javascript
    console.log(this === undefined); // true
    ```

- **live binding**

    ![01.svg](https://raw.githubusercontent.com/1lmean/devblog/main/public/images/esm/01.svg)


    export된 값은 복사되는 게 아니라 참조가 연결됨.


    ```javascript
    // counter.js
    export let count = 0;
    export const inc = () => count++;
    ```


    → count는 이때 Module Environment Record에 등록됨.

    - <u>_Module Environment Record_</u>
        - 모듈 내부에서 선언된 식별자를 저장하는 공간,
        - export된 식별자를 외부에 노출하는 저장소,
        - import된 식별자와 연결되는 바인딩 슬롯

        들을 관리하는 구조로, 모듈 단위의 실행 환경 레벨 자료구조라고 볼 수 있음.


        ```javascript
        // app.js
        import { count, inc } from './counter.js';
        ```


        해당 import는 값을 복사하는 것이 아니라, counter 모듈의 Environment Record에 존재하는 count 슬롯을 참조함. 따라서, export된 변수는 “값”이 아니라 “슬롯”이고, import는 그 슬롯에 대한 read-only 연결이 됨.


        ```javascript
        inc();
        console.log(count); // 1
        ```


        따라서 값이 동기화됨.

- **비동기 로딩 가능**

    ESM은 동적 import를 지원하는데, Node CommonJS와의 가장 큰 차이점이기도 함.


    ```javascript
    const module = await import('./math.js');
    ```


## ESM과 정적분석


정적분석이란, 프로그램을 실행하지 않고 코드 구조를 분석하는 과정을 의미함.


![02.svg](https://raw.githubusercontent.com/1lmean/devblog/main/public/images/esm/02.svg)


따라서 ESM은

- 어떤 모듈이 실제로 실행되는지
- 어떤 식별자가 실제로 참조되는지
- 어떤 export가 미사용 상태인지

에 대한 분석을 가능하게 만들며, 번들러의 입장에서는

- 번들 최적화

    ESM이 코드 실행 전에 export/import를 명확히 해주기 때문에, 사용하지 않은 export 를 제거하는 Tree Shaking을 가능하게 함.

- 코드 스플리팅

    ESM은 모듈이 파일 단위로 독립되어 있고 동적 import가 가능하기 때문에, 코드를 필요할 때만 로딩 가능함.

- 의존성 구조 명확

    ESM에서는 export/import가 명시적이고, 모듈 스코프이기 때문에, 유지보수가 용이함.


의 이점을 줌. 즉, ESM은 실행하지 않고도 코드 구조를 완전히 알 수 있게 함.


## ESM의 내부동작


ESM은 단순히 import/export 문법을 제공하는 것이 아니라, 엔진 내부에서 모듈을 처리하는 전용 실행 단계를 가짐.

1. **파싱(Parsing) 단계**

    이 단계에서 엔진은

    - import 목록 수집
    - export 목록 수집
    - 모듈 의존성 그래프 생성

    을 수행하는데, 이 시점에서는 코드를 로드하지 않음. 따라서 ESM은 실행 전에

    - 어떤 모듈이 필요한지,
    - 어떤 식별자를 외부로 공개하는지,
    - 어떤 식별자를 외부에서 가져오는지

    를 알게 됨.

2. **연결(Linking) 단계**

    이 단계에서의 엔진은 import한 식별자와 실제 export된 식별자를 연결(binding)함.


    이 때 생성되는 것이 **Live Binding 구조**로, 
    export된 변수는 단순 값 복사가 아니라 모듈 환경 레코드 (Module Environment Record)에 등록되고,
    import는 해당 레코드의 참조를 공유하기 때문에, 따라서 값이 변경되면 동기화됨.

3. **실행(Evaluation) 단계**

    모든 의존성 모듈의 Linking이 완료된 후, 실제 코드 실행이 이루어짐. 이 단계에서 비로소 모듈 코드들이 실행되는데, 이 모듈 실행 구조 덕에

    - 순환 참조(circular dependency) 처리
    - 모듈 간 실행 순서 보장
    - 안전한 초기화 단계 확보

    가 가능함.


## ESM과 CommonJS 실행 모델 차이


CommonJS는 ESM과 달리, 모듈을 실행 중심 방식으로 처리함.


### require


CJS의 require는 단순 함수임.


```javascript
const math = require('./math');
```


따라서 위와 같은 함수 호출은 의존성이 실행 시점에 결정되어

- 조건문 안에서도 사용 가능하고,
- 런타임에 동적으로 호출 가능하며,
- 실행 흐름에 따라 모듈 로딩 여부 결정

하기 때문에 이는 ESM의 “파싱 단계에서 확정되는 정적 구조”와 차이가 있음.


### 바인딩 방식


```javascript
// math.js
module.exports = { count: 0 };

// app.js
const math = require('./math');
```


위와 같은 코드에서, require는 module.exports 객체를 반환함.


<p>즉, CJS와 ESM 모두 객체 참조를 공유하지만, <span style="color:#e03e3e">CJS는 export 객체 단위로, ESM은 식별자 바인딩 단위로 공유</span>한다는 차이가 있음.</p>


### 순환 참조


CJS에서는 순환 참조 발생 시, 부분 초기화된 exports 객체가 전달될 수 있음.


```javascript
// a.js
const b = require('./b');
module.exports = { value: 1 };

// b.js
const a = require('./a');
console.log(a.value); // undefined의 가능성 ⭕️
```


위와 같은 경우에, 
a.js의 `module.exports = { value: 1 }` 실행 전에, b.js에서 a.js를 require했으므로 **초기화가 완료되지 않은 객체가 반환(부분 초기화 객체 반환)**될 수 있음.


따라서 a.value가 undefined일 가능성이 있음. 반면 ESM은,


```javascript
// a.js
import { b } from './b.js';
export const a = 1;

// b.js
import { a } from './a.js';
export const b = a + 1;  // ReferenceError의 가능성 ⭕️
```


Linking 단계에서 바인딩을 먼저 생성하고 Evaluation(실행)은 이후에 수행하기 때문에 순환 처리 방식이 다름.


다만 ESM 또한 a에 대한 바인딩 슬롯은 존재하지만, a의 값이 아직 초기화되지 않았을 가능성이 있기 때문에 해당 경우에는 ReferenceError가 발생함.


### 정적 분석 가능 여부


CJS는 아래와 같이


```javascript
if (condition) {
  require('./math');
}
```


require는 함수 호출이기 때문에 조건문 안에서도 사용 가능하며 이와 같은 경우, 번들러가 실행 전에 의존성을 확인할 수 없음.


반면 ESM은


```javascript
import { add } from './math.js';
```


import/export가 선언적 구문이기 때문에


파싱단계에서 의존성 확정이 가능하고, 이 차이가 Tree Shaking 가능 여부를 결정하게 됨.


![03.svg](https://raw.githubusercontent.com/1lmean/devblog/main/public/images/esm/03.svg)
