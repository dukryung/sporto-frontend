@AGENTS.md

# Sporto Frontend — Project Guide

## 1. 프로젝트 개요

- **목적**: 개인 학습용 스포츠 베팅(토토 스타일) 사이트의 **프론트엔드 데모**입니다. 실제 서비스 런칭, 결제, 실배팅은 없습니다. 모든 데이터는 mock입니다.
- **스택**:
  - Next.js App Router + TypeScript
  - Tailwind CSS v4 + shadcn/ui (`style: "base-nova"`, `components.json` 참고) — **base-ui 기반이며 Radix가 아닙니다.** 컴포넌트를 다룰 때 Radix 전용 API를 가정하지 마세요.
  - 데이터는 항상 mock 우선(mock-first)입니다. 실제 백엔드/DB 연동이 없습니다.

## 2. 폴더 구조

| 경로 | 역할 |
| --- | --- |
| `src/app` | Next.js App Router 라우트. `(auth)/login`, `(auth)/signup`, `match/[matchId]`, 루트 페이지 등. |
| `src/components/ui` | shadcn/ui 기반 저수준 UI 프리미티브(button, card, tabs 등). |
| `src/components/layout` | 헤더, 푸터, 모바일 내비게이션 등 전역 레이아웃 셸 컴포넌트. |
| `src/components/odds` | 배당(odds) 표시 관련 컴포넌트. |
| `src/components/betslip` | 베팅슬립 UI(항목, 스테이크 입력, 페이아웃 요약 등). |
| `src/components/auth` | 로그인/회원가입 폼 등 mock 인증 UI. |
| `src/lib/data` | **mock 데이터 기반 async API 함수** 모음(`getSports`, `getMatchesBySport`, `getCurrentUser`, `placeBet` 등). 실제 API가 생기기 전까지 이 레이어를 통해서만 데이터를 가져옵니다. |
| `src/lib/mocks` | 원본 fixture 데이터(팀, 경기, 배당, 유저, 베팅, 트랜잭션 등). `src/lib/data`가 내부적으로 참조합니다. |
| `src/types` | 도메인 전역 타입 정의(`Sport`, `Match`, `OddsMarket`, `Bet`, `Transaction` 등). |
| `src/store` | 클라이언트 상태(예: 베팅슬립 context/provider). |
| `src/hooks` | 커스텀 훅(예: mock 세션 훅). |

## 3. 공유 계약 (Shared Contract) — 함부로 수정 금지

다음 경로는 여러 기능이 공유하는 계약입니다. **기능 구현 중 임의로 수정하지 마세요.**

- `src/types/index.ts`
- `src/lib/data/*`
- `src/lib/mocks/*`

변경이 꼭 필요하다면 코드를 바로 고치지 말고, **이슈 코멘트로 변경 필요성을 알리세요.** 다만 위 디렉토리에 **새 파일을 추가**하는 것은 허용됩니다(예: 새로운 mock fixture나 새로운 data 함수 파일 추가).

## 4. 진행 방식 및 현재 상태

- 기능은 GitHub Issue 단위로 제안되고, 저장소 관리자가 이슈에 `@claude`를 멘션하면 `.github/workflows/claude.yml`이 트리거되어 **독립된 agent**가 작업 후 PR을 생성합니다. 각 실행은 이전 실행의 기억을 전혀 공유하지 않는 새 컨테이너입니다.
- 완료된 것: 파운데이션(레이아웃 셸, 다크 테마, mock 데이터 구조)과 베팅슬립 기능.
- 나머지 기능은 이슈 단위로 진행 중입니다. **정확한 이슈 번호/제목은 이 문서에 기록하지 않습니다** — 문서가 금방 stale해지기 때문입니다. 항상 `gh issue list`로 최신 이슈 목록을 확인하세요.

## 5. Next.js 16 관련 유의사항

이 저장소의 Next.js는 학습해온 버전과 다를 수 있습니다(`AGENTS.md` 참고). 특히:

- 동적 라우트의 `params`, `searchParams`는 `Promise` 타입입니다. 구버전처럼 동기적으로 접근하지 말고 **반드시 `await`** 하세요.
- 코드를 작성하기 전에 `node_modules/next/dist/docs/`의 관련 가이드를 확인하고, deprecation 경고를 따르세요.

## 6. 개발/검증 명령

PR을 생성하기 전에 아래 명령을 모두 통과시키세요.

```bash
npm run dev          # 로컬 개발 서버
npm run build        # 프로덕션 빌드 검증
npm run lint         # ESLint
npx tsc --noEmit     # 타입 체크
```
