# NUVIA PLANNER 2.0 제작 착수

2026-12-12 KST. 기준 기획은 [NUVIA 통합 기획](../../NUVIA_MASTER_PLAN.md)과 이전 [planner 설계 일정](https://chatgpt.com/c/6aa13bce-a104-83e8-9762-43acb28e0536)이다. 제품 기획 및 운영 계약 변경 없음. 12월 22일은 공동구매용 V1.0 개발 완료 목표다. 23일에 최종 검수와 대표 배포 승인, 24일에 공동구매 시작을 예정한다.

## 일정

| 날짜 | 산출물 및 확인 조건 |
| --- | --- |
| 12/12–13 | GPT 초등 P형 2.5D 기준 시안과 공통 디자인 시스템. Codex는 기존 소스에서 재사용 경로와 수정 금지 범위를 확인한다. |
| 12/14 | Claude 핵심 상세 설계 → Gemini 독립 감사 → 보완 및 대표 승인. 승인 결과를 Replit 체험판 착수 기준으로 사용한다. |
| 12/15–17 | Replit에 P·A·S·Q 공통 컴포넌트, 3개 연령 표현, 개인화와 일정, 하루 지도, 기본 박물관·보상 체험판을 순차 제작한다. 합성 데이터를 사용한다. |
| 12/18 | GPT·Gemini가 체험판을 검수하고 대표가 기존 서비스 적용 범위를 승인한다. |
| 12/19–20 | Codex가 기존 PLANNER의 승인된 연결 지점을 활용해 V1.0을 적용하고 검사·활동·박물관 데이터를 연결한다. |
| 12/21–22 | 저장·재접속·계정 범위·모바일·다국어·기존 경로 회귀를 확인한다. Claude 독립 검수 및 수정 재검증을 진행한다. 22일 개발 완료 목표. |
| 12/23 | 동일 후보 최종 검수, 배포 승인 및 승인 범위의 운영 확인. |
| 12/24 | 공동구매 시작 예정. |

25장 디자인 계획은 유지하며 대표 화면부터 순차 제작한다. V1.0은 검사 기반 개인화, 일정·지도, 기존 미션·타이머·중단과 복귀, 기본 공통 박물관과 보상 전시, 활동 기록 저장 및 재접속을 담는다. 청소년 진로·성인 직무 LAB의 기존 조사 → 활동카드 생성 → PLANNER에서 확인·실행 흐름은 보존하고 새 UI에서 회귀 검수한다. 신규 부모 알림, 박물관 고급 꾸미기, 연구 분석 화면과 신규 LAB TO LIFE 연결은 후속 일정이다. 연구 활용 권한과 원본 검사 버전·개인화 규칙·행동 기록의 연결 가능성은 초기 설계에 포함한다. 가족 기록 열람은 기존 가족 경로의 대상 및 권한을 검증한 범위에서만 포함한다.

## 기존 소스 조사와 상세 설계 입력

NUVIA 원격 main `84484da30b530f367426e090cd03d3d8e32c5508` 기준 읽기 조사다.

- `apps/shell/src/app/programs/planner/launch/page.tsx` 및 `PlannerFrame`이 기존 사용자, 대상 학습자, 검사 출처와 플래너 문맥을 연결한다.
- `apps/shell/src/app/api/planner/_lib/handlers.ts`에 검사 문맥 조회, 작업공간 조회·저장 및 실행 이벤트 처리 함수가 있다. 권한·범위·어댑터 계약을 재사용 후보로 취급한다.
- `apps/planner/src/domain/personalization.ts`와 `apps/planner/src/adaptive/workspace.ts`는 기존 개인화와 작업공간 후보를 추적할 시작점이다. `apps/planner/src/adult-studio/garden`에 기존 박물관 모델·자산이 있다. 새 계약의 대체 여부는 상세 설계에서 확인한다.
- 기존 경로·권한·저장·81유형·검사 채점·규준을 보존한다. 기존 실행 이벤트가 요구하는 연구 필드를 어디까지 충족하는지 확인한 뒤 추가 필드와 복구안을 설계한다. 운영 배포 버전, 실계정 권한·저장·새 브라우저 복원은 미검증이다.

## 첫 시안

[초등 P형 Layered 2.5D](elementary-p-layered-25d.png) · 내장 GPT 이미지 생성 · 1672 × 941. 이전 Nano Banana 비교본은 주요 요소가 평면 카드에 놓여 있어 첫 제작 시안은 입체 공간 중심으로 전환했다. 바닥·벽이 만나는 원근, 높이가 보이는 지도와 클레이 오브젝트, 그림자, 유리 전시대가 확인된다. 구현 자산은 배경, 지도 받침, 생활 오브젝트, 전시품, HTML 텍스트와 조작 요소를 독립 레이어로 설계한다.

시안의 미션 보상 표기에는 생성 오자가 있다. 제품 문구는 기존 번역 리소스를 확인해 HTML로 표시하고 시각 자산에는 굽지 않는다. 화면은 입체감 기준 시안으로, 일정 합계와 순서 편집, 선택안 조건, 키보드 조작 및 모바일은 체험판에서 확인한다.

### 생성 프롬프트

Use case: ui-mockup. Create ONE fully composed landscape 16:9 Korean desktop concept image for NUVIA PLANNER 2.0, elementary P planning screen. Clearly layered 2.5D, a premium miniature physical planning studio viewed from a fixed shallow 3/4 angle. The visual center is a tangible raised, thick ivory map plinth on a real honey-oak floor, with visible vertical sidewalls and thickness, a broad continuous inlaid cobalt path curving in chronological order over it, four freestanding colored matte clay objects along the path (blue math notebook and pencil, sage book, coral skipping rope, lavender paint palette). The objects stand on the map rather than being icons inside boxes. Cast and contact shadows unify one upper-left natural sunlight source. Foreground solid plinth rim partly occludes floor; midground map, detached objects and one champagne gold compass in a small glass display at far right; distant window-lit ivory wall and oak shelf. Clear separation between foreground, middle and background, each could become a separate layered 2.5D asset. Rich sculptural depth across the full scene, stylized rounded cut-paper/clay physical diorama with warm restrained finish. The map fills 60% of screen. Treat interface as a few clearly readable upright, screen-aligned HTML-style labels and thin controls floating adjacent to real objects, not a grid of cards or flat UI decorated with icons. Clean narrow navigation dock with NUVIA PLANNER, upper-right language selector “한국어”, main headline “나의 계획 만들기”, small caption “오후 4시–6시”. Left compact activity tray titled “오늘 할 일” four miniature objects. Right two clear selectable controls only, “집중형 계획” and “균형형 계획”, focus plan selected. Map labels only “4:00 수학”, “4:30 독서”, “5:00 줄넘기”, “5:20 그림”, with two subtle rest gaps. Large simple primary button “이 계획으로 시작하기”; small “오늘의 미션 보상” next to the premium golden compass. Use the few exact labels, children's clear typography and generous spacing. Blue primary and orange accents, muted sage/lavender. No people, mascots, pseudo-text, growth score, coins, badges, exaggerated gloss or game-logo ornamentation. Composition balances tangible physical space and realistic implementation of a desktop app. Render image edge-to-edge with no hardware mockup.
