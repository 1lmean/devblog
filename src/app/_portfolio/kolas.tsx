import Demo from "./Demo";
export default function Study() {
  return (
    <article className="pj" id="kolas">
      <div className="pjhead">
        <div className="tag">엔씨하이㈜ · 2026.09 ~ 2026.11</div>
        <h1>세모 AI 성능 평가</h1>
        <p>
          디딤돌 R&amp;D 과제에서 약속한 세모의 AI 성능지표 5개를 12월 31일까지
          공인성적서로 증빙해야 했습니다. 지표 정의부터 시험 도구 개발까지 혼자
          맡아 5개 모두 적합 판정을 받았습니다. 성적서는 기한보다 34일 앞선
          2026년 11월 27일에 발행됐습니다.
        </p>
      </div>
      <p>
        같은 추천 결과도 판정 방식에 따라 합격 여부가 달라졌습니다. 시험 전에 두
        방식으로 계산해 보고, KOLAS 공인시험기관과 실제 정답률인 점추정값을
        기준으로 합의했습니다. 공인시험에서는 반복 구매 품목 100건 중 87건의
        정답이 추천 목록 상위 5개에 들어 목표 85%를 넘었습니다.
      </p>
      <Demo slug="kolas" />
      <details>
        <summary>담당 업무와 기술 · 주요 수치</summary>
        <div className="meta">
          <div>
            <span>과제</span>디딤돌 R&amp;D · RS-2026-25514771
          </div>
          <div>
            <span>기한</span>2026-12-31
          </div>
          <div>
            <span>역할</span>시험 방법과 판정 기준 설계, 측정 코드, 시험기관
            협의, GS 인증 대응(단독)
          </div>
          <div>
            <span>기술</span>Python(표준 라이브러리), PostgreSQL, SHA-256 봉인,
            AUC·MAPE·Top-k·신뢰구간
          </div>
        </div>

        <div className="kpis">
          <div className="kpi">
            <div className="v">0.85</div>
            <div className="c">
              공급사 신뢰도 AUC
              <br />
              목표 0.82 이상 · 공급사 332곳 검산
            </div>
          </div>
          <div className="kpi">
            <div className="v">97.6%</div>
            <div className="c">
              품목 매핑 Top-1 정확도
              <br />
              목표 97% 이상 · 입력 1,500건
            </div>
          </div>
          <div className="kpi">
            <div className="v">8.69%</div>
            <div className="c">
              가격 예측 MAPE
              <br />
              목표 10% 이하 · 4,951줄 검산
            </div>
          </div>
          <div className="kpi">
            <div className="v">5 / 5</div>
            <div className="c">
              공인시험 적합 판정
              <br />
              성적서 발행 2026-11-27
              <br />
              시험 패키지 v2.0 ~ v2.29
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
            9월 7일, 공급사 신뢰도(지표 4)를 처음 측정한 AUC는 약
            0.08이었습니다. 측정값은 0.078~0.097로 무작위 예측 수준인 0.5에도 못
            미쳤습니다. 점수 방향을 뒤집으면 약 0.91이 나왔습니다. 하지만 그렇게
            해석하면 신뢰도가 높은 공급사일수록 위험하다는 뜻이 됩니다. 이
            수치는 성능 결과로 보고하지 않았습니다.
          </p>
          <p>
            점수 방향이 반대였고, 거래가 많은 공급사일수록 문제를 관찰할 기회도
            많아 정답에 거래량의 영향이 섞여 있었습니다. 9월 22일 테스트 계정을
            제외하자 AUC는 0.82였지만, 9월 29일 운영 원장으로 다시 계산하니
            0.711로 목표인 0.82에 못 미쳤습니다.
          </p>
          <p>
            평가 대상과 기준일을 다시 정의했습니다. 공인시험에서는 2025년 10월
            31일을 기준으로 최근 1년간의 기록을 사용해 공급사 332곳을 평가했고
            AUC는 0.85였습니다. 첫 측정과 공인시험의 평가 대상이 달라 두 수치의
            차이를 모델 성능 개선 폭으로 해석할 수 없습니다.
          </p>
        </div>
      </div>
      <div className="row">
        <h2 id="section-2" className="lab">
          <a href="#section-2">평가 기준 변경과 시험 준비</a>
        </h2>
        <div className="con">
          <p>
            예비 측정 결과를 본 뒤 기준을 바꾼 경우에는 결과를 확인한 시점과
            변경 시각, 변경 사유를 순서대로 기록해 시험기관에 공개했습니다.
          </p>
          <div className="flow">
            <div className="n">
              <b>지표 1 · 품목 매핑</b>F1 대신 첫 번째 추천이 정답인 비율(Top-1
              정확도)을 사용했습니다.
            </div>
            <div className="n">
              <b>지표 3 · 가격 예측</b>범위 MAPE에서 표준 MAPE로 변경했습니다.
            </div>
            <div className="n">
              <b>지표 4 · 공급사 신뢰도</b>세 기준일의 결과를 합산하던 방식을 한
              기준일에서 최근 1년을 평가하는 방식으로 바꿨습니다.
            </div>
          </div>
          <p>
            공인시험에 쓸 기준을 확정한 뒤에는 입력과 정답, 채점기를
            봉인했습니다. 시험원이 같은 자료로 직접 결과를 재현할 수 있도록 검산
            도구도 함께 준비했습니다.
          </p>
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
              <b>검산</b>시험원이 건별로 다시 계산하는 도구 제공
            </div>
          </div>
          <p className="note">
            시험 패키지는 v2.0부터 v2.29까지 수정했습니다. Python 파일 9개와
            Bash 스크립트 1개, 약 1,380줄로 구성했습니다.
          </p>
        </div>
      </div>
      <div className="row">
        <h2 id="exam-day" className="lab">
          <a href="#exam-day">시험 당일, 공급사 332곳을 다시 계산하다</a>
          <small>2026년 11월 12일 · 11:29~12:07</small>
        </h2>
        <div className="con">
          <p>
            시험 중에 시험원이 공급사 신뢰도도 다른 지표처럼 점수를 산출하는
            과정까지 보여 달라고 요청했습니다. 38분 동안 패키지를 세 차례 수정해
            마지막 버전에서는 사전에 봉인한 원장을 읽어 현장에서 공급사별 점수를
            다시 계산했습니다.
          </p>
          <p>
            미리 봉인해 둔 시험표와 대조하니 공급사 332곳의 점수가 모두
            일치했습니다. 가격 예측 4,951줄도 검산 결과가 채점기와 같았습니다.
            당초 3~4일로 계획했던 방문 시험은 약 2시간 만에 끝났습니다.
          </p>
        </div>
      </div>

      <div className="row">
        <h2 id="section-3" className="lab">
          <a href="#section-3">공인시험 결과</a>
        </h2>
        <div className="con">
          <div className="charts2">
            <div>
              <h5>공급사 신뢰도 AUC (0 ~ 1)</h5>
              <div className="chart">
                <div className="bar">
                  <div className="l">공인시험</div>
                  <div className="track">
                    <i className="pick" style={{ width: "85%" }}></i>
                    <u style={{ left: "50%" }} data-t="무작위 0.5"></u>
                    <u style={{ left: "82%" }} data-t="목표 0.82"></u>
                  </div>
                  <div className="val">0.85</div>
                </div>
              </div>
              <p className="note">
                공급사 332곳의 신뢰도 AUC는 0.85로 목표인 0.82를 넘었습니다.
              </p>
            </div>
            <div>
              <h5>품목 매핑 Top-1 정확도 (%)</h5>
              <div className="chart">
                <div className="bar">
                  <div className="l">공인시험</div>
                  <div className="track">
                    <i className="pick" style={{ width: "97.6%" }}></i>
                    <u style={{ left: "97%" }} data-t="목표 97%"></u>
                  </div>
                  <div className="val">97.6%</div>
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
            가격 예측 오차(MAPE)는 8.69%로 목표인 10% 이하를 충족했고, 견적
            3건을 확보하는 데 걸린 시간은 0.36분이었습니다. 다섯 지표 모두 적합
            판정을 받아 11월 27일에 성적서가 발행됐습니다.
          </p>
        </div>
      </div>
    </article>
  );
}
