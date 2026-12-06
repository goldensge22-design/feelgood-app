# 현행 규칙 선택과 대체 기록

개정일 2026-12-06 · v1.1 · 사용자 근거: 변경되어 불필요한 옛 규칙 제거와 최신 규칙 적용, 구규칙 정리·검사 설치·GitHub 저장 요청 및 필요 여부가 불확실한 자료 보존.

## 2026-12-06 일괄 대조와 통합

- MASTER의 실행 검사·분야별 지침·보존 정리·규칙 갱신·증거 기반 보고·기능 교체 본문을 `docs/rules/`의 원본 6곳으로 이전했다. MASTER에는 필수 읽기와 작업별 진입 기준을 남겼다. 유효 조항의 정책 변경은 없다.
- WORKFLOW의 동일 기능 교체 본문은 REPLACEMENT_RULES.md 참조로 통합했다. 원격 최신 MASTER에만 있던 INDEPENDENT-QA-1을 승계하여 독립 검수·운영 배포 조건을 보존했다.
- BACKEND_DEPLOYMENT_RULES.md의 과거 접근/배포/QA 관찰을 `docs/history/BACKEND_DEPLOYMENT_EVIDENCE_20261119.md`로 분리 보존했다. 404·초대 대기를 현재 접근 상태로 적용하지 않는다. master/devel 배포 계약은 현행 원본에 유지했다.
- 기존 HISTORY 계획·구버전·리뷰는 승계 여부를 단정할 근거가 부족하여 보존·판정 대기로 분류했다. 필요 여부 불확실 자료를 삭제하지 않았다. 과거 규칙 반영 작업 대장은 당시 상태를 보존하는 reference로 분류했다.
- 실제 파일 삭제는 없다. 기존에 폐기된 아래 두 경로는 재도입 탐지 대상으로 등록했다. 동일 본문 통합·과거 상태 분리와 불확실한 자료 보존을 구분한다.
- 판정 대상과 근거·해시는 [등록부](../rules/registry.json), 이전 전 원문 조각 해시는 [통합 기록](../rules/consolidation-20261206.json)에 남긴다. 다른 저장소·미등록 문서의 전체 의미 검토와 제품 QA를 완료한 것으로 확대하지 않는다.

아래는 기존 대체 판단·삭제 증거이며 날짜별 상태로 보존한다.

2026-11-22 역할 개정. 사용자 최종 지시에 따라 WORKFLOW.md v1.3의 5단계가 v1.2를 대체한다. MASTER와 활성 검토 안내를 함께 교체했다. 이미 실행한 검토 기록은 당시 증거로 보존한다.

이 문서는 확인한 대체 관계와 삭제 근거를 기록한다. 현행성은 파일 날짜가 아니라 본문의 승인·대체 근거로 판정한다. 전체 원본 목록은 RULE_INDEX.md, 경로·해시는 rules-manifest.json에 있다.

2026-11-22 삭제: `docs/ai-collaboration/BRIDGE_REVIEW.md`. 이전 역할에 따른 일회성 코드 검토 요청이며 최신 프로세스로 대체돼 재사용할 필요가 없다. 해당 파일과 STATUS의 실행 안내를 삭제했다. WORKFLOW와 IMPLEMENT_BRIDGE에 남았던 이전 역할 지시도 삭제·교체했다. 실제 Claude 응답은 검토 증거이며 현행 규칙으로 적용하지 않는다.

2026-11-22 삭제: `docs/history/NUVIA_HISTORY_PRESCHOOL_STAMP_PASS_RULES_v0_1.md`. 원문 상태가 ‘v0.2 연령 확장 문서로 대체됨’이라고 명시했고 최초 후보 이력이며 승인 기록이 아니라고 밝혔다. 후속 기준은 `docs/history/NUVIA_HISTORY_EARLY_TO_HIGH_STAGE_RULES_v0_2.md` 및 통합 `NUVIA_HISTORY_48W_96CONDITIONS_RULES_v3_1_AGES5_19.md`다. 관련 문서·앱의 파일명 참조 검색에서 활성 의존 참조가 없음을 확인하고 사용자 삭제 지시에 따라 제거했다. 후속 규칙·학생 기록·실행 코드는 변경하지 않았다.

| 범위 | 현행 선택 | 현행에서 제외한 지시 / 남겨야 할 기준 | 확인 근거 |
| --- | --- | --- | --- |
| 결과지 → 기업 LAB → 강점 스토리 | feelgood `docs/NUVIA_CAREER_CONNECTED_FLOW_RULES.md` 개정안 1.5 | 과거 자소서 여섯 메뉴를 모두 거치는 기본 동선은 제외. 질문 코치·사실 보호·기업별 버전·내보내기 계약은 승계 | 본문 §1–2의 3단계 상위 진입 및 4단계 내부 흐름, 과거 동선 대체 명시. 개정안의 구현/운영 완료 여부는 별도 |
| 수업설계 LAB | nuvia 및 nuvia-stage `lab-lesson/artifacts/teacher-lesson-lab/public/rules/lesson-lab-rules-1.5.md`와 `lesson-lab-rules-1.5-star.md` | 1.0/1.1/1.2의 **충돌하는 운영 기준**은 현행에서 제외. 비충돌 승계 계약은 유지 | 1.5 서두 사용자 승인과 충돌 기준 우선 명시, 1.5-star 서두 기존 기준 승계·비충돌 추가 규칙 명시 |
| 기업 LAB 시나리오 카드 | 각 checkout `lab-company/docs/scenario-card-rules-v1.1-2026-11-10.md` | 새 생성물의 구체 자료·변화 기준은 v1.1 적용. v1.0 저장 카드와 학생 기록은 유지, v1.0의 모든 계약을 폐기하지 않음 | v1.1 ‘버전·원문 보존’ 및 ‘기준은 v1.0’ 문구 |
| 정적 i18n QA 대상 | feelgood `i18n/programs.json` 실제 등록부 | ‘현재 세 프로그램뿐’이라는 문서 설명은 현재 기준에서 제외 | 실제 등록부에 proposal, proposal-v2, teacher-guide, school-dashboard-demo 4개 존재, 2026-11-22 정적 검사에서 모두 실행 확인 |

그 밖의 발견 항목은 전체 현행 판정을 마친 것이 아니다. 현재 개수는 RULE_INDEX.md를 따른다. 원격 개발본 최신성·프로그램별 연령 적용·과거 QA의 빌드 일치 및 중복 checkout 간 대체 관계는 교차 검토 대상으로 유지한다. Claude 1차 응답은 CLAUDE_REVIEW_01.md에 있으며 미독 범위를 명시한다.
