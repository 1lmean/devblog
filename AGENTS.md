<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# 블로그 글 관리

글의 원본은 `content/posts/<slug>.md`이고, 파일 이름이 곧 주소(`/posts/<slug>`)다. 외부 CMS는 없다.

## 프론트매터

```yaml
---
title: 이벤트 루프
date: '2026-01-18' # YYYY-MM-DD
description: 목록과 글 상단에 보이는 한 줄 요약 # 선택
category: FE # FE | ML | Infra/Tools | Review
tags:
  - JS
published: false # 초안에만 적는다
---
```

- 홈은 최신 글 5개 중 `featured: true`인 가장 최근 글을 크게 표시한다. 지정한 글이 없으면 최신 글을 강조한다.
- 태그는 기존 글의 태그를 먼저 찾아 같은 표기로 쓴다. `src/lib/about.ts`의 `relatedTags`와 일치하는 태그는 /about의 관련 글로 연결된다.
- slug는 `js-`, `ml-`, `fp` 같은 기존 접두사를 따른다. `<프로젝트 slug>-`로 시작하면 해당 프로젝트 페이지의 관련 글로 연결된다.
- 발행한 글의 파일 이름은 바꾸지 않는다. 주소가 깨진다.

## 본문

- 제목은 `##`부터 쓴다. `#`~`###`이 목차에 들어간다.
- 코드블록에는 언어를 적는다. 실행할 수 있는 예제는 실제로 실행해 보고 결과를 적는다.
- 이미지는 `public/images/<slug>/01.png`에 저장하고 `![설명](../../public/images/<slug>/01.png)`로 적는다. GitHub와 사이트 양쪽에서 보인다.

## 새 글 쓰기

1. 비슷한 주제의 기존 글 두세 편을 읽고 말투와 구성을 맞춘다. 개념 정리 글은 "~임/함"체, 개발기는 "~다"체를 쓴다.
2. 초안은 `content/drafts/<slug>.md`에 `published: false`로 만든다. 개발 서버에서 `/posts/<slug>`로 직접 열면 미리 볼 수 있다.
3. 겪지 않은 일, 측정하지 않은 수치, 확인하지 않은 출처를 지어내지 않는다. 빠진 내용은 본문에 채워 넣지 말고 작성자에게 묻는다.
4. 발행은 작성자가 요청했을 때만 한다. 파일을 `content/posts/`로 옮기고, `published: false`를 지우고, `date`를 발행일로 적는다.

## 기존 글 고치기

- 요청받은 부분만 고친다. 말투를 다듬거나 문단을 재배열하지 않는다.
- `date`는 최초 발행일이므로 수정할 때 바꾸지 않는다.

## 공개 범위

저장소가 공개라서 `content/drafts/`는 git에서 제외한다(이 컴퓨터에만 있다). 회사명, 실명, 이메일, API 키는 글에 쓰지 않는다.

## 마무리

`pnpm posts:check`와 `pnpm build`를 통과시킨다. 커밋 메시지는 `skills/COMMIT.md`를 따르고, 글은 `docs(post): add js-closure` / `docs(post): fix typo in esm`처럼 쓴다. `main`에 push하면 배포되므로 push 전에 확인받는다.
