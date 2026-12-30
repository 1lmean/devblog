import Demo from "./Demo";
export default function Study() {
  return (
    <article className="pj" id="kolas">
      <div className="pjhead">
        <div className="tag">엔씨하이㈜ · 2026.09 ~ 2026.11</div>
        <h1>세모 · 견적 AI 성능 평가</h1>
        <p>
          공공조달 견적 서비스 「세모」의 성능을 KOLAS 공인시험기관에서 검증받기
          위해, 지표의 시험 방법과 측정 도구를 만들었습니다.
        </p>
      </div>
      <p>
        공인시험에서 반복 구매 품목 100건 중 87건의 정답이 추천 목록에
        들었습니다. 목표는 85%였습니다. 같은 결과라도 어떤 값을 기준으로
        삼느냐에 따라 판정이 달라집니다.
      </p>
      <Demo slug="kolas" />
      <details>
        <summary>담당 업무와 기술 · 주요 수치</summary>
        <div className="meta">
          <div>
            <span>참여</span>단독 수행
          </div>
          <div>
            <span>결과</span>5개 지표 적합
          </div>
          <div>
            <span>역할</span>시험 방법과 판정 기준 설계, 측정 코드, 시험기관
            협의
          </div>
          <div>
            <span>기술</span>Python(표준 라이브러리), PostgreSQL, SHA-256 봉인,
            AUC·MAPE·Top-k·신뢰구간
          </div>
        </div>

        <div className="kpis">
          <div className="kpi">
            <div className="v">
              <small>0.078 →</small>0.85
            </div>
            <div className="c">
              공급사 신뢰도 AUC
              <br />
              목표 0.82 이상
            </div>
          </div>
          <div className="kpi">
            <div className="v">
              <small>77.3 →</small>97.6%
            </div>
            <div className="c">
              품목 매핑 Top-1 정확도
              <br />
              목표 97% 이상
            </div>
          </div>
          <div className="kpi">
            <div className="v">8.69%</div>
            <div className="c">
              가격 예측 MAPE
              <br />
              목표 10% 이하
            </div>
          </div>
          <div className="kpi">
            <div className="v">5 / 5</div>
            <div className="c">
              공인시험 적합 판정
              <br />
              성적서 발행 2026-11-27
            </div>
          </div>
        </div>
      </details>
      <div className="row">
        <h2 id="section-1" className="lab">
          <a href="#section-1">문제</a>
        </h2>
        <div className="con">
          <p>
            지표 5종을 처음 재 보니 대부분 목표에 못 미쳤습니다. 공급사 신뢰도
            AUC는 무작위(0.5)보다 한참 낮은 0.078이었습니다. 게다가 우리가 만든
            지표를 우리가 재는 구조여서, 기준을 결과에 맞춰 고쳤다는 의심을 받지
            않도록 시험의 신뢰성도 직접 확보해야 했습니다.
          </p>
        </div>
      </div>

      <div className="row">
        <h2 id="section-2" className="lab">
          <a href="#section-2">측정 절차</a>
          <small>결과를 보고 기준을 바꿀 수 없게 만든 구조</small>
        </h2>
        <div className="con">
          <div className="flow">
            <div className="n">
              <b>시험셋 구성</b>입력 변형 7종, 1,500건. 튜닝용 500건과 분리 증빙
            </div>
            <div className="a"></div>
            <div className="n hl">
              <b>봉인</b>입력, 정답, 채점기의 SHA-256 해시를 시험 전에 제출
            </div>
            <div className="a"></div>
            <div className="n">
              <b>측정</b>명령 한 번으로 호출, 채점, 보고서 생성
            </div>
            <div className="a"></div>
            <div className="n">
              <b>독립 검산</b>시험원이 건별로 다시 계산하는 도구 제공
            </div>
          </div>
          <p className="note">
            측정 패키지는 Python 9개 파일과 bash 1개, 약 1,380줄입니다. 독립
            검산에서 가격 예측 4,951줄과 신뢰도 332곳이 채점기 결과와 모두
            일치했습니다.
          </p>
        </div>
      </div>

      <div className="row">
        <h2 id="section-3" className="lab">
          <a href="#section-3">원인 분석</a>
          <small>첫 측정과 공인시험 결과</small>
        </h2>
        <div className="con">
          <div className="charts2">
            <div>
              <h5>공급사 신뢰도 AUC (0 ~ 1)</h5>
              <div className="chart">
                <div className="bar">
                  <div className="l">첫 측정</div>
                  <div className="track">
                    <i style={{ width: "7.8%" }}></i>
                    <u style={{ left: "50%" }} data-t="무작위 0.5"></u>
                    <u style={{ left: "82%" }} data-t="목표 0.82"></u>
                  </div>
                  <div className="val">0.078</div>
                </div>
                <div className="bar">
                  <div className="l">공인시험</div>
                  <div className="track">
                    <i className="pick" style={{ width: "85%" }}></i>
                    <u style={{ left: "50%" }}></u>
                    <u style={{ left: "82%" }}></u>
                  </div>
                  <div className="val">0.85</div>
                </div>
              </div>
              <p className="note">
                모델이 나쁜 것이 아니라 평가가 반대 방향을 재고 있었습니다.
                거래가 많은 공급사일수록 사건이 관찰될 기회도 많아, 정답 쪽에
                거래량의 영향이 섞여 있었습니다(노출 편향). 평가 대상과 기준일을
                다시 정의해 공급사 332곳, 기준일 2025-10-31로 측정했습니다.
              </p>
            </div>
            <div>
              <h5>품목 매핑 Top-1 정확도 (%)</h5>
              <div className="chart">
                <div className="bar">
                  <div className="l">첫 측정</div>
                  <div className="track">
                    <i style={{ width: "77.3%" }}></i>
                    <u style={{ left: "97%" }} data-t="목표 97"></u>
                  </div>
                  <div className="val">77.3</div>
                </div>
                <div className="bar">
                  <div className="l">공인시험</div>
                  <div className="track">
                    <i className="pick" style={{ width: "97.6%" }}></i>
                    <u style={{ left: "97%" }}></u>
                  </div>
                  <div className="val">97.6</div>
                </div>
              </div>
              <p className="note">
                오답은 두 갈래였습니다. 붙여 쓴 품목명이 공백 차이로 일치에
                실패한 경우에는 엔진에 공백을 무시하는 일치를 추가했고, 물품
                목록에 없던 품목은 조달청 물품목록 API로 1,777건을 보강했습니다.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <h2 id="section-4" className="lab">
          <a href="#section-4">선택의 근거</a>
          <small>판정 규칙을 시험 전에 합의</small>
        </h2>
        <div className="con">
          <h5>표준 ID Top-5 커버리지 (%)</h5>
          <div className="chart">
            <div className="bar">
              <div className="l">
                점추정<small>합의한 방식</small>
              </div>
              <div className="track">
                <i className="pick" style={{ width: "87%" }}></i>
                <u style={{ left: "85%" }} data-t="목표 85"></u>
              </div>
              <div className="val">87.0</div>
            </div>
            <div className="bar">
              <div className="l">
                95% 신뢰구간 하한
                <small>100문항 기준. 넘으려면 약 1,210문항 필요</small>
              </div>
              <div className="track">
                <i style={{ width: "79%" }}></i>
                <u style={{ left: "85%" }}></u>
              </div>
              <div className="val">79.0</div>
            </div>
          </div>
          <p className="note">
            판정 방식에 따라 결과가 갈린다는 점을 시험 전에 계산해 시험기관과
            협의했고, 국제 지침(ILAC-G8)의 단순 수용 규칙으로 합의했습니다.
          </p>
          <p className="note">
            첫 측정과 공인시험은 평가 대상의 정의가 달라 같은 조건의 전후 비교가
            아닙니다. 나머지 두 지표는 Top-5 커버리지 87%, 견적 3건 확보
            0.36분입니다. 같은 기간에 이 제품의 GS 인증 대응도 단독으로
            맡았습니다.
          </p>
        </div>
      </div>
    </article>
  );
}
