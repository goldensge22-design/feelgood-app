# School Dashboard Demo

공개 대표 주소는 `school-dashboard-demo/` 하나만 사용한다. `index.html`이 학급용 화면으로 연결하고, 상단 대시보드 전환 메뉴에서 학교 전체와 학과별 화면으로 이동한다. 언어와 기존 query parameter, hash는 화면 전환 시 유지한다.

세 데모는 첨부된 독립형 원본 HTML 전체를 유지하고, `full-dashboard-shell.js`, `full-dashboard-shell.css`와 안정 key 기반 locale pack으로 공통 상단 탐색·언어 선택을 추가한다. 기존 `app.js`, `styles.css`는 초기 축약 시안 보존본이며 현재 세 HTML에서는 불러오지 않는다.

- `homeroom.html`: 12개 섹션의 담임용 우리 반 성장·상담 화면
- `school.html`: 학교 전체 역할에 맞춘 10개 섹션의 학급 비교·지원 현황·반 편성 화면. 학부모 상담 카드, 우리 반 수업 전략, 짝·모둠 편성은 제외한다.
- `track.html`: 학과 내부 학생 비교와 학생별 추천 직무·진로군 Top 5에 집중한 10개 섹션 화면. 학생별 진로 상담 질문, 자기소개서 경험 정리 구조와 브라우저 로컬 상담 기록을 제공한다. 전체 계열 비교는 학과 학생 비교로 교체하고, 기존 상담 카드, 짝·모둠 편성, 계열 맞춤 지도 전략, 고교학점제 추천 선택과목과 생기부 활동 아이디어는 제외한다.

세 화면 모두 사용자용 목차에서 판정 기준과 데이터 불러오기를 제외한다. 첨부 원본의 계산식, 예시 데이터, 표, 필터, 조치 상태, 반 편성과 인쇄 기능은 유지한다. `scripts/verify-original-content.mjs`는 승인된 섹션 계약 및 핵심 기능 보존을 검사한다.

## 실사용 결과지 연동

세 HTML은 데모와 실사용이 같은 UI를 사용한다. `dashboard-runtime-config.js`가 실행 모드와 API 경로를 관리하고 `result-data-adapter.js`가 서버 응답을 화면용 `classes → students → PASS scores` 구조로 정규화한다.

- 공개 데모의 기본 설정은 기존 샘플 데이터이므로 현재 GitHub Pages 링크가 깨지지 않는다.
- 실사용 배포에서는 `dashboard-runtime-config.js`의 `dataMode`를 `live`로 바꾸며, 실패를 샘플 데이터로 숨기지 않는다.
- `?data=sample` 또는 `?data=live`로 개발 중 모드를 명시할 수 있다. query 값은 설정값보다 우선한다.
- 서버·인증 방식이 다르면 `window.KPASSDashboardTransport.load(request)`만 구현해 교체할 수 있다.
- `resultId`, `testId`, `userId`, IQ, 81유형과 원본 인지특성은 UI 사용 여부와 관계없이 정규화 객체에 보존한다.
- 점수 요약의 PASS 네 표준점수와 검사일은 결과지 값을 사용한다. 같은 학생의 여러 결과가 오면 검사 시각 기준 최신 건만 집계한다.
- 학과별 진로적성과 직무 Top 5는 결과지 산출값을 우선한다. 실사용 데이터에 해당 필드가 없으면 임의 추천을 계산하지 않고 연동 누락을 표시한다.

소속관리·결과지·서버 개발자가 사용할 상세 요청/응답 계약은 `RESULT_DATA_CONTRACT.md`에 있다. 상담 메모와 조치 상태는 아직 브라우저 저장 방식이며, 서버 저장은 개발자 연동 범위로 남겨 둔다.

## Locale

지원 locale은 `ko`, `en`, `ja`, `zh-CN`, `zh-TW`, `es`, `fr`, `ru`, `vi`, `th`, `ar`, `it`, `az`, `mn`, `km`이다. 한국어는 source locale이며 외국어는 `ai-draft` 상태다. 상태와 source hash는 locale resource와 QA에서만 관리하며 일반 사용자 DOM과 인쇄물에는 노출하지 않는다.

locale 결정 순서는 URL `lang` → 저장 locale → 브라우저 locale → `ko`다. 언어 전환은 현재 페이지, 선택 학생·학급·계열, 상담 메모와 조치 상태를 유지한 채 resource 로딩 완료 후 한 번에 적용한다. 중국 본토는 `zh-CN`, 대만은 `zh-TW`로 분리한다.

세 대시보드에서 실제로 렌더링되는 고정 문구와 동적 문구를 모두 수집해 안정 key 또는 placeholder가 포함된 패턴 key로 관리한다. 각 locale pack은 558개 key를 가지며, 화면 제목·목차·표·그래프·필터·상태·오류·상담·인쇄 문구와 동적으로 생성되는 설명까지 변환한다. 한국어는 `ready`, 14개 외국어는 `ai-draft` 상태이므로 데모 확인에는 사용할 수 있지만 정식 API 연동·배포 전에 교육 용어와 자연스러움에 대한 사람 검수가 필요하다. 공식 판정으로 오해될 수 있는 표현은 사용자 화면에서 `뚜렷한 강점`, `강점 발현 학생`, 영역별 `강점형`으로 통일한다.

성인·대학생 모드는 `band=adult`로 구분하며, 네 PASS 영역이 모두 승인 기준 이하일 때만 종합 관리 권고와 우선 확인 목록에 포함한다. 1~3개 영역이 낮은 경우에는 해당 영역의 강화 제안으로 표시하고, 경계선과 2E·영역 편차는 관리 분류가 아니라 개인 결과지 참고 정보로 다룬다. 청소년 분류 규칙은 유지한다.

언어 선택기는 세 화면 모두 상단 고정 영역의 드롭다운으로 제공한다. 데스크톱에서는 왼쪽 목차가 스크롤을 따라가며, 좁은 화면에서는 콘텐츠를 가리지 않도록 상단 가로 스크롤 목차로 전환한다.

## Local preview

정적 서버의 루트를 이 디렉터리로 지정한 뒤 각 HTML을 연다. `file://`로 직접 열면 브라우저의 JSON fetch 제한으로 locale pack을 불러오지 못할 수 있다.

## QA

```text
node school-dashboard-demo/scripts/collect-dom-i18n.mjs
node school-dashboard-demo/scripts/translate-dom-i18n.mjs
node school-dashboard-demo/scripts/build-locales.mjs
node school-dashboard-demo/scripts/verify-original-content.mjs
node school-dashboard-demo/scripts/verify-result-adapter.mjs
node school-dashboard-demo/scripts/verify-dashboard-syntax.mjs
node school-dashboard-demo/scripts/verify-browser-i18n.mjs
node scripts/check-i18n.mjs
node scripts/check-i18n.mjs --changed --strict-hardcoded
```

`translate-dom-i18n.mjs`는 개발 단계에서 승인된 경우에만 실행하며, 정규화한 고정 UI 원문만 번역 서비스로 전송한다. 학생 식별자·상담 기록·API 데이터는 전송하지 않는다. 브라우저 QA는 `QA_VIEWPORT=360x800`, `768x1024`, `1280x900`으로 실행했으며 세 크기에서 3개 화면 × 15개 locale 조합이 모두 통과했다. 정식 배포 전 외국어 pack의 사람 검수와 대상 기기의 실제 폰트 렌더링 QA가 필요하다.

## 한국어 플래너 리포트 · 2026-12-19

사용자 확정 범위는 우리 반·학교 전체·학과별 화면의 기관 및 그룹 참여율, 개인 월별 실행률과 검사 표준점수 비교다. 기존 검사 결과와 판정은 그대로 둔다. planner.js와 planner.css는 한국어 배너 뒤에 접이식 패널을 붙인다. 예시에서는 K-PASS 학습·성장, D-CAS 청소년 학습·진로, 성인 역량·목표 분류를 선택한다. 분류 전환은 새로운 검사 결과를 생성하지 않는다. 직접 입력 자료에서는 패널을 숨긴다.

실사용은 기관이 인증한 KPASSDashboardTransport.load 응답에만 적용한다. 서버가 로그인, 기관과 그룹 소속, 담당자 역할, 개별 공유 동의, 검사 소유자와 대상 연령을 매 요청마다 검증해야 한다. 건수 전용 권한·미동의·권한 만료에는 개인 자료를 전송하지 않는다. 원문, 메모, 계정 정보, 공유하지 않은 월은 제외한다. 응답 캐시는 no-store로 설정한다. 브라우저 대조만으로 접근 권한을 부여할 수 없다.

- meta.organizationId, assessmentType(K-PASS 또는 D-CAS), D-CAS의 band(teen/adult), 학교 요청 시 schoolId를 제공한다.
- 기존 학생 id, resultId와 동일한 행의 planner 예시
```json
{"allowed":true,"organizationId":"org","classId":"c","studentId":"A1","resultId":"R","type":"teen","months":[{"month":"2026-09","planned":10,"completed":7,"secondary":2}]}
```
- type은 kpass, teen, adult 중 하나다. 월별 계획 수, 완료 수, 완료 중 성장·진로·목표 건수 순으로 집계한다. 동일 월 중복, 음수, 역전된 건수 및 식별자 불일치는 제외한다. 참여율의 분모는 불러온 범위의 해당 월 공유 기록 보유 인원이며 분자는 한 건 이상 완료한 인원이다. 실행률은 완료 수를 계획 수로 나누고 계획이 없으면 미산출로 표시한다.
- GitHub Pages 기본 모드는 합성 예시다. 실제 NUVIA 기관 전송 서버와 공유 철회·세션 만료·재로그인은 운영 확인 전이다. 실제 자료는 플래너 패널 인쇄에서 제외한다.
- Chrome 및 Playwright 환경에서 이 디렉터리를 127.0.0.1:8319로 제공한 뒤 node scripts/verify-planner.cjs 로 확인한다.
