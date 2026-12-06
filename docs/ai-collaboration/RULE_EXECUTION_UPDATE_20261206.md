# 실행 검사·보존 원칙 반영 기록

일자: 2026-12-06 (Asia/Seoul). 담당: Codex. 범위: 사용자 확정 검사 절차·보존 원칙의 문서 반영.

## 착수 대장

| 규칙 출처/버전 | 필수 항목 | 담당 | 단계 | 검증 방법 | 상태 |
| --- | --- | --- | --- | --- | --- |
| MASTER RULE-EXECUTION-1 / 2026-12-06 | 적용 규칙·버전·검증 방법 기록 | Codex | 착수 | 이 대장 대조 | 검증 통과 |
| MASTER 기본 원칙 | branch·HEAD·dirty·remote 확인·기존 변경 보존 | Codex | 착수 | Git 조회 | 검증 통과 |
| 최신 규칙의 자동 기록과 대체 | 원본·연결 지침 갱신 | Codex | 기록 | MASTER·WORKFLOW·목록 대조 | 검증 통과 |
| 사용자 현재 지시 / 2026-12-06 | 다섯 검사 절차·불확실한 자료 보존 기록 | Codex | 기록·검수 | 문구·삭제 여부 대조 | 검증 통과 |
| 원격 보존 규칙 / 2026-11-28 | 로컬과 원격 상태 구분 | Codex | 마무리 | 커밋・push 실적 | 미확인 |

기준: origin `https://github.com/goldensge22-design/feelgood-app.git`, branch `codex/enterprise-scoring-rules`, HEAD `fc97bb2d3c048b8eb23090e559c0a0fd63285fd9`. 착수 시 AGENTS.md를 포함한 다수의 기존 수정·미추적 파일 존재. 기존 변경을 보존하고 일괄 커밋·정리는 하지 않는다.

적용 제외: 제품·결과지·15개 언어/기기·영상/SNS 제작·게시/발송·배포 QA는 이번 문서 반영에 해당하지 않는다.

## 완료 대조

- 규칙 변경 있음: RULE-EXECUTION-1 v1.1로 실행 검사와 보존 판단을 보강하며 유효한 기존 조항을 유지한다.
- 실제 자동 검사 도구 설치, 구규칙 일괄 삭제·통합, Claude 제품 QA, 운영 배포는 미실행이다.
- GitHub 보존은 미확인이다. 로컬 기록을 원격 보존 완료로 보고하지 않는다.
- 검증: `git diff --check -- AGENTS.md` exit 0. 규칙 목록 생성 exit 0, 경고 없음. 다섯 검사 절차·보존 판단·연결 지침 문구를 대조했다. 이번 작업에서 파일 삭제 없음.
- AGENTS.md SHA256: `5D3F2246DD5AEF9222913262C043B8FED6F29FAA7C56EAE0AA913893006BFDF4`.
- WORKFLOW.md SHA256: `58D77AE16E70738E30BC4FC825D5E935F051C35D923D298311A1B0F2C33E82A2`.
- 목록 생성에서 별도 소스 backend/nuvia-stage/planner-preview의 경로 부재와 divergentCopies 4가 표시됐다. 해당 소스 복구·버전 통일은 이번 검사에서 확인하지 않았으며 전체 저장소 규칙 동기화 완료로 확대하지 않는다.
