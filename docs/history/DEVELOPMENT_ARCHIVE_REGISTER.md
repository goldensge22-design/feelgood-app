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

ZIP 6개를 Drive에서 다시 조회해 파일 크기, SHA-256, 소유자 권한을 확인했다. Windows의 이전 Mac 전달 작업용 압축 해제 사본은 ZIP과 파일 단위로 대조했다. 보관 목록을 GitHub에서 조회한 뒤 Windows 로컬 사본을 정리했다.

### 분할 보관한 이전 개발 백업

아래 ZIP 두 개는 Drive에 조각으로 보관한다. 회사 보관 폴더에서 필요한 조각을 모두 같은 폴더에 받는다. 조각별 Drive 파일 크기와 SHA-256을 원본 조각과 확인했고, 조각을 순서대로 이어 붙인 결과의 SHA-256이 기존 ZIP과 일치했다.

| 복구할 ZIP | 조각 수 | 복구 ZIP 크기 | 복구 ZIP SHA-256 |
| --- | ---: | ---: | --- |
| `feelgood-app-source.zip` | 3 | 298152259 | `5c52c5a7bec8656e8156fdf9699885b4e97e51337e686625c00e968083a37cf8` |
| `feelgood-app-imac-source.zip` | 5 | 429521612 | `8f0ccda26132202cfd459bb8d54832463e7d35a3e41097f6da2e76bc3867e154` |

```powershell
# 내려받은 조각이 있는 폴더에서 실행한다.
$archive = 'feelgood-app-source.zip'
$count = 3
# iMac 백업은 'feelgood-app-imac-source.zip' 및 5로 변경한다.
$parts = @(1..$count | ForEach-Object {
    (Resolve-Path -LiteralPath ('{0}.part{1:D2}' -f $archive, $_) -ErrorAction Stop).ProviderPath
})
$destination = [IO.File]::Open((Join-Path (Get-Location) $archive), [IO.FileMode]::CreateNew)
try {
    foreach ($part in $parts) {
        $inputFile = [IO.File]::OpenRead($part)
        try { $inputFile.CopyTo($destination) } finally { $inputFile.Dispose() }
    }
} finally {
    $destination.Dispose()
}
Get-FileHash -Algorithm SHA256 -LiteralPath $archive
```

위 표의 SHA-256과 맞는 경우에만 압축을 푼다.

| Drive 파일명 | 바이트 | 조각 SHA-256 |
| --- | ---: | --- |
| `feelgood-app-source.zip.part01` | 99614720 | `6e83c1b923cb0adba3f40b65b86a9fd8b927583a8f791e5fad41a576d037fba4` |
| `feelgood-app-source.zip.part02` | 99614720 | `00d9f44960a8f9e7df14ec2ca1a82822b19826ea01019f03ec279e6fefb08368` |
| `feelgood-app-source.zip.part03` | 98922819 | `f6d87a3f003c7677e3100b69ec00556b1653c2e5c3e4ce2fb316dd765370517d` |
| `feelgood-app-imac-source.zip.part01` | 99614720 | `dc597a3047ab1928c5d65f6d5ca3e286f21c924aa03dd87aa9a67d3925e49671` |
| `feelgood-app-imac-source.zip.part02` | 99614720 | `b3b380725695b44feff635971dd92f168741eed868690210c9e6c38b40d4c554` |
| `feelgood-app-imac-source.zip.part03` | 99614720 | `9999712cf37758c2894aab0120340b0d634a9f9f30c850dabda6fd29d0673f97` |
| `feelgood-app-imac-source.zip.part04` | 99614720 | `af6ef09eae41eb6aeceb392dfd31b7db4d0d0b4e6e96560d8ffe5b2f958d34fc` |
| `feelgood-app-imac-source.zip.part05` | 31062732 | `796d88a5f49097eb7bb71f879cfbb2d7859211975b81ba132f522536b86523f1` |


## 기존 보관본

- 소속관리자의 이전 GitHub ZIP은 [소속관리자 원격 커밋](https://github.com/FEELGOOD-Co-LTD/FEELGOOD_OrganManager/tree/0d14e21ae173950d2802c8a4073847caf92324a3)과 752개 Git blob이 일치했다. 복구할 때 이 커밋의 소스 ZIP을 받는다.
- 2026-12-09에 만든 마케팅 성과보고 보관 ZIP은 기존 개인 Google Drive의 비공개 보관 폴더에 있다. 파일명 `FeelGood_마케팅성과보고_20261209.zip`으로 찾을 수 있다. 19,615,407바이트이며 SHA-256은 `ec73aba0447903957d66ace5d7f9653c69cab0e4d17511a2a81ca272e8347a9b`이다. 별도 계정의 비공개 보관 링크와 원본 목록은 공개 문서에서 관리하지 않는다.

## 로컬 정리 기준

현재 개발 중인 소스와 실행 환경을 C에 둔다. 비활성 자료의 보관 위치, 복구 방법, 해시 또는 Git 커밋을 이 목록에 기록하고 보관본 검증을 마친 뒤 로컬 중복 사본을 삭제한다. 보존 여부가 확인되지 않은 원본, 로컬에만 있는 Git 이력, 결과지 원본과 학생 기록은 보호된 보관 경로가 확인될 때까지 유지한다.

## 재생성 가능한 개발 파일 정리

2026-12-14. 공개 npm 레지스트리에서 다시 받을 수 있는 Yarn·npm 다운로드 캐시, 이전 검수용 Gradle 생성 캐시, 소속관리자 2026-12-07 검수용 `node_modules`를 C에서 정리했다. 검수 작업의 소스와 로그, `pnpm-lock.yaml`, `package-lock.json`은 보존했다. 같은 검수가 다시 필요하면 보존한 프로젝트에서 당시 사용한 패키지 관리자와 잠금 파일로 의존성을 설치한다.

이전 검수용 Temurin JDK 17.0.21.1+2와 Gradle 7.3 설치 사본은 현재 남겨 둔 설치본과 각각 492개, 234개 파일의 SHA-256을 대조한 뒤 정리했다. 설치본을 다시 받아야 할 경우 제조사 릴리스를 사용한다. [Temurin 설치본](https://github.com/adoptium/temurin17-binaries/releases/download/jdk-17.0.21.1%2B2/OpenJDK17U-jdk_x64_windows_hotspot_17.0.21.1_2.zip) · [Gradle 배포 파일과 체크섬](https://gradle.org/release-checksums/)

추가 정리에서 삭제를 확인한 파일은 86,118개, 파일 크기 합계는 2,170,181,380바이트다. Git 이력 백업은 양방향 동기화 폴더에 있어 보존했다.

## 2026-12-15 GitHub와 일치하는 이전 C 사본

이전 안내·홍보 영상과 제안서 제작 사본 25개의 실제 Git blob과 로컬 내용을 대조했다. 로컬 파일명과 같은 내용의 GitHub 파일을 아래에 기록한다. 같은 파일명이 여러 번 나오는 경우 복구 링크의 커밋을 기준으로 구분한다. 현재 홈페이지 검수 자료와 개발 작업본은 보존한다.

| 로컬 파일명 | 바이트 | 복구 파일 | SHA-256 |
| --- | ---: | --- | --- |
| `dcas-result-guide-adult-ko.mp4` | 61117059 | [GitHub 원본](https://github.com/goldensge22-design/feelgood-app/blob/ed3cce128a65a40849ca55bbdffb3382f83ab161/proposal/videos/dcas-result-guide-adult-ko.mp4) | `7f9a91651ef6f3210b8a77770b20a0e6622b87d94c206f886392debc53452562` |
| `03_D-CAS_성인_한국어_로고복원_완성본.mp4` | 59344470 | [GitHub 원본](https://github.com/goldensge22-design/feelgood-app/blob/8a07c32094c16cb878571da014139894e95b6cc7/proposal/videos/dcas-result-guide-adult-ko.mp4) | `aa5def7827dab8b562f571e7abbdd81e4a8afcd99b6f8c89b4cb159923a4ea3d` |
| `03_D-CAS_성인_완료본.mp4` | 58327791 | [GitHub 원본](https://github.com/goldensge22-design/feelgood-app/blob/25b002547de6a1c0290cf2efc404052542ee5a2d/proposal/videos/dcas-result-guide-adult-ko.mp4) | `8d599c01ece480c66c1e1fc897d7d266c0874593826a4f1cacdd4ec21fb7baf7` |
| `dcas-result-guide-youth-ko.mp4` | 51248188 | [GitHub 원본](https://github.com/goldensge22-design/feelgood-app/blob/ed3cce128a65a40849ca55bbdffb3382f83ab161/proposal/videos/dcas-result-guide-youth-ko.mp4) | `d27eaddbc49d1827410718b4604a8b77f46b8149cf43c5db559b2f3c886e9d73` |
| `02_D-CAS_중고등_완료본.mp4` | 48492720 | [GitHub 원본](https://github.com/goldensge22-design/feelgood-app/blob/25b002547de6a1c0290cf2efc404052542ee5a2d/proposal/videos/dcas-result-guide-youth-ko.mp4) | `675a67252a70ede67f781d4c5f6cbcbb6458acf21c9077c8991d1a4046c0475c` |
| `01_K-PASS_초등_한국어_로고복원_완성본.mp4` | 47029840 | [GitHub 원본](https://github.com/goldensge22-design/feelgood-app/blob/8a07c32094c16cb878571da014139894e95b6cc7/proposal/videos/kpass-result-guide-elementary-ko.mp4) | `d7ed5bb8f6c0be52f2a2f5c67a5f9837943f6359c02c309d48a9cae0803150a3` |
| `02_D-CAS_중고등_한국어_로고복원_완성본.mp4` | 46758812 | [GitHub 원본](https://github.com/goldensge22-design/feelgood-app/blob/8a07c32094c16cb878571da014139894e95b6cc7/proposal/videos/dcas-result-guide-youth-ko.mp4) | `c69478d0daf1f5c7a04523838bb3afc5c9eb51f9e9404d898e69e1e61c6f6f1e` |
| `D-CAS_성인용_영어_완성본.mp4` | 39306365 | [GitHub 원본](https://github.com/goldensge22-design/feelgood-app/blob/8a07c32094c16cb878571da014139894e95b6cc7/proposal/videos/dcas-result-guide-adult-en.mp4) | `11fbf7c3793e30ccf4fd1ec68faf47056bd9a1c2fc192b42cb3fe1039b807e5c` |
| `D-CAS_성인_영어_사용설명_면접합격반영_완성본.mp4` | 38142742 | [GitHub 원본](https://github.com/goldensge22-design/feelgood-app/blob/8a07c32094c16cb878571da014139894e95b6cc7/proposal/videos/dcas-adult-user-guide-en.mp4) | `9c8800b375dd625b9a3dd92f4679599c82274592a03ec8139264a4e02b758b53` |
| `feelgood-promo-ko-v27.mp4` | 28897550 | [GitHub 원본](https://github.com/goldensge22-design/feelgood-app/blob/8a07c32094c16cb878571da014139894e95b6cc7/proposal/videos/feelgood-promo-ko-v27.mp4) | `94aba499d5c6ad6e85825b0660616d8e1a9cd595aced41c1adad1c778f91b266` |
| `feelgood-promo-en-v34.mp4` | 21434498 | [GitHub 원본](https://github.com/goldensge22-design/feelgood-app/blob/8a07c32094c16cb878571da014139894e95b6cc7/proposal/videos/feelgood-promo-en-v34.mp4) | `0c7334b5ba6991c2319977fad94f01293b757ba9bef9590b456c44ea7cab78ac` |
| `feelgood-university-job-analysis-ko-v7.mp4` | 17681095 | [GitHub 원본](https://github.com/goldensge22-design/feelgood-app/blob/8a07c32094c16cb878571da014139894e95b6cc7/proposal/videos/feelgood-university-job-analysis-ko-v7.mp4) | `bbdfce6fc8afd32dc603bce4d604ebe64ac703187eeba9db5448abdb8d92521a` |
| `feelgood-university-job-analysis-en-v8.mp4` | 11245107 | [GitHub 원본](https://github.com/goldensge22-design/feelgood-app/blob/8a07c32094c16cb878571da014139894e95b6cc7/proposal/videos/feelgood-university-job-analysis-en-v8.mp4) | `e44b19785c45feb940339b9769f64ae53d26441af042da74a0c0fc4820419853` |
| `fonts.pptx` | 10617074 | [GitHub 원본](https://github.com/goldensge22-design/feelgood-app/blob/3bd83d85bdf52c8deadfbc271028005ea2c55147/output/um-gecc-meeting-20261203/download-files/UM_GECC_English_Campus_Final.pptx) | `e578fa49d8b9fc814d6bcdd59dfe3d00d33240274cc588a3939a6f0adfdd8535` |
| `UM_GECC_ko_fonts.pptx` | 10296644 | [GitHub 원본](https://github.com/goldensge22-design/feelgood-app/blob/3bd83d85bdf52c8deadfbc271028005ea2c55147/output/um-gecc-meeting-20261203/download-files/UM_GECC_Korean_Visual_Final.pptx) | `3f1e598455936a2e99cc8e8721272e52478d206113cb3e6e42985bca1288dcaf` |
| `UM_GECC_en_fonts.pptx` | 10293334 | [GitHub 원본](https://github.com/goldensge22-design/feelgood-app/blob/3bd83d85bdf52c8deadfbc271028005ea2c55147/output/um-gecc-meeting-20261203/download-files/UM_GECC_English_Visual_Final.pptx) | `ea85df275bc3f6429abd0098a6e8a3b222a34596938cac870055b100dc4c73a3` |
| `FeelGood_교육기관_소속관리자_영어_완성본.mp4` | 7385790 | [GitHub 원본](https://github.com/goldensge22-design/feelgood-app/blob/8a07c32094c16cb878571da014139894e95b6cc7/proposal/videos/feelgood-education-organization-admin-en.mp4) | `8ec6a5a56b785d28aadc366dfc9d9062677787be1505f1befcafd957a73cd1e1` |
| `hanseo-career-camp-blurred.png` | 2290374 | [GitHub 원본](https://github.com/goldensge22-design/feelgood-app/blob/8a07c32094c16cb878571da014139894e95b6cc7/proposal/images/hanseo-career-camp-blurred.png) | `b9f11622babef85ecc2ccb4e34302f9728c9f522eb339e4e551958d5451ebcda` |
| `feelgood-common-opening-classroom.png` | 2247483 | [GitHub 원본](https://github.com/goldensge22-design/feelgood-app/blob/8a07c32094c16cb878571da014139894e95b6cc7/proposal/images/feelgood-common-opening-classroom.png) | `70f3b8935b80ee17aa6b4475099b197154f3ac50eb72d558d00435bbe8932506` |
| `assessment-iceberg-v1.png` | 1986542 | [GitHub 원본](https://github.com/goldensge22-design/feelgood-app/blob/8a07c32094c16cb878571da014139894e95b6cc7/proposal/images/assessment-iceberg-v1.png) | `011348e34dcafdbd2f01d757471148fc35db4e00b8f8f312074109cc16bec693` |
| `school-classroom-journey.png` | 1859996 | [GitHub 원본](https://github.com/goldensge22-design/feelgood-app/blob/8a07c32094c16cb878571da014139894e95b6cc7/proposal/images/school-classroom-journey.png) | `b724ec42c69cefe229072de899a4890deea39e7c8bbed50f4d99becfbc8f9f15` |
| `FeelGood_NUVIA_Adult_Walkthrough_KO_v4.mp4` | 1796154 | [GitHub 원본](https://github.com/goldensge22-design/feelgood-app/blob/8a07c32094c16cb878571da014139894e95b6cc7/proposal/videos/FeelGood_NUVIA_Adult_Walkthrough_KO_v4.mp4) | `72d5699d2fcdd4edb76365d70ccd8cec59d2159c89e7caa3c80fb9ccc104a285` |
| `FeelGood_NUVIA_Adult_Walkthrough_EN_v5.mp4` | 1661548 | [GitHub 원본](https://github.com/goldensge22-design/feelgood-app/blob/8a07c32094c16cb878571da014139894e95b6cc7/proposal/videos/FeelGood_NUVIA_Adult_Walkthrough_EN_v5.mp4) | `c71405894bb854469727a78aefae64e1ad3d7982b4d88c57a11cbf1a0cf75407` |
| `FeelGood_NUVIA_Youth_Walkthrough_KO_v4.mp4` | 1343821 | [GitHub 원본](https://github.com/goldensge22-design/feelgood-app/blob/8a07c32094c16cb878571da014139894e95b6cc7/proposal/videos/FeelGood_NUVIA_Youth_Walkthrough_KO_v4.mp4) | `7c8b687d900a9b537882819879df7a90668b7b5cf69341701f5d7901786e7462` |
| `FeelGood_NUVIA_Youth_Walkthrough_EN_v5.mp4` | 1329150 | [GitHub 원본](https://github.com/goldensge22-design/feelgood-app/blob/8a07c32094c16cb878571da014139894e95b6cc7/proposal/videos/FeelGood_NUVIA_Youth_Walkthrough_EN_v5.mp4) | `a2b3fcf819b8bb49bb4006c8237ef5783245f6c0098f459b1d7865a727b28c04` |

위 25개 C 사본은 삭제 후 경로가 남아 있지 않음을 확인했다. 합계는 582,134,147바이트다. 별도로 이전 격리 검수의 Gradle 생성 캐시와 재다운로드할 수 있는 Gradle·Microsoft JDK 설치 압축본 664,164,814바이트를 정리했다. 설치를 다시 받아야 할 때는 제조사에서 같은 버전을 받는다. 현재 실행 중인 검수 환경의 설치본과 Gradle 캐시는 보존했다. [Gradle 7.3](https://downloads.gradle.org/distributions/gradle-7.3-bin.zip) · [Microsoft JDK 17.0.21.1](https://aka.ms/download-jdk/microsoft-jdk-17.0.21.1-windows-x64.zip)

## 2026-12-15 이전 Mac 이전 작업용 로컬 사본

2026-12-07 Windows에서 iMac으로 옮길 때 만든 Downloads의 별도 작업 사본을 이전 자료 보관 대상으로 확인했다. 위 회사 Google Drive의 `feelgood-app-imac-source.zip` 조각 5개를 다시 조회해 크기·SHA-256·소유자 권한을 대조했다. 복구 ZIP의 SHA-256은 `8f0ccda26132202cfd459bb8d54832463e7d35a3e41097f6da2e76bc3867e154`이다. 위 분할 ZIP 복구 절차로 다시 합친 뒤 빈 위치에 푼다.

이전 당시의 파일별 SHA-256 명세와 일치한 로컬 일반 파일 697개, 466,346,648바이트를 확인했다. 원본 명세의 SHA-256은 `8ac7c07c3a26486457d9e9000eefb5bf5139e363a9d65cabb225c6713c5744d5`이며 현재 개발 저장소와 옛 사본의 Git 메타데이터는 정리 범위에서 제외했다.

C 드라이브에서 일반 파일 668개, 466,273,043바이트의 삭제를 확인했다. Windows에서 읽기 전용으로 표시된 소량의 사본과 옛 저장소의 Git 메타데이터는 보존했다. 회사 Drive의 백업과 다른 기기의 동기화 설정도 유지했다.

## 2026-12-15 이전 검수용 설치 사본과 캐시 추가 정리

현재 개발 사본을 보존하고, 이전 소스 비교용 및 임시 회귀 검수용 의존성, 임시 이미지 도구의 의존성과 다운로드 캐시, 종료된 QA 브라우저의 재생성 가능한 캐시를 C에서 정리했다. 소스, 설치 잠금 파일, 브라우저 프로필과 검수 기록은 보존했다. 같은 검수를 다시 실행할 때는 보관된 프로젝트의 잠금 파일을 사용해 의존성을 설치한다.

이전 독립 Gradle 검수 환경의 다운로드 사본은 남겨 둔 검수 저장소의 동일 상대 경로 1,468개와 SHA-256으로 대조했다. 일치한 이전 사본 516,200,540바이트를 정리했다. 이번에 삭제가 확인된 파일은 총 75,660개, 1,592,323,472바이트다.

## 2026-12-15 임시 알림·주간 일정 검수 사본 추가 정리

이전 알림 검수의 임시 pnpm 다운로드 저장소와 종료된 주간 일정 검수 브라우저 캐시를 정리했다. 브라우저 프로필, 검수 자료, 현재 상담 및 결과지 개발 환경은 보존했다.

이전 알림 검수의 임시 `node_modules`는 패키지 25개의 정확한 버전을 잠금 파일에서 확인한 뒤 정리했다. 검수를 다시 실행할 때는 아래 파일의 `packageJson`과 `packageLock`을 각각 `package.json`과 `package-lock.json`으로 저장하고 `npm ci`를 실행한다. [알림 검수 의존성 복구 파일](development-archive/reminder-qa-npm-restore-20261215.json)

삭제가 확인된 파일은 21,586개, 737,264,836바이트다.

## 2026-12-15 화면 검수용 임시 설치 사본 추가 정리

이전에 만든 지도 화면 재현과 LAB 카드 검수용 임시 설치 사본 및 다운로드 캐시를 정리했다. 원본 코드, `pnpm-lock.yaml`, 브라우저 검수 결과는 각각 남겼다. 다시 실행할 때는 해당 검수 폴더에서 잠금 파일로 의존성을 설치한다.

청소년 공개 카탈로그의 이전 전용 저장소는 pnpm 기본 정리 명령으로 검사했다. 참조되지 않는 다운로드 파일 7개, 147,361바이트를 정리했고 설치된 패키지 및 잠금 파일을 보존했다. [pnpm 저장소 정리 안내](https://pnpm.io/11.x/cli/store)

임시 설치 사본과 확인된 저장소 다운로드 파일을 합쳐 1,770개, 177,973,149바이트를 정리했다. 당일 진행 중인 플래너 작업의 임시 폴더와 미완료 검수 환경을 보존했다.

## 2026-12-15 종료된 합성 검수 저장소와 빌드 캐시 정리

학생 알림 동의·시간대와 주간 일정에서 사용한 일회용 로컬 MySQL 검수 사본 3개, 이전 학생 설정 검수의 초기 사본 2개를 정리했다. 테스트 기록, 합성 데이터 전용 스키마, 로컬 초기화와 종료 로그, 사용 중인 프로세스가 없음을 확인했다. 재검수용 테스트 코드와 로그, 최신 학생 설정 검수 사본 및 별도로 관리하는 플래너 검수 환경을 보존했다.

이전 주간 일정 검수의 Next.js 생성 캐시도 정리했다. 동일 빌드의 실행 파일과 빌드 식별자는 유지했다. 삭제 확인 건수는 909개, 합계는 1,107,168,912바이트다.

## 2026-12-15 초기 학생 푸시 검수 사본과 브라우저 캐시 정리

최초 동의 철회와 시간대 개발 과정에서 사용한 종료된 로컬 합성 검수 DB 두 사본을 정리했다. 전용 테스트 스키마, 합성 테스트 코드, 초기화 및 실행 로그, 기존 종료 기록과 포트 미사용을 대조했다. 재검수용 소스와 로그, 별도로 유지하는 최신 검수 DB, MySQL 실행 파일을 보존했다.

이전 주간 일정 검수의 분리된 브라우저 프로필에서는 SHA-256이 일치한 한국어·영어 사전을 각 한 벌씩 보존하고 로컬 중복 사전과 재생성 가능한 그래픽 캐시를 정리했다. 브라우저 프로필과 검수 기록은 계속 사용할 수 있다. 삭제가 확인된 파일은 607개, 611,448,133바이트다.

## 2026-12-16 종료된 검수와 이전 빌드 캐시 정리

종료된 K-PASS·NUVIA 브라우저 검수 프로필에서 그래픽 캐시 302개와 SHA-256이 일치한 중복 사전 17개를 정리했다. 한국어·영어 사전 각 한 벌과 검수 프로필을 보존했다.

이전 릴리스의 공개 npm 레지스트리 다운로드 캐시 472개와 구버전 Node.js 24.22.3 컴파일 캐시 1,876개를 정리했다. npm 패키지는 공개 레지스트리에서 다시 받을 수 있으며 기존 릴리스 패키지와 로그를 보존했다. Node.js 컴파일 캐시는 런타임이 재생성하며 현재 24.24.0 캐시를 보존했다. [Node.js 공식 문서](https://nodejs.org/api/module.html#module-compile-cache)

총 2,667개, 245,947,936바이트를 삭제했다. 현재 개발 저장소와 작업 중인 검수 사본은 보존했다.

## 2026-12-16 백엔드 검수용 Gradle 사본 추가 정리

실행 중인 Java·Gradle 작업이 없고 최근 쓰기가 없는 것을 확인했다. 사용자 공용 Gradle의 재생성 가능한 캐시 1,360개와 종료된 격리 검수의 Gradle 생성 캐시 및 컴파일 분석 파일 1,258개를 정리했다. 빌드 도구와 검수의 소스·로그·결과물은 보존했다. [Gradle 캐시 안내](https://docs.gradle.org/current/userguide/directory_layout.html)

격리 검수용 Gradle 7.3 배포 ZIP은 공식 SHA-256과 대조했다. ZIP 내부 파일 234개와 남겨 둔 설치본의 SHA-256이 모두 일치해 내려받기용 ZIP 한 개를 정리했다. [Gradle 7.3 배포본](https://downloads.gradle.org/distributions/gradle-7.3-bin.zip) · [공식 체크섬](https://gradle.org/release-checksums/#7.3)

격리 검수의 다운로드 캐시는 공용 `.gradle/caches/modules-2/files-2.1`에 같은 상대 경로와 SHA-256을 가진 파일 1,460개를 확인해 격리 사본만 정리했다. 필요한 경우 공용 캐시에서 같은 상대 경로로 복구할 수 있다. 일치하는 사본을 확인하지 못한 8개와 현재 개발본은 보존했다. 합계 4,079개, 1,236,094,678바이트를 삭제했다.

## 2026-12-16 이전 검수용 런타임과 결과지 빌드 캐시 정리

종료된 격리 검수에 설치했던 Microsoft OpenJDK 17.0.21.1 Windows x64, Node.js 18.20.8 Windows x64, Python 3.12.10 Windows x64 임베디드 사본을 공식 배포 ZIP과 대조했다. ZIP의 게시 체크섬을 확인하고 로컬 파일 2,485개 모두의 상대 경로 및 SHA-256이 일치함을 확인한 뒤 검수용 설치 사본만 정리했다. 설치가 다시 필요하면 각각의 공식 배포본을 해당 검수 환경에 풀어 복구할 수 있다. [Microsoft OpenJDK ZIP](https://aka.ms/download-jdk/microsoft-jdk-17.0.21.1-1-windows-x64.zip) · [Node.js ZIP](https://nodejs.org/dist/v18.20.8/node-v18.20.8-win-x64.zip) · [Python ZIP](https://www.python.org/ftp/python/3.12.10/python-3.12.10-embed-amd64.zip)

이전 결과지 언어 검수용 백엔드의 원격 브랜치 `codex/report-malay-20261207`에서 커밋 `ffe2da4dc60c6acb10f7b093eaba20452707d382`를 확인했다. 격리 Gradle 의존성 사본 중 1,460개는 공용 `.gradle/caches/modules-2/files-2.1`의 상대 경로와 SHA-256이 일치했다. 해당 중복 사본과 재생성 가능한 컴파일 캐시 8개를 삭제했다. 검수 PDF·렌더·테스트 결과, 그리고 일치 사본을 확인하지 못한 의존성 5개를 보존했다.

이전 격리 검수에서 공개 npm 레지스트리만 사용한 다운로드 캐시 1,712개를 추가로 정리했다. npm 설치 패키지와 검수 로그를 보존했다. 전체 삭제는 5,665개, 1,139,819,085바이트다.

## 2026-12-16 GitHub 보관 자료와 이전 영상 제작 도구 중복 정리

예전 홍보·회의 자료의 C 사본 177개를 GitHub 원격 커밋의 같은 내용과 대조해 정리했다. 아래 목록은 C 사본 이름과 복구 경로를 보여준다. 경로가 같은 항목은 한 번만 표시했다. 작업 중인 홈 데모와 결과지 검수 기록은 보존했다. Google Drive에서 동일한 보관본을 확인하지 못한 이전 영상 3편 ZIP은 보존했다.

이전 영상 제작용 Python 패키지에서 PyPI 배포 파일과 SHA-256이 일치한 대용량 파일 12개를 정리했다. 같은 배포 파일의 동일 버전을 해당 검수용 설치 경로에 다시 설치하면 복구할 수 있다. 제작 영상, 원본, 패키지 기록은 보존했다.

공유 폴더에 있던 삭제 경로 185개는 다른 기기로 삭제가 전달되지 않도록 Windows PC의 Syncthing에서 개별 파일 경로만 동기화 제외에 추가했다. 기존 제외 항목을 보존하고 폴더 동기화를 재개했다. 동일 경로로 복원한 파일을 다른 기기와 다시 동기화할 때는 해당 경로의 제외 항목을 해제한다. [Syncthing 로컬 동기화 제외](https://docs.syncthing.net/users/ignoring.html)

삭제가 확인된 파일은 189개, 805,717,963바이트다.

<details>
<summary>GitHub 원격 경로</summary>

#### codex/um-gecc-meeting-20261203

커밋 `3bd83d85bdf52c8deadfbc271028005ea2c55147`의 파일을 사용한다.

- `Downloads/UM_GECC_20261203/UM_GECC_English.pdf` → `output/um-gecc-meeting-20261203/download-files/UM_GECC_English_Campus_Final.pdf`
- `Downloads/UM_GECC_20261203/UM_GECC_English.pptx` → `output/um-gecc-meeting-20261203/download-files/UM_GECC_English_Campus_Final.pptx`
- `Downloads/UM_GECC_20261203/UM_GECC_Korean.pptx` → `output/um-gecc-meeting-20261203/download-files/UM_GECC_Korean_Visual_Final.pptx`
- `output/um-gecc-meeting-20261203/download-files/UM_GECC_English_Campus_Final.pptx`
- `output/um-gecc-meeting-20261203/download-files/UM_GECC_Korean_Visual_Final.pptx`
- `output/um-gecc-meeting-20261203/download-files/UM_GECC_English_Visual_Final.pptx`
- `output/um-gecc-meeting-20261203/.reframe-build/UM_GECC_en_fonts.pptx` → `output/um-gecc-meeting-20261203/download-files/UM_GECC_English_Meeting_Ready2.pptx`
- `output/um-gecc-meeting-20261203/download-files/UM_GECC_English_Meeting_Ready2.pptx`
- `output/um-gecc-meeting-20261203/.reframe-build/UM_GECC_ko_fonts.pptx` → `output/um-gecc-meeting-20261203/download-files/UM_GECC_Korean_Meeting_Ready2.pptx`
- `output/um-gecc-meeting-20261203/download-files/UM_GECC_Korean_Meeting_Ready2.pptx`
- `output/um-gecc-meeting-20261203/assets/um-official-logo-reference.pdf`
- `output/um-gecc-meeting-20261203/assets/brain-puzzle-cover.png`
- `output/social-benchmark-20261201/digital-production-v2/career-en-02.png` → `output/um-gecc-meeting-20261203/assets/social-career-en-02.png`
- `output/social-english-ui-fix-20261203/career-en-02.png` → `output/um-gecc-meeting-20261203/assets/social-career-en-02.png`
- `output/um-gecc-meeting-20261203/assets/social-career-en-02.png`
- `output/um-gecc-meeting-20261203/download-files/UM_GECC_English_Campus_Final.pdf`

#### main

커밋 `8a07c32094c16cb878571da014139894e95b6cc7`의 파일을 사용한다.

- `Downloads/FeelGood_한국어_사용설명_제작자료/결과지_기업LAB_플래너_한국어_시연자료.mp4` → `proposal/videos/FeelGood_NUVIA_Adult_Walkthrough_KO_v4.mp4`
- `output/um-gecc-meeting-20261203/assets/hanseo-career-camp-blurred.png` → `proposal/images/hanseo-career-camp-blurred.png`

#### codex/ad-format-fix-20261204

커밋 `9adf6cba2c12731efc72f4c23c3c5a50ce6a54b5`의 파일을 사용한다.

- `output/ad-format-fix-20261204/parent-en-ad-1080x1920.png`
- `output/ad-format-fix-20261204/parent-ko-ad-1080x1920.png`

#### codex/social-publish-20261205

커밋 `043a0fbcb1334fb675bad3ed55587738baf8ddf9`의 파일을 사용한다.

- `output/social-publish-20261204/20261204-a-play-choice-en-03-v2.png`
- `output/social-publish-20261204/20261204-a-play-choice-ko-02-v2.png`
- `output/social-publish-20261204/a-play-choice-ko-02.png` → `output/social-publish-20261204/20261204-a-play-choice-ko-02-v2.png`
- `output/social-publish-20261204/20261204-a-play-choice-en-06-v2.png`
- `output/social-publish-20261204/20261204-a-play-choice-ko-06-v2.png`
- `output/social-publish-20261204/20261204-a-play-choice-ko-03-v3.png`
- `output/social-publish-20261204/20261204-a-play-choice-en-02-v2.png`
- `output/social-publish-20261204/20261204-b-decision-ko-05-v2.png`
- `output/social-publish-20261204/20261204-b-decision-en-05-v2.png`
- `output/social-publish-20261204/20261204-b-decision-ko-03-v2.png`
- `output/social-publish-20261204/20261204-b-decision-ko-01.png`
- `output/social-publish-20261204/b-decision-ko-01.png` → `output/social-publish-20261204/20261204-b-decision-ko-01.png`
- `output/social-publish-20261204/20261204-a-play-choice-en-05-v2.png`
- `output/social-publish-20261204/20261204-b-decision-ko-06-v2.png`
- `output/social-publish-20261204/20261204-a-play-choice-en-01-v2.png`
- `output/social-publish-20261204/20261204-b-decision-en-02-v2.png`
- `output/social-publish-20261204/20261204-b-decision-ko-02-v2.png`
- `output/social-publish-20261204/20261204-a-play-choice-ko-05-v2.png`
- `output/social-publish-20261204/20261204-b-decision-ko-02-v3.png`
- `output/social-publish-20261204/20261204-a-play-choice-ko-04-v2.png`
- `output/social-publish-20261204/20261204-a-play-choice-ko-01.png`
- `output/social-publish-20261204/a-play-choice-ko-01.png` → `output/social-publish-20261204/20261204-a-play-choice-ko-01.png`
- `output/social-publish-20261204/20261204-a-play-choice-en-04-v2.png`
- `output/social-publish-20261204/20261204-b-decision-en-03-v2.png`
- `output/social-publish-20261204/20261204-b-decision-en-06-v2.png`
- `output/social-publish-20261204/20261204-b-decision-en-01-v2.png`
- `output/social-publish-20261204/20261204-b-decision-ko-04-v2.png`
- `output/social-publish-20261204/20261204-b-decision-en-04-v2.png`
- `output/social-publish-20261204/20261204-b-blog-cover-1280x720.png`
- `output/social-publish-20261204/20261204-a-blog-body-1280x720-v2.png`
- `output/social-publish-20261204/20261204-a-blog-cover-1280x720.png`
- `output/social-publish-20261204/20261204-b-blog-body-1280x720-v2.png`

#### codex/social-english-ui-20261203

커밋 `0594d06e9550014f0080a673d39a2e4128884adb`의 파일을 사용한다.

- `output/social-english-ui-fix-20261203/parent-en-04-export.png` → `docs/marketing/assets/20261203-english-ui/parent-en-04-export.png`
- `output/social-english-ui-fix-20261203/parent-en-05.png` → `docs/marketing/assets/20261203-english-ui/parent-en-05.png`
- `output/social-english-ui-fix-20261203/career-en-03.png` → `docs/marketing/assets/20261203-english-ui/career-en-03.png`
- `output/um-gecc-meeting-20261203/assets/social-career-en-03.png` → `docs/marketing/assets/20261203-english-ui/career-en-03.png`
- `output/social-english-ui-fix-20261203/career-en-04.png` → `docs/marketing/assets/20261203-english-ui/career-en-04.png`
- `output/um-gecc-meeting-20261203/assets/social-career-en-04.png` → `docs/marketing/assets/20261203-english-ui/career-en-04.png`

#### codex/social-content-20261130

커밋 `f3eb91e5adc19a38bc540e0ad20921dc666c3574`의 파일을 사용한다.

- `output/social-design-preview-20261201/publish-cards/instagram-2/card-02.png`
- `output/social-design-preview-20261201/publish-cards/instagram-2/card-06.png`
- `output/social-simple-20261201/approved-cards/parent-en/card-02.png`
- `output/social-simple-20261201/approved-cards/parent-en/card-06.png`
- `output/social-design-preview-20261201/publish-cards/instagram-2/card-03.png`
- `output/social-design-preview-20261201/publish-cards/instagram-2/card-05.png`
- `output/social-design-preview-20261201/publish-cards/instagram-2/card-04.png`
- `output/social-simple-20261201/approved-cards/parent-en/card-03.png`
- `output/social-public-refinement-20261130/BLOG_CONTACT_SHEET.png`
- `output/social-simple-20261201/approved-cards/parent-en/card-04.png`
- `output/social-simple-20261201/approved-cards/parent-en/card-05.png`
- `output/social-design-preview-20261201/publish-cards/instagram-2/card-01.png`
- `output/social-live-revision-20261130/photos/application-desk-complete.png`
- `output/social-simple-20261201/approved-cards/essay-en/card-01.png`
- `output/social-design-preview-20261201/publish-cards/instagram-1/card-01.png`
- `output/social-simple-20261201/approved-cards/parent-en/card-01.png`
- `output/social-design-preview-20261201/images/blog-2-body.png`
- `output/social-design-preview-20261201/publish-cards/instagram-1/card-05.png`
- `output/social-design-preview-20261201/images/instagram-2.png`
- `output/social-simple-20261201/reference-preserved/parent-en-board.png`
- `output/social-simple-20261201/approved-cards/essay-en/card-05.png`
- `output/social-design-preview-20261201/images/blog-2-cover.png`
- `output/b2c-marketing-20261130/early-talent-ai/hero.png`
- `output/social-design-preview-20261201/publish-cards/instagram-1/card-03.png`
- `output/social-live-revision-20261130/photos/parent-journal-complete.png`
- `output/social-simple-20261201/approved-cards/essay-en/card-03.png`
- `output/social-benchmark-20261201/public-sample/parent-ko-en-preview.png`
- `output/b2c-marketing-20261130/early-talent-ai/card-full-05.png`
- `output/social-design-preview-20261201/images/blog-1-body.png`
- `output/social-simple-20261201/reference-preserved/essay-en-board.png`
- `output/social-public-refinement-20261130/instagram/my-path-ko/card-06.png`
- `output/social-public-refinement-20261130/instagram/early-talent-ai-en/card-06.png`
- `output/social-public-refinement-20261130/instagram/institution-cover-letter-ko/card-06.png`
- `output/social-public-refinement-20261130/instagram/early-talent-ai-ko/card-06.png`
- `output/social-public-refinement-20261130/instagram/institution-cover-letter-en/card-06.png`
- `output/social-design-preview-20261201/images/instagram-1.png`
- `output/b2c-marketing-20261130/early-talent-ai/card-full-02.png`
- `output/social-public-refinement-20261130/instagram/ai-cover-letter-en/card-01.png`
- `output/social-public-refinement-20261130/instagram/ai-cover-letter-ko/card-01.png`
- `output/social-design-preview-20261201/publish-cards/instagram-1/card-06.png`
- `output/b2c-marketing-20261130/ai-cover-letter/hero.png`
- `output/b2c-marketing-20261130/institution-cover-letter/hero.png` → `output/b2c-marketing-20261130/ai-cover-letter/hero.png`
- `output/b2c-marketing-20261130/international-strengths-en/hero.png` → `output/b2c-marketing-20261130/ai-cover-letter/hero.png`
- `output/social-simple-20261201/approved-cards/essay-en/card-06.png`
- `output/social-design-preview-20261201/images/blog-1-cover.png`
- `output/social-live-revision-20261130/photos/parent-activity-complete.png`
- `output/social-design-preview-20261201/publish-cards/instagram-1/card-04.png`
- `output/social-design-preview-20261201/publish-cards/instagram-1/card-02.png`
- `output/social-public-refinement-20261130/early-talent-ai-ko-contact.png`
- `output/social-simple-20261201/approved-cards/essay-en/card-04.png`
- `output/b2c-marketing-20261130/international-strengths-en/card-full-02.png`
- `output/b2c-marketing-20261130/institution-cover-letter/card-full-02.png`
- `output/social-simple-20261201/approved-cards/essay-en/card-02.png`
- `output/b2c-marketing-20261130/ai-cover-letter/card-full-02.png`
- `output/social-live-revision-20261130/photos/application-discussion-complete.png`
- `output/social-public-refinement-20261130/instagram/early-talent-ai-en/card-02.png`
- `output/social-public-refinement-20261130/instagram/early-talent-ai-ko/card-02.png`
- `output/social-public-refinement-20261130/assets/early-talent-ai/cover.png`
- `output/b2c-marketing-20261130/early-talent-ai/card-full-04.png`
- `output/social-public-refinement-20261130/instagram/early-talent-ai-en/card-04.png`
- `output/b2c-marketing-20261130/early-talent-ai/card-full-01.png`
- `output/social-public-refinement-20261130/instagram/early-talent-ai-ko/card-04.png`
- `output/social-public-refinement-20261130/instagram/ai-cover-letter-en/card-03.png`
- `output/social-public-refinement-20261130/instagram/institution-cover-letter-en/card-02.png`
- `output/social-public-refinement-20261130/instagram/ai-cover-letter-ko/card-03.png`
- `output/b2c-marketing-20261130/international-strengths-en/card-full-05.png`
- `output/social-public-refinement-20261130/institution-cover-letter-en-contact.png`
- `output/social-public-refinement-20261130/instagram/early-talent-ai-ko/card-03.png`
- `output/social-public-refinement-20261130/instagram/ai-cover-letter-en/card-05.png`
- `output/social-public-refinement-20261130/instagram/my-path-ko/card-02.png`
- `output/social-public-refinement-20261130/instagram/institution-cover-letter-ko/card-02.png`
- `output/b2c-marketing-20261130/institution-cover-letter/card-full-05.png`
- `output/social-public-refinement-20261130/instagram/ai-cover-letter-ko/card-05.png`
- `output/b2c-marketing-20261130/ai-cover-letter/card-full-05.png`
- `output/social-public-refinement-20261130/instagram/early-talent-ai-en/card-03.png`
- `output/b2c-marketing-20261130/early-talent-ai/blog-cover.png`
- `output/social-public-refinement-20261130/ai-cover-letter-ko-contact.png`
- `output/b2c-marketing-20261130/my-path-blog/blog-cover.png`
- `output/social-public-refinement-20261130/instagram/early-talent-ai-en/card-01.png`
- `output/social-public-refinement-20261130/instagram/early-talent-ai-ko/card-01.png`
- `output/b2c-marketing-20261130/international-strengths-en/card-full-04.png`
- `output/b2c-marketing-20261130/institution-cover-letter/card-full-04.png`
- `output/b2c-marketing-20261130/ai-cover-letter/card-full-04.png`
- `output/social-public-refinement-20261130/instagram/institution-cover-letter-en/card-03.png`
- `output/social-public-refinement-20261130/instagram/my-path-ko/card-03.png`
- `output/social-public-refinement-20261130/instagram/institution-cover-letter-ko/card-03.png`
- `output/b2c-marketing-20261130/early-talent-ai/card-full-03.png`
- `output/social-public-refinement-20261130/instagram/institution-cover-letter-ko/card-04.png`
- `output/social-public-refinement-20261130/instagram/my-path-ko/card-04.png`
- `output/social-public-refinement-20261130/instagram/institution-cover-letter-en/card-04.png`
- `output/b2c-marketing-20261130/institution-cover-letter/card-full-01.png`
- `output/b2c-marketing-20261130/international-strengths-en/card-full-01.png`
- `output/b2c-marketing-20261130/ai-cover-letter/card-full-01.png`
- `output/b2c-marketing-20261130/early-talent-ai/card-full-06.png`
- `output/b2c-marketing-20261130/institution-cover-letter/blog-cover.png`
- `output/b2c-marketing-20261130/international-strengths-en/blog-cover.png`
- `output/b2c-marketing-20261130/ai-cover-letter/blog-cover.png`
- `output/social-public-refinement-20261130/instagram/institution-cover-letter-en/card-05.png`
- `output/social-public-refinement-20261130/assets/institution-cover-letter/cover.png`
- `output/social-public-refinement-20261130/instagram/my-path-ko/card-05.png`
- `output/social-public-refinement-20261130/instagram/institution-cover-letter-ko/card-05.png`
- `output/social-public-refinement-20261130/instagram/ai-cover-letter-ko/card-06.png`
- `output/social-public-refinement-20261130/instagram/ai-cover-letter-en/card-06.png`
- `output/social-public-refinement-20261130/instagram/institution-cover-letter-en/card-01.png`
- `output/social-public-refinement-20261130/instagram/institution-cover-letter-ko/card-01.png`
- `output/social-public-refinement-20261130/instagram/my-path-ko/card-01.png`
- `output/social-public-refinement-20261130/instagram/ai-cover-letter-en/card-02.png`
- `output/social-public-refinement-20261130/instagram/ai-cover-letter-ko/card-02.png`
- `output/social-public-refinement-20261130/instagram/early-talent-ai-en/card-05.png`
- `output/social-public-refinement-20261130/instagram/early-talent-ai-ko/card-05.png`
- `output/b2c-marketing-20261130/international-strengths-en/contact-sheet-full.png`
- `output/b2c-marketing-20261130/international-strengths-en/card-full-06.png`
- `output/b2c-marketing-20261130/institution-cover-letter/card-full-06.png`
- `output/b2c-marketing-20261130/ai-cover-letter/card-full-06.png`
- `output/b2c-marketing-20261130/international-strengths-en/card-full-03.png`
- `output/b2c-marketing-20261130/institution-cover-letter/card-full-03.png`
- `output/b2c-marketing-20261130/ai-cover-letter/card-full-03.png`
- `output/social-live-revision-20261130/my-path-blog/blog-cover.png`
- `output/social-public-refinement-20261130/instagram/ai-cover-letter-en/card-04.png`

</details>

### 이전 영상 제작 도구 복구용 배포 파일

- [matplotlib 3.11.2](https://files.pythonhosted.org/packages/04/93/0d239bde12b308262265c2d98909b2f0ecad2b5deeae96241642e822e9c7/matplotlib-3.11.2-cp312-cp312-win_amd64.whl) · `matplotlib-3.11.2-cp312-cp312-win_amd64.whl` · SHA-256 `c5c1c68ee401fc98271263410f0e5ce88285abacf7627132914e8adf3d70ff43`
- [mediapipe 1.2.3](https://files.pythonhosted.org/packages/a8/b8/e1b66b6adc856a2af7b995d69ddebee73a0368b95f1f2361aed2cd6f9748/mediapipe-1.2.3-py3-none-win_amd64.whl) · `mediapipe-1.2.3-py3-none-win_amd64.whl` · SHA-256 `2e2ebc8ae2c11ae032753bc3cafad5142ef0b755448509122bc6c1442bd19676`
- [numpy 2.5.5](https://files.pythonhosted.org/packages/d1/71/b1ce51834c21020d189332979d38ba7350eb6cd7ca8c8ec424a663b0ca6f/numpy-2.5.5-cp312-cp312-win_amd64.whl) · `numpy-2.5.5-cp312-cp312-win_amd64.whl` · SHA-256 `919eb420662b0b4ba34889df503f3d5329775b0c1d5f7e5f5af4fba8315b1e30`
- [opencv-contrib-python 5.1.0.95](https://files.pythonhosted.org/packages/08/25/44cfef9bed5a9ff04ef607c8958cd0849dcbfe14731705dc6846806e1e69/opencv_contrib_python-5.1.0.95-cp37-abi3-win_amd64.whl) · `opencv_contrib_python-5.1.0.95-cp37-abi3-win_amd64.whl` · SHA-256 `327eb8c6399eb4bf71868c8fc0431c3b984bb444962d5ed958656d8c7b4bdbf6`
- [pillow 13.0.0](https://files.pythonhosted.org/packages/ff/cd/73a79ecdc822076002eb24b5e1e4a530b0bb5310fcb6d239abbec877110b/pillow-13.0.0-cp312-cp312-win_amd64.whl) · `pillow-13.0.0-cp312-cp312-win_amd64.whl` · SHA-256 `ff3fe9eb621fbb9db4c4be33ab946f6bac5f98ab50ca8d3260503653656c961b`
- [imageio-ffmpeg 0.8.2](https://files.pythonhosted.org/packages/d9/07/73b19acba7237928a8199c5526d9370b842bf51db457c4cbe835d7d2b9cd/imageio_ffmpeg-0.8.2-py3-none-win_amd64.whl) · `imageio_ffmpeg-0.8.2-py3-none-win_amd64.whl` · SHA-256 `c5d528e1daa9c17c71d7a600c31e1a0983ca739a20dd014159b2b7431b0b1ea7`
