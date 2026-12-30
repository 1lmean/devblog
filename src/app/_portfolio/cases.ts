export const cases = [
  {
    slug: "kolas",
    tags: ["Python", "PostgreSQL"],
    title: "세모 · 견적 AI 성능 평가",
    description:
      "평가 대상과 기준일을 다시 설계해 공급사 신뢰도 측정 오류를 교정했습니다.",
  },
  {
    slug: "item",
    tags: ["Python", "PostgreSQL", "PubChem"],
    title: "공공조달 물품 ID 정규화",
    description:
      "50만 행의 물품 목록에서 같은 제품과 다른 포장 단위를 구분했습니다.",
  },
  {
    slug: "hmcpt",
    tags: ["Next.js", "TypeScript", "RAG", "Gemini"],
    title: "한문철피티",
    description: "교통사고 판례 1,483건을 검색하는 과실비율 분석 서비스입니다.",
  },
  {
    slug: "airport",
    tags: ["PyTorch", "YOLO", "DeepSORT", "OSNet"],
    title: "공항 CCTV 이상행동 분석",
    description:
      "두 사람이 겹칠 때 발생하는 미탐을 학습 데이터에서부터 추적했습니다.",
  },
  {
    slug: "gcs",
    tags: ["React", "TypeScript", "Cesium", "Redux"],
    title: "실시간 통합 관제 웹앱",
    description:
      "레이더와 CCTV를 한 화면에 담고 장시간 실행 시 메모리 누수를 해결했습니다.",
  },
] as const;
export type CaseSlug = (typeof cases)[number]["slug"];
