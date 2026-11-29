# NUVIA·플래너 활성 제작본 C 복원

## 최신 활성본 추가 확인

2026-11-29 후속 요청에서 최근 두 채팅의 실제 실행 위치를 대조했다. 최신 NUVIA 작업은 `C:\Users\golde\AppData\Local\Temp\nuvia-card-quality-port-20261128`에서 수행됐고 HEAD는 `d233968c5ec25a8cbe714e7a56fa64bf01f5cab9`, 브랜치는 `codex/company-lab-everyday-20261128`였다. 이 작업본 전체를 `C:\Users\golde\GitHub\nuvia-active`로 같은 볼륨 내 이동했다. 기존 C 임시 경로는 새 C 활성본을 향한 junction으로 보존했다. Git 상태와 연결성 검사 통과. 이 최신 활성본을 이전 `nuvia-monthly-growth-qa` 복원본과 구분한다.

최신 NUVIA 내부 링크 2,465개와 플래너 링크 3개를 확인했으며 G 대상은 각각 0개다. 외장 분리 실험·전체 제품 QA·운영 배포는 수행하지 않았다. 현재 채팅에 최신 활성본을 연결하는 `attach_worktree`도 시도했으나 등록된 linked worktree가 아니라는 이유로 거부됐다. 기존 두 채팅의 cwd 변경 완료를 주장하지 않는다. 상세 이동 근거는 `latest-nuvia-relocation.json`을 참조한다.

2026-11-29 (Asia/Seoul). 사용자 지시: 외장하드 상시 연결 없이 NUVIA·플래너를 제작할 수 있도록 필요한 파일을 C에 복원한다.

## 복원 및 검증

- NUVIA: `C:\Users\golde\.codex\worktrees\nuvia-monthly-growth-qa\nuvia`, HEAD `e3c7d4609035445fdf32b2fe66dbc6d38730cb8d`.
- 플래너: `C:\Users\golde\.codex\worktrees\planner-activity-writing-fix\nuvia-top5`, HEAD `9fea4ca6e1fc20ee7b298105afecd1f73413f1a7`.
- 두 제작본은 독립된 C Git 디렉터리로 복원했다. 원본 HEAD·브랜치/분리 HEAD·인덱스·기존 추적 파일 수정 상태를 보존했다. `git fsck --connectivity-only --no-dangling` 모두 통과.
- SHA256 원본 대조: NUVIA 4,032개, 플래너 4,298개, 불일치 0. `source-sha256-verification.json` 참조.
- 실행 의존성을 C로 복사하고 작업공간 패키지 링크 3개씩 C 내부로 연결했다. 각 제작본 재귀 링크 검사에서 외장 대상 0개.
- feelgood-app 공용 Git 객체 약 3.77GiB를 C의 `.git/objects`에 복원했다. `git cat-file -t HEAD` 결과 `commit`.
- NUVIA는 `apps/shell` 작업 디렉터리에서 Next 개발 서버 시작 및 `/login` HTTP 200 확인. 플래너는 `apps/planner` 작업 디렉터리에서 Vite 개발 서버 시작 확인. 화면·모듈 응답은 별도 실행 결과 파일에 기록한다.
- 초기 실행 점검에서 루트 디렉터리로 Next를 시작해 Tailwind 설정을 찾지 못했다. 기존 npm workspace 실행과 동일하게 `apps/shell`에서 재실행하여 HTTP 200 확인. 제품 코드 수정 없음.
- `npm` 명령은 현재 런타임 PATH에 없으므로 신규 설치 대신 기존 패키지를 복원하고 번들 Node로 실행했다.

## 보존 및 제외

외장 원본은 삭제하지 않았다. 기존 C junction은 `.external-link-20261129` 접미사로 보존했고 활성 경로는 실제 C 디렉터리로 교체했다. 과거 `.qa`, `qa-results`, 재생성 가능한 `.next`는 외장에 보존했으며 활성 C 복원에서 제외했다. 실행 의존성 `node_modules`는 별도 복원했다. 학생 결과·검사 해석·점수·번역 내용 변경 없음. 기존 다른 작업자의 변경은 커밋·삭제 대상에서 제외한다.

보관 정책은 현재 두 제작본을 C에 유지하도록 사용자 요청을 반영한다. GitHub 저장만을 이유로 다시 외장으로 옮기지 않는다. 관련 위치: `docs/C_DRIVE_STORAGE_RULES.md`의 2026-11-29 예외. 제품 기능 규칙 변경 없음.

## 기존 채팅 연결: 미완료

앱 목록에서 `NUVIA`, `NUVIA PLANNER` 채팅의 cwd는 여전히 G 경로였다. 공식 `handoff_thread`로 전환을 시도했으나 NUVIA는 `already has a live local writer`, 플래너는 `pending composer state` 오류로 거부됐다. 초안 삭제·임의 세션 종료·앱 내부 DB 편집은 수행하지 않았다. 파일 복원과 기존 채팅의 C 작업 위치 전환을 완료 상태로 합치지 않는다. 채팅을 사용하는 쪽에서 활성 세션/미전송 초안을 정리한 뒤 C 제작 경로로 전환해야 한다.

다국어·학교급·저장·연동 제품 QA 및 운영 배포는 이번 파일 위치 복원의 완료 근거로 주장하지 않는다. 서버 운영 파일·배포 URL 변경 없음. GitHub 보존 여부는 별도 원격 검증 기록으로 구분한다.
