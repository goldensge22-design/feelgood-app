# 규칙 검사 운영

버전 1.0 · 2026-12-06. 사용자 확정: 구규칙 정리·새 자동 검사 설치·GitHub 보존. 적용 범위는 등록된 FeelGood 규칙과 작업 대장이다. 이 도구는 게시·발송·배포를 실행하거나 승인하지 않는다.

## 실행

시작 시 MASTER와 분야별 원본을 읽고 작업 대장의 rules에 `id/path/version/anchor/sha256`, checks에 `id/ruleIds/owner/stage/method/status`를 기록한다. 각 적용 규칙에 최소 한 검사를 연결한다. 적용 규칙 선정의 정확성과 내용별 충분한 검수는 담당자가 대조한다. 컴퓨터가 모든 자연어 규칙을 자동으로 추출·이해했다고 표현하지 않는다.

```powershell
node scripts/run-rule-checks.mjs
node scripts/check-rule-execution.mjs --ledger docs/rules/tasks/<작업>.json
node scripts/check-rule-execution.mjs --ledger docs/rules/tasks/<작업>.json --complete
node --test scripts/test-rule-execution.mjs
```

대장 구조는 [현재 작업 대장](tasks/rule-maintenance-20261206.json)을 따른다. 등록부의 `mandatoryForAllTasks` 네 원본은 대장에서 빠지면 실패한다. `pending/fail/unverified/approval-pending`은 초안 저장을 허용하지만 `--complete`에서 실패한다. 적용 규칙마다 증거를 가진 `pass` 검사가 최소 한 개 있어야 하므로 전부 `excluded`로 바꿔 완료할 수 없다. 적용하지 않는 규칙은 별도 `excludedRules`에 원본 해시·사유·판단자를 기록한다. 필수 공통 규칙은 제외할 수 없다. `pass`에는 실제 파일 경로와 SHA256 증거가 필요하다. 규칙·증거·최종 자산이 바뀌면 해시 불일치로 검사를 실패시킨다. 변경 후에는 검수를 다시 수행한 뒤 해시를 갱신하며 해시만 일괄 갱신해 통과로 만들지 않는다.

검사 형식:

- `required-text`: 입력 파일과 필수 문구·금지 문구의 실제 존재 확인. 이미지 속 글자 OCR·번역 의미 정확성은 별도 검수.
- `file-count`: 명시한 파일 목록의 존재·중복·기대 개수 대조. 목록 밖 전체 생산량을 추정하지 않음. 수량·언어·규격 검사는 `expectedBasis.ruleId/anchor`로 적용 규칙의 근거 문구를 연결하고 기대값이 그 문구에 실제로 있는지 확인한다. 다른 맥락의 숫자를 근거로 고르는 오류까지 자동으로 판별하지는 못하므로 규칙 선정과 기대값 해석은 검수한다.
- `locales`: JSON 배열 또는 객체 키가 기대 언어 집합과 정확히 일치하는지 검사. 15개 언어 정책은 적용 프로그램의 실제 지원 범위와 대조.
- `image-dimensions`: PNG/JPEG 헤더의 너비·높이를 기대값과 대조. 전체 디코딩·화질·신체 연결·문구·접점은 실제 최종본 시각검수로 확인. 지원하지 않는 파일 형식은 실패.
- `manual`: 검수자·시각·관찰 결과·최종 자산 해시·검수 기록을 필수로 기록. 기록의 존재를 확인하며 실제 검수 수행·판정의 진실성이나 Claude 독립성까지 자동 보증하지 않음.

최종 완료 보고 전에 `--complete`를 실행한다. `run-rule-checks`는 `completionRequested:true`인 등록 대장에 같은 완료 차단을 적용한다. 제품 UI 변경에는 기존 15개 언어·기기·저장·연동·Claude QA를 그대로 적용하고 대장에 필요한 항목을 빠짐없이 추가한다.

완료된 과거 대장의 규칙이 개정될 때는 과거 판정을 덮어쓰지 않는다. 대장을 `lifecycle:archived, sourceCommit:<원래 완료 대장이 저장된 40자리 커밋>`으로 바꾸면 그 커밋의 대장·규칙·증거 Git blob을 읽어 검증한다. 보관 표시와 sourceCommit 외의 내용을 원래 커밋과 바꾸면 실패한다. CI는 필요한 Git 이력을 가져오며, 이력이 없으면 미확인으로 실패한다. 현재 작업은 새 대장에서 검수한다.

## 로컬과 GitHub 자동 실행

`.githooks/pre-commit`은 커밋의 임시 사본에서 검사를 실행하여 미스테이징 파일로 검사를 통과시키는 일을 막는다. `core.hooksPath`가 비어 있을 때 이 저장소에만 설치한다. 기존 훅이 있으면 덮어쓰지 않고 연결 방법을 확인한다. 훅을 우회할 수 있으므로 이것만으로 게시나 배포를 강제 차단한다고 표현하지 않는다.

GitHub Actions `Rule checks`는 push/PR에서 같은 검사를 실행한다. 설치 후 실제 원격 실행 결과를 별도로 확인한다. 브랜치 보호 필수 검사 지정이나 외부 제작/게시 도구와의 강제 연결은 별도이며 이 파일 추가만으로 설치됐다고 표현하지 않는다.

## 구규칙 분류와 보존

[분류 등록부](registry.json)는 이번 저장소의 판정 범위·근거·원본 해시를 기록한다. `active`는 해시를 고정한 현행 원본이다. MASTER가 필수로 지정했지만 다른 작업의 미커밋 변경이 있는 경로와 기존 i18n 등록부는 `externalActiveSources`에 현행 적용 대상으로 기록한다. 이들은 존재를 확인하되 이번 규칙 보존 커밋의 해시 검사 범위에 포함하지 않으며 해당 작업에서 직접 대조한다. `reference`는 과거 증거, `uncertain`은 필요성/승계 관계 미확인 보존, `retired`는 명시적으로 폐기된 파일과 대체 경로다. 목록에 없다는 이유로 현행 규칙을 무시하거나 삭제하지 않는다. 새 규칙 추가 시 수동 대조와 등록이 필요하다.

MASTER의 동일 본문을 분야별 원본 6곳으로 이동하고 WORKFLOW의 중복 기능 교체 지시를 원본 참조로 통합했다. 백엔드 과거 접근·배포 관찰은 기록 문서로 분리했다. 불확실한 파일은 삭제하지 않았다. [정리 근거](consolidation-20261206.json)와 [대체 기록](../ai-collaboration/RULE_RESOLUTION.md)을 함께 확인한다. `scripts/check-rule-consolidation.mjs`는 보존한 이전 MASTER의 SHA256·Git blob ID와 각 이전 조항을 대조한다. 이후 명시적으로 대체한 문구는 감사 기록에서 원문으로 복원해 비교하며, 단순히 “그대로 옮겼다”는 수동 주장에 의존하지 않는다.
