import Demo from "./Demo";
export default function Study() {
  return (
    <article className="pj" id="hmcpt">
      <div className="pjhead">
        <div className="tag">개인 프로젝트 · 2026.06 ~ 2026.07 · 운영 중</div>
        <h1>한문철피티</h1>
        <p>
          교통사고 상황을 입력하면 유사 판례를 검색하고, 그 판례를 참고해 예상
          과실비율과 근거를 정리해 주는 웹 서비스입니다.
        </p>
      </div>
      <p>
        검색 결과의 품질은 어떤 판례를 검색 대상에 포함하느냐에 따라 달라집니다.
        처음 수집한 2,015건에서 교통사고와 관련이 적은 사건을 두 단계로
        걸러냈습니다.
      </p>
      <Demo slug="hmcpt" />
      <details>
        <summary>담당 업무와 기술 · 주요 수치</summary>
        <div className="meta">
          <div>
            <span>참여</span>1인 개발
          </div>
          <div>
            <span>공개</span>
            <a href="https://hmcpt.vercel.app/">hmcpt.vercel.app</a> ·{" "}
            <a href="https://github.com/1lmean/hmcpt">코드</a>
          </div>
          <div>
            <span>역할</span>수집, 검색, 답변 생성, 프론트엔드, 배포, 평가
          </div>
          <div>
            <span>기술</span>FastAPI, ChromaDB, ko-sroberta, Gemini 2.5 Flash,
            Next.js, Cloud Run, Vercel
          </div>
        </div>

        <div className="kpis">
          <div className="kpi">
            <div className="v">1,483건</div>
            <div className="c">
              색인한 판례
              <br />
              수집 2,015건에서 선별
            </div>
          </div>
          <div className="kpi">
            <div className="v">43.8%</div>
            <div className="c">
              검색 recall@3
              <br />
              서비스가 쓰는 상위 3건 기준
            </div>
          </div>
          <div className="kpi">
            <div className="v">70.3%</div>
            <div className="c">
              검색 recall@10
              <br />
              인용 관계 128건 기준
            </div>
          </div>
          <div className="kpi">
            <div className="v">31개</div>
            <div className="c">백엔드 단위 테스트</div>
          </div>
        </div>
      </details>
      <div className="row">
        <h2 id="section-1" className="lab">
          <a href="#section-1">전체 구조</a>
        </h2>
        <div className="con">
          <div className="lane">색인 (오프라인)</div>
          <div className="flow">
            <div className="n">
              <b>수집</b>법제처 Open API, 2013년 이후 선고
            </div>
            <div className="a"></div>
            <div className="n">
              <b>필터</b>민사·형사만, 무관한 사건명 제외
            </div>
            <div className="a"></div>
            <div className="n">
              <b>청크</b>세 필드를 800자로 분할
            </div>
            <div className="a"></div>
            <div className="n">
              <b>임베딩</b>ko-sroberta-multitask
            </div>
            <div className="a"></div>
            <div className="n hl">
              <b>Chroma Cloud</b>판례 벡터 저장소
            </div>
          </div>
          <div className="lane">요청 처리</div>
          <div className="flow">
            <div className="n">
              <b>브라우저</b>사고 조건 입력. 대화 기록은 브라우저에 저장
            </div>
            <div className="a"></div>
            <div className="n">
              <b>Next.js 서버 라우트</b>공유 시크릿을 숨기는 프록시
            </div>
            <div className="a"></div>
            <div className="n">
              <b>FastAPI</b>시크릿 검증, 요청 제한, 의도 분류
            </div>
            <div className="a"></div>
            <div className="n hl">
              <b>검색</b>유사 판례 상위 3건
            </div>
            <div className="a"></div>
            <div className="n">
              <b>분석 생성</b>근거, 과실비율, 판례별 유불리
            </div>
          </div>
          <p className="note">
            응답에 실리는 판례 원문과 유사도는 모델 출력이 아니라 검색 결과에서
            채워, 모델이 원문을 바꿔 쓸 수 없게 했습니다. 건수는 공개 저장소의
            판례 캐시(2026-07-23)에 저장소의 필터 규칙을 적용해 센 값입니다.
          </p>
        </div>
      </div>
      <div className="row">
        <h2 id="section-2" className="lab">
          <a href="#section-2">판례 선별</a>
          <small>수집한 판례가 색인에 들어가기까지</small>
        </h2>
        <div className="con">
          <div className="chart">
            <div className="bar">
              <div className="l">
                수집<small>키워드 8개, 대법원 판례 DB</small>
              </div>
              <div className="track">
                <i style={{ width: "100%" }}></i>
              </div>
              <div className="val">2,015</div>
            </div>
            <div className="bar">
              <div className="l">
                민사·형사만<small>행정, 세무 등 제외</small>
              </div>
              <div className="track">
                <i style={{ width: "84.2%" }}></i>
              </div>
              <div className="val">1,696</div>
            </div>
            <div className="bar">
              <div className="l">
                색인 대상<small>의료 과실, 임금 등 사건명 제외</small>
              </div>
              <div className="track">
                <i className="pick" style={{ width: "73.6%" }}></i>
              </div>
              <div className="val">1,483</div>
            </div>
            <div className="bar">
              <div className="l">
                버린 방식
                <small>참조조문에 교통 관련 법이 있는 판례만. 1,681건 중</small>
              </div>
              <div className="track">
                <i style={{ width: "9.4%" }}></i>
              </div>
              <div className="val">158</div>
            </div>
          </div>
          <p className="note">
            참조조문 필터는 타당해 보였지만 실제로는 90% 넘게 버렸습니다.
            교통사고 손해배상 판례 다수가 도로교통법이 아니라 민법의 일반
            불법행위 조문만 인용하기 때문입니다. 그래서 통과 조건을 버리고,
            오염이 확인된 분야만 사건명으로 제외하는 방식으로 되돌렸습니다. 위
            세 건수는 공개 저장소의 판례 캐시(2026-07-23)에 저장소의 필터 규칙을
            적용해 센 값입니다.
          </p>
        </div>
      </div>

      <div className="row">
        <h2 id="section-3" className="lab">
          <a href="#section-3">설계를 바꾼 이유</a>
          <small>처음 설계에서 확인한 문제와 바꾼 방향</small>
        </h2>
        <div className="con">
          <div className="scroll">
            <table>
              <tbody>
                <tr>
                  <th>대상</th>
                  <th>처음 설계</th>
                  <th>확인한 문제</th>
                  <th>바꾼 설계</th>
                </tr>
                <tr>
                  <td>수집</td>
                  <td>Selenium으로 법률 포털 직접 수집</td>
                  <td>저작권과 접근 권한 위험</td>
                  <td>법제처 공식 Open API와 로컬 캐시</td>
                </tr>
                <tr>
                  <td>후속 메시지</td>
                  <td>키워드 목록으로 분류</td>
                  <td>목록에 없는 표현이 모두 되묻기로 빠짐</td>
                  <td>경량 모델로 분류, 호출 실패 시 키워드 규칙</td>
                </tr>
                <tr>
                  <td>응답 스키마</td>
                  <td>과실비율을 근거보다 먼저 생성</td>
                  <td>근거는 상대 과실이 크다고 쓰는데 내 과실 숫자가 오름</td>
                  <td>근거를 먼저 생성하도록 필드 순서 변경</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <div className="row">
        <h2 id="section-4" className="lab">
          <a href="#section-4">평가 설계</a>
          <small>「이 사고에는 이 판례가 정답」이라는 데이터가 없는 상황</small>
        </h2>
        <div className="con">
          <div className="chart" style={{ marginBottom: "22px" }}>
            <div className="bar">
              <div className="l">
                recall@3<small>인용된 판례가 상위 3건 안</small>
              </div>
              <div className="track">
                <i style={{ width: "45.1%" }}></i>
              </div>
              <div className="val">45.1%</div>
            </div>
            <div className="bar">
              <div className="l">
                recall@10<small>인용된 판례가 상위 10건 안</small>
              </div>
              <div className="track">
                <i className="pick" style={{ width: "69%" }}></i>
              </div>
              <div className="val">69%</div>
            </div>
          </div>
          <div className="scroll">
            <table>
              <tbody>
                <tr>
                  <th>평가</th>
                  <th>방법</th>
                  <th>결과</th>
                  <th>용도와 한계</th>
                </tr>
                <tr>
                  <td>인용 관계 검색 평가</td>
                  <td>
                    판례의 참조판례 칸을 정답으로 삼아, 인용한 판례의
                    판시사항으로 검색했을 때 인용된 판례가 상위 k건에 드는지
                    측정
                  </td>
                  <td className="k">
                    recall@3 45.1%
                    <br />
                    recall@10 69%
                  </td>
                  <td>
                    임베딩과 청크를 바꿀 때의 회귀 테스트. 판례 원문끼리의
                    유사도여서 구어체 질의의 품질은 재지 못함
                  </td>
                </tr>
                <tr>
                  <td>실사용 문체 대조</td>
                  <td>
                    서비스가 실제로 만드는 입력 형식으로 시나리오 6건과 교란
                    2건을 넣고, 손해보험협회 과실비율 인정기준의 기본 과실
                    범위와 대조
                  </td>
                  <td>평가 스크립트 작성</td>
                  <td>
                    명백한 오류를 잡는 용도. 표본이 8건이어서 통계로 쓰지 않음
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="note">
            사건명 필터를 적용한 뒤 recall@3은 43.8%로, 적용 전(45.1%)보다
            오르지 않았습니다. 대법원 상고심 판결문은 사실관계를 다시 적지 않아
            사고 설명과의 유사도가 낮게 나오는 것이 원인이며, 이 문제는 해결하지
            못했습니다.
          </p>
        </div>
      </div>

      <div className="row">
        <h2 id="section-5" className="lab">
          <a href="#section-5">배포에서 찾은 오류</a>
        </h2>
        <div className="con">
          <div className="scroll">
            <table>
              <tbody>
                <tr>
                  <th>증상</th>
                  <th>원인</th>
                  <th>조치</th>
                </tr>
                <tr>
                  <td>색인을 다시 만들었는데 운영 서버가 컬렉션을 찾지 못함</td>
                  <td>
                    색인 모듈이 환경 변수를 읽기 전에 클라이언트를 만들어, 오류
                    없이 로컬 저장소에만 쓰고 있었음
                  </td>
                  <td>색인 모듈이 환경 변수를 직접 읽도록 수정</td>
                </tr>
                <tr>
                  <td>색인 재구축이 중간에 실패</td>
                  <td>
                    길이 제한 없이 넣은 판결요지가 30,538바이트로 문서당 한도
                    16,384바이트를 초과
                  </td>
                  <td>세 필드 모두 800자로 분할</td>
                </tr>
                <tr>
                  <td>콜드 스타트 지연과 메모리 부족 위험</td>
                  <td>
                    임베딩 모델을 기동할 때마다 내려받고, 기본 메모리 512Mi로는
                    모델 적재가 불안정
                  </td>
                  <td>이미지 빌드 때 모델 포함, 메모리 2Gi</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="row">
        <h2 id="section-6" className="lab">
          <a href="#section-6">로그인 없는 백엔드 보호</a>
        </h2>
        <div className="con">
          <p>
            로그인을 두지 않기로 했으므로, 막아야 하는 것은 사용자 인증이 아니라
            우리 프론트엔드를 거치지 않은 요청과 과도한 호출 두 가지였습니다.
            브라우저가 백엔드를 직접 부르지 않고 Next.js 서버 라우트가 대신
            호출하게 해서 공유 시크릿이 브라우저에 실리지 않게 했고, IP별로
            60초에 20건까지만 받도록 했습니다.
          </p>
          <p className="note">
            요청 제한의 카운터는 프로세스 메모리에 있어서, Cloud Run이
            인스턴스를 늘리면 실제 한도도 그만큼 늘어납니다. 개인 프로젝트
            규모에서는 감수하기로 하고 이 한계를 문서에 적어 두었습니다.
          </p>
        </div>
      </div>
    </article>
  );
}
