# 글 데이터 흐름

```
content/posts/<slug>.md
  └─ gray-matter (프론트매터 / 본문 분리)
       └─ src/lib/posts.ts (발행 글 필터, 최신순 정렬, 이미지 경로 변환)
            └─ 서버 컴포넌트에서 props로 전달
                 └─ <Markdown> 클라이언트 컴포넌트에서 렌더링
```

글을 쓰는 규칙은 [AGENTS.md](../AGENTS.md)에 있다.

---

## 읽는 함수

| 함수 | 쓰는 곳 |
|---|---|
| `getAllPosts()` | 홈, /about, 프로젝트 관련 글, RSS, `generateStaticParams` |
| `getSearchablePosts()` | /posts (본문 검색용 텍스트 포함) |
| `getPostBySlug()` | 글 상세, OG 이미지 |

`published: false`인 글은 목록과 빌드에서 빠진다. 쓰는 중인 글은 git에서 제외된 `content/drafts/`에 두고, 개발 서버에서 `/posts/<slug>`를 직접 열어 미리 볼 수 있다.

---

## 이미지 경로

본문에는 `../../public/images/...`로 적는다. GitHub는 이 상대 경로를 그대로 보여주고, 사이트에서는 `posts.ts`가 `/images/...`로 바꾼다. 기존 글에 있는 `raw.githubusercontent.com` 주소도 같은 방식으로 바꾸기 때문에, 사이트는 항상 같은 배포본의 이미지를 쓴다.

---

## 배포

`main`에 push하면 Vercel이 다시 빌드한다. 글 페이지, OG 이미지, RSS 모두 빌드 때 만들어지고 런타임에 파일을 읽지 않는다. 필요한 외부 API나 비밀 키가 없다.
