import Curves from "./Curves";
import Demo from "./Demo";
import Image from "next/image";
import training from "./training.png";
export default function Study() {
  return (
    <article className="pj" id="airport">
      <div className="pjhead">
        <div className="tag">
          넥스리얼 · 2020.04 ~ 2024.03 · 국가 R&amp;D 과제
        </div>
        <h1>공항 CCTV 이상행동 분석</h1>
        <p>
          공항 심사·대기 구역의 CCTV에서 돌진, 역방향 이동, 2인 동시 진입, 물건
          방치 등 이상행동 8종을 탐지하는 R&amp;D 과제입니다.
        </p>
      </div>
      <p>
        8채널 영상을 100ms 안에 처리하려면 사람을 다시 식별하는 모델의 입력을
        줄여야 했습니다. 이때 두 모델의 성능 순위가 뒤집혔습니다.
      </p>
      <Demo slug="airport" />
      <details>
        <summary>담당 업무와 기술 · 주요 수치</summary>
        <div className="meta">
          <div>
            <span>참여</span>첫 1년은 사수가 설계, 이후 단독
          </div>
          <div>
            <span>담당</span>구현, 실험, 데모, 보고서
          </div>
          <div>
            <span>역할</span>데이터셋 구축, 모델 학습, 다채널 추론 구조
          </div>
          <div>
            <span>기술</span>PyTorch, YOLOv3-SPP ~ YOLOv9, DeepSORT, OSNet,
            AlphaPose, Action Transformer, 공유 메모리 IPC
          </div>
        </div>

        <div className="kpis">
          <div className="kpi">
            <div className="v">
              <small>38.8 →</small>81.9%
            </div>
            <div className="c">
              객체 탐지 mAP · 자체 검증셋
              <br />
              클래스 1개 → 2개로 재학습
            </div>
          </div>
          <div className="kpi">
            <div className="v">
              <small>86 →</small>95%
            </div>
            <div className="c">
              행동 인식 검증 정확도
              <br />
              30프레임 입력
            </div>
          </div>
          <div className="kpi">
            <div className="v">9채널 18fps</div>
            <div className="c">
              다채널 동시 처리
              <br />
              최대 16채널 입력
            </div>
          </div>
          <div className="kpi">
            <div className="v">127,920개</div>
            <div className="c">
              직접 구축한
              <br />
              스켈레톤 시퀀스
            </div>
          </div>
        </div>
      </details>
      <div className="row">
        <h2 id="section-1" className="lab">
          <a href="#section-1">추론 파이프라인</a>
        </h2>
        <div className="con">
          <div className="flow">
            <div className="n">
              <b>영상 입력</b>채널별 입력 프로세스
            </div>
            <div className="a"></div>
            <div className="n hl">
              <b>공유 메모리와 큐</b>프레임 복사 없이 전달
            </div>
            <div className="a"></div>
            <div className="n">
              <b>탐지</b>YOLOv3-SPP, 사람과 얼굴
            </div>
            <div className="a"></div>
            <div className="n">
              <b>추적</b>DeepSORT, OSNet ReID
            </div>
            <div className="a"></div>
            <div className="n">
              <b>자세와 행동</b>AlphaPose, Action Transformer
            </div>
            <div className="a"></div>
            <div className="n">
              <b>판정</b>속도와 포즈 점수 결합
            </div>
          </div>
          <p className="note">
            기존 구조는 Ray로 병렬화했는데 프로세스 사이에 프레임을 넘길 때마다
            복사가 일어났습니다. 전달 방식을 공유 메모리와 큐로 바꾸고 영상
            입력과 추론을 별도 프로세스로 분리했습니다. 이 부분은 구현, 실험,
            측정을 모두 맡았습니다.
          </p>
        </div>
      </div>

      <div className="row">
        <h2 id="section-2" className="lab">
          <a href="#section-2">겹친 사람 미탐</a>
          <small>두 사람이 겹치면 한 명만 탐지</small>
        </h2>
        <div className="con">
          <p>
            미탐 장면의 학습 라벨을 확인하니, 뒤쪽 사람의 머리나 어깨가 일부
            보이는데도 라벨이 빠져 있었습니다. 라벨 누락이 원인이라고 보고
            사람과 얼굴을 별도 클래스로 정의하고 미탐 이미지 약 400장을 선별해
            총 68,346장으로 다시 학습했습니다.
          </p>
          <div className="chart" style={{ marginTop: "18px" }}>
            <div className="bar">
              <div className="l">
                기존 모델<small>사람 1개 클래스</small>
              </div>
              <div className="track">
                <i style={{ width: "38.8%" }}></i>
              </div>
              <div className="val">38.8</div>
            </div>
            <div className="bar">
              <div className="l">
                YOLOv4<small>2개 클래스</small>
              </div>
              <div className="track">
                <i style={{ width: "73.2%" }}></i>
              </div>
              <div className="val">73.2</div>
            </div>
            <div className="bar">
              <div className="l">
                YOLOv3-SPP<small>2개 클래스, 채택</small>
              </div>
              <div className="track">
                <i className="pick" style={{ width: "81.9%" }}></i>
              </div>
              <div className="val">81.9</div>
            </div>
          </div>
          <p className="note">
            mAP(%), 자체 검증셋 2,853장. 7만 장 규모에서는 더 작은 네트워크가
            유리하다고 판단했습니다.
          </p>
        </div>
      </div>

      <div className="row">
        <h2 id="section-3" className="lab">
          <a href="#section-3">ReID 모델 선택</a>
          <small>8채널을 100ms 안에 처리해야 하는 제약</small>
        </h2>
        <div className="con">
          <p>
            제약을 맞추려면 ReID 입력을 128×64로 줄여야 했습니다. 기본 입력의
            성능이 아니라 입력을 줄였을 때 덜 떨어지는 모델을 골랐습니다.
          </p>
          <p className="note">
            입력 축소 후 mAP 하락 폭은 ResNet34가 10.8%p, OSNet이 4.2%p였습니다.
          </p>
        </div>
      </div>
      <div className="row">
        <h2 id="section-4" className="lab">
          <a href="#section-4">행동 인식</a>
          <small>한 프레임의 자세로는 행동을 구분할 수 없는 문제</small>
        </h2>
        <div className="con">
          <p>
            돌진을 시작하거나 멈추는 순간처럼 자세가 모호한 프레임에서 오탐이
            났습니다. 관절 위치를 시간순으로 모은 스켈레톤 시퀀스 127,920개를
            구축해 행동 인식 모델을 학습하고, 인식 결과에 속도와 포즈 점수를
            결합해 판정하도록 바꿨습니다.
          </p>
          <p>
            2022년에는 TensorFlow로 공개된 Action Transformer를 PyTorch로 옮겨,
            탐지·추적과 하나의 파이프라인으로 합쳤습니다. 프레임워크가 하나로
            줄어 단계별 모델을 따로 교체하고 비교할 수 있게 됐습니다.
          </p>
          <Curves />
          <details>
            <summary>원본 학습 그래프 · 2022.08</summary>
            <figure style={{ marginTop: "18px" }}>
              <Image
                src={training}
                style={{ filter: "none" }}
                alt="Action Transformer의 손실과 정확도 학습 곡선 두 쌍"
              />
              <figcaption>
                Action Transformer를 PyTorch로 옮긴 뒤의 학습 곡선.
                속도(velocity) 입력을 포함한 경우와 뺀 경우를 비교했습니다. 실험
                A와 B는 각각 왼쪽과 오른쪽입니다. 실선은 원본의 청록색, 점선은
                주황색입니다. 수치는 각 구간에서 읽은 선 중심의 중앙값이며, 옅은
                영역은 원본의 변동 폭입니다. 판독이 어려운 구간은 —로
                표시했습니다.
              </figcaption>
            </figure>
          </details>
        </div>
      </div>

      <div className="row">
        <h2 id="section-5" className="lab">
          <a href="#section-5">같은 시기의 영상 분석 과제</a>
        </h2>
        <div className="con">
          <div className="scroll">
            <table>
              <tbody>
                <tr>
                  <th style={{ width: "184px" }}>과제</th>
                  <th>한 일</th>
                </tr>
                <tr>
                  <td>
                    선박 CCTV 안전운항 지원
                    <br />
                    <span style={{ fontWeight: "400", color: "var(--mute)" }}>
                      2022.05 ~ 2022.10
                      <br />
                      개발 단독
                    </span>
                  </td>
                  <td>
                    라벨 검수 후 mAP가 92%로 올랐지만 오탐의 70 ~ 80%가 다른
                    선종을 Ship으로 분류한 사례였습니다. 클래스 불균형이 지표를
                    부풀린 것으로 보고 클래스를 10개에서 5개로
                    재설계했습니다(mAP 88.9%). 분할 모델 WaSR의 백본은
                    ResNet101에서 ResNet34로 줄였습니다.
                  </td>
                </tr>
                <tr>
                  <td>
                    생활 CCTV 이상상황 2차 판정
                    <br />
                    <span style={{ fontWeight: "400", color: "var(--mute)" }}>
                      2023.05 ~ 2024.02
                      <br />
                      개발 단독
                    </span>
                  </td>
                  <td>
                    국산 NPU(Furiosa Warboy)가 YOLOv7 마지막 층의 일부 연산을
                    지원하지 않아, 그 층을 CPU 후처리로 분리했습니다.
                    AsyncSession과 worker 수 조정으로 이미지당 추론을
                    12.37ms에서 9.12ms로 줄였고, 제3자 평가에서 6종 평균 F1
                    95.29%를 받았습니다.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </article>
  );
}
