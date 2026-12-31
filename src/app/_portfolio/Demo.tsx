"use client";
import { useState, useLayoutEffect, useRef } from "react";
type CaseSlug = keyof typeof specs;
export function ProjectDemo({ slug }: { slug: string }) {
  return Object.hasOwn(specs, slug) ? <Demo slug={slug as CaseSlug} /> : null;
}
export function Email() {
  const [label, set] = useState("이메일 복사");
  const email = "seonmin0215@icloud.com";
  return (
    <>
      <a href={"mailto:" + email}>{email}</a>로 주세요.{" "}
      <button
        aria-live="polite"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(email);
            set("복사 완료");
          } catch {
            set(email);
          }
          setTimeout(() => set("이메일 복사"), 1800);
        }}
      >
        {label}
      </button>
    </>
  );
}
const specs = {
  kolas: ["점추정으로 판정하기로 합의했습니다", ["87건", "91건", "95건"]],
  item: ["물품 세 행을 묶는 기준", ["원본", "제품 ID", "포장 ID"]],
  hmcpt: ["판례 2,015건의 선별 과정", ["수집", "민사·형사", "최종 색인"]],
  airport: ["ReID 모델 비교", ["기본 입력", "128 × 64"]],
  gcs: ["이벤트 위치 확인", ["서문", "북문", "동문"]],
} as const;
const cams = [
  [22, 54, "14:32:08", "차량 진입"],
  [54, 27, "14:31:46", "보행자 감지"],
  [79, 71, "14:30:19", "차량 정차"],
] as const;
export default function Demo({ slug }: { slug: CaseSlug }) {
  const [i, set] = useState(0);
  const tabs = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const group = tabs.current!;
    const selected = group.querySelector<HTMLButtonElement>(
      "button[aria-pressed=true]",
    )!;
    const thumb = group.querySelector<HTMLElement>(".thumb")!;
    function measure() {
      Object.assign(thumb.style, {
        width: selected.offsetWidth + "px",
        height: selected.offsetHeight + "px",
        transform:
          "translate(" +
          selected.offsetLeft +
          "px," +
          selected.offsetTop +
          "px)",
      });
    }
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(group);
    observer.observe(selected);
    const frame = requestAnimationFrame(() => (group.dataset.ready = "true"));
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [i]);
  const [title, labels] = specs[slug];
  let display, caption;
  switch (slug) {
    case "kolas": {
      const n = [87, 91, 95][i],
        p = n / 100,
        z = 1.96,
        v =
          (p +
            (z * z) / 200 -
            z * Math.sqrt((p * (1 - p)) / 100 + (z * z) / 40000)) /
          (1 + (z * z) / 100);
      display = (
        <div key={i} className="compare">
          {[p, v].map((x, j) => (
            <div key={j}>
              <span>{j ? "95% 신뢰하한" : "점추정"}</span>
              <strong>{(100 * x).toFixed(1)}%</strong>
              <small>
                {x >= 0.85 ? "목표 초과 +" : "목표 미달 −"}
                {Math.abs(x * 100 - 85).toFixed(1)}%p
              </small>
            </div>
          ))}
        </div>
      );
      caption =
        i === 0
          ? "공인시험 · 100건 중 87건을 맞혀 합의한 판정 기준인 85%를 충족했습니다."
          : "모의 계산" +
            " · 100건 중 " +
            n +
            "건을 맞혔을 때 " +
            (v >= 0.85
              ? "두 기준 모두 목표를 넘습니다."
              : "점추정은 목표를 넘지만 Wilson 신뢰하한은 미달합니다.");
      break;
    }
    case "item": {
      const items = ["펜 A · 검정 1개", "펜 A · 흰색 1개", "펜 A · 검정 12개"];
      display = (
        <div key={i}>
          {[[[0], [1], [2]], [[0, 1, 2]], [[0, 1], [2]]][i].map((g, j) => (
            <div className="bundle" key={j}>
              <b>
                {["행 ", "제품 P", "포장 K"][i]}0{j + 1}
              </b>
              {g.map((k) => (
                <span key={k}>{items[k]}</span>
              ))}
            </div>
          ))}
        </div>
      );
      caption =
        "설명용 예시 · " +
        [
          "같은 펜을 색상과 수량별로 등록했습니다.",
          "색상과 수량이 달라도 같은 펜으로 묶습니다.",
          "1개와 12개는 다른 판매 단위입니다. 색상은 옵션으로 남깁니다.",
        ][i];
      break;
    }
    case "airport": {
      display = (
        <div className="ranks">
          {["ResNet34", "OSNet"].map((name, j) => (
            <div
              key={name}
              style={{ transform: i === j ? "none" : "translateY(100%)" }}
            >
              <span>{name}</span>
              <strong>
                {[
                  [83, 72.2],
                  [80.8, 76.6],
                ][j][i].toFixed(1)}
                %
              </strong>
            </div>
          ))}
        </div>
      );
      caption = i
        ? "입력을 줄이자 OSNet이 4.4%p 앞섰습니다. 8채널 처리 조건에 맞춰 OSNet을 선택했습니다."
        : "기본 입력에서 ResNet34의 mAP가 2.2%p 높았습니다. 입력 크기를 바꿔 순위를 비교해 보세요.";
      break;
    }
    case "hmcpt": {
      const n = [2015, 1696, 1483][i];
      display = (
        <>
          <strong>{n.toLocaleString("ko-KR")}건</strong> · 수집 판례의{" "}
          {((n / 2015) * 100).toFixed(1)}%
          <div className="dots" aria-hidden="true">
            {Array.from({ length: 320 }, (_, j) => (
              <i
                className={j < Math.round((n / 2015) * 320) ? "" : "off"}
                key={j}
              />
            ))}
          </div>
        </>
      );
      caption = [
        "검색어 8개로 대법원 판례를 수집했습니다.",
        "행정·세무 등 319건을 제외했습니다.",
        "의료 과실·임금 등 사건명으로 213건을 더 제외했습니다.",
      ][i];
      break;
    }
    case "gcs": {
      display = (
        <>
          <div className="siteplan">
            <svg viewBox="0 0 600 234" aria-hidden="true">
              <defs>
                <pattern
                  id="lot"
                  width="9"
                  height="22"
                  patternUnits="userSpaceOnUse"
                >
                  <path d="M1 1v19" stroke="#dadad7" />
                </pattern>
              </defs>
              <rect width="600" height="234" fill="#f4f4f2" />
              <g
                transform="rotate(-12 300 117)"
                stroke="#dededb"
                fill="#e8e8e5"
                strokeLinejoin="round"
              >
                <path d="M-20 42H89V120H-20ZM-20 170H89V310H-20ZM146 -80H278V19H146ZM335 -80H520V19H335ZM155 86H245V167H155ZM272 86H425V113H380V168H272ZM508 89H660V159H508ZM504 216H650V310H504ZM149 218H427V315H149Z" />
                <path
                  d="M115 -80V320M-30 143H115M115 51H660M306 -80V51M115 194H660M467 51V330"
                  fill="none"
                  stroke="white"
                  strokeWidth="25"
                />
                <path
                  d="M115 -80V320M-30 143H115M115 51H660M306 -80V51M115 194H660M467 51V330"
                  fill="none"
                  stroke="#d5d5d0"
                  strokeDasharray="7 6"
                />
                <rect x="391" y="130" width="42" height="40" fill="url(#lot)" />
              </g>
            </svg>
            {cams.map(([x, y], j) => (
              <button
                key={j}
                aria-label={labels[j] + " 위치"}
                aria-pressed={i === j}
                style={{ left: x + "%", top: y + "%" }}
                onClick={() => set(j)}
              >
                {j + 1}
              </button>
            ))}
          </div>
          <div key={i} className="eventlog">
            CAM 0{i + 1}　{labels[i]} <strong>{cams[i][3]}</strong>
            <time>{cams[i][2]}</time>
          </div>
        </>
      );
      caption =
        "설명용 배치도와 가상 이벤트입니다. 지점을 선택하면 해당 카메라의 기록이 표시됩니다.";
      break;
    }
  }
  return (
    <div className="demo">
      <div className="controls">
        <b>{title}</b>
        <div
          ref={tabs}
          role="group"
          aria-label={title}
          onKeyDown={(event) => {
            if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
            event.preventDefault();
            const next =
              (i + (event.key === "ArrowLeft" ? -1 : 1) + labels.length) %
              labels.length;
            set(next);
            tabs.current?.querySelectorAll("button")[next]?.focus();
          }}
        >
          <span aria-hidden="true" className="thumb" />
          {labels.map((label, j) => (
            <button key={label} aria-pressed={i === j} onClick={() => set(j)}>
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className="stage">{display}</div>
      <output key={i}>{caption}</output>
    </div>
  );
}
