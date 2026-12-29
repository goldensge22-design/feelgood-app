# 기관 제안 이미지 목록 · 2026-12-29

| 추가 파일 | 내용 | 원본 |
|---|---|---|
| world-village.png | 마을 전경 | ~/workspace/nuvia/codex-parallel/world-village.png |
| field-2.png | 몸과 건강 분야 건물 | ~/workspace/nuvia/codex-parallel/field-2.png |
| field-4.png | 우주와 과학 분야 건물 | ~/workspace/nuvia/codex-parallel/field-4.png |
| field-5.png | 기술과 컴퓨터 분야 건물 | ~/workspace/nuvia/codex-parallel/field-5.png |

네 파일은 기존 로컬 원본을 변환·수정 없이 복사했다. 새 이미지 생성은 수행하지 않았다. 파일별 크기와 SHA-256은 manifest.json에 기록했다.

실제 운영 사용 여부 대조는 미완료: nuvia/planner-repo에는 앱 소스가 없고, 기존 제안서의 공개 체험 주소는 HTTP 403을 반환했다. 위 파일은 기존 NUVIA 월드 그림 원본이며 운영 화면 캡처라고 표시하지 않는다.

기존 화면 재사용: proposal/school-20261219/report-ko.png, map-ko.png, hw-ko.png, tip-ko.png. 도서관·박물관 이미지는 새 기관 소개에 사용하지 않았다.

## 확인

- proposal/ 및 proposal-v2 (1).html의 한국어 홈·학교 제안을 공통 구성으로 반영.
- 320·360·390·768·1440px, 2개 진입 주소 × 2개 화면 × 5개 폭 = 20개 화면 검사 통과.
- 세 단계 이동·이미지 로드와 확대·닫기·다섯 단계 미션 설명 확인.
- 언어 전환 및 기존 탭 이동, 학교 무료검사권 신청 화면 진입, 대학 전용 분기 확인.
- 기존 HTML 링크·신청 action 유지 확인. 추가한 로그인·다운로드 링크는 기존 v2 경로 재사용.
- JavaScript 구문 및 git diff --check 통과.
