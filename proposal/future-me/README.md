# 기관용 제안 · 16개 언어 동시 업데이트

한국어의 검사 → 플래너 → 직업월드 구성을 두 제안 주소의 모든 언어에 적용했다. 기관 담당자에게 설명하는 말투와 학생 표현을 사용한다. 각 언어는 같은 88개 문구 키를 갖는다.

- 검사: 인지특성, 필요한 이유, 점수 이외의 문제 해결 방식, 교사의 관찰·상담 안내.
- 플래너: 학생이 직접 하루를 계획하고, 작은 행동으로 나누며, 강점 방식 지원 카드를 선택해 다시 시도하는 과정.
- 직업월드: 학과 81개·직업 362개 전체 탐색, 마을과 세 분야의 건물, 교사의 진로 상담 안내.
- 공통 다섯 단계: 분해하기 → 관계 찾기 → 한 요소 바꾸기 → 다른 형태로 표현하기 → 이름 붙이기. 각 단계 설명과 다리 설계 예시도 번역.
- 제목, 핵심 이동, 이미지 대체 텍스트·확대·닫기, 신청·로그인·다운로드 안내도 번역.

## 파일과 경로

기관용 문구의 단일 원본은 `i18n/<code>.js`이다. `../future-me/section.js`가 두 제안 주소에서 같은 구성으로 표시한다. 공통 목록 `../../proposal-v2/i18n/manifest.js`가 기본 번역과 기관용 번역을 함께 로드한다.

기존 `proposal/i18n/`에 없던 az, es, fr, it, km, ms, zh-TW 파일을 추가해 두 기본 번역 폴더도 각각 16개 언어를 갖췄다. 기존 주소의 `?lang=` 직접 진입과 언어 전환 시 주소 갱신을 지원한다. 아랍어는 RTL로 표시한다.

프로그램 화면은 기존 이미지를 재사용한다. 한국어에서는 한국어 화면, 나머지 언어에서는 기존 영어 화면을 사용하며 설명과 대체 텍스트는 각 언어로 표시한다. 월드 이미지는 `../world-20261229/README.md`에 기록된 기존 원본을 사용한다.

## 확인 방법

`node scripts/check-proposal-locales.cjs`를 저장소 루트에서 실행한다. 16개 언어 파일, 88개 키의 누락·빈 문구·한국어 혼입, 81·362 수치, 다섯 단계 순서를 확인한다.

브라우저에서는 아래 32개 주소의 언어 선택과 홈·학교 화면을 확인한다. 320px·1440px에서 총 128개 화면의 넘침, 세 구간 이동, 다섯 단계, 이미지 로드·확대, 언어 전환, 학교 신청 이동과 대학 전용 분기를 확인한다. 추가로 기존 한국어 320·360·390·768·1440px의 20개 화면을 회귀 확인한다. 실제 신청 제출은 수행하지 않는다.

## 언어별 공개 주소

| 언어 | 기존 제안 | 기관용 v2 제안 |
|---|---|---|
| 한국어 (ko) | [열기](https://goldensge22-design.github.io/feelgood-app/proposal/?lang=ko) | [열기](https://goldensge22-design.github.io/feelgood-app/proposal-v2%20(1).html?lang=ko) |
| 영어 (en) | [열기](https://goldensge22-design.github.io/feelgood-app/proposal/?lang=en) | [열기](https://goldensge22-design.github.io/feelgood-app/proposal-v2%20(1).html?lang=en) |
| 중국어 간체 (zh) | [열기](https://goldensge22-design.github.io/feelgood-app/proposal/?lang=zh) | [열기](https://goldensge22-design.github.io/feelgood-app/proposal-v2%20(1).html?lang=zh) |
| 몽골어 (mn) | [열기](https://goldensge22-design.github.io/feelgood-app/proposal/?lang=mn) | [열기](https://goldensge22-design.github.io/feelgood-app/proposal-v2%20(1).html?lang=mn) |
| 태국어 (th) | [열기](https://goldensge22-design.github.io/feelgood-app/proposal/?lang=th) | [열기](https://goldensge22-design.github.io/feelgood-app/proposal-v2%20(1).html?lang=th) |
| 베트남어 (vi) | [열기](https://goldensge22-design.github.io/feelgood-app/proposal/?lang=vi) | [열기](https://goldensge22-design.github.io/feelgood-app/proposal-v2%20(1).html?lang=vi) |
| 일본어 (ja) | [열기](https://goldensge22-design.github.io/feelgood-app/proposal/?lang=ja) | [열기](https://goldensge22-design.github.io/feelgood-app/proposal-v2%20(1).html?lang=ja) |
| 아랍어 (ar) | [열기](https://goldensge22-design.github.io/feelgood-app/proposal/?lang=ar) | [열기](https://goldensge22-design.github.io/feelgood-app/proposal-v2%20(1).html?lang=ar) |
| 러시아어 (ru) | [열기](https://goldensge22-design.github.io/feelgood-app/proposal/?lang=ru) | [열기](https://goldensge22-design.github.io/feelgood-app/proposal-v2%20(1).html?lang=ru) |
| 크메르어 (km) | [열기](https://goldensge22-design.github.io/feelgood-app/proposal/?lang=km) | [열기](https://goldensge22-design.github.io/feelgood-app/proposal-v2%20(1).html?lang=km) |
| 중국어 번체 (zh-TW) | [열기](https://goldensge22-design.github.io/feelgood-app/proposal/?lang=zh-TW) | [열기](https://goldensge22-design.github.io/feelgood-app/proposal-v2%20(1).html?lang=zh-TW) |
| 스페인어 (es) | [열기](https://goldensge22-design.github.io/feelgood-app/proposal/?lang=es) | [열기](https://goldensge22-design.github.io/feelgood-app/proposal-v2%20(1).html?lang=es) |
| 프랑스어 (fr) | [열기](https://goldensge22-design.github.io/feelgood-app/proposal/?lang=fr) | [열기](https://goldensge22-design.github.io/feelgood-app/proposal-v2%20(1).html?lang=fr) |
| 이탈리아어 (it) | [열기](https://goldensge22-design.github.io/feelgood-app/proposal/?lang=it) | [열기](https://goldensge22-design.github.io/feelgood-app/proposal-v2%20(1).html?lang=it) |
| 아제르바이잔어 (az) | [열기](https://goldensge22-design.github.io/feelgood-app/proposal/?lang=az) | [열기](https://goldensge22-design.github.io/feelgood-app/proposal-v2%20(1).html?lang=az) |
| 말레이어 (ms) | [열기](https://goldensge22-design.github.io/feelgood-app/proposal/?lang=ms) | [열기](https://goldensge22-design.github.io/feelgood-app/proposal-v2%20(1).html?lang=ms) |
