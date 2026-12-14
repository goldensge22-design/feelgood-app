# FeelGood / NUVIA 개발 보관 목록

2026-12-14 (한국시간). 이 문서는 종료된 작업의 파일을 복구할 때 사용한다.

## 회사 Google Drive

회사 계정에서 `999. archive(필굿)` → `개발 종료본 보관 2026-12-14`를 연다. 해당 폴더의 소유자는 회사 Drive 계정이며 공유가 꺼져 있다. 필요한 ZIP을 내려받은 다음 `Get-FileHash -Algorithm SHA256 -LiteralPath <ZIP경로>`로 아래 값을 확인하고 빈 폴더에 푼다. Git에서 작업을 계속할 때는 해당 프로그램의 운영 원본과 현재 브랜치를 먼저 대조한다.

| 파일 | 바이트 | SHA-256 |
| --- | ---: | --- |
| `FeelGood_Mac_Development_20261207-185200.zip` | 31235461 | `2c46084227d0417e7c2c54093446679c6fd4321f27286dca3ea45f95b3bd3bb2` |
| `FeelGood_Mac_Development_20261207-185358.zip` | 31289348 | `7f738ddfcbef65715673083edb0bf9cf86d9868a6b0b85c883728740c6fc0912` |
| `FeelGood_Mac_Development_20261207-193709.zip` | 31315325 | `8afacd6f2c4209358c1a462ea94343c342820c2e60dae4738fb44edf2b16d3b4` |
| `FeelGood_Mac_Development_20261207-195818.zip` | 31315467 | `3b62d9f2bfc5da8c83aabc8e0587705cee21034ed433e910e59fb57882bceedf` |
| `FeelGood_Mac_Development_20261207-214321.zip` | 31338101 | `73021448de776e1610c20091789671cb23870242b68baaeecafd3d867db11248` |
| `FeelGood_Mac_Development_20261207-214645.zip` | 31342345 | `a36ce9e3191d0a6dc742a72023d530e9c6a8ae5836f1023757d6be025df86d0a` |

ZIP 6개를 Drive에서 다시 조회해 파일 크기, SHA-256, 소유자 권한을 확인했다. Windows의 이전 Mac 전달 작업용 압축 해제 사본은 ZIP과 파일 단위로 대조했다.

## 기존 보관본

- 소속관리자의 이전 GitHub ZIP은 [소속관리자 원격 커밋](https://github.com/FEELGOOD-Co-LTD/FEELGOOD_OrganManager/tree/0d14e21ae173950d2802c8a4073847caf92324a3)과 752개 Git blob이 일치했다. 복구할 때 이 커밋의 소스 ZIP을 받는다.
- 2026-12-09에 만든 마케팅 성과보고 보관 ZIP은 기존 개인 Google Drive의 비공개 보관 폴더에 있다. 파일명 `FeelGood_마케팅성과보고_20261209.zip`으로 찾을 수 있다. 19,615,407바이트이며 SHA-256은 `ec73aba0447903957d66ace5d7f9653c69cab0e4d17511a2a81ca272e8347a9b`이다. 별도 계정의 비공개 보관 링크와 원본 목록은 공개 문서에서 관리하지 않는다.

## 로컬 정리 기준

현재 개발 중인 소스와 실행 환경을 C에 둔다. 비활성 자료의 보관 위치, 복구 방법, 해시 또는 Git 커밋을 이 목록에 기록하고 보관본 검증을 마친 뒤 로컬 중복 사본을 삭제한다. 보존 여부가 확인되지 않은 원본, 로컬에만 있는 Git 이력, 결과지 원본과 학생 기록은 보호된 보관 경로가 확인될 때까지 유지한다.
