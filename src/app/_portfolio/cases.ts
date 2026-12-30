export const cases = [
  {
    slug: "kolas",
    tags: ["Python", "PostgreSQL"],
    title: "세모 AI 성능 평가",
    description:
      "세모의 품목 추천, 가격 예측, 공급사 신뢰도 평가 등 AI 기능의 성능을 5개 지표로 검증합니다.",
  },
  {
    slug: "item",
    tags: ["Python", "PostgreSQL", "PubChem"],
    title: "세모 물품 데이터 정규화",
    description:
      "공급사마다 다르게 등록된 같은 제품을 하나의 ID로 묶고, 포장 단위는 별도로 구분합니다.",
  },
  {
    slug: "hmcpt",
    tags: ["Next.js", "TypeScript", "RAG", "Gemini"],
    title: "한문철피티",
    description:
      "교통사고 상황과 비슷한 판례를 찾아 예상 과실비율과 그 근거를 보여 줍니다.",
  },
  {
    slug: "airport",
    tags: ["PyTorch", "YOLO", "DeepSORT", "OSNet"],
    title: "공항 CCTV 이상행동 분석",
    description:
      "공항 심사·대기 구역에서 역방향 이동, 동시 진입, 물건 방치 등 이상행동 8종을 탐지합니다.",
  },
  {
    slug: "gcs",
    tags: ["React", "TypeScript", "Cesium", "Redux"],
    title: "실시간 통합 관제 웹앱",
    description:
      "3D 지도에서 CCTV 영상과 레이더 신호, AI가 감지한 이상 상황을 함께 확인할 수 있습니다.",
  },
] as const;
export type CaseSlug = (typeof cases)[number]["slug"];
