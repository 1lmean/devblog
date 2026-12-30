import Demo from "./Demo";
export default function Study() {
  return (
    <article className="pj" id="gcs">
      <div className="pjhead">
        <div className="tag">넥스리얼 · 2024.03 ~ 2025.08</div>
        <h1>통합 관제 웹앱</h1>
        <p>
          CCTV 영상, AI 분석 이벤트, 레이더 신호를 3D 지도 한 화면에서 다루는
          관제 웹앱입니다. 일반 통합관제용과 군 경계 감시용 두 버전을
          만들었습니다.
        </p>
      </div>
      <p>
        지도에서 카메라와 이벤트를 함께 확인하는 과정을 간단한 예시로
        재구성했습니다.
      </p>
      <Demo slug="gcs" />
      <details>
        <summary>담당 업무와 기술</summary>
        <div className="meta">
          <div>
            <span>참여</span>초기 3개월 2인, 이후 프론트엔드 단독
          </div>
          <div>
            <span>인증</span>GS 인증 취득
          </div>
          <div>
            <span>역할</span>카메라 서버 소켓 연동을 뺀 프론트엔드 전체
          </div>
          <div>
            <span>기술</span>React, TypeScript, Redux, Cesium, Canvas,
            SSE·WebSocket, BroadcastChannel, Tailwind CSS
          </div>
        </div>
      </details>
      <div className="row">
        <h2 id="section-1" className="lab">
          <a href="#section-1">메모리 누수</a>
          <small>오래 켜 두면 Chrome 메모리가 3GB 초과</small>
        </h2>
        <div className="con">
          <p>
            관제 화면은 계속 켜 두는 용도여서 메모리 증가가 곧 장애로
            이어집니다. 원인을 다음 순서로 좁혔습니다.
          </p>
          <div className="flow">
            <div className="n">
              <b>프로세스별 분리</b>앱 탭 312MB, GPU 프로세스 1.25GB 초과
            </div>
            <div className="a"></div>
            <div className="n">
              <b>범위 축소</b>자바스크립트 힙이 아니라 WebGL 쪽 문제
            </div>
            <div className="a"></div>
            <div className="n hl">
              <b>원인</b>Cesium 뷰어를 해제하지 않아 WebGL context가 남음
            </div>
            <div className="a"></div>
            <div className="n">
              <b>수정</b>뷰어 해제 추가, blob URL 해제
            </div>
          </div>
          <div className="chart" style={{ marginTop: "20px" }}>
            <div className="bar">
              <div className="l">앱 탭</div>
              <div className="track">
                <i style={{ width: "25%" }}></i>
              </div>
              <div className="val">312MB</div>
            </div>
            <div className="bar">
              <div className="l">GPU 프로세스</div>
              <div className="track">
                <i className="pick" style={{ width: "100%" }}></i>
              </div>
              <div className="val">1.25GB+</div>
            </div>
          </div>
          <p className="note">
            프로세스별로 나눠 본 이 수치가 범위를 좁힌 근거였습니다. 수정 후의
            메모리 수치는 기록으로 남아 있지 않습니다.
          </p>
        </div>
      </div>

      <div className="row">
        <h2 id="section-2" className="lab">
          <a href="#section-2">창 사이 상태 동기화</a>
          <small>창을 두 개 띄우면 로그인 상태가 어긋남</small>
        </h2>
        <div className="con">
          <p>
            메인 창과 별도로 띄우는 영상 창이 각자 Redux 스토어를 가지고 있어서,
            한쪽에서 로그아웃해도 다른 창이 알지 못했습니다.
          </p>
          <div className="flow">
            <div className="n">
              <b>메인 창</b>Redux 스토어. 지도와 이벤트 목록
            </div>
            <div className="a both"></div>
            <div className="n hl">
              <b>동기화</b>토큰은 BroadcastChannel, 사용자 상태는 localStorage
            </div>
            <div className="a both"></div>
            <div className="n">
              <b>영상 창</b>별도의 Redux 스토어. 카메라 영상
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <h2 id="section-3" className="lab">
          <a href="#section-3">관제 화면 개선</a>
        </h2>
        <div className="con">
          <ul>
            <li>
              <b>감지 영역 편집.</b> 프리셋마다 여러 영역을 한 화면에서
              생성·수정·삭제합니다. 수정 중인 좌표와 기존 좌표가 프리셋 전환 때
              어긋나던 상태 구조를 고치고, 다각형 선의 교차 검사를 추가했습니다.
            </li>
            <li>
              <b>레이더 신호 표시.</b> SSE로 받는 신호를 지도에 아이콘과
              궤적으로 표시하고 클러스터링을 적용했습니다. 같은 연결로 들어오는
              갱신과 삭제가 겹치며 생긴 오류를 고쳤습니다.
            </li>
            <li>
              <b>군 좌표.</b> 위경도와 군사 좌표(MGRS)의 상호 변환과 입력 검증을
              넣었습니다.
            </li>
            <li>
              <b>디자인 적용.</b> 화면 단위로만 전달된 시안에서 공통 컴포넌트와
              스타일 기준을 직접 정해 Tailwind CSS로 옮겼습니다.
            </li>
          </ul>
        </div>
      </div>
    </article>
  );
}
