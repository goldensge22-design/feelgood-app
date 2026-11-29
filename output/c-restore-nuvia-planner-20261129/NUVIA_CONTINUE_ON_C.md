# NUVIA 개발 재개 인계

2026-11-29 (Asia/Seoul). 기존 NUVIA 채팅 ID `01a1aec1-ee2c-72b1-9496-3fbcc7303a81`의 파일과 개발 기록을 보존한다. 이 문서는 새 채팅 생성·개발 실행 완료를 의미하지 않는다.

## 작업 기준

- 최신 확인 활성 소스: `C:\Users\golde\GitHub\nuvia-active`.
- 확인 커밋: `d233968c5ec25a8cbe714e7a56fa64bf01f5cab9`, 브랜치 `codex/company-lab-everyday-20261128`, 원격 `https://github.com/FEELGOOD-Co-LTD/nuvia.git`.
- 최근 완료된 작업은 한국어 성인 기업 LAB 활동카드의 플래너 등록·질문/가정/의견 저장·재로그인 복원 QA와 배포 기록이었다. 원본 기록은 `docs/qa/company-lab-storyboard-entry-20261122.md`를 먼저 읽고, 현재 운영 버전은 필요할 때 새로 확인한다. 과거 채팅의 배포 성공을 새로운 수정의 QA 증거로 재사용하지 않는다.
- 플래너의 별도 미커밋 작업은 `C:\Users\golde\.codex\worktrees\planner-activity-writing-fix\nuvia-top5`에 보존돼 있다. 최신 NUVIA 활성본에 임의 덮어쓰기·일괄 병합하지 않는다.
- 이전 NUVIA `nuvia-monthly-growth-qa` 복원본은 다른 기준 커밋이다. 최신본으로 오인하지 않는다.
- 현재 개발용 소스·Git·실행 패키지는 C에 유지한다. 최신 NUVIA 내부 링크 2,465개와 별도 플래너 링크 3개에서 G 대상 0개를 확인했다.
- 새 실행 전 브랜치·HEAD·remote·dirty/untracked와 현재 적용 `AGENTS.md`·`CLAUDE.md`·개별 프로그램 규칙을 확인한다. 셸 명령의 workdir에는 위의 실제 C 소스 경로를 명시한다.
- 기존 검사·점수·해석·학생 원본·번역·개인정보는 변경/공유하지 않는다. 사용자 후속 작업 요청을 확인하기 전 새 기능이나 운영 쓰기·배포를 수행하지 않는다.

## 기존 채팅 복구 상태

기존 채팅의 cwd는 여전히 G 경로다. `handoff_thread`는 `already has a live local writer`, `set_thread_archived`의 임시 보관/복원은 모두 `already has an active writer`로 거부됐다. 보관/복원은 실행되지 않았으며 기존 채팅과 기록을 삭제하지 않았다. 현재 도구로 이 기존 세션의 잠금을 해제하지 못했다. C 파일 복원과 기존 채팅 복구는 별도 상태다. 새 채팅 생성은 사용자 명시 요청이 필요한 앱 도구 조건에 따라 아직 수행하지 않았다.
