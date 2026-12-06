# 규칙 정리와 실행 검사 도구 독립 검토

이번 범위는 구규칙 통합·자동 검사 도구·GitHub 보존이다. 제품 UI·결과지 코드·학생 자료·운영 배포는 변경하지 않는다. Read/Glob/Grep만 사용하고 파일을 수정하지 말라. MASTER와 docs/rules/README.md 및 원본을 읽어라.

다음 파일의 실제 내용을 독립 검토하라: AGENTS.md, CLAUDE.md, docs/rules/*.md, docs/rules/consolidation-20261206.json, docs/rules/registry.json, docs/ai-collaboration/WORKFLOW.md, docs/ai-collaboration/RULE_RESOLUTION.md, docs/BACKEND_DEPLOYMENT_RULES.md, scripts/check-rule-execution.mjs, scripts/test-rule-execution.mjs, scripts/run-rule-checks.mjs, scripts/check-staged-rules.mjs, .githooks/pre-commit, .github/workflows/rule-checks.yml. 실제 테스트 기록은 docs/rules/evidence/LOCAL_VERIFICATION.txt에 있다. 실행 도구가 없으므로 직접 테스트했다고 하지 말라.

검토 초점: 유효 규칙 승계, 불확실한 자료 보존, 과거 기록과 현행 구분, 증거 없는 통과 차단, 필수 검사 누락, 규칙/증거 해시 변경, 잘못된 수량/문구/언어/규격 탐지, 부분 스테이징 우회, 경로 탈출, CI 독립성, 브랜치 보호·배포·실제 시각검수에 대한 과장 여부. 제품 15언어/학교급/계정 QA는 범위 밖임을 구분하라.

읽은 파일과 해시(제공 해시와 직접 계산 여부 구분), P0~P3 문제의 재현·근거·수정 제안, 아직 실행하지 않은 검수, PASS/FAIL 및 정확한 범위를 응답하라. 필수 결함이 있으면 PASS하지 말라. 이 요청은 코드 검토이며 제품 운영 QA가 아니다.
