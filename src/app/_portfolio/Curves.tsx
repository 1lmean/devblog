"use client";
import { useState } from "react";
import data from "./curves.json";
import styles from "./curves.module.css";

// Source order: left loss, left accuracy, right loss, right accuracy.
// Each non-empty pixel column records the bottom and top of the visible stroke.
function median(xs: number[]) {
  const sorted = xs.toSorted((a, b) => a - b);
  return sorted[Math.floor(sorted.length / 2)];
}
const lines = data.map((pair) =>
  pair.map((line) => {
    const samples = Array.from({ length: 40 }, (_, i) => {
      const points = line
        .slice(Math.round((i * 206) / 40), Math.round(((i + 1) * 206) / 40))
        .flatMap((v) => (v ? [(v[0] + v[1]) / 2] : []));
      return points.length ? median(points) : null;
    });
    return { line, samples };
  }),
);
export default function Curves() {
  const [metric, setMetric] = useState(0),
    [run, setRun] = useState(0),
    [hover, setHover] = useState<number | null>(null),
    [pin, setPin] = useState<number | null>(null);
  const i = hover ?? pin,
    pair = lines[run * 2 + metric];
  const x = (j: number) => (j + 0.5) * 15;
  const y = (n: number) => 200 - (190 * n) / (metric ? 100 : 3.2);
  const values = pair
    .map(({ samples }) => (i === null ? null : samples[i]))
    .map((v) =>
      v === null ? "—" : v.toFixed(metric ? 1 : 2) + (metric ? "%" : ""),
    );
  function pick(e: React.MouseEvent<HTMLDivElement>) {
    const b = e.currentTarget.getBoundingClientRect();
    return Math.min(
      39,
      Math.max(0, Math.floor(((e.clientX - b.left) / b.width) * 40)),
    );
  }
  return (
    <div data-curves="" className={styles.chart}>
      <div className={styles.bar}>
        {(
          [
            [["손실", "정확도"], metric, setMetric],
            [["실험 A", "실험 B"], run, setRun],
          ] as const
        ).map(([labels, current, set], k) => (
          <div key={k}>
            {labels.map((label, j) => (
              <button
                key={label}
                type="button"
                aria-pressed={current === j}
                onClick={() => set(j)}
              >
                {label}
              </button>
            ))}
          </div>
        ))}
      </div>
      <div
        className={styles.plot}
        role="slider"
        aria-label="학습 구간"
        aria-valuemin={0}
        aria-valuemax={39}
        aria-valuenow={i ?? 0}
        aria-valuetext={
          i === null
            ? "구간 선택"
            : i * 10 + "–" + (i + 1) * 10 + " 약 " + values.join(", ")
        }
        tabIndex={0}
        onPointerMove={(e) => {
          if (e.pointerType !== "touch") setHover(pick(e));
        }}
        onPointerLeave={() => setHover(null)}
        onClick={(e) => {
          const n = pick(e);
          setPin(pin === n ? null : n);
          setHover(null);
        }}
        onFocus={(e) => {
          if (e.currentTarget.matches(":focus-visible")) setPin((p) => p ?? 0);
        }}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            setHover(null);
            setPin(null);
            return;
          }
          const delta = (
            {
              ArrowLeft: -1,
              ArrowRight: 1,
              ArrowUp: 1,
              ArrowDown: -1,
            } as Record<string, number>
          )[e.key];
          if (delta) {
            e.preventDefault();
            setHover(null);
            setPin(Math.max(0, Math.min(39, (i ?? 0) + delta)));
          }
        }}
      >
        {(metric ? [0, 25, 50, 75, 100] : [0, 1, 2, 3]).map((t) => (
          <span className={styles.grid} key={t} style={{ top: y(t) / 2 + "%" }}>
            <span>
              {t}
              {metric ? "%" : ""}
            </span>
          </span>
        ))}
        {[0, 100, 200, 300, 400].map((t) => (
          <span className={styles.tick} key={t} style={{ left: t / 4 + "%" }}>
            {t}
          </span>
        ))}
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 600 200"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {pair.map(({ samples }, k) => {
            let prev = false;
            const d = samples
              .map((v, j) => {
                const cmd = prev ? "L" : "M";
                prev = v !== null;
                return v === null ? "" : cmd + x(j) + " " + y(v);
              })
              .join(" ");
            return (
              <path
                key={k}
                d={d}
                fill="none"
                stroke={k ? "#999995" : "#393935"}
                strokeDasharray={k ? "4 4" : undefined}
                strokeWidth="1.6"
                strokeLinejoin="round"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            );
          })}
        </svg>
        {i !== null && (
          <div className={styles.guide} style={{ left: x(i) / 6 + "%" }}>
            {pair.map(
              ({ samples }, k) =>
                samples[i] !== null && (
                  <i key={k} style={{ top: y(samples[i]) / 2 + "%" }} />
                ),
            )}
            <div
              className={styles.tip}
              style={i < 20 ? { left: 12 } : { right: 12 }}
            >
              {i * 10}–{(i + 1) * 10}
              {values.map((v, k) => (
                <div key={k}>≈ {v}</div>
              ))}
            </div>
          </div>
        )}
      </div>
      <div className={styles.note}>
        실험 A와 B는 원본의 왼쪽과 오른쪽입니다. 각 선은 원본에서 10단위로
        추정한 중앙값입니다.
      </div>
    </div>
  );
}
