import Demo from "./Demo";
export default function Study() {
  return (
    <article className="pj" id="item">
      <div className="pjhead">
        <div className="tag">엔씨하이㈜ · 2026.11 ~ 현재</div>
        <h1>물품 ID 정규화</h1>
        <p>
          공급사마다 다르게 등록된 같은 물건에 같은 ID를 부여해, 공급사 간 가격
          비교와 발주가 가능하도록 만드는 작업입니다.
        </p>
      </div>
      <p>
        예를 들어 펜 한 자루의 가격을 비교할 때는 색보다 한 묶음에 몇 자루가
        들어 있는지가 중요합니다. 제품과 포장을 따로 구분하면 같은 물품을 두
        가지 기준으로 볼 수 있습니다.
      </p>
      <Demo slug="item" />
      <details>
        <summary>담당 업무와 기술 · 주요 수치</summary>
        <div className="meta">
          <div>
            <span>참여</span>단독 수행
          </div>
          <div>
            <span>규모</span>운영 506,859행
          </div>
          <div>
            <span>역할</span>ID 체계 설계, 규칙과 모듈 작성, 검수 설계, DB
            스키마
          </div>
          <div>
            <span>기술</span>Python, PostgreSQL(jsonb), 규칙과 제품 사전, 임베딩
            분류, PubChem 대조
          </div>
        </div>

        <div className="kpis">
          <div className="kpi">
            <div className="v">99.4%</div>
            <div className="c">
              시약 381,509행의
              <br />
              제품 ID 부여율
            </div>
          </div>
          <div className="kpi">
            <div className="v">97.7~99.7%</div>
            <div className="c">
              제품 묶음 재현율
              <br />
              LLM 평가 · 사람 검수 전
            </div>
          </div>
          <div className="kpi">
            <div className="v">97.0~100%</div>
            <div className="c">
              제품 묶음 정밀도
              <br />
              LLM 평가 · 공통번호 분류별
            </div>
          </div>
          <div className="kpi">
            <div className="v">
              <small>30,717 →</small>183
            </div>
            <div className="c">
              확인되지 않던
              <br />
              시약 번호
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
            같은 물건이 공급사마다 다른 행으로 들어 있었습니다. 볼펜 한 제품이
            47행으로 흩어져 있을 정도였고, 한 행이 판매 단위 하나여서 같은
            제품의 용량별 행을 묶는 기준도 없었습니다. 무엇이 같은 물건인지 알려
            주는 정답 데이터도 없었습니다.
          </p>
        </div>
      </div>

      <div className="row">
        <h2 id="section-2" className="lab">
          <a href="#section-2">ID 층 구조</a>
          <small>다섯 방안을 같은 1,668행에서 비교해 결정</small>
        </h2>
        <div className="con">
          <div className="flow">
            <div className="n">
              <b>category</b>견적 화면의 분류
            </div>
            <div className="a"></div>
            <div className="n">
              <b>type</b>물건의 종류
            </div>
            <div className="a"></div>
            <div className="n hl">
              <b>product</b>같은 제품. 가격 비교의 단위
            </div>
            <div className="a"></div>
            <div className="n hl">
              <b>pack</b>판매 단위. 용량과 들이 수
            </div>
            <div className="a both"></div>
            <div className="n">
              <b>옵션</b>색처럼 가격을 가르지 않는 속성
            </div>
          </div>
          <p className="note">
            기존 물품 테이블은 그대로 두고 ID 테이블만 얹어, 화면과 API를 고치지
            않고 적용할 수 있게 했습니다.
          </p>
        </div>
      </div>

      <div className="row">
        <h2 id="section-3" className="lab">
          <a href="#section-3">색을 ID에서 뺀 근거</a>
        </h2>
        <div className="con">
          <div className="dotwrap">
            <div className="dots" aria-hidden="true">
              {Array.from({ length: 100 }, (_, i) => (
                <i key={i} className={i >= 62 ? "off" : ""} />
              ))}
            </div>
            <p style={{ margin: "0" }}>
              같은 제품·포장의 색 묶음 128개 중 <b>62%</b>는 색이 달라도 가격이
              같았습니다. 색이 가격을 가르지 않으므로 ID가 아니라 옵션으로
              두었습니다.
            </p>
          </div>
        </div>
      </div>

      <div className="row">
        <h2 id="section-4" className="lab">
          <a href="#section-4">방식을 바꾼 지점</a>
        </h2>
        <div className="con">
          <div className="scroll">
            <table>
              <tbody>
                <tr>
                  <th>대상</th>
                  <th>처음 방식</th>
                  <th>바꾼 방식</th>
                  <th>근거</th>
                </tr>
                <tr>
                  <td>제품 연결</td>
                  <td>상품명에서 단어를 잘라 조합</td>
                  <td>브랜드별 제품 사전에서 선택</td>
                  <td className="k">F1 0.639 → 0.945</td>
                </tr>
                <tr>
                  <td>시약 번호 검증</td>
                  <td>제조사 사이트 조회(자동 수집이 막힘)</td>
                  <td>PubChem 구조 대조</td>
                  <td className="k">30,717개 → 183개</td>
                </tr>
                <tr>
                  <td>검수</td>
                  <td>규칙을 만든 쪽이 스스로 채점</td>
                  <td>규칙을 모르는 독립 검수</td>
                  <td className="k">원천 오류 13건 발견</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="row">
        <h2 id="section-5" className="lab">
          <a href="#section-5">평가 설계</a>
          <small>정답이 없는 데이터를 재는 방법</small>
        </h2>
        <div className="con">
          <div className="flow">
            <div className="n">
              <b>시험 행 분리</b>규칙을 만들 때 쓴 행을 제외한 69,044행
            </div>
            <div className="a"></div>
            <div className="n">
              <b>층별 표본</b>공통번호 분류별로 300건 또는 전수
            </div>
            <div className="a"></div>
            <div className="n hl">
              <b>블라인드 판정</b>판정자 2명이 서로의 결과와 ID를 보지 않음
            </div>
            <div className="a"></div>
            <div className="n">
              <b>두 방향 측정</b>잘못 묶임(정밀도), 잘못 나뉨(재현율)
            </div>
          </div>
          <p className="note">
            정밀도와 재현율은 LLM 판정자 2명의 블라인드 판정이며 사람의 검수를
            거치기 전 잠정치입니다. 포장 단위의 일부 층은 판정이 갈린 비율이
            허용치를 넘어 결과를 보류했고, 운영 DB에는 아직 반영하지 않았습니다.
            용량·들이 수 정확도는 295건 중 295건이었습니다.
          </p>
        </div>
      </div>
    </article>
  );
}
