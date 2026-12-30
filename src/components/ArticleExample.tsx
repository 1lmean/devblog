"use client";
import { useEffect, useState, type ReactNode } from "react";
import s from "./example.module.css";

function Choices({
  items,
  index,
  select,
  preview,
}: {
  items: string[];
  index: number;
  select: (i: number) => void;
  preview?: (i: number | null) => void;
}) {
  return (
    <div className={s.choices}>
      {items.map((item, j) => (
        <button
          type="button"
          key={item}
          onPointerEnter={(e) => {
            if (e.pointerType === "mouse") preview?.(j);
          }}
          onPointerLeave={() => preview?.(null)}
          aria-pressed={index === j}
          onClick={() => select(j)}
        >
          {item}
        </button>
      ))}
    </div>
  );
}

function Order() {
  const [first, setFirst] = useState(0);
  const [play, setPlay] = useState(0);
  const fields = [
    '"conclusion": "짝수임"',
    '"reasoning": "12는 2로 나누어떨어짐"',
  ];
  return (
    <>
      <div className={s.head}>
        <Choices
          items={["결론 먼저", "근거 먼저"]}
          index={first}
          select={(n) => {
            setFirst(n);
            setPlay((p) => p + 1);
          }}
        />
        <button type="button" onClick={() => setPlay((p) => p + 1)}>
          다시 재생
        </button>
      </div>
      <div className={s.code} key={play}>
        {"{"}
        {[first, 1 - first].map((n, i) => (
          <div key={n} className={play ? s.write : undefined}>
            {fields[n]}
            {!i && ","}
          </div>
        ))}
        {"}"}
      </div>
      <div aria-live="polite">
        {first
          ? "근거가 이미 생성된 상태에서 결론을 씀."
          : "결론이 이미 생성된 상태에서 근거를 씀."}{" "}
        생성 순서를 보여주는 예시임.
      </div>
    </>
  );
}

function Recall() {
  const [k, setK] = useState(0);
  const before = [65, 78, 99][k],
    after = [56, 70, 90][k];
  const delta = 100 * (after / 128 - before / 144);
  return (
    <>
      <div className={s.head}>
        Recall
        <Choices items={["Top 3", "Top 5", "Top 10"]} index={k} select={setK} />
      </div>
      <div aria-live="polite">
        {[
          [before, 144],
          [after, 128],
        ].map(([count, total], j) => {
          const rate = (100 * count) / total;
          return (
            <div className={s.row} key={total}>
              <span>{j ? "필터 후" : "필터 전"}</span>
              <span className={s.track}>
                <span style={{ transform: "scaleX(" + rate / 100 + ")" }} />
              </span>
              <span>
                {count}/{total}
              </span>
              <span>{rate.toFixed(2)}%</span>
            </div>
          );
        })}
        <div className={s.note}>
          필터 적용 후 {delta > 0 ? "+" : ""}
          {delta.toFixed(2)}%p · 평가 대상도 144건에서 128건으로 변경됨.
        </div>
      </div>
    </>
  );
}

const source = [
  'setTimeout(() => log("A"), 0)',
  'Promise.resolve().then(() => log("B"))',
  'log("C")',
];
const frames = [
  {
    line: 0,
    a: 1,
    b: -1,
    out: "",
    stack: "script",
    text: "브라우저에 타이머 A를 등록함. 지연 시간이 0이어도 바로 실행되지는 않음.",
  },
  {
    line: 1,
    a: 1,
    b: 2,
    out: "",
    stack: "script",
    text: "이미 이행된 Promise의 콜백 B가 마이크로태스크 큐에 들어감.",
  },
  {
    line: 2,
    a: 3,
    b: 2,
    out: "C",
    stack: "log(C)",
    text: "동기 코드 C가 먼저 출력됨. 이 예시에서는 타이머가 만료돼 A가 대기 중임.",
  },
  {
    line: -1,
    a: 3,
    b: 2,
    out: "C",
    stack: "비어 있음",
    text: "스크립트 실행이 끝남. 다음 태스크를 꺼내기 전에 마이크로태스크 큐를 확인함.",
  },
  {
    line: 1,
    a: 3,
    b: 0,
    out: "C B",
    stack: "",
    text: "마이크로태스크 B를 실행함. 이때 추가되는 마이크로태스크도 모두 처리함.",
  },
  {
    line: 0,
    a: 0,
    b: -1,
    out: "C B A",
    stack: "",
    text: "마이크로태스크 큐가 비면 렌더링 기회를 거쳐 다음 태스크 A를 실행할 수 있음.",
  },
];
const places = [
  "Call stack",
  "Web API · 타이머",
  "Microtask queue",
  "Task queue",
];
function Loop() {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const frame = frames[step],
    last = step === frames.length - 1;
  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      setStep(step + 1);
      if (step + 1 === frames.length - 1) setPlaying(false);
    }, 2400);
    return () => window.clearTimeout(timer);
  }, [playing, step]);
  function go(next: number) {
    setPlaying(false);
    setStep(next);
  }
  return (
    <>
      <div className={s.head}>
        <span>
          {step + 1} / {frames.length}
        </span>
        <div className={s.choices}>
          <button
            type="button"
            onClick={() => {
              if (last) setStep(0);
              setPlaying(!playing);
            }}
          >
            {playing ? "일시정지" : "자동 재생"}
          </button>
          <button type="button" disabled={!step} onClick={() => go(step - 1)}>
            이전
          </button>
          <button type="button" onClick={() => go(last ? 0 : step + 1)}>
            {last ? "처음부터" : "다음 단계"}
          </button>
        </div>
      </div>
      <div className={s.code}>
        {source.map((line, j) => (
          <div key={line} className={j === frame.line ? s.active : s.dim}>
            {line}
          </div>
        ))}
      </div>
      <div className={s.map}>
        <svg
          viewBox="0 0 320 200"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {[
            "M116 62 H204 m-5 -4 5 4 -5 4",
            "M80 86 V105 m-4 -5 4 5 4 -5",
            "M240 86 V105 m-4 -5 4 5 4 -5",
            "M80 105 V86 m-4 5 4 -5 4 5",
            "M204 162 H160 Q148 162 148 150 V94 Q148 82 136 82 H116 m5 -4 -5 4 5 4",
          ].map((d, j) => (
            <path
              key={j}
              d={d}
              fill="none"
              stroke={step === [0, 1, 2, 4, 5][j] ? "#797973" : "#e7e7e5"}
              strokeWidth="1.2"
              vectorEffect="non-scaling-stroke"
              style={{
                opacity:
                  (j === 1 && step >= 3) || (j === 3 && step < 3) ? 0 : 1,
              }}
            />
          ))}
        </svg>
        {places.map((name, j) => (
          <div key={name} className={s.place}>
            {name}
            <div>
              {j === 0
                ? frame.stack
                : frame.a === j || frame.b === j
                  ? ""
                  : "—"}
            </div>
          </div>
        ))}
        {[frame.a, frame.b].map((pos, j) => (
          <span
            key={j}
            className={s.token}
            style={{
              left: pos % 2 ? "75%" : "25%",
              top: pos >= 2 ? "81%" : "31%",
              opacity: pos < 0 ? 0 : 1,
            }}
            aria-hidden={pos < 0}
            aria-label={places[pos]}
          >
            {j ? "B" : "A"}
          </span>
        ))}
      </div>
      <div aria-live="polite">
        <div className={s.output}>
          출력 <span>{frame.out || "—"}</span>
        </div>
        <div className={s.note}>{frame.text}</div>
      </div>
    </>
  );
}

const words = ["내", "이름은", "헤일리"];
const queries = [
    [1, 0],
    [0, 1],
    [1, 1],
  ],
  keys = [
    [0, 1],
    [2, 0],
    [-1, 2],
  ];
function Attention() {
  const [selected, select] = useState(1);
  const [hover, preview] = useState<number | null>(null);
  const index = hover ?? selected;
  const [a, b] = queries[index];
  const exps = keys.map(([x, y]) => Math.exp((a * x + b * y) / Math.sqrt(2)));
  const sum = exps.reduce((a, b) => a + b);
  return (
    <>
      <div className={s.head}>
        Query
        <Choices
          items={words}
          index={index}
          select={select}
          preview={preview}
        />
      </div>
      <div aria-live="polite">
        {words.map((word, j) => (
          <div key={word} className={s.row}>
            <span>{word}</span>
            <span className={s.track}>
              <span style={{ transform: "scaleX(" + exps[j] / sum + ")" }} />
            </span>
            <span>{((100 * exps[j]) / sum).toFixed(1)}%</span>
          </div>
        ))}
      </div>
      <div className={s.note}>
        ‘{words[index]}’에서 각 단어로 향하는 가중치. 예시용 2차원 Q와 K로
        계산한 값임.
      </div>
    </>
  );
}

type Layer = [string, string];
const embedding: Layer = [
  "Embedding + PE",
  "토큰 임베딩에 위치 정보를 더해 첫 층으로 보냄.",
];
const self: Layer = [
  "Self-Attention",
  "입력 문장의 각 위치가 문장 전체를 참조함. 같은 입력을 서로 다른 가중치로 변환해 Q, K, V를 만듦.",
];
const masked: Layer = [
  "Masked Self-Attention",
  "미래 위치를 가려 현재 위치까지의 출력 토큰만 참조함.",
];
const cross: Layer = [
  "Cross-Attention",
  "Q는 디코더의 직전 단계에서, K와 V는 인코더 마지막 층의 출력에서 가져옴.",
];
const ffn: Layer = [
  "Feed-Forward",
  "각 위치에 같은 두 선형 변환과 ReLU를 적용함. 인코더와 디코더의 파라미터는 별개임.",
];
const norm: Layer = [
  "Add & Norm",
  "이전 연산의 입력 x를 출력에 더한 뒤 정규화함. LayerNorm(x + Dropout(F(x)))",
];
const memory: Layer = [
  "Encoder output",
  "마지막 인코더 층의 출력이 디코더 여섯 층 각각의 Cross-Attention으로 전달됨.",
];
const overview: Layer[][] = [
  [embedding, self, ffn, memory],
  [
    embedding,
    masked,
    cross,
    ffn,
    [
      "Linear + Softmax",
      "마지막 디코더 출력을 어휘별 점수로 변환한 뒤 다음 토큰의 확률 분포를 구함.",
    ],
  ],
];
const detail: Layer[][] = [
  [self, norm, ffn, norm, memory],
  [masked, norm, cross, norm, ffn, norm],
];
function Architecture({ inside = false }: { inside?: boolean } = {}) {
  const columns = inside ? detail : overview;
  const [picked, pick] = useState([1, 2]);
  const [over, preview] = useState<number[] | null>(null);
  const [side, row] = over ?? picked;
  const [title, description] = columns[side][row];
  const linked = title === cross[0] || title === memory[0];
  return (
    <>
      <div className={s.model} data-inside={inside} data-linked={linked}>
        {columns.map((layers, col) => (
          <div key={col}>
            <div className={s.column}>
              {col ? "Decoder" : "Encoder"} {inside ? "· 한 층" : "· ×6"}
            </div>
            <div className={s.input}>
              {inside
                ? col
                  ? "Decoder input"
                  : "Encoder input"
                : col
                  ? "Shifted tokens"
                  : "Input tokens"}
            </div>
            {layers.map(([name], j) => {
              const current = side === col && j === row;
              const related =
                (side === col && Math.abs(row - j) === 1) ||
                (linked && (name === cross[0] || name === memory[0]));
              return (
                <div
                  key={j}
                  className={s.layer}
                  data-skip={inside && name === norm[0]}
                  data-flow={side === col && (row === j || row === j - 1)}
                >
                  <button
                    type="button"
                    aria-pressed={current}
                    data-related={related}
                    aria-label={
                      (col ? "Decoder" : "Encoder") + " " + (j + 1) + " " + name
                    }
                    onPointerEnter={(e) => {
                      if (e.pointerType === "mouse") preview([col, j]);
                    }}
                    onPointerLeave={() => preview(null)}
                    onClick={() => pick([col, j])}
                    onFocus={(e) => {
                      if (e.currentTarget.matches(":focus-visible"))
                        preview([col, j]);
                    }}
                    onBlur={() => preview(null)}
                  >
                    {name}
                  </button>
                </div>
              );
            })}
          </div>
        ))}
        <svg viewBox="0 0 60 150" preserveAspectRatio="none" aria-hidden="true">
          <path
            d={
              inside
                ? "M0 140 H20 Q30 140 30 130 V22 Q30 12 40 12 H59 m-6 -4 6 4 -6 4"
                : "M0 76 H20 Q30 76 30 66 V22 Q30 12 40 12 H59 m-6 -4 6 4 -6 4"
            }
            fill="none"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <span className={s.kv}>K, V</span>
      </div>
      <div className={s.explain} aria-live="polite">
        <div className={s.active}>
          {side ? "Decoder" : "Encoder"} · {title}
        </div>
        {description}
      </div>
    </>
  );
}
function LayerDetail() {
  return <Architecture inside />;
}

export function ArticleExample({
  kind,
  children,
}: {
  kind: string;
  children: ReactNode;
}) {
  const Example = (
    {
      order: Order,
      recall: Recall,
      loop: Loop,
      architecture: Architecture,
      layer: LayerDetail,
      attention: Attention,
    } as Record<string, typeof Order>
  )[kind];
  return Example ? (
    <div className={s.example} data-example={kind}>
      <Example />
    </div>
  ) : (
    <>{children}</>
  );
}
