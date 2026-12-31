# 1lmean devblog

개인 기술 블로그입니다.

🔗 **[1lmeandev.vercel.app](https://1lmeandev.vercel.app/)**

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS v4
- **Content**: Markdown (`content/posts`) + `gray-matter`
- **Markdown 렌더링**: `react-markdown`
- **Syntax Highlighting**: `rehype-highlight`
- **Fonts**: Pretendard
- **Deployment**: Vercel
- **Package Manager**: pnpm

## Features

- 저장소의 Markdown 파일로 포스트 관리
- 태그 / 카테고리 분류 및 필터링
- 다크모드 토글 (`next-themes`)
- 반응형 디자인
- 포스트 카드 형태 목록
- 포스트 본문 목차(ToC) — 스크롤 위치에 따라 활성 항목 하이라이트
- RSS 피드 (`/rss.xml`)
- OG 이미지 자동 생성 (`next/og`)
- 프로젝트 페이지 (`/projects`)

## Writing

글은 `content/posts/<slug>.md`에 쓴다. 프론트매터와 작성 규칙은 [AGENTS.md](AGENTS.md)에 있다.

```bash
pnpm posts:check   # 프론트매터, 이미지 경로 검사
```

## Project Structure

```
src/
├── app/
│   ├── posts/
│   │   └── [slug]/       # 포스트 상세 페이지
│   ├── projects/         # 프로젝트 목록 페이지
│   ├── rss.xml/          # RSS 피드 라우트 핸들러
│   ├── opengraph-image.tsx  # 사이트 OG 이미지
│   └── layout.tsx        # 루트 레이아웃
├── components/
│   ├── SiteHeader.tsx    # 헤더 / 네비게이션
│   ├── PostCard.tsx      # 포스트 카드
│   ├── PostsFilter.tsx   # 태그·카테고리 필터
│   ├── TableOfContents.tsx  # 목차 (IntersectionObserver)
│   ├── Markdown.tsx      # 마크다운 렌더러
│   ├── ThemeToggle.tsx   # 다크모드 토글
│   └── TagLinks.tsx      # 태그 링크
└── lib/
    ├── posts.ts          # Markdown 포스트 읽기
    ├── projects.ts       # 프로젝트 데이터
    ├── toc.ts            # 목차 파싱
    ├── site.ts           # 사이트 URL 유틸
    ├── xml.ts            # XML 이스케이프 유틸
    └── format-date.ts    # 날짜 포맷 유틸
```

## Getting Started

```bash
pnpm install
pnpm dev
```

환경변수 설정 (`.env.local`):

```
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```
## 프로젝트 원고 편집

`content/projects/<slug>.md` 하나가 프로젝트 한 편입니다. 파일 이름이 주소가 되므로 기존 링크를 유지하려면 이름을 바꾸지 마세요.

- 파일 위쪽의 `title`, `description`, `tags`, `order`로 홈과 목록, 필터, 다음 프로젝트 순서를 관리합니다. 숫자가 작을수록 먼저 표시됩니다.
- `period`는 상세 제목 아래의 소속과 기간입니다. 상세 제목만 다르게 쓸 때는 `heading`을 추가합니다.
- 한문철피티처럼 갤러리가 있으면 `images`에 `src`와 `comment`를 적습니다.
- 본문은 마크다운 문단과 표를 사용합니다. 기존 목차 링크는 `## [제목](#section-1)`에서 괄호 안의 값을 유지하세요. 부연 설명은 `>`로 시작합니다.
- 접기 영역과 수치, 흐름도는 기존 HTML 구역 안의 목록을 편집합니다. 목록 앞뒤에 빈 줄을 유지하세요.
- `<div data-project="demo"></div>`는 기존 프로젝트별 인터랙션, `<div data-project="curves"></div>`는 공항 학습 곡선입니다. 새 글에는 생략할 수 있습니다.
- 막대그래프의 `data-bar`는 막대 길이, `data-value`는 표시값입니다. 수치를 바꿀 때 두 값을 함께 확인합니다.

검사는 `pnpm test:projects`와 `pnpm build`로 실행합니다.
