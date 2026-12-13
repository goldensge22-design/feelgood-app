# NUVIA PLANNER 2.0 기존 기능 조사 및 통합 범위

2026-12-13 · Codex · 기존 프로그램 읽기 전용 소스 조사

## 확인 기준

- NUVIA `FEELGOOD-Co-LTD/nuvia` main `84484da30b530f367426e090cd03d3d8e32c5508`.
- HOME AI 상담사 `FEELGOOD-Co-LTD/home_mvp` main `120c49f9830acf60ac35de24163d3a08947ea2e3`.
- 서비스 백엔드 master `af6f0563ddd1e278b0d75d194f4fb9dcc3f95521`, K-PASS Web main `ee5181a76845ae0fa937f38586b683c911179e7a`.
- 제품 기획과 체험판 범위는 [마스터 기획](../../NUVIA_MASTER_PLAN.md) 및 [Replit 전달본](REPLIT_FINAL_BRIEF.md)을 기준으로 확인했다. 운영 공개 경로는 비로그인 요청으로만 확인했다. 로그인 후 권한·저장, 배포 커밋의 일치, 실제 메시지 수신은 이번 조사에서 검증하지 않았다.

## 보존 및 재사용

| 영역 | 이미 있는 기능 | 2.0 적용 |
| --- | --- | --- |
| PLANNER 진입과 개인화 | 셸의 PLANNER 진입에서 사용자·학습자·검사 출처·사용 권한·학교급 확인. 공통 스튜디오에서 초등 저·고학년, 중·고등학생, 성인에 해당하는 표현을 설정 | 기존 진입과 개인화 계약을 유지한다. 새 모바일 UI를 실제 공통 스튜디오에 연결한다 |
| 일정과 활동 실행 | 스튜디오 작업공간 저장·복원, 버전 충돌 보호, 시간 블록·타이머·중단과 이어하기, 기록. Adaptive 계열 소스에도 주간 보기, 매일·평일 반복 및 원본 활동 연결이 있음 | 실제 진입에서 사용하는 스튜디오 모델과 저장 API를 재사용한다. 반복을 추가하기 전에 Adaptive의 반복 모델을 대조한다 |
| 미션·MY MUSEUM | 활동·미션 기록, 전시품·보상, 수집·전시 설정, 보상 중복 방지 경로 | 2.5D 화면에 기존 결과와 보상 기록을 표시한다. 보상 지급 및 기록은 기존 호출점에 연결한다 |
| 결과지·MY NUVIA | K-PASS·D-CAS 결과와 활동에서 이어지는 PLANNER 진입, 학습자·검사 대상 확인, 기존 성장·검사·활동 진입. 교직원은 학생의 개인 공간 대신 권한에 맞는 전달 흐름 사용 | 기존 검사 판정·81가지 인지특성·권한과 결과지 활동카드 생성·저장 흐름을 보존하고, 새 화면에서 표시·실행을 연결한다. 주간 일정 입력은 PLANNER 첫 진입에서 제공한다 |
| HOME·Bluebird AI 상담사 | 상담, 이력, 부모 확인, 승인한 활동의 PLANNER 전달, 사용 자격·언어·학습자 범위 제한 | 기존 승인과 전달을 연결한다. 서비스 조건에 맞는 경우 기존 승인 활동을 표시한다 |
| 교사용 교안 LAB | 교안·활동지·자료·인쇄·수업 운영, 기관별 작업공간·학생 명단, 교사 미션의 PLANNER 전달 | 기관 저장·권한·발송 경로를 보존한다. 학생 쪽에서는 기존 미션을 수신한다 |
| 공통 활동 수신함 | 상담 승인 활동, 교사 미션, 결과지 활동 등 이미 동일 서버 수신함으로 전달. 학습자와 요청 ID를 기준으로 중복 전달을 제어 | 출처·학습자·수락·중복 제거 계약을 재사용한다 |
| 보호자 MY NUVIA | 연결 자녀 선택, 개요·인지 프로필·성장·지원 팁·프로그램, 자녀별 결과지 연결과 이용 가능한 상담 | 보호자 화면과 연결 자녀 권한을 재사용한다 |
| 별도 가족 플래너 | 자녀별 첫 주 계획 초안, 보호자 승인·저장, 활동 실행·중단·복귀, 활동 이력·주간 리뷰 코드. 셸 연동은 기능 플래그와 역할에 따라 달라짐 | 계획 승인·주간 리뷰는 우선 기존 경로를 대조한다. 비로그인 `/family/` 요청은 `/my-nuvia`로 이동했다. 로그인 후 제공 범위는 확인이 남았다 |
| 진로·성인 LAB 활동카드와 강점 스토리보드 | 청소년 진로 조사 및 성인 직무 조사에서 PLANNER로 연결하는 기존 카드 흐름과 LAB 출처 | 조사·카드 생성 로직과 ID·출처·권한·저장을 유지하고, 새 플래너의 연령별 진입·카드 생성 동선·이어서 확인 및 실행 화면에 연결한다. 신규 LAB TO LIFE 확장은 후속 범위다 |

### 주요 소스 위치

- 실제 운영 기준 저장소의 PLANNER 진입은 `apps/shell/src/app/programs/planner/launch/page.tsx` → `apps/shell/src/lib/planner-assets.ts` → `project-studio.html` → `apps/planner/src/adult-studio/main.tsx` → 공통 `StudioApp` 순서다. `adult-studio` 경로에서 여러 학교급을 함께 처리한다. 저장 근거는 `apps/planner/src/studio/store.ts`, `apps/planner/src/integration/studioServer.ts`다. 타이머 연속성과 장면 저장 테스트는 `apps/planner/src/tests/`에 있다.
- 반복과 박물관은 `apps/planner/src/adaptive/workspace.ts`, `apps/planner/src/adaptive/AdaptivePlanner.tsx`, `apps/planner/src/adult-studio/garden/`, `apps/planner/src/adult-studio/room/RoomWorkspace.tsx`를 참조한다.
- 결과지·수신함은 `docs/ROUTE_DESTINATION_CONTRACT.md`, NUVIA의 `apps/shell/src/app/programs/planner/report-activity/page.tsx`, `apps/shell/src/lib/lab-inbox.ts`, `apps/planner/src/integration/labInbox.ts`와 서비스별 권한 계약을 따른다.
- 상담·교안 LAB은 `apps/shell/src/components/bluebird/CounselorPanel.tsx`, `apps/shell/src/lib/approved-counseling-activity.ts`, `apps/shell/src/app/api/counseling/parent-approval/route.ts`, `lab-lesson/artifacts/teacher-lesson-lab/src/App.tsx`, `apps/shell/src/app/api/lesson/planner/route.ts`를 참조한다. 공개 교안 LAB은 비로그인 요청에서 별도 진입 화면으로 이동했다.
- 보호자·가족은 `apps/shell/src/app/my-nuvia/page.tsx`, `apps/shell/src/components/parent/ParentNuviaShell.tsx`, `apps/shell/src/lib/family-gateway.ts`, `family/artifacts/my-nuvia/src/App.tsx`, `family/artifacts/my-nuvia/src/pages/planner.tsx`, `family/artifacts/api-server/src/routes/nuvia.ts`를 참조한다.
- 청소년은 `lab-career/artifacts/career-lab/src/pages/planner.tsx`의 연결된 활동카드와 출처를, 성인은 `lab-company/artifacts/dcas-lab/src/lib/planner-handoff.ts` 및 `lab-company/artifacts/api-server/src/lib/nuvia-planner-adapter.ts`의 전달 경계를 먼저 대조한다. 청소년 LAB 내부의 카드 연결과 중앙 수신함으로 탐색 방향을 보내는 경로는 별개다. 성인 기존 카드 인계·소유자 확인·동일 카드 재등록 방지와 혼용하지 않는다. 기존 PLANNER에 화면을 적용할 때 연령별 기존 계약을 각각 사용하며, 청소년의 최종 연결 경로는 실제 원본 동선에서 확인한다. 스토리보드 소스는 `career/`에 있다. 각 연령의 기존 원본 진입 → 조사 → 카드 생성 → PLANNER 표시·실행 → 새로고침·재접속, 같은 카드 재전달 시 중복 방지를 새 UI에서 별도로 검증한다.

## 보호자 알림과 휴대폰 푸시

| 확인 항목 | 조사 결과 |
| --- | --- |
| 보호자 화면 내 정보 | 자녀별 성장·지원 팁·계획 및 주간 리뷰 화면과 상담·계획 승인 흐름이 있다 |
| 카카오 알림톡·문자·메일 | 백엔드에 상담 배정·예약 및 바우처 관련 알림톡, 문자·메일 채널 코드가 있다. 근거는 `CounselingAlimTalkEventListener.kt`, `AlimTalkComponent.kt`, `AligoSMSService.kt`, `MailComponent.kt`다. PLANNER 일정이나 미션을 보호자에게 보내는 연결은 이번에 찾지 못했다 |
| 브라우저·휴대폰 푸시 | 확인한 NUVIA, 가족, 교안 LAB, HOME, K-PASS Web 및 백엔드 소스에서 푸시 구독, 서비스 워커 알림 표시, FCM/APNs, 기기 토큰 등록 및 일정 기반 발송 흐름을 찾지 못했다. NUVIA에는 홈 화면 설치용 PWA 매니페스트가 있다. HOME의 `/api/v1/kpass-sync-push`는 검사결과를 서버 간 동기화한다. 확인하지 못한 별도 저장소나 외부 서비스 운영 설정은 판단 범위 밖이다 |

## 2.0 추가 범위

1. PLANNER 첫 진입에서 월~일 반복 일정을 입력한다. 고정 일정과 조정 가능한 활동을 구분하고, 예외는 이번만 또는 앞으로도 적용으로 다룬다. 기존 반복 모델과 충돌하지 않는지 먼저 대조한다.
2. 주간 일정을 바탕으로 오늘 실행할 활동의 순서·시간·휴식·도움 수준을 인지특성과 수행 기록에 맞춰 제안한다. 사용자가 계획을 비교·선택·수정하면 기존 저장 및 실행 경로로 이어진다.
3. 모바일 우선 2.5D 하루 지도, 계획 비교, 주간 입력·편집 화면을 공통 템플릿으로 개발한다. 초등·청소년·성인 표현과 P·A·S·Q의 지원은 공통 컴포넌트에 적용한다.
4. 연구에 필요한 검사·버전, 개인화 규칙, 계획·실행, 전략과 도움 수준, 중단·복귀, 독립 수행, 전략 전이 및 재검사 연결은 기존 저장 데이터와 대조해 부족한 항목만 설계한다. 검사 판정 및 규준 변경은 기존 승인 절차에 따른다. 휴대폰 푸시는 제공 여부와 발송 조건이 확정될 때 별도 범위로 다룬다.

## 2.0 기능별 변경 범위

| 범위 | 2.0 적용 |
| --- | --- |
| 유지·연결 | 인증·학습자 권한·검사 판정·기존 일정 저장·타이머·미션 보상 기록, K-PASS/D-CAS 결과지에서 시작하는 기존 활동카드 생성·동의·저장과 청소년/성인 LAB 카드 경로를 새 UI에서 이어서 제공한다. |
| 교체·개선 | 주간 입력·예외 편집, 하루 지도·계획 비교·P/A/S/Q 지원, 공통 박물관의 2.5D 전시와 직접 조작을 기존 PLANNER 안에서 화면과 동작 단위로 전환한다. |
| 신규 추가 | 자리별 전시품 크기와 유리장 목적지, 검증된 수행 기반 지원 조정 등 승인된 범위의 새 동작을 추가하고, 푸시와 연구용 신규 저장 연결은 각자 격리 범위에서 검증한다. |

결과지 활동카드 회귀는 K-PASS와 D-CAS 각각 원본 버튼 → 승인된 사용자·학습자 확인 → 기존 카드 생성·동의·저장 → 동일 카드의 연령별 새 PLANNER 표시·실행까지 수행한다. 저장 실패 후 임의 이동, 다른 학습자 대체, 재전달 중복, 언어·로그인 복귀 후 목적지 누락을 확인한다. 기존 `report-activity` 페이지와 목적지 계약을 따른다.

## 기존 PLANNER에 적용할 순서

1. 최신 운영 기준과 한 개의 통합 후보를 고정하고, 수정 전 원래 계정·결과지·PLANNER 진입, 일정 저장·재접속, 미션·박물관 및 연령별 LAB 흐름을 기록한다.
2. 기존 Studio의 입출력 경계에 새 공통 셸과 주간 일정·하루 지도·연령별 P/A/S/Q UI를 연결한다. 반복 일정 저장 후보는 현행 스키마 및 버전 충돌 회귀 검수를 먼저 거친다.
3. 검증한 2.5D 자산과 박물관 조작을 기존 미션·소장품·기록 경로에 연결한다. 청소년과 성인은 각자의 기존 LAB 조사·활동카드 생성 및 복귀 경로를 새 화면에 연결한다.
4. 학생 푸시는 독립 범위에서 개발·검증하며 출시 포함 여부는 별도 확정한다. 통합 후보의 모바일·다국어, 저장·재접속, 기존 권한/결과지 및 모듈 간 회귀를 동일 빌드로 교차 검수하고 승인된 범위만 반영한다.

## 체험판 인계 확인

[기존 Replit PLANNER 프로젝트](https://replit.com/@goldensge22/Nuvia-Planner-Prototype) Free 세션에 범위 보완 메시지가 등록된 것을 확인했다. 주간 일정과 개인화 계획 비교·모바일 지도 중심으로 제작하고, 일정 저장·타이머·미션·박물관·결과지 계약은 운영 통합 때 재사용하라고 전달했다. 체험판은 합성 어댑터로 기존 동작을 표현한다. 후속 결과물 반영 및 운영 계정 통합 검수는 별도다.
