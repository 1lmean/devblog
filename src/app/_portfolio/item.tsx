import Demo from "./Demo";
export default function Study() {
  return (
    <article className="pj" id="item">
      <div className="pjhead">
        <div className="tag">엔씨하이㈜ · 2026.11 ~ 현재</div>
        <h1>세모 물품 데이터 정규화</h1>
        <p>
          세 공급처의 물품 목록을 통합해 같은 제품의 가격을 비교하고 포장 단위에
          맞춰 발주할 수 있도록 제품과 포장에 각각 ID를 부여합니다. 연구원의
          재고·자산 관리 시스템과 연동하고 자연어로 요청한 물품을 실제 제품에
          연결하는 데도 이 ID를 사용할 계획입니다.
        </p>
      </div>
      <p>
        같은 볼펜을 한 자루씩 팔기도 하고 열두 자루씩 묶어 팔기도 합니다. 한
        자루당 가격을 비교할 때는 같은 제품으로 묶고, 발주할 때는 두 포장을
        구분해야 합니다.
      </p>
      <Demo slug="item" />
      <p>
        <strong>덜어내도 같은 물건이면 포장, 아니면 제품입니다.</strong>{" "}
        용량·매수·들이 수는 포장으로 구분했습니다. 반면 대형 커터와 소형 커터,
        M6 볼트와 M8 볼트는 규격이 달라 서로 다른 제품으로 분리했습니다.
      </p>
      <details>
        <summary>담당 업무와 기술 · 주요 수치</summary>
        <div className="meta">
          <div>
            <span>참여</span>단독 수행
          </div>
          <div>
            <span>규모</span>시약 381,509행 · 일반 물품 144,660행
          </div>
          <div>
            <span>반영</span>시약은 개발 DB에 테이블 5개를 만들어 적재 완료 ·
            운영 DB 반영 전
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
            <div className="v">99.3%</div>
            <div className="c">
              시약 제품 ID 부여율
              <br />
              378,955 / 381,509행 · 12월 22일
            </div>
          </div>
          <div className="kpi">
            <div className="v">94.3%</div>
            <div className="c">
              일반 물품 제품 ID 부여율
              <br />
              144,660행 · v4.8 기준
            </div>
          </div>
          <div className="kpi">
            <div className="v">97.7~99.7%</div>
            <div className="c">
              시약 제품 묶음 재현율
              <br />
              LLM 평가 · 사람 검수 전
            </div>
          </div>
          <div className="kpi">
            <div className="v">97.0~100%</div>
            <div className="c">
              시약 제품 묶음 정밀도
              <br />
              LLM 평가 · 사람 검수 전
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
          <div className="kpi">
            <div className="v">
              <small>26.0% →</small>3.8%
            </div>
            <div className="c">
              일반 물품 과병합률
              <br />
              원문 유사 쌍 · LLM 판정 · v5.1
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
              <b>옵션</b>색처럼 제품을 나누지 않는 속성
            </div>
          </div>
          <p className="note">
            기존 물품 테이블은 그대로 두고 ID 테이블만 얹어, 화면과 API를 고치지
            않고 적용하는 구조로 설계했습니다.
          </p>
        </div>
      </div>

      <div className="row">
        <h2 id="section-3" className="lab">
          <a href="#section-3">색상을 ID에서 제외한 이유</a>
        </h2>
        <div className="con">
          <table aria-labelledby="section-3">
            <thead>
              <tr>
                <th scope="col">색상 구분 방식</th>
                <th scope="col">동일 그룹 내 가격 불일치율</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>색상 제외</td>
                <td>31.7%</td>
              </tr>
              <tr>
                <td>색상 포함</td>
                <td>30.5%</td>
              </tr>
            </tbody>
          </table>
          <p style={{ marginTop: "20px" }}>
            볼펜 표본에서 색상을 제품 ID에 포함해도 같은 그룹 안에서 가격이
            다른 쌍의 비율은 1.2%p만 줄었습니다. 그래서 색상은 제품 ID에서
            제외하고 옵션으로 관리했습니다.
          </p>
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
                <tr>
                  <td>미확정 제품</td>
                  <td>모델이 원문을 다시 읽고 제품 사전에 연결</td>
                  <td>연결 근거가 부족하면 미확정으로 유지</td>
                  <td>독립 검수에서 판정 가능한 90행 중 56행만 일치(62.2%)</td>
                </tr>
                <tr>
                  <td>구성품 수</td>
                  <td>‘2종’, ‘2P’를 1세트로 해석</td>
                  <td>일괄 변환 규칙 제거</td>
                  <td>세 차례 수정할 때마다 다른 오류 발생</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="row">
        <h2 id="general-items" className="lab">
          <a href="#general-items">일반 물품에서 잘못 묶인 제품 줄이기</a>
        </h2>
        <div className="con">
          <p>
            상품명이 비슷해도 볼트의 지름처럼 숫자 하나가 다르면 서로 바꿔 쓸 수
            없습니다. 숫자로 적힌 규격과 재고번호(NSN)를 기준으로 제품을
            분리했습니다. 원문이 비슷한 물품 쌍을 새로 뽑아 LLM으로 판정한 결과,
            서로 다른 제품을 하나로 묶은 비율은 v4.9.3의 26.0%에서 v5.1의 3.8%로
            낮아졌습니다.
          </p>
          <p>
            세트 구성과 치수 단위를 읽는 규칙도 수정했습니다. 규격이 바뀐 행에서
            새 규격이 원문과 일치한 비율은 60.4%에서 86.5%로 올랐습니다(v6.6).
            같은 시험 행을 보며 여러 번 수정한 뒤 기존 오류가 해결됐는지 확인한
            회귀 테스트 결과입니다. 새 데이터에 대한 정확도는 별도로 측정해야
            합니다.
          </p>
        </div>
      </div>
      <div className="row">
        <h2 id="section-5" className="lab">
          <a href="#section-5">시약 평가와 독립 검수</a>
          <small>정답이 없는 데이터를 재는 방법</small>
        </h2>
        <div className="con">
          <p>
            규칙 설계, 검수, 검증, 문서화는 각각 다른 세션에서 진행했습니다.
            Claude가 작성한 규칙은 Codex가 독립적으로 검수했습니다. 첫 측정에서
            잘못 묶인 19건은 모두 연결을 해제해 10건은 별도 제품으로 분리하고
            근거가 부족한 9건은 미확정으로 남겼습니다.
          </p>
          <p>
            각 속성값의 출처와 채택 근거는 DB에 저장하고, 제품 ID를 합치거나
            나눈 이력은 별도 파일에 기록합니다.
          </p>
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
              <b>블라인드 판정</b>LLM 판정자 2명이 서로의 결과와 ID를 보지 않음
            </div>
            <div className="a"></div>
            <div className="n">
              <b>두 방향 측정</b>잘못 묶임(정밀도), 잘못 나뉨(재현율)
            </div>
          </div>
          <p className="note">
            정밀도와 재현율은 LLM 판정자 2명의 블라인드 판정이며 사람의 검수를
            거치기 전 잠정치입니다. 포장 단위의 일부 층은 판정이 갈린 비율이
            허용치를 넘어 결과를 보류했습니다. 용량·들이 수 정확도는 295건 중
            295건이었습니다.
          </p>
        </div>
      </div>
    </article>
  );
}
