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

## 2026-12-16 NUVIA 이전 미리보기 이미지 중복 정리

후속 빌드나 소스가 보존된 이전 검수용 임시 미리보기 14곳의 이미지 1,274개를 정리했다. 삭제 파일은 [NUVIA GitHub 보관 커밋](https://github.com/FEELGOOD-Co-LTD/nuvia/tree/89e86dbaae2630579390ac5f84ecb104b4252a47/apps/shell/public/planner-account/assets/nuvia) 및 남겨 둔 작업 사본과 SHA-256이 일치했다. 소스, 후속 빌드, 검수 결과와 로그를 보존했다. 삭제된 이미지가 필요한 경우 GitHub의 대응 파일을 이전 검수 폴더의 같은 이미지 상대 경로에 복원한다.

오래된 파일 보기 임시 사본은 SHA-256이 동일한 로컬 사본을 한 벌씩 유지하고 중복 8개를 정리했다. 전체 삭제는 1,282개, 1,179,241,535바이트다.

<details>
<summary>이전 미리보기와 후속 사본</summary>

- `account-history-candidate` (91개), 후속 사본 `account-history-after`
- `activity-goal-release-build` (91개), 후속 사본 `activity-goal-final-build`
- `activity-partial-save-build` (91개), 후속 사본 `activity-partial-save-recovery-build`
- `approved-recommendations-candidate` (91개), 후속 사본 `after-approved-cards`
- `compact-dialogs-build` (91개), 후속 사본 `compact-dialogs-final`
- `daily-reading-note-build` (91개), 후속 사본 `daily-reading-note-final`
- `followup-integration-build` (91개), 후속 사본 `followup-integration`
- `homework-time-controls-candidate` (91개), 후속 사본 `timing-controls-source`
- `mission-detail-candidate` (91개), 후속 사본 `mission-detail-source`
- `museum-depth-preview` (91개), 후속 사본 `museum-wall-final`
- `museum-wall-preview` (91개), 후속 사본 `museum-wall-final`
- `prepared-homework-candidate` (91개), 후속 사본 `prepared-homework-final`
- `reading-curation-build` (91개), 후속 사본 `reading-curation-final`
- `today-suggestions-build` (91개), 후속 사본 `today-suggestions-final`

</details>

<details>
<summary>이미지별 GitHub 복구 경로</summary>

- `assets/nuvia/activities/adult-deep-work.webp` → `apps/shell/public/planner-account/assets/nuvia/activities/adult-deep-work.webp` · SHA-256 `0c6cc58c3357a15f40246560d6a161e531a1aaacc49854d873a36aca7a3b9abf`
- `assets/nuvia/activities/adult-fitness.webp` → `apps/shell/public/planner-account/assets/nuvia/activities/adult-fitness.webp` · SHA-256 `92b87dca5e504962be29655a77d258b72a7208aad5d5d07e8fc60225df64161d`
- `assets/nuvia/activities/adult-household.webp` → `apps/shell/public/planner-account/assets/nuvia/activities/adult-household.webp` · SHA-256 `cc645c0f4ca53af3c141e24cd1deb25ede2f46364cd607186d3edfa4da7723cd`
- `assets/nuvia/activities/adult-meeting.webp` → `apps/shell/public/planner-account/assets/nuvia/activities/adult-meeting.webp` · SHA-256 `7eb495b2c0f86586a4a83826fc463bf01630827cfbdab5e718548c0d15a9ab0a`
- `assets/nuvia/activities/art-palette.webp` → `apps/shell/public/planner-account/assets/nuvia/activities/art-palette.webp` · SHA-256 `a8aed08edff81b39cfe7e3f10347b9a58f417c2705dc69b141b7533292805a5e`
- `assets/nuvia/activities/english-speech.webp` → `apps/shell/public/planner-account/assets/nuvia/activities/english-speech.webp` · SHA-256 `dff205c943f5d32ae6cc2c6e08e668cbbc684977f7a247b9c02482ef7fec4657`
- `assets/nuvia/activities/exercise-rope.webp` → `apps/shell/public/planner-account/assets/nuvia/activities/exercise-rope.webp` · SHA-256 `accc097db976c3d600ac399026f745039073d1624c9817d7fc2dfff838ce5cc2`
- `assets/nuvia/activities/math-notebook.webp` → `apps/shell/public/planner-account/assets/nuvia/activities/math-notebook.webp` · SHA-256 `fe7c5ea56237fc9321b9186b9679c70a92a4346cef60b7541b9a744c1ba1758a`
- `assets/nuvia/activities/piano-practice.webp` → `apps/shell/public/planner-account/assets/nuvia/activities/piano-practice.webp` · SHA-256 `c1d6ca92a59fdcd203408035dd73c6135149dd5e0ad6b5451a8885a85e643c36`
- `assets/nuvia/activities/reading-book.webp` → `apps/shell/public/planner-account/assets/nuvia/activities/reading-book.webp` · SHA-256 `b057c6e25f8324f03d16e512d2b76beece18b20662eb48ec92daf4e0b98b0d89`
- `assets/nuvia/activities/rest-mug.webp` → `apps/shell/public/planner-account/assets/nuvia/activities/rest-mug.webp` · SHA-256 `fc7fdadad8aac8594f1ef0a8e84b1da4188045fd1e5f2fd2b8fb6de69eb5838f`
- `assets/nuvia/activities/study-backpack.webp` → `apps/shell/public/planner-account/assets/nuvia/activities/study-backpack.webp` · SHA-256 `87326a8c2695ca894ebf18594f6178cb53449966fabb150d89e409dfb6813b8f`
- `assets/nuvia/activities/teen-music.webp` → `apps/shell/public/planner-account/assets/nuvia/activities/teen-music.webp` · SHA-256 `b4f3fbffcdd2c59c8bd79c7abde0947576b88064a8d0b046b9fac203885a1654`
- `assets/nuvia/activities/teen-sport.webp` → `apps/shell/public/planner-account/assets/nuvia/activities/teen-sport.webp` · SHA-256 `c9a637437877527eb2133bb4dceea5e45702db6dee81d88654108e7b140d636c`
- `assets/nuvia/activities/teen-study.webp` → `apps/shell/public/planner-account/assets/nuvia/activities/teen-study.webp` · SHA-256 `34ddcf30e5ad7d48924f10673cc450fa69d8355e38aed9b94e884cd11d984552`
- `assets/nuvia/activities/teen-travel.webp` → `apps/shell/public/planner-account/assets/nuvia/activities/teen-travel.webp` · SHA-256 `fbdb0afa2e10e5a5714705f4b432df8d4f1c5d8dee08208748eaa43fd629bf5e`
- `assets/nuvia/galleries/achievement-nano-empty-shelves.webp` → `apps/shell/public/planner-account/assets/nuvia/galleries/achievement-nano-empty-shelves.webp` · SHA-256 `9368fddc28ec63bd8314a3348ae49a57f1ae892186e03a6cd56e71d9a81e7b65`
- `assets/nuvia/galleries/achievement-nano-primary.webp` → `apps/shell/public/planner-account/assets/nuvia/galleries/achievement-nano-primary.webp` · SHA-256 `b5dbc7a7cdf06e4991af0e4f116dafad45becc1b313dbd54c34ef74824d629b9`
- `assets/nuvia/galleries/achievement.webp` → `apps/shell/public/planner-account/assets/nuvia/galleries/achievement.webp` · SHA-256 `00d0b135378a916b9d490bfb5f5736c643d69415a8ffc1cb2ffb8acedefd1665`
- `assets/nuvia/galleries/depth-review/reading.webp` → `apps/shell/public/planner-account/assets/nuvia/galleries/depth-review/reading.webp` · SHA-256 `87e58323634dbcb956fa94dcc5c55dd7fdba59b6e007a31182073f356c8dde4d`
- `assets/nuvia/galleries/depth-review/strategy.webp` → `apps/shell/public/planner-account/assets/nuvia/galleries/depth-review/strategy.webp` · SHA-256 `66eea48dfe64e6059449446dc9df36d3189112172b0e66cafb01e78ca1618eeb`
- `assets/nuvia/galleries/growth-nano-primary.webp` → `apps/shell/public/planner-account/assets/nuvia/galleries/growth-nano-primary.webp` · SHA-256 `cf85c67e5035cddb19cddba7c9b8316dda897029435a4692a5cb4f6bbfc840cd`
- `assets/nuvia/galleries/growth-nano-revised.webp` → `apps/shell/public/planner-account/assets/nuvia/galleries/growth-nano-revised.webp` · SHA-256 `5580334e415870801830aaf03ca84588f33bb9021780a4d3d24f5cca634f7d57`
- `assets/nuvia/galleries/growth.webp` → `apps/shell/public/planner-account/assets/nuvia/galleries/growth.webp` · SHA-256 `f8e6b6a39d31ccbf61b2105a52f14623c07555435db927cb79d8eda93d340d31`
- `assets/nuvia/galleries/health-nano-primary.webp` → `apps/shell/public/planner-account/assets/nuvia/galleries/health-nano-primary.webp` · SHA-256 `c459de3a6eb8ba995f37b0adc6027b44e9574bf4fe58e3179340ee0029210b48`
- `assets/nuvia/galleries/health-nano-revised.webp` → `apps/shell/public/planner-account/assets/nuvia/galleries/health-nano-revised.webp` · SHA-256 `4284eaf989091a155f71db64543aa1e4530ee8f0619913b2ff84f4a4c524fa37`
- `assets/nuvia/galleries/health.webp` → `apps/shell/public/planner-account/assets/nuvia/galleries/health.webp` · SHA-256 `458512baf77ac1af500b2bb20260665a1c294c1e329dde7a2926acc6a1aed420`
- `assets/nuvia/galleries/learning-nano-primary.webp` → `apps/shell/public/planner-account/assets/nuvia/galleries/learning-nano-primary.webp` · SHA-256 `43e01e54166438034f81cbf2b0d03d6111ee5fc2a7eb1b3d77612961f475d4cd`
- `assets/nuvia/galleries/learning-nano-revised.webp` → `apps/shell/public/planner-account/assets/nuvia/galleries/learning-nano-revised.webp` · SHA-256 `28fcf8186291724db40d2d36acae9c6fd58160f0cb9a54fccef5fa0b89a84adc`
- `assets/nuvia/galleries/learning.webp` → `apps/shell/public/planner-account/assets/nuvia/galleries/learning.webp` · SHA-256 `08dd613b609820fa0fe8c619dafe32ba61696b68e6225720b3566eb176e9993c`
- `assets/nuvia/galleries/lobby-nano-primary.webp` → `apps/shell/public/planner-account/assets/nuvia/galleries/lobby-nano-primary.webp` · SHA-256 `8c3cc3420d4398d92ed2493938d962df8047f5ec980e794618e917c08c419eb6`
- `assets/nuvia/galleries/lobby.webp` → `apps/shell/public/planner-account/assets/nuvia/galleries/lobby.webp` · SHA-256 `97ed8189bf5fc7806b8fcf855e60a2d1553b0de3b317ebdfb40082721b3c7406`
- `assets/nuvia/galleries/memories-nano-primary.webp` → `apps/shell/public/planner-account/assets/nuvia/galleries/memories-nano-primary.webp` · SHA-256 `58c130e14ef0ed10df560b95caf75107e12fdebacd4ab6df386972e817df3ec7`
- `assets/nuvia/galleries/memories.webp` → `apps/shell/public/planner-account/assets/nuvia/galleries/memories.webp` · SHA-256 `e64b87cc6d26bd5c0549ac73311e094130109ff10465cc34a426253683ac7644`
- `assets/nuvia/galleries/museum-nano-front-open.webp` → `apps/shell/public/planner-account/assets/nuvia/galleries/museum-nano-front-open.webp` · SHA-256 `82ab4d3361843ff78324e2ab2561fbc856b5fd4655b54f8a59c58d24c89e5c21`
- `assets/nuvia/galleries/museum-nano-front.webp` → `apps/shell/public/planner-account/assets/nuvia/galleries/museum-nano-front.webp` · SHA-256 `a7f50a125e02c7c082bf7ad7f4f7f3b17962fba3750dfe1dce7b8f4310cab60f`
- `assets/nuvia/galleries/reading-nano-empty-shelves.webp` → `apps/shell/public/planner-account/assets/nuvia/galleries/reading-nano-empty-shelves.webp` · SHA-256 `bac3d6899569a87f974ebb0c308728d66fa92e05315e3dd1f2e69714fcac3bf4`
- `assets/nuvia/galleries/reading-nano-primary.webp` → `apps/shell/public/planner-account/assets/nuvia/galleries/reading-nano-primary.webp` · SHA-256 `372ca6b605af3c04d72707540a1a020f328cafeb0c8aea9e20a228b65873ed48`
- `assets/nuvia/galleries/reading.webp` → `apps/shell/public/planner-account/assets/nuvia/galleries/reading.webp` · SHA-256 `c75fba098aa9c8a84ccf25f487863bca90f52249c54b0fe59027db904ea736d7`
- `assets/nuvia/galleries/strategy-nano-primary.webp` → `apps/shell/public/planner-account/assets/nuvia/galleries/strategy-nano-primary.webp` · SHA-256 `f9c8d951517c53907325a911cb044ae3af48838091152c472d88c7d1d5e7fab8`
- `assets/nuvia/galleries/strategy.webp` → `apps/shell/public/planner-account/assets/nuvia/galleries/strategy.webp` · SHA-256 `f8c4c6710393757031b5fb48f97232ee869345f9a63f0e57cde5440d26b6e806`
- `assets/nuvia/galleries/talent-nano-primary.webp` → `apps/shell/public/planner-account/assets/nuvia/galleries/talent-nano-primary.webp` · SHA-256 `cfd952ab0f6c69ae4dc5bdd50cbb66c19abbcc9fb960a4a8ce3248ad07fc389d`
- `assets/nuvia/galleries/talent-nano-revised.webp` → `apps/shell/public/planner-account/assets/nuvia/galleries/talent-nano-revised.webp` · SHA-256 `c39bf7cb6ccd7d634f01f7e9ea4cc2ee5b73fce4418828cef849c416547f968b`
- `assets/nuvia/galleries/talent.webp` → `apps/shell/public/planner-account/assets/nuvia/galleries/talent.webp` · SHA-256 `cfee8fdfd3c3e31169e17ffa242ae2d539c9633b1f025516aa4fb524bf071f94`
- `assets/nuvia/objects/check-scroll.webp` → `apps/shell/public/planner-account/assets/nuvia/objects/check-scroll.webp` · SHA-256 `1b761397fe2f6df695111c6414c7631f9f45d33cf506208b67de189d8ee59d6c`
- `assets/nuvia/objects/focus-lens.webp` → `apps/shell/public/planner-account/assets/nuvia/objects/focus-lens.webp` · SHA-256 `b7e1f825c69040244948a400e63ffd9bdc84263543e266c1767ecc431206c4c2`
- `assets/nuvia/objects/plan-compass.webp` → `apps/shell/public/planner-account/assets/nuvia/objects/plan-compass.webp` · SHA-256 `22eac0fc8b5c46de06fdca892e42849aefd290c061bac30ad40b3a13454dc519`
- `assets/nuvia/objects/recover-crystal.webp` → `apps/shell/public/planner-account/assets/nuvia/objects/recover-crystal.webp` · SHA-256 `61e78074b3f5f4e2b764099047efc6cd52e029fc3b00b6f7a89d9fdcdb448910`
- `assets/nuvia/objects/start-key-nano-clean.webp` → `apps/shell/public/planner-account/assets/nuvia/objects/start-key-nano-clean.webp` · SHA-256 `46b25f9d515eea8a6dfd7261efe13c407609e76649552fb84a14c859b9850836`
- `assets/nuvia/objects/start-key.webp` → `apps/shell/public/planner-account/assets/nuvia/objects/start-key.webp` · SHA-256 `41673f753134c35da4ca27ccf86e41790149fa7057a7376e7974569b7419ec19`
- `assets/nuvia/objects/time-hourglass.webp` → `apps/shell/public/planner-account/assets/nuvia/objects/time-hourglass.webp` · SHA-256 `a7b3d460bc142be3b29295b9348857785eda7d4972181d47551270c82a3648e5`
- `assets/nuvia/profiles/a-focus.webp` → `apps/shell/public/planner-account/assets/nuvia/profiles/a-focus.webp` · SHA-256 `3c60ed305594cd849e5ece20f359244dd26d0eb331409b3112f679cd040d472c`
- `assets/nuvia/profiles/p-plan.webp` → `apps/shell/public/planner-account/assets/nuvia/profiles/p-plan.webp` · SHA-256 `332e0e1a0205089003a88f14ead198fd236a890762f27c91e31cd4f5e730bd1d`
- `assets/nuvia/profiles/q-steps.webp` → `apps/shell/public/planner-account/assets/nuvia/profiles/q-steps.webp` · SHA-256 `9e95e4660fc6c503333708522a5ebf849e50ea42df79e34ae6aa3b48582a86b6`
- `assets/nuvia/profiles/s-connections.webp` → `apps/shell/public/planner-account/assets/nuvia/profiles/s-connections.webp` · SHA-256 `69cdd5702adcb5cb2c1c28b464d96d2539e205a9f308d39f1e737672497323aa`
- `assets/nuvia/scenes/a-schedule-board-nano.jpg` → `apps/shell/public/planner-account/assets/nuvia/scenes/a-schedule-board-nano.jpg` · SHA-256 `018fe0fbf3100f224bf40985b756f9f32382ff0028499033a75e8dc1d7b3ab20`
- `assets/nuvia/scenes/adult-a-focus-room-1530x2720.webp` → `apps/shell/public/planner-account/assets/nuvia/scenes/adult-a-focus-room-1530x2720.webp` · SHA-256 `fc003ef3c9c020562b9d288c0108081d13e8062d050dc2f4f62f5f6e1f3b925d`
- `assets/nuvia/scenes/adult-my-day-room-1530x2720.webp` → `apps/shell/public/planner-account/assets/nuvia/scenes/adult-my-day-room-1530x2720.webp` · SHA-256 `3dd79710bf6c3cc3089312c2693a06695ba9adf8702d26a056d04646345bb582`
- `assets/nuvia/scenes/elementary-a-focus-room-1530x2720.webp` → `apps/shell/public/planner-account/assets/nuvia/scenes/elementary-a-focus-room-1530x2720.webp` · SHA-256 `f4a1064919ca1899ffb99e4ba4ff6009c7718e587954ce7ecb7461a8a86fbe59`
- `assets/nuvia/scenes/elementary-my-day-room-1530x2720.webp` → `apps/shell/public/planner-account/assets/nuvia/scenes/elementary-my-day-room-1530x2720.webp` · SHA-256 `677dfd09b712a60406e428cc23fdee6df5e4fe8599671ea5a1526716b9c46c62`
- `assets/nuvia/scenes/first-week-world-nano-banana.jpg` → `apps/shell/public/planner-account/assets/nuvia/scenes/first-week-world-nano-banana.jpg` · SHA-256 `392d1462225ba3daf3c703b67fa448d8f32808f342183e37e1aa710a9eb3337d`
- `assets/nuvia/scenes/home-entry-2p5d.webp` → `apps/shell/public/planner-account/assets/nuvia/scenes/home-entry-2p5d.webp` · SHA-256 `d07169dbc6a2b50d5dc43bdc492cea478d4e6e2dfb5f91d97401cceaa3c1258b`
- `assets/nuvia/scenes/map-plinth.webp` → `apps/shell/public/planner-account/assets/nuvia/scenes/map-plinth.webp` · SHA-256 `c11148748474e6410f88bf706a0c7e143327ee9a9ee39ac97b3bbdd7ea6801a6`
- `assets/nuvia/scenes/museum-stage.webp` → `apps/shell/public/planner-account/assets/nuvia/scenes/museum-stage.webp` · SHA-256 `b1c30851c53e63a4bb4bade9d25bdbeb33ac926a152a57a10cbfcb76fc1264bd`
- `assets/nuvia/scenes/nano-banana-s-world-map.jpg` → `apps/shell/public/planner-account/assets/nuvia/scenes/nano-banana-s-world-map.jpg` · SHA-256 `2eb82355ff8c8b70d3a13dc34db7c5a5acde88cb197ba81a454bd8698d006f7c`
- `assets/nuvia/scenes/teen-a-focus-room-1530x2720.webp` → `apps/shell/public/planner-account/assets/nuvia/scenes/teen-a-focus-room-1530x2720.webp` · SHA-256 `1bd42c1433206c5e0996d4d3072511842e67e30dd04b3466739b0a15f59e5565`
- `assets/nuvia/scenes/teen-my-day-room-1530x2720.webp` → `apps/shell/public/planner-account/assets/nuvia/scenes/teen-my-day-room-1530x2720.webp` · SHA-256 `7738352574dc4397942ad3d3983584c81524ec87847a3a43a2ce43371f8875f0`
- `assets/nuvia/scenes/today-space-nano-banana-map.webp` → `apps/shell/public/planner-account/assets/nuvia/scenes/today-space-nano-banana-map.webp` · SHA-256 `c16b453f60be7b003d52e88cab7b0d8c7e76ffa725ca1fe4ae636b565afdf7ec`
- `assets/nuvia/surfaces/bar-wide-ivory.webp` → `apps/shell/public/planner-account/assets/nuvia/surfaces/bar-wide-ivory.webp` · SHA-256 `5431fdad72d22474f6fd472adf2e966ec7773e893fa84f3f4ad8c8a227f53a74`
- `assets/nuvia/surfaces/btn-angled-apricot.webp` → `apps/shell/public/planner-account/assets/nuvia/surfaces/btn-angled-apricot.webp` · SHA-256 `ec5ae726f652b54c62b24dd4365c3e59a5fdfece5bdd8f951447c623789ea229`
- `assets/nuvia/surfaces/btn-angled-blue.webp` → `apps/shell/public/planner-account/assets/nuvia/surfaces/btn-angled-blue.webp` · SHA-256 `68f12f6cc6eedb2a7b3d2dfda23222347c13b6f0d32111bb69d8f91cb7a8c21b`
- `assets/nuvia/surfaces/btn-angled-ivory.webp` → `apps/shell/public/planner-account/assets/nuvia/surfaces/btn-angled-ivory.webp` · SHA-256 `2e5be58d41a012a0fefa7760e19e91789eca280138e1f4fd560331bad14133b8`
- `assets/nuvia/surfaces/btn-angled-sage.webp` → `apps/shell/public/planner-account/assets/nuvia/surfaces/btn-angled-sage.webp` · SHA-256 `a218c62ea54361374446ed8383e24c4b95d4e61acf6474ac8fe42c9b5c796c30`
- `assets/nuvia/surfaces/btn-angled-slate.webp` → `apps/shell/public/planner-account/assets/nuvia/surfaces/btn-angled-slate.webp` · SHA-256 `e4b22d95b8863cacfdb5067f18b2a02bf5f227b861b3ca687ff8426af21e5709`
- `assets/nuvia/surfaces/btn-apricot.webp` → `apps/shell/public/planner-account/assets/nuvia/surfaces/btn-apricot.webp` · SHA-256 `437aabc611ab9a127b133a35be59e24a145a7886fdfae5ac5c79a3bfd9362c7b`
- `assets/nuvia/surfaces/btn-disabled-stone.webp` → `apps/shell/public/planner-account/assets/nuvia/surfaces/btn-disabled-stone.webp` · SHA-256 `4b9f4f42d5fa280e4cf651e9ff3b6f81a6d7451b418451e812122ea940322943`
- `assets/nuvia/surfaces/btn-feelgood-blue-soft.webp` → `apps/shell/public/planner-account/assets/nuvia/surfaces/btn-feelgood-blue-soft.webp` · SHA-256 `26ce76130a4fe6f6c9a870bca25b46d005db83164d8dbe62876adcb7d1829584`
- `assets/nuvia/surfaces/btn-feelgood-slate.webp` → `apps/shell/public/planner-account/assets/nuvia/surfaces/btn-feelgood-slate.webp` · SHA-256 `49814b7e5d8de5e6b660f6a486a1ebadcedb89ef4cbc0aa2fc95d763c6a3c9a0`
- `assets/nuvia/surfaces/btn-ivory.webp` → `apps/shell/public/planner-account/assets/nuvia/surfaces/btn-ivory.webp` · SHA-256 `a9718e49c1960f54b32ad13236624b1decf4f8fb1371cf22907a5b54c788905f`
- `assets/nuvia/surfaces/btn-sage.webp` → `apps/shell/public/planner-account/assets/nuvia/surfaces/btn-sage.webp` · SHA-256 `1a466831c99be9b91e1385178037f924c3310ebb3f1f53fdea190b356c3bbee2`
- `assets/nuvia/surfaces/chip-ivory-blue.webp` → `apps/shell/public/planner-account/assets/nuvia/surfaces/chip-ivory-blue.webp` · SHA-256 `d2f4b8a12a84a7c750e269e83375ae3a66549dcdfa33947d08f8116da1d1879b`
- `assets/nuvia/surfaces/chip-ivory-square.webp` → `apps/shell/public/planner-account/assets/nuvia/surfaces/chip-ivory-square.webp` · SHA-256 `4035fae187c7fd9ea2b76e253b0c0acbadb0a8ad36e92befbb53949518ab244a`
- `assets/nuvia/surfaces/panel-tall-ivory.webp` → `apps/shell/public/planner-account/assets/nuvia/surfaces/panel-tall-ivory.webp` · SHA-256 `489ac8395c1dd2dd66ae9676544301cb104aa74710ad66d3dfd7ab227786d5c3`
- `assets/nuvia/surfaces/reading-activity-popup-front.webp` → `apps/shell/public/planner-account/assets/nuvia/surfaces/reading-activity-popup-front.webp` · SHA-256 `38f57272343a54b373dc365444c5e421f95dc7dd5d0a2ee8bfa102df90217a0e`
- `assets/nuvia/surfaces/weekday-fri-slate.webp` → `apps/shell/public/planner-account/assets/nuvia/surfaces/weekday-fri-slate.webp` · SHA-256 `6a194ca81aa21f0c84923e0b669edb25a03aa3b7bb1530e9e8774f3f7b11369d`
- `assets/nuvia/surfaces/weekday-mon-blue.webp` → `apps/shell/public/planner-account/assets/nuvia/surfaces/weekday-mon-blue.webp` · SHA-256 `dc439bfb6ec7a9013f18e881f54b4b49d3da9527d9304fb655c705a362f6d02f`
- `assets/nuvia/surfaces/weekday-sat-pink.webp` → `apps/shell/public/planner-account/assets/nuvia/surfaces/weekday-sat-pink.webp` · SHA-256 `6700c9ed9ee2b327d303e2d6ce342b9fe44d10a80ef35ac4c259c0f3440bac01`
- `assets/nuvia/surfaces/weekday-sun-ivory.webp` → `apps/shell/public/planner-account/assets/nuvia/surfaces/weekday-sun-ivory.webp` · SHA-256 `9584ddce0f5544ec2064b814eda1ffff1a68b2f40f49d48fe4eb41b2f43f5c75`
- `assets/nuvia/surfaces/weekday-thu-lavender.webp` → `apps/shell/public/planner-account/assets/nuvia/surfaces/weekday-thu-lavender.webp` · SHA-256 `4438d4fa76b8a78cdc60c6fa012d1338ad76603a6fedb906882ac0f8534f7c57`
- `assets/nuvia/surfaces/weekday-tue-apricot.webp` → `apps/shell/public/planner-account/assets/nuvia/surfaces/weekday-tue-apricot.webp` · SHA-256 `ece4b6c5ffaed46b5f1be05c0a3c32223faaa3f226f6371fee948a45c9999069`
- `assets/nuvia/surfaces/weekday-wed-sage.webp` → `apps/shell/public/planner-account/assets/nuvia/surfaces/weekday-wed-sage.webp` · SHA-256 `5f13fa5b3df1eefba6843d764f343587fc4127b07284828a6f85c86e7558f260`

</details>

## 2026-12-16 이전 백엔드 컴파일 사본과 중복 미리보기 정리

이전 소속관리자 백엔드 검수 사본 7곳과 별도 격리 API 검수 사본 1곳에서, 보존한 `build/libs/api-sample.jar`의 `BOOT-INF/classes/` 항목과 SHA-256이 일치하는 컴파일 클래스와 처리된 리소스 24,716개를 정리했다. 이전 컴파일 캐시 32개는 필요할 때 Gradle이 다시 생성한다. 소스, QA 기록, 개별 실행 JAR과 롤백용 패키지를 보존했다. 동일한 파일이 필요하면 각 복제본의 보존 JAR에서 대응 항목을 복원하거나 기존 소스로 빌드한다. [Gradle 프로젝트 생성 파일](https://docs.gradle.org/current/userguide/directory_layout.html#2_project_root_directory)

NUVIA 임시 `monthly-report-reconcile-build`의 파일 97개를 `activity-partial-operating-baseline`과 개별 SHA-256으로 대조했다. 내용이 전부 일치해 전자의 파일 사본만 삭제했다. 후자의 파일을 그대로 복사해 이전 경로를 복구할 수 있다.

공유 폴더에 있던 생성 사본과 캐시만 Windows PC의 Syncthing 로컬 동기화 제외에 추가한 뒤 정리했다. 기존 제외 규칙을 유지하고 두 폴더의 동기화를 재개했다. 운영 서버와 원격 Git 원본을 변경하지 않았다. 이전 영상 3편 ZIP에서는 중고등·성인 영상 2개의 GitHub 이전 커밋 보관을 확인했으며, 초등 영상의 동일한 보관본을 확인하지 못해 ZIP을 보존했다.

합계 24,845개, 801,076,423바이트를 삭제했다.

## 2026-12-16 원격 보관을 확인한 NUVIA 검수·릴리스 작업본 정리

말레이어 설치 검수에 쓰인 로컬 작업본은 수정·미추적·무시 파일이 없는 상태였고, HEAD가 원격 검수 브랜치와 일치했다. [검수 커밋](https://github.com/FEELGOOD-Co-LTD/nuvia/tree/0dddaaa600f4a483236b8094b38d1267c8a0bb4b)으로 복구할 수 있다. C의 `nuvia-malay-private-qa-20261209/nuvia` 체크아웃을 Git의 작업본 제거 명령으로 정리했다.

청소년 직업 카탈로그 릴리스 작업본은 [릴리스 커밋](https://github.com/FEELGOOD-Co-LTD/nuvia/tree/2c52da6c83f19748742554cec9301ab323294eff)이 원격 릴리스 브랜치에 있고 원격 main에도 포함됨을 확인했다. C의 `nuvia-youth-catalogue-release-20261210/nuvia`와 그 안의 설치·빌드 사본을 정리했다. Windows 경로 길이 제한으로 Git 명령 후 남은 파일은 원격 커밋의 경로와 검증된 설치·빌드 경로를 다시 대조해 마저 정리했다. 운영 검수 로그와 재검수 스크립트는 체크아웃 상위 폴더에 보존했다. 재실행 시 같은 커밋과 `lab-career/pnpm-lock.yaml`로 의존성을 복원할 수 있다.

카탈로그의 별도 로컬 pnpm 저장소에서 참조되지 않는 패키지 캐시 31,007개를 정리했다. 사용 중인 캐시는 남겼다. [pnpm 캐시 정리](https://pnpm.io/cli/store#prune)

두 체크아웃 경로만 Windows 로컬 Syncthing 제외에 추가해 다른 기기 사본을 보호했고 동기화를 재개했다. 원격 브랜치, 현재 개발본, 미반영 수정과 검수 자료는 보존했다. 로컬 체크아웃을 다시 만들 경우 다른 기기와 공유할 시점에 해당 경로의 로컬 제외를 해제한다.

## 2026-12-16 추가 C 드라이브 정리

- 사용하지 않는 NUVIA 플래너·다국어 QA 복제본에서 Next.js 캐시와 재설치 가능한 의존성, 교체된 의존성 사본 총 8개 경로를 정리했다. C 드라이브 여유 공간은 1,291,227,136바이트 증가했고, 종료 시 여유는 6,973,394,944바이트였다.
- 원격 소스 복원 기준은 [NUVIA 알림](https://github.com/FEELGOOD-Co-LTD/nuvia/tree/a92a1a24072ef03daa93de1c958230df901c64c0), [다국어 QA](https://github.com/FEELGOOD-Co-LTD/nuvia/tree/474158fac17dad18cd5228c00630cc779f3790a8), [플래너 운영 보완](https://github.com/FEELGOOD-Co-LTD/nuvia/tree/69559f2734f5d8ce63d2116c0e9e46814761d209)이다. 로컬 QA 전용 설치는 해당 작업 폴더에 남긴 잠금 파일로 복원한다.
- 현재 소스와 미반영 파일, 검수 기록, 복원 위치가 확인되지 않은 번역 모델을 보존했다. 이번 정리는 새 완성본 업로드를 포함하지 않았다.

## 2026-12-16 K-PASS·D-CAS 영상 전달 ZIP 보관

회사 Google Drive의 `999. archive(필굿)` → `개발 종료본 보관 2026-12-14`에 기존 영상 전달 ZIP을 두 조각으로 보관했다. 내부에는 K-PASS 초등 검토본, D-CAS 중고등 완료본, D-CAS 성인 완료본이 들어 있다. 이전 전달본의 기록이며 최신 영상 기준은 프로그램별 기록에서 확인한다.

| Drive 파일명 | 바이트 | SHA-256 |
| --- | ---: | --- |
| `K-PASS_D-CAS_초등_중고등_성인_영상_3편.zip.part01` | 83886080 | `d266eaafbf5904849876475bf5c31c7e6e82c4ee23069e5959cf927cd48000f5` |
| `K-PASS_D-CAS_초등_중고등_성인_영상_3편.zip.part02` | 74078789 | `d08250a337a136f2ca0bd3c192ea2dc6327f108bea0ffd49d74ecb76c179d8d6` |

두 파일을 내려받아 위 순서대로 연결하고 `K-PASS_D-CAS_초등_중고등_성인_영상_3편.zip`으로 저장한다. 복원 ZIP은 157964869바이트이며 SHA-256은 `ffe950c9bd2e4cfa375c9d5a5970648ed08ba5835d51bdee9ffd87dff88f9053`이다. 위 분할 ZIP 복원 절차에서 파일명과 조각 수를 이 항목에 맞춰 적용한다. 두 조각의 Drive 크기와 SHA-256 및 비공개 상태를 확인했다.

## 2026-12-16 D-CAS 기업용 한국어 영상 개별 보관

회사 Google Drive의 `999. archive(필굿)` → `개발 종료본 보관 2026-12-14`에 `D-CAS_기업용_한국어_완성본.mp4`를 개별 보관했다. 이전 전달본이며, 파일 크기는 65835456바이트, SHA-256은 `3cc987d8bc41faa4555338750764cb3aea8dbd7ad3bb2843aaa72c08b255d964`이다. 원본과 Drive의 크기·SHA-256, 접근 제한을 대조했다. 회사 Drive에서 파일명으로 찾아 연다.

## 2026-12-16 NUVIA PLANNER 클라우드 개발 환경

- 위치는 Codex Cloud에서 비공개로 게시한 `nuvia` 환경이다. 새 Cloud 작업의 위치 선택 메뉴에 `nuvia`가 표시되고 선택되는 것을 확인했다.
- 소스는 `FEELGOOD-Co-LTD/nuvia`의 `main`, 확인 커밋은 `c654012c59d2eedef96f11a740289ef7322d1f2a`다. 클라우드 작업 공간은 `/workspace/nuvia`, 대상은 `apps/planner`다.
- Debian 13 x86_64, Node.js 24.22.3, npm 11.19.1을 실측했다. 설치 스크립트에는 `/workspace/.nuvia-planner-npm-cache` 캐시와 플래너 전용 설치·빌드·HTTP 확인을 기록했다. 구체적인 서버 실행과 재시작 절차는 환경의 시작 스킬에서 확인한다.
- npm 설치 117개, TypeScript 검사와 Vite 빌드, `/planner/` HTTP 200, 브라우저의 중학생 예시 화면과 재접속 2회를 확인했다. 새 작업 선택은 확인했으며 새 작업에서의 설치 재실행은 별도 검증 범위다. 운영 환경과 로컬 미반영 작업은 유지했다.

## 2026-12-16 NUVIA 클라우드 전환 후 C 정리

- 회사 Google Drive의 `999. archive(필굿)` → `개발 종료본 보관 2026-12-14`에 `D-CAS_기업용_영어_완성본.mp4`를 개별 보관했다. 이전 전달본의 크기는 57942869바이트이고 SHA-256은 `80489c2e34d373f2d4f763c1a5ed53cc91c67da665b093f010bbe3d74199b377`이다. Drive에서 크기·해시와 비공개 상태를 확인했다.
- 이전 K-PASS 운영 소스 검수 사본, 홈페이지 검수 사본, Replit 일회 검수 사본의 재설치 가능한 의존성 세 벌을 정리했다. 각 작업의 소스와 잠금 파일은 보존했다. K-PASS 운영 소스의 원격 기준은 [검수 기준 커밋](https://github.com/FEELGOOD-Co-LTD/K-PASS_Web/tree/ee5181a76845ae0fa937f38586b683c911179e7a)이다.
- NUVIA 활성 개발본의 미반영 변경과 검수 증거를 보존했다. 이전 번역 검수 모델은 확인된 원격 사본과 보관 여유가 확보된 후에 정리한다.

## 2026-12-16 400GB 증설 후 홈페이지 홍보 영상 보존

회사 Google Drive의 `999. archive(필굿)` → `개발 종료본 보관 2026-12-14`에 2026-12-11 홈페이지 홍보 콘텐츠의 PC·모바일 고화질 전달본을 보관했다. 두 파일의 크기와 SHA-256 및 비공개 상태를 확인했다. 기존 게시용 웹 인코딩과 검수 기록은 해당 작업에 보존한다.

| Drive 파일명 | 바이트 | SHA-256 |
| --- | ---: | --- |
| `feelgood-six-month-desktop.mp4` | 92950900 | `e5d5a2a6eebfa0257df42a0b57deb279d5ce0bf66f322affeaef19eae18a0073` |
| `feelgood-six-month-mobile.mp4` | 97997211 | `40b067ace81fae6b87cafcb9068410f3e9c0ea4f049ce41a2282366ae645d17d` |

## 2026-12-16 NUVIA 말레이어 검수 ONNX 캐시 복원

이전 오프라인 번역 검수의 ONNX 캐시 두 개는 [공개 모델의 고정 버전](https://huggingface.co/Xenova/m2m100_418M/tree/9c374f0b7aca709787cea97b047bfbbd1559d177/onnx)과 파일 크기, 원격 SHA-256이 일치했다. 필요할 때 아래 파일을 같은 버전의 `onnx` 캐시 폴더에 다시 받는다. 이 항목은 별도 CTranslate2 모델의 보관 기록과 구분한다.

| 파일 | 바이트 | SHA-256 |
| --- | ---: | --- |
| [encoder_model_quantized.onnx](https://huggingface.co/Xenova/m2m100_418M/resolve/9c374f0b7aca709787cea97b047bfbbd1559d177/onnx/encoder_model_quantized.onnx) | 287856370 | `13a94e354a9140764eb81102d77d3ec6952d796e6f113c651eeb3c3443da0386` |
| [decoder_model_merged_quantized.onnx](https://huggingface.co/Xenova/m2m100_418M/resolve/9c374f0b7aca709787cea97b047bfbbd1559d177/onnx/decoder_model_merged_quantized.onnx) | 344128178 | `007654bcabb6cea6fd3bde34ce933137b431330b3755781145d7b6906270b45a` |

## 2026-12-16 NUVIA 말레이어 검수용 CTranslate2 모델 보관

회사 Google Drive의 `999. archive(필굿)` → `개발 종료본 보관 2026-12-14` → `NUVIA 말레이어 QA 오프라인 번역 모델 2026-12-08`에 보관했다. 이전 말레이어 검수에서 사용한 오프라인 모델의 네 파일이다. 회사 Drive에서 크기·SHA-256과 비공개 상태를 대조했다. 상위의 검수 로그와 실행 스크립트는 기존 위치에 보존한다.

복원하려면 네 파일을 함께 내려받아 각각의 해시를 대조한 뒤, NUVIA 작업 폴더 아래 `.qa/nuvia-multilang-release-9867532/.qa/malay-10-verify/ct2-pilot/model`에 둔다. C의 동기화 제외는 이 네 경로에만 적용한다.

| 파일 | 바이트 | SHA-256 |
| --- | ---: | --- |
| `model.bin` | 2950208329 | `77b9fd9ab97c1259d07089b5f854393dad81bc5fb5647d3f9a5d101c94f40daa` |
| `config.json` | 224 | `90fb54962455a4e0a0bc7235c0f063d7e46d9c1a1ae003af8059809abd6aeece` |
| `shared_vocabulary.json` | 5477099 | `c327551ce3ca6efc7b437e11a267f79979893332dda8a1d146e2c950815193f8` |
| `spiece.model` | 4427844 | `ef11ac9a22c7503492f56d48dce53be20e339b63605983e9f27d2cd0e0f3922c` |

## 2026-12-16 FeelGood Git 이력 복구본 보관

회사 Google Drive의 `999. archive(필굿)` → `개발 종료본 보관 2026-12-14` → `FeelGood Git 이력 복구본 2026-12-07`에 비공개로 보관했다. [복구본 다운로드](https://drive.google.com/file/d/1CHCIYJfy62ESFSXXO0_FaQPQS65MOth6/view)

| 파일 | 바이트 | SHA-256 |
| --- | ---: | --- |
| `feelgood-git-history.bundle` | 2009241499 | `a275ed8523d8707a07da6c0329d2152aec24347683c74fca805236e1ad6d886f` |

`git bundle verify`에 통과했고 이력 복원에 필요한 기존 저장소가 필요 없는 독립형 백업이다. 참조 150개를 포함하며, 그중 서로 다른 끝 커밋 5개는 확인한 GitHub 원격 브랜치에서 도달할 수 없었다. 복구할 때는 Drive 파일의 SHA-256을 대조한 뒤 별도 디렉터리에 `git clone --mirror <bundle> <복구폴더>`를 실행하고 `git show-ref`로 참조를 확인한다.

## 2026-12-16 NUVIA 플래너 클라우드 실행 경로

| 항목 | 확인한 위치와 값 |
| --- | --- |
| 원격 소스 | [FEELGOOD-Co-LTD/nuvia](https://github.com/FEELGOOD-Co-LTD/nuvia) |
| 개발 환경 | Codex Cloud의 `nuvia` 환경 → `/workspace/nuvia` |
| 앱 위치 | `apps/planner` / npm 워크스페이스 `@nuvia/planner` |
| 실행 기준 | `c654012c59d2eedef96f11a740289ef7322d1f2a` |
| 환경 내부 주소 | `http://127.0.0.1:5173/planner/` |
| 실행 증거 | Codex Cloud의 `nuvia 설정` 실행 기록 |

클라우드에서 `npm ci --no-audit --no-fund --workspace @nuvia/planner`로 개발 의존성을 설치했고 약 6초가 걸렸다. `npm run build --workspace @nuvia/planner`가 성공했다. `./node_modules/.bin/vite apps/planner --config apps/planner/vite.config.ts --host 127.0.0.1 --port 5173 --strictPort`로 실행했고, Chromium에서 HTTP 200과 중학생 예시 결과 표시를 두 번 확인했다. 운영 계정과 DB를 사용하는 검증은 범위에 포함되지 않았다. 점검 서버 세션은 이후 끊겼으므로 접속 시 서버 실행 상태를 확인한다.

설정은 Codex Cloud 환경 목록에서 재선택 가능하다. C의 플래너 개발 작업본 브랜치는 `codex/planner-activity-timer-20261122`이며, 클라우드 데모에서 확인한 커밋과 다르다. 해당 작업본에는 미커밋 변경이 있어 C에서 보존했다. 실제 개발본을 전환하려면 이 변경의 반영 여부, 의존성, 독립 실행 및 새 접속을 검증하고 C의 중복 사본 정리 근거를 갱신한다.

## 2026-12-16 NUVIA 플래너 현재 개발본 복원

| 항목 | 복원 위치와 확인 결과 |
| --- | --- |
| 개발 브랜치 | [codex/planner-cloud-cutover-20261216](https://github.com/FEELGOOD-Co-LTD/nuvia/tree/codex/planner-cloud-cutover-20261216) |
| C 작업본과 대조한 소스 | [b075b445c611a94470e4b52e7b899257de040a31](https://github.com/FEELGOOD-Co-LTD/nuvia/commit/b075b445c611a94470e4b52e7b899257de040a31) |
| 복원 경로 | Codex Cloud `nuvia` → `/workspace/nuvia` → `apps/planner` |
| 실행 근거 | [클라우드 빌드와 Chromium 재접속 확인](https://github.com/FEELGOOD-Co-LTD/nuvia/actions/runs/49813767194) |
| 재접속 확인 범위 | 서버를 다시 실행하고 독립 브라우저 컨텍스트 두 개에서 `/planner/` 접속·새로고침 및 표시 확인, 1280px와 360px에서 각각 HTTP 200 두 번 |

기존 로컬 브랜치의 작업 시작점 `9fea4ca6e1fc20ee7b298105afecd1f73413f1a7` 위에 미커밋 변경 8개를 그대로 보존했다. 기존 개발 브랜치의 별도 최신 커밋에는 이 복구본을 합치지 않았다. 새 브랜치의 후속 커밋에는 검증용 GitHub Actions 설정만 포함된다. 검증은 운영 DB와 계정을 사용하는 QA 범위를 제외하고 실행했다. 제품 동작과 규칙을 바꾸는 작업은 수행하지 않았다.

C의 `apps/planner/dist`와 `apps/planner/node_modules`는 클라우드 빌드·설치로 재생성이 확인됐다. 로컬 삭제 명령이 실행 정책에서 차단되어 두 폴더는 남아 있다. 전체 로컬 저장소의 별도 Git 참조와 다른 프로그램의 생성 자료는 개별 검증이 필요하다.

비공개 Codex Cloud 환경의 설치 스크립트에 위 브랜치를 선택하고 스냅샷이 포함됐는지 검증하는 절차를 저장했다. 환경이 `나만`으로 게시됐고 새 Cloud 세션이 열리는 것을 확인했다. 새 세션 내부의 실제 체크아웃은 별도로 확인해야 한다. 환경의 초기 마운트는 이전 고정 SHA를 사용하며, 새 브랜치는 설치 절차에서 선택하도록 구성했다.

## 2026-12-16 플래너 이전 작업 이력 보존

C의 플래너 작업 저장소를 대조했다. 로컬 브랜치·태그의 끝 커밋 10개는 회사 비공개 GitHub에서 복원 가능하다. 현재 개발본의 기존 HEAD는 위 개발 브랜치의 조상 커밋으로 확인했다. 로컬 Git 이동 기록에만 남아 있던 커밋 두 개도 별도의 복구 브랜치로 보존하고 원격 커밋을 대조했다.

| 구분 | GitHub 복구 브랜치 | 커밋 |
| --- | --- | --- |
| 초등 플래너 저장 후 탐색 검수 이전본 | [codex/planner-history-recovery-save-20261216](https://github.com/FEELGOOD-Co-LTD/nuvia/tree/codex/planner-history-recovery-save-20261216) | `4483b0c26e62ade276ada7dede44b9a60b2169aa` |
| 기업 키워드·스토리 작성 흐름 이전본 | [codex/planner-history-recovery-company-flow-20261216](https://github.com/FEELGOOD-Co-LTD/nuvia/tree/codex/planner-history-recovery-company-flow-20261216) | `e6b7cb18586ec10da5366fd69b70eaeb6f0d64f8` |

위 참조는 복구용이며 현재 개발 브랜치에 병합하지 않았다.

## 2026-12-16 플래너 비공개 Codex Cloud 실제 전환 검증

기존 비공개 `nuvia` 환경의 `/workspace/nuvia`에서 `codex/planner-cloud-cutover-20261216`을 체크아웃했다. 실제 HEAD `928ce94e6f30e0e91690f56d6fa0f0f657643ec9`가 GitHub 원격과 일치했고, 로컬 C 변경 8개를 보존한 스냅샷 `b075b445c611a94470e4b52e7b899257de040a31`을 포함했다. npm 의존성 117개 설치, TypeScript와 Vite 빌드, 1280px 접속·새로고침, 서버 재시작 뒤 360px 새 브라우저 접속·새로고침에서 모두 HTTP 200과 화면 표시를 확인했다.

기존 환경의 Git 설정은 `main`만 추적하고 있어 최초 자동 브랜치 전환이 실패했다. 시작 스크립트가 지정한 플래너 브랜치의 추적 항목을 추가하도록 보완했고, 별도 Bash 재실행에서 종료 코드 0을 확인했다. 검증은 운영 계정과 데이터를 사용하지 않는 데모에 한정했다.

수정 설정을 `나만`으로 게시했고, Cloud 환경의 사용 버전과 최신 게시 버전이 같은 것을 확인했다. 깨끗한 Cloud 체크아웃 재현은 기존 초기 커밋 `c654012c59d2eedef96f11a740289ef7322d1f2a` 및 `main`만 추적하는 상태에서 시작했다. 게시 스크립트가 수동 선행 전환 없이 목표 브랜치의 `928ce94e6f30e0e91690f56d6fa0f0f657643ec9`를 열고, 빌드와 `/planner/` HTTP 200 확인 뒤 종료 코드 0을 반환했다. 기존 Cloud 세션 내의 깨끗한 체크아웃 재현이며, 별도 신규 Codex 세션의 자동 시작은 관찰하지 않았다.

## 2026-12-16 MySQL 디버그 심볼 복원

이전 NUVIA 플래너 Windows 검수 환경의 MySQL 8.4.13.1 디버그 심볼 `bin/mysqld.pdb`는 [MySQL 공급업체의 고정 Windows ZIP](https://cdn.mysql.com/Downloads/MySQL-8.4/mysql-8.4.13.1-winx64.zip)에서 복원할 수 있다. 과거 공급업체 ZIP의 실제 추출본과 296개 파일을 대조했다. 이번에 원격 ZIP 전체를 다시 읽어 SHA-256이 과거 대조본과 동일한 것을 확인했고, C의 해당 심볼 파일도 기존 추출 기록과 다시 대조했다.

| 항목 | 바이트 | SHA-256 |
| --- | ---: | --- |
| `mysql-8.4.13.1-winx64.zip` | 281355352 | `b96b13299bd0e74deaf543ae77d7aea5dac57bfae24ae30902d8899912a43382` |
| `mysql-8.4.13.1-winx64/bin/mysqld.pdb` | 604532736 | `602aa7ac6ba6b63f53ed5fd587cd5cf966a9f560e107daaa57a81f1840ed9cb1` |

네이티브 디버깅에 이 심볼이 필요하면 ZIP에서 해당 파일을 동일한 MySQL 버전의 `bin`에 풀고 SHA-256을 대조한다. MySQL 실행 파일과 검수 DB·로그는 기존 위치에 보관한다.

### C에서 정리한 MySQL 디버그 심볼

공급업체 ZIP의 복원 근거와 SHA-256을 대조한 디버그 심볼 34개, 합계 726794240바이트를 C의 이전 플래너 검수용 MySQL 폴더에서 삭제했다. 전체 C 여유 공간은 70% 목표에 미달한다. 격리 API 검수 JAR은 앞서 삭제한 컴파일 파일의 복원 원본으로 유지한다.

| ZIP 내부 상대 경로 | 바이트 | SHA-256 |
| --- | ---: | --- |
| `bin/abseil_dll-debug.pdb` | 9392128 | `7cdad7d0f3f21080a8dd45afcfcea37d81ec03bbaffee79af41332747ac8b66a` |
| `bin/jemalloc.pdb` | 2535424 | `824006ec5d2f8e036e95b440e6f52fda2431c29329ace9c2cb0a11d142e3b7c3` |
| `bin/libcrypto-3-x64.pdb` | 20049920 | `e5fdfa00bbfeedbcbb7b77e0412a08ef459e1e4321b449fd8046711a4469e35e` |
| `bin/libssl-3-x64.pdb` | 5033984 | `d1c0a7afd995da901696f693b9b4e43c53286463473afa6dad4dea8583cff816` |
| `bin/mysqld.pdb` | 604532736 | `602aa7ac6ba6b63f53ed5fd587cd5cf966a9f560e107daaa57a81f1840ed9cb1` |
| `lib/plugin/debug/adt_null.pdb` | 954368 | `2ad45f4cc5461667621cc596586e2cf3553d64df3165725bcb9c836e563f4f9d` |
| `lib/plugin/debug/component_audit_api_message_emit.pdb` | 749568 | `0c978a8645c770781786978efc08bd05fb0139fc5f20edbeac7f0213292d3f73` |
| `lib/plugin/debug/component_keyring_file.pdb` | 3682304 | `141e4ae26fd0e837625e3843acd71f8224d26cee1b0f1d196259f934737b36f7` |
| `lib/plugin/debug/component_log_filter_dragnet.pdb` | 1069056 | `ed994225811183f058f3151db9d218775f5d7939bc1cd5ae6f541291babecfd9` |
| `lib/plugin/debug/component_log_sink_json.pdb` | 823296 | `99dd965d364138e9eb1ac0e5aa37d29ba182a33a24c00ea2de293d05055199e1` |
| `lib/plugin/debug/component_log_sink_syseventlog.pdb` | 1011712 | `8c50a64641a36efee08b96e69014cdacdd9b8e2b8f09f42cddd769c37f147145` |
| `lib/plugin/debug/component_mysqlbackup.pdb` | 1142784 | `eeac4eaf34d514f6149ecb7af6c63a555ac181f5802421375920b51decd37d02` |
| `lib/plugin/debug/component_query_attributes.pdb` | 397312 | `1f084dd9aff90f68040b386534a41fe1f7c276f77e2ee33682ed1b87272c7cf8` |
| `lib/plugin/debug/component_reference_cache.pdb` | 2043904 | `c841d4e24a531a7e66abb31ae254f23b28fb768c53f5303264031500384080fe` |
| `lib/plugin/debug/component_validate_password.pdb` | 1363968 | `057d753abe8e9ad9f68d88b23107f055a00f0e617be0de23bf3929f3b1eaadd4` |
| `lib/plugin/debug/connection_control.pdb` | 3960832 | `2555ba333a06d75946b7a0e545ef11826bf92309b122209b8339a24f2f0c40fc` |
| `lib/plugin/debug/ddl_rewriter.pdb` | 1495040 | `517c333540a00da1d39922d6ba33720d70ba6a774d4cf7b0ac3422bcaf9209c0` |
| `lib/plugin/debug/group_replication.pdb` | 24989696 | `62298d2cb407a4eff1695d4bf9d42af8803a227c1f24f507c63b003ccd94a50b` |
| `lib/plugin/debug/ha_example.pdb` | 2961408 | `1a93d28e9d66c921fe73807c25624ec3d18a9537e3f7845f7c7a0adf3e2de2ae` |
| `lib/plugin/debug/ha_mock.pdb` | 4542464 | `af479696f557b8bbd7eec938b3d56cb03f7ca0601b3270927cba494a7a1e7ae7` |
| `lib/plugin/debug/keyring_udf.pdb` | 2797568 | `63f6b7bc9cdc4d77633de4b9aadeeda33e8516fce516ba885829a5136dceef03` |
| `lib/plugin/debug/libpluginmecab.pdb` | 1052672 | `2da67af496785f230230e492b92cf02e50e847784068e3a16880bc916820199f` |
| `lib/plugin/debug/locking_service.pdb` | 847872 | `4c2d06d2b3219915926a2227da18d898ea8f09f4782fef2b50942e8ef707a8cc` |
| `lib/plugin/debug/mypluglib.pdb` | 888832 | `aea4db28d69e6bb69fe2aba1f8f299bb19dee931fbf16bb1a004ca29f9c19a3a` |
| `lib/plugin/debug/mysql_clone.pdb` | 2158592 | `73d0376e60d5924ac74b4961c2b867bec8e5321c83db8c8f8725608e55b552d1` |
| `lib/plugin/debug/mysql_no_login.pdb` | 880640 | `c569796d27a2f781529f262c20b1baf7efb7031c206b32797a1d5a307365745a` |
| `lib/plugin/debug/rewrite_example.pdb` | 905216 | `bf4fbf26556030be46c1d11983f8ddce2942078f2592d0e1f528f5df7f3da65d` |
| `lib/plugin/debug/rewriter.pdb` | 1609728 | `3048b9991d69ec83867bdbfa6ba06eba0805cadbb024330ae15b82dce27caa14` |
| `lib/plugin/debug/semisync_master.pdb` | 4452352 | `36ba47d3243fd4588b5f8ec28d6824bd2b40368eb3b16a473b05ee2e46bc3d47` |
| `lib/plugin/debug/semisync_replica.pdb` | 4141056 | `828faa2b96feabbdfb3ebc645ab9dde1c68d1b9768e49182a4de25b1f92c5564` |
| `lib/plugin/debug/semisync_slave.pdb` | 4149248 | `8fe6d5e91832caf42e34f84aff327c41ea8cb0c5391624f953a8e139c3e6a73c` |
| `lib/plugin/debug/semisync_source.pdb` | 4460544 | `53efb86bebde4d534f54d71cf2cd30edc0d4b7078a3145872f0ef512d4647204` |
| `lib/plugin/debug/validate_password.pdb` | 1265664 | `7c44d1fae99d57ef5b659873b16dd2a2f45b9c6cce8df82650e2e541652bc63b` |
| `lib/plugin/debug/version_token.pdb` | 4452352 | `d678fd7ea6f14928f37c320cbf868f5f8d0e04a60e6a3afb819617b05e07f5fc` |

## 2026-12-16 OneDrive 동기화 완료 파일 일괄 공간 정리

Windows의 회사 자료 폴더 `OneDrive/필굿`에서 수정 후 30일 이상 지났고, 공급자 동기화가 완료됐으며, 미동기화 수정이 없고 오프라인 상시 보관으로 고정되지 않은 파일 30개를 온라인 전용으로 전환했다. 각 파일의 OneDrive ID, 크기, 동기화 상태가 그대로이며 C에 내려받은 데이터가 0바이트임을 확인했다. 합계 364489183바이트의 로컬 데이터가 제거됐다.

대표 이미지 1개는 온라인 전용 상태에서 읽어 원격 주문형 복원을 확인한 뒤 다시 온라인 전용으로 돌렸다. 원격 위치는 회사 자료를 보관하던 OneDrive의 동일한 폴더와 파일명이다. 개인 식별 가능 파일명이 담긴 세부 대장은 Windows 검수 기록에만 남겼다. [Microsoft OneDrive 주문형 파일 안내](https://learn.microsoft.com/en-us/onedrive/files-on-demand-windows)

## 2026-12-17 플래너 지도 개발본 클라우드 복원

| 항목 | 확인한 위치와 값 |
| --- | --- |
| 회사 비공개 GitHub 개발본 | [codex/cloud-check-planner-map-20261217](https://github.com/FEELGOOD-Co-LTD/nuvia/tree/codex/cloud-check-planner-map-20261217) |
| 로컬과 일치하는 소스 | `4d433a6de4830094398b2cb0b32fdb1f8587e3dc`, Git 트리 `db7fc5dcb63564f4ac832affec4a4fedbacc936f` |
| 클라우드 실행 경로 | `FEELGOOD-Co-LTD/nuvia`의 위 버전 → npm 워크스페이스 `@nuvia/planner` 및 `@nuvia/shell` |
| 실행·재접속 증거 | [독립 GitHub Actions 클라우드 실행](https://github.com/FEELGOOD-Co-LTD/nuvia/actions/runs/49828501669) |

독립 클라우드에서 npm 패키지 206개를 15초에 설치했다. 플래너와 셸 빌드가 통과했고, 브라우저 1280px와 360px에서 접속과 새로고침에 성공했다. 계정 플래너의 HTML 및 지도 JS·CSS는 소스에 저장된 파일과 일치했다. 이 검증에는 운영 서비스나 계정, 운영 DB 접속을 포함하지 않았다. 기존 Codex Cloud `nuvia` 환경의 기본 시작 브랜치는 유지했다.

Windows의 약 212MB `apps/shell/.next` 재생성 근거를 확인했다. C 사본 삭제 명령은 실행 정책에서 차단됐다. `node_modules`는 별도 NUVIA 작업 폴더와 연결돼 있어 해당 공용 설치 위치를 그대로 유지한다.

## 2026-12-17 소속관리자 백엔드 이전 검수 실행본 보관

회사 비공개 Google Drive의 `999. archive(필굿)` → `개발 종료본 보관 2026-12-14` → `소속관리자 백엔드 이전 검수 빌드 2026-12-09`에 [이전 실행본](https://drive.google.com/file/d/1q0y3_uSrxcv8qn65GmyEvxavUn-0kzfo/view)을 보관했다. 원본과 Drive의 바이트 수 및 SHA-256이 일치하며 Drive 비공개 상태를 확인했다.

| 파일 | 바이트 | SHA-256 |
| --- | ---: | --- |
| `api-sample-private-runtime.jar` | 425030874 | `0b7b313095fdba2e7043adc6ec299459f97c7d383dac69bd6f5902f2235e803b` |

이 파일은 외부 설정을 참조하는 이전 검수 빌드다. 복구 시 JAR의 SHA-256을 대조하고 해당 검수의 기존 환경 설정을 사용한다. 같은 C 폴더에 있는 나머지 JAR은 서로 다른 빌드로, 내장 설정을 확인해야 하므로 보존한다. 운영 배포는 수행하지 않았다.

Drive 검증과 복구 기록 저장 뒤 C의 `organ-approval-20261209/backend/build/libs/api-sample-private-runtime.jar`만 정리했다. Syncthing에서 이 파일 하나를 로컬 동기화 제외에 추가해 기존 다른 경로 규칙을 보존했고, 삭제 표시가 없음을 로컬 인덱스에서 확인했다. 나머지 대용량 JAR 5개는 C에 남겼다. 삭제 전후 C 여유 공간 증가량은 424894464바이트였다.

## 2026-12-17 Claude Desktop 임시 설치 파일 복원

Windows 임시 폴더 `ClaudeModernInstaller`의 `Claude.msix`는 Claude Desktop 19.28495.1.0 x64용 설치 패키지다. [공식 Windows 설치 패키지 안내](https://support.claude.com/en/articles/12622703-deploy-claude-desktop-for-windows)

[공식 MSIX 배포 주소](https://claude.ai/api/desktop/win32/x64/msix/latest/redirect)에서 패키지 전체를 스트리밍해 C에 두 번째 파일을 쓰지 않고 원본과 SHA-256을 대조했다. 확인 시점에 배포된 패키지는 327588767바이트이며 `3c8053d0e383c0fe8453bab974ccada51574d22151bd7ef4ae696c8c12835e50`으로 일치했다. 설치 패키지의 앱 실행 파일과 리소스는 별도 경로에서 실행 중인 설치본의 대응 파일과도 각각 일치했다. 공식 주소는 최신 버전을 제공하므로 나중에 정확히 같은 버전이 필요하면 설치 전에 패키지 버전과 SHA-256을 다시 확인한다.

## 2026-12-17 플래너 임시 검수 이미지 사본 복원

[회사 비공개 NUVIA의 검증한 플래너 계정용 자산](https://github.com/FEELGOOD-Co-LTD/nuvia/tree/4d433a6de4830094398b2cb0b32fdb1f8587e3dc/apps/shell/public/planner-account)을 기준으로 Windows의 `Temp/nuvia-planner-journey-fix-20261215` 하위 검수 출력에 있는 이미지 사본을 대조했다. 원격 활성 검증 브랜치에서 이 커밋의 도달 가능성을 확인했다. 총 25개 상대 경로를 18개 검수 출력 폴더에서 확인했으며, 모든 사본이 동일한 Git blob으로 복원 가능하다.

복원할 때는 아래 상대 경로를 원격 커밋의 `apps/shell/public/planner-account` 아래에서 가져와 대상 검수 폴더의 같은 상대 경로에 둔다. 대상 폴더는 `academy-resume-final`, `activity-goal-final-build`, `activity-notes-final`, `activity-partial-operating-baseline`, `activity-partial-save-recovery-build`, `compact-dialogs-final`, `daily-reading-note-final`, `map-time-final`, `map-time-finish-final`, `museum-polish-final`, `museum-wall-final`, `prepared-homework-final`, `reading-curation-final`, `reading-museum-operating-build`, `report-bridge-final`, `report-bridge-reading-final`, `simple-activity-popup-final`, `today-suggestions-final`다.

| 검수 출력 내 상대 경로 | 바이트 | Git blob |
| --- | ---: | --- |
| `assets/nuvia/activities/english-speech.webp` | 1656968 | `a58a90c75694b70848a1b28bfafc18aa737b0956` |
| `assets/nuvia/activities/piano-practice.webp` | 1895552 | `4b350182b4e0e7504b3ba75050c88fc62b326753` |
| `assets/nuvia/galleries/achievement-nano-primary.webp` | 4110982 | `d1287e2554ad80429a49b4f3b8d5e858ef181359` |
| `assets/nuvia/galleries/growth-nano-primary.webp` | 3710188 | `27ac72fea9de6e260bafeb460dfe0de54592a6b2` |
| `assets/nuvia/galleries/growth-nano-revised.webp` | 3837878 | `05c750fac50865c9e9cc6410ec80fbebca39fd92` |
| `assets/nuvia/galleries/health-nano-primary.webp` | 3811188 | `8856fa254bc30878faafd4b387e16053a031c6dd` |
| `assets/nuvia/galleries/health-nano-revised.webp` | 4043590 | `15fa9e3de11de774e18adc06920d4aacc52b96f1` |
| `assets/nuvia/galleries/learning-nano-primary.webp` | 3042678 | `cb767615a2c004563eb0a7a5971d175461d74729` |
| `assets/nuvia/galleries/learning-nano-revised.webp` | 3918064 | `ecbfafa57b3351c3dc43742c3f1373d6f01f5b4f` |
| `assets/nuvia/galleries/lobby-nano-primary.webp` | 4656976 | `9cf7fd4c9c6fcde3a5886b44721ced3f9b4f8c53` |
| `assets/nuvia/galleries/memories-nano-primary.webp` | 3523282 | `ede900fd8e653d9352a936391e0a98a8ccf2c008` |
| `assets/nuvia/galleries/museum-nano-front-open.webp` | 2796938 | `8cb3ba569a7a4d2a8a6dbc9fc3f580be40826877` |
| `assets/nuvia/galleries/museum-nano-front.webp` | 2365260 | `f6607d1ecc17ea8d6d8385db2de0bcaf6abd7dd7` |
| `assets/nuvia/galleries/reading-nano-primary.webp` | 3700842 | `603b4ab1e12c7e66a039d47c7a1458785fa036de` |
| `assets/nuvia/galleries/strategy-nano-primary.webp` | 3743766 | `e7fa8f75349249bc8aed128e8907c4ce54327270` |
| `assets/nuvia/galleries/talent-nano-primary.webp` | 3466666 | `d196d9a080017269327a3d12b946826f350f0222` |
| `assets/nuvia/galleries/talent-nano-revised.webp` | 3869018 | `dd33991d939bd06bf59b2774cad94060d8062329` |
| `assets/nuvia/objects/start-key-nano-clean.webp` | 1374684 | `f3fd4b252d147ec0836e3016cc110bd2057e554f` |
| `assets/nuvia/scenes/adult-a-focus-room-1530x2720.webp` | 2728444 | `e37f3f6e2396f838d513677f7f8d67bde7f4445b` |
| `assets/nuvia/scenes/adult-my-day-room-1530x2720.webp` | 2802002 | `aa8a09efd8216058ccc602124c14273b66a141a2` |
| `assets/nuvia/scenes/elementary-a-focus-room-1530x2720.webp` | 2699220 | `8a442ee787e8a43966bf71ec143942f776565bf7` |
| `assets/nuvia/scenes/elementary-my-day-room-1530x2720.webp` | 2793690 | `5b4f00f5c85b017e4c22e9ee197cb9882671b8b1` |
| `assets/nuvia/scenes/home-entry-2p5d.webp` | 2734828 | `faea72dbb2aeac9ae2db25e2229e10e1839c1a63` |
| `assets/nuvia/scenes/teen-a-focus-room-1530x2720.webp` | 2585868 | `556e0066b3023bfc970784e0a54eb4f8a8015c82` |
| `assets/nuvia/scenes/teen-my-day-room-1530x2720.webp` | 2611916 | `47d878b9511dc1e98ae9e0ee6d65bd205aa5ec01` |

C에서 위 18개 검수 출력 폴더의 사본 450개를 삭제했다. 후속 대조에서 `baseline`, `guide-nav-preview`, `mission-dock-preview`의 동일한 25개 상대 경로도 같은 Git blob으로 복원 가능함을 확인했다. 원본으로 삼은 GitHub 자산과 검수 코드·로그는 같은 위치에 보존한다.

후속 3개 폴더에서도 원격과 일치한 사본 75개를 삭제했다. 합계 21개 검수 출력 폴더의 이미지 사본 525개, 1648090248바이트를 C에서 정리했다. 각 파일은 삭제 직전에 Git blob을 다시 계산해 대조했고, 검수 소스·스크립트·로그와 다른 생성물은 유지했다.

Claude Desktop 임시 `Claude.msix`도 공식 배포본과 일치한 사본만 삭제했다. 설치된 Claude 프로세스가 계속 실행되는 것을 확인했다. 이번 두 범위에서 제거한 파일은 총 526개, 1975679015바이트다.

## 2026-12-17 NUVIA·플래너 보조 Git 복구본 보관

회사 비공개 Google Drive의 `999. archive(필굿)` → `개발 종료본 보관 2026-12-14` → [NUVIA 플래너 보조 Git 이력 복구본 2026-12-07](https://drive.google.com/drive/folders/1SG30nKf4Hy7nAGzCfmgTMYb33_O1mrAZ)에 두 파일을 보관했다. Drive의 비공개 상태, 크기와 SHA-256이 원본과 일치했고, 원본에서 `git bundle verify`로 독립형 복구본임을 확인했다.

| 파일 | 바이트 | SHA-256 |
| --- | ---: | --- |
| [nuvia-monthly-growth-qa-history.bundle](https://drive.google.com/file/d/1OdW4LXPtgpokbBDUcdB4dtj8U_-uhCtH/view) | 228153992 | `05f00ff20f1761e232b3869616701cabc642c46c415780ac9aee5b0a9cf003a5` |
| [planner-activity-writing-fix-history.bundle](https://drive.google.com/file/d/1M-6b9uSIF513obnJEnoxc_fDs-g96iQ8/view) | 182029396 | `3a44de7fd482c891630a73cb047bf6ad79c9898bee419418584f91b565bfbffc` |

복구하려면 해당 파일을 내려받아 해시를 대조한 뒤 별도의 폴더에 `git clone --mirror <bundle> <복구폴더>`를 실행한다. 현재 작업 중인 Git 저장소와 `node_modules` 등의 의존성은 이 복구본 정리 범위에 포함되지 않는다.

두 복구본의 Drive 해시를 재확인하고, Syncthing의 이 PC에만 두 정확한 경로를 동기화 제외로 등록한 뒤 C 사본을 삭제했다. 삭제 후 로컬 동기화 인덱스에서 두 경로 모두 삭제 전파 표시가 없는 상태를 확인했다. 체크아웃과 활성 Git 객체는 유지했다.

## 2026-12-17 K-PASS 이전 음성 도구 OneDrive 공간 정리

이전 음성 도구 `KPASS_VoiceGenerator.exe`는 OneDrive 회사 자료 `필굿/필굿/바탕 화면/KPASS Voice Generator`에서 그대로 연다. 동기화가 끝났고 이전 30일간 수정되지 않은 파일임을 확인한 뒤 온라인 전용으로 전환했다. 파일 ID와 크기 173362731바이트가 같고 클라우드 동기화 상태가 유지됐으며 C에 기록된 파일 내용은 0바이트다. 이 PC에서 다시 사용할 때 OneDrive가 파일을 가져온다. [OneDrive 주문형 파일 안내](https://learn.microsoft.com/en-us/onedrive/files-on-demand-windows)

## 2026-12-17 플래너 이전 검수 소스 사본의 정적 자산 복원

Windows 임시 폴더 `Temp/nuvia-planner-journey-fix-20261215` 아래의 이전 검수 사본 12곳에서도, [계정용 플래너 기준 자산](https://github.com/FEELGOOD-Co-LTD/nuvia/tree/4d433a6de4830094398b2cb0b32fdb1f8587e3dc/apps/shell/public/planner-account)의 같은 Git blob 25개를 확인했다. 대상은 합계 300개, 941765856바이트인 `public/assets/nuvia` 아래의 파일이다.

대상 검수 사본은 `activity-goal-release-source`, `activity-partial-save-source`, `compact-dialogs-source`, `daily-reading-note-source`, `followup-integration`, `mission-detail-source`, `monthly-report-baseline-bc72ad1c`, `reading-curation-source`, `reading-museum-operating-source`, `recommendations-source`, `source`, `timing-controls-source`다. 복원할 경우 앞선 플래너 임시 검수 이미지 표의 상대 경로를 각 폴더의 `public` 아래에 둔다. 소스 변경, 검수 스크립트, 화면 캡처와 로그는 보존한다.

삭제 직전 300개 파일 모두의 Git blob을 다시 계산해 원격 대응 자산과 일치하는 것을 확인했다. C 사본 300개를 정리한 직후 여유 공간이 940941312바이트 늘었다. 동일한 임시 영역에 있던 MySQL 검수 DB는 복원 근거를 확인하지 못해 이 정리 범위에서 제외했다.

## 2026-12-17 12월 13일 FeelGood 홍보 이미지 전달본 보관

회사 비공개 Drive의 `개발 종료본 보관 2026-12-14` → [FeelGood 홍보 이미지 전달본 2026-12-13](https://drive.google.com/drive/folders/1gua-f-bQ1sjUD7XDq6h_obYiE12iUnG9)에 이전 전달 PNG 36개를 보관했다. 원본 28개와 수정본 8개는 파일명이 겹칠 수 있어 `exports`, `exports-v2` 하위 폴더를 그대로 유지했다. 36개 모두 원본과 SHA-256, 크기, 상위 폴더, 비공개 상태를 확인했다.

복구 경로는 `output/social-nextday-20261213` 아래의 표에 있는 상대 경로다. 내려받은 뒤 SHA-256을 대조한다. 생성 원본, 디자인 검수 이미지 및 승인 기록은 기존 작업 자료로 보관한다.

| 상대 경로 | 바이트 | SHA-256 |
| --- | ---: | --- |
| `exports/W50-SUN-N_blog_ko_01.png` | 2880952 | `cccb10e0ff5c25dcb078f315897959a31d6fd3859a52bf5e27404430e1a6cd94` |
| `exports/W50-SUN-N_blog_ko_02.png` | 3277665 | `666fc5a1b1e31ba34dbdefead7a2e653b0c8ffd8bdbe53306b06d0513b3e485b` |
| `exports/W50-SUN-N_ig_en_01.png` | 2499160 | `08726207b8dcd41690b0a8e2394574fa4a933f20264e8fb9ea473781d54ce41e` |
| `exports/W50-SUN-N_ig_en_02.png` | 3342879 | `3ac3f0b661c693071da0717785c9bedac32820a25f26fadd890f4259f1958e42` |
| `exports/W50-SUN-N_ig_en_03.png` | 2979201 | `6bd07d87eaa392ccdaec63e7d9bf7ebcd0563bf3a6ffcd23c0c637c338bc7e4a` |
| `exports/W50-SUN-N_ig_en_04.png` | 3372944 | `e571a16ebb4cc94273e0b316dad3ec9b7958737487640e2b754fbead3805db48` |
| `exports/W50-SUN-N_ig_en_05.png` | 3544606 | `195f22cc8138c091dc7166563103ede84e69d62c6f4de104f7b68826e51de570` |
| `exports/W50-SUN-N_ig_en_06.png` | 3171546 | `636b19d6b33f35287e3628f5437faa6aa3bdfc2a81cffddc4a014ae9cf21547c` |
| `exports/W50-SUN-N_ig_ko_01.png` | 2634698 | `4fecd9898dbcbc0c89d320db6b5fd84bbd75f86d287c7edb46ee29a4d1dd8f2a` |
| `exports/W50-SUN-N_ig_ko_02.png` | 3193155 | `e6fa01b533d25d7f6f64f21bff7f1abb8edd9443435eafeec91fef83f4f44906` |
| `exports/W50-SUN-N_ig_ko_03.png` | 2947202 | `1136338fc194af0fcc2af798f8c7e66f981bd7412a7a6f912771ba16ad4496d3` |
| `exports/W50-SUN-N_ig_ko_04.png` | 3466145 | `c3b59f0261702aba881f47871d404091a4e030b45f6f3d399f6bf48286f96a67` |
| `exports/W50-SUN-N_ig_ko_05.png` | 3609412 | `51338c560aecb762328ea210e3df6e9df8ad3e39c5071158d040e16d787696cc` |
| `exports/W50-SUN-N_ig_ko_06.png` | 3228243 | `2ac34d747147f468bdd612363fac57f11808ce52a1d8b1e6db630fd9fe45154e` |
| `exports/W50-SUN-P_blog_ko_01.png` | 3281259 | `fc7e54d96594a352df4fc58400d252dcd6e4e6cd695a6c7f0efa7517fa619159` |
| `exports/W50-SUN-P_blog_ko_02.png` | 3634996 | `63f59a643929621fd2636d24b915dcba92c0a98ee3563fe90fb65b48f8dbad33` |
| `exports/W50-SUN-P_ig_en_01.png` | 3203389 | `5f52ab0a9202ec944c0f355e39412fe3c8c4212a3a257a89b4fa667458117613` |
| `exports/W50-SUN-P_ig_en_02.png` | 3702135 | `020d1c89c1c33622b659d527dbdbda9a17ce9a555338141294eff33e91178108` |
| `exports/W50-SUN-P_ig_en_03.png` | 3149146 | `0059e1c9131d6be77b2b8f2c2cf0ce8faefca8d1c8cf16470a2c7cc4b0b0f390` |
| `exports/W50-SUN-P_ig_en_04.png` | 3200514 | `29eca704ac38163b7b27a07aabb6455bb8f12bf2ad18ba2634f434d651e32b3a` |
| `exports/W50-SUN-P_ig_en_05.png` | 3022536 | `868768e2044c09b768bade9e3b4a6102579f583cf86894818dc14b3c0f222ed9` |
| `exports/W50-SUN-P_ig_en_06.png` | 3625023 | `371ccb48c5f86c80636c6794ebc5bf9a2aa10235201f7a7a0a8ea51957b905ad` |
| `exports/W50-SUN-P_ig_ko_01.png` | 3440095 | `6331b5232c31befd6c0785796b1725404ff5165d3a7735ed64f4d53f7294beff` |
| `exports/W50-SUN-P_ig_ko_02.png` | 3440640 | `ed5424bee1ff1e4cda54ac31950ca63120df6bd74499c9b3ffa81343cc770419` |
| `exports/W50-SUN-P_ig_ko_03.png` | 3442738 | `4e0d9b2e2bb0b974c5458b12a16a9c2aeeff1d6d5a11b7c122c6f86b171d35c3` |
| `exports/W50-SUN-P_ig_ko_04.png` | 3063066 | `291f2b46392d75f68e94b6bd5b01fa666832767432780d9686cba95a7ab677ed` |
| `exports/W50-SUN-P_ig_ko_05.png` | 2730469 | `b621e94e0d012a9352d8955af8a5095206c75b5f4053180c74cb900e4ca18bb7` |
| `exports/W50-SUN-P_ig_ko_06.png` | 3409359 | `6c79a273539536aaa856fb4257479d26072fcbc65720352614d4361ab809562d` |
| `exports-v2/W50-SUN-N_ig_en_05.png` | 3482212 | `b820d7bf561b47072dc0bdfae36428c7a77cedfc585dede1ffde1fc9bb5409e0` |
| `exports-v2/W50-SUN-N_ig_ko_04.png` | 3348945 | `69299c6c4f8e59b328a476b82cfbb16e1b1e52eab591a89ca43a8ac867ae28a2` |
| `exports-v2/W50-SUN-N_ig_ko_06.png` | 3111160 | `e4268caff645b4518b06be446b5aa87a56c6123861fe60cf747db05b8c023afd` |
| `exports-v2/W50-SUN-P_ig_en_01.png` | 3154342 | `df241144697b8a2f4f6ee1021b4f0f0d62dfc8da5ed937c410b2273cbf5e0f78` |
| `exports-v2/W50-SUN-P_ig_en_04.png` | 3079517 | `a5f55e2b0bff2958a251d6a981e05bddba9bd794e1fe440d88bf9d950d04a07e` |
| `exports-v2/W50-SUN-P_ig_en_05.png` | 2945561 | `990c3f2f241f3826598e78f38790b2a788d664ad2b251d977b328f5b628696ff` |
| `exports-v2/W50-SUN-P_ig_ko_03.png` | 3344779 | `898b1a7b9844c11281d0c44d12784f738c25f6f3120fc681ede7592afc65923d` |
| `exports-v2/W50-SUN-P_ig_ko_06.png` | 3303369 | `e728a5c7c113d32095ade750b7dfc59998e3b317ae60cb369f6c730aa80ea973` |

Drive와 로컬의 SHA-256을 다시 대조한 뒤 C에 있던 전달용 PNG 36개를 정리했다. 해당 경로만 로컬 동기화에서 제외할 때 기존 규칙을 유지했고, Syncthing 로컬 인덱스에 36개 경로의 삭제 표시가 없음을 확인했다. 실제 게시 및 발송 상태는 이번 정리에서 바꾸지 않았다.

## 2026-12-17 이전 D-CAS 검수 의존성 OneDrive 공간 정리

OneDrive의 `문서/ChatGPT/D-CAS 기업 직무 탐색LAB` 안에서 `nuvia`, `nuvia-kids-review`, `student-lab`의 이전 `node_modules`·패키지 캐시 파일 2,378개를 온라인 전용으로 전환했다. OneDrive에서 수정이 모두 동기화됐고 최근 14일간 수정되지 않았으며 오프라인 고정이 없는 파일만 적용했다. 전환 뒤 각 파일의 OneDrive ID·원래 크기·동기화 상태가 같고 로컬 데이터 크기가 0바이트인 것을 확인했다. 같은 경로에서 다시 열면 OneDrive로부터 내려받는다. 제거한 로컬 파일 내용은 523064097바이트다. Git 객체, 인증·환경 설정, 결과 자료, 원본 소스는 대상에 포함하지 않았다. [OneDrive 주문형 파일 안내](https://learn.microsoft.com/en-us/onedrive/files-on-demand-windows)

## 2026-12-17 D-CAS 이전 안내영상 출력본 보관

회사 비공개 Drive의 `개발 종료본 보관 2026-12-14` → [D-CAS 이전 안내영상 출력본 2026-11-29](https://drive.google.com/drive/folders/1hkju7JlHfHN7yEYizDK0qsAbhTqfttCR)에 2026-11-29 청소년·성인 제작 출력본 8개를 보관했다. 회사 Drive에서 비공개 상태, 바이트 수, SHA-256과 위치를 재확인했다. 복원할 때는 해시를 확인한 뒤 `output/b2c-ai-necessity-review-20261128` 아래에 같은 이름으로 둔다. 제작 기록, 음원, 작업 중인 영상 및 운영 게시 상태는 보존한다.

| 파일 | 바이트 | SHA-256 |
| --- | ---: | --- |
| [DCAS_adult_Jessi_ElevenLabs_Studio.mp4](https://drive.google.com/file/d/15yiXTHIorIOoalTglBfDQs_aCKui86MW/view) | 62344244 | `0f913879fc6cbcd8143edb0c99787141455ff3b070fd6a1bdc98c8a7177e18a0` |
| [DCAS_adult_Jessi_오른쪽확대_ElevenLabs_최종.mp4](https://drive.google.com/file/d/1Vt4zSRrWMkCOOOrD841vItZIPHGxOBFC/view) | 53855594 | `b1783d9c911b46df05e9b2a4c8a3ad9294ed9e55693b19a2f683cf11040997fc` |
| [DCAS_adult_Jessi_키워드_ElevenLabs_완성본.mp4](https://drive.google.com/file/d/1pX478SXzmNpjKntLJUSOSx955bdKKFjU/view) | 51844096 | `378ab7729d5a97f7fc85538d80a0fba2621fb33e42084b8f0caa55819921ca29` |
| [DCAS_teen_Jessi_ElevenLabs_Studio.mp4](https://drive.google.com/file/d/1tBT7XsYkh4v9WPrVd2LZMv9CM9i0DF65/view) | 49203671 | `8cdfc63a920894045b8f3e78a5f592524598b2050c5cf9bb9d32063139ffe2f0` |
| [DCAS_teen_Jessi_오른쪽확대_ElevenLabs_최종.mp4](https://drive.google.com/file/d/1EVq0hjdJsMO5kvSXWTGATi_Gkk7DlEVq/view) | 44756961 | `fe367ea3aa3883222203c4132525ca6109cce04b69216460ec42952c45dd40b9` |
| [DCAS_teen_Jessi_키워드_ElevenLabs_완성본.mp4](https://drive.google.com/file/d/1Izdimq1QFzyNmddw3esFd2LtKIsKqhLu/view) | 41897056 | `94d695801ce71af9ddc0c0ec0463c38193953907b107bb7221555c41cf8f96b6` |
| [DCAS_adult_Jessi_카드연결_완성본.mp4](https://drive.google.com/file/d/1SOzj8-uWB-OcCxP5domwlUQ9-Xgo9Zyx/view) | 31753925 | `575951d761c22f8cc01b968549a87d4bb51cb003dfa16d2d16258a4e0831a685` |
| [DCAS_teen_Jessi_카드연결_완성본.mp4](https://drive.google.com/file/d/1bmbKNV2OlGHqX6yYyxRInxQ5TQg5U_aH/view) | 27336832 | `ee922dad47dce69f9142aa17d6f280be5d8f9c4016373b8d096dfe17d9648cb8` |

## 2026-12-17 이전 D-CAS 직무 목록 OneDrive 공간 정리

OneDrive의 `문서/ChatGPT/D-CAS 기업 직무 탐색LAB/library/competency`에서 20일 이상 수정되지 않은 지식, 기술, 역량 분류 목록 9개를 온라인 전용으로 전환했다. 기존 OneDrive 파일 ID, 크기, 동기화 상태를 확인했고 C에 저장된 내용 131296760바이트가 제거됐다. 기존 OneDrive 경로에서 다시 열어 복원한다. 별도 검수 사례, 학습자 투영 자료 및 Git 파일은 이번 범위에서 보존했다.

위 11월 29일 영상 출력본 8개는 원격 보존 확인 후 C 사본을 삭제했다. 해당 경로만 Syncthing에서 로컬 제외했고, 로컬 인덱스에 삭제 표시가 없음을 확인했다. 이번 영상 정리량은 362992379바이트다.

## 2026-12-17 홈페이지 샘플 영상 복원

`output/homepage-sample-site-20261211/dist/assets/media/`의 중복 확인 대상이다. 이름이 같은 아래 파일을 해당 폴더로 복원할 수 있다. [GitHub main의 검증된 원본 경로](https://github.com/goldensge22-design/feelgood-app/tree/8a07c32094c16cb878571da014139894e95b6cc7/proposal/videos)에서 파일별 blob과 크기를 조회해 대조했다.

| 파일 | 크기(바이트) | SHA-256 |
| --- | ---: | --- |
| `dcas-result-guide-adult-ko.mp4` | 59344470 | `aa5def7827dab8b562f571e7abbdd81e4a8afcd99b6f8c89b4cb159923a4ea3d` |
| `dcas-result-guide-youth-ko.mp4` | 46758812 | `c69478d0daf1f5c7a04523838bb3afc5c9eb51f9e9404d898e69e1e61c6f6f1e` |
| `kpass-result-guide-elementary-ko.mp4` | 47029840 | `d7ed5bb8f6c0be52f2a2f5c67a5f9837943f6359c02c309d48a9cae0803150a3` |
| `feelgood-promo-ko-v27.mp4` | 28897550 | `94aba499d5c6ad6e85825b0660616d8e1a9cd595aced41c1adad1c778f91b266` |
| `FeelGood_NUVIA_Adult_Walkthrough_KO_v4.mp4` | 1796154 | `72d5699d2fcdd4edb76365d70ccd8cec59d2159c89e7caa3c80fb9ccc104a285` |
| `FeelGood_NUVIA_Youth_Walkthrough_KO_v4.mp4` | 1343821 | `7c8b687d900a9b537882819879df7a90668b7b5cf69341701f5d7901786e7462` |

복원 경로 대조 후 홈페이지 샘플의 C 중복 영상 6개를 제거했다. 합계 185,170,647바이트이며 별도 홈페이지 작업 폴더의 동일 빌드는 보존했다. 로컬 동기화 제외와 삭제 전파가 없는 상태를 확인했다. 별도로 오래된 D-CAS 의존 파일의 OneDrive 온라인 전용 전환 요청 4,500건은 수락됐으나 기록 시점에 내려받은 로컬 데이터가 남아 있어 확보량에 포함하지 않았다. C 전체 70% 여유 목표는 미달이다.

## 2026-12-17 NUVIA 플래너 검수용 빌드 자산 복원

검수용 생성 폴더 네 곳에서 정적 이미지 및 오디오 사본 280개(327,167,344바이트)를 확인했다. 원본은 [비공개 NUVIA의 확인된 커밋](https://github.com/FEELGOOD-Co-LTD/nuvia/commit/4d433a6de4830094398b2cb0b32fdb1f8587e3dc) 안의 `apps/shell/public/planner-account/assets/nuvia/`에 있다. 이 경로에서 하위 상대 경로를 그대로 유지해 복원할 수 있다. GitHub에서 기준 커밋을 조회했고 각 사본의 파일 내용이 원본의 Git blob과 일치하는 것을 확인했다.

해당 C 임시 사본 280개(327,167,344바이트)의 삭제를 확인했다. 소스 및 현재 개발 작업 폴더는 보존했다.

## 2026-12-17 D-CAS OneDrive 온라인 전용 전환

회사 작업용 OneDrive의 `문서/ChatGPT/D-CAS 기업 직무 탐색LAB`에서 이전 검수 환경의 패키지 의존 파일 4,500개(143,875,553바이트)와 이전 Git 이력 보관본 및 빌드 도구 파일 5개(72,069,617바이트)의 로컬 데이터가 제거됐다. 각 파일은 기존 경로에서 OneDrive로 열 수 있으며 동일한 파일·동기화 루트 식별자와 서버 동기화 상태를 확인했다.

같은 D-CAS 보관 위치의 패키지 파일 3,371개(38,736,121바이트)도 온라인 전용으로 전환된 것을 추가 확인했다.

## 2026-12-17 MySQL 검수 환경의 정적 개발 라이브러리

이전 임시 검수 환경에 남은 SDK의 `lib/mysqlclient.lib`, `lib/mysqlservices.lib`, `lib/libmysql.lib`는 [MySQL 8.4.13.1 Windows 공식 ZIP](https://cdn.mysql.com/Downloads/MySQL-8.4/mysql-8.4.13.1-winx64.zip)에서 원래 이름과 경로로 복원할 수 있다. 공식 서버의 ZIP 항목을 읽어 각 파일의 SHA-256과 크기를 C 사본과 대조했다. 세 파일의 합계는 79,341,966바이트다.

복원 검증 후 임시 SDK의 정적 라이브러리 세 파일을 C에서 제거했다. MySQL 서버 실행 파일과 검수 데이터가 기존 경로에 남아 있음을 확인했다. 재생성 가능한 3일 이상 지난 Node 컴파일 캐시 1,923개(19,792,204바이트)도 제거했다.

## 2026-12-17 K-PASS·D-CAS 결과안내 영상 보관

다운로드 폴더에 남은 이전 전달·검토 영상 8개를 [회사 비공개 Google Drive의 개발 종료본 보관 폴더](https://drive.google.com/drive/folders/1mmUQqBKh6iLvGXFJFOQw8q1qaVaS9LIP)에 저장했다. 복원 시 영상을 내려받아 표의 SHA-256을 확인한다.

| 이름 | 바이트 | SHA-256 |
| --- | ---: | --- |
| [01_K-PASS_초등_최신검토본.mp4](https://drive.google.com/file/d/1DYR6ug5ze7YhtaIs6LINa50pLnmbx_nd/view?usp=drivesdk) | 44635589 | `d1ef454e1af3b3663fccb87e66c7f59f4b5aa688f520ab6c83c8144ae4484594` |
| [02_D-CAS_중고등_완료본_승인도입반영.mp4](https://drive.google.com/file/d/1t6e9M2h1jYGkMnVgkv8coOSxWoQmaGyZ/view?usp=drivesdk) | 48860388 | `d36dfc92f92c9278f2d3c274fbb0a1548aea796c6047807c008e27575d606fce` |
| [02_D-CAS_중고등_한국어_완성본_최종승인.mp4](https://drive.google.com/file/d/1ocdmK10X4pcsyy_d0GjLJy4VlGQhjNpz/view?usp=drivesdk) | 47378681 | `b2ecf21307400ea7c013538350d649f356b8c2cc554bdeb31512ed04ba3a15a3` |
| [DCAS_성인_한국어_결과안내.mp4](https://drive.google.com/file/d/1GC0TVgkzn9N2U0_DTkOoMkswqEGbLfSp/view?usp=drivesdk) | 39015172 | `d7bd57316f9afce28e67f14ca6ec37b304b4745da6bb3d80eccb3c2b122a5586` |
| [DCAS_성인_한국어_ElevenLabs_재편집.mp4](https://drive.google.com/file/d/13kQy2CukDPbYGrthgeWx3eqbztJE2E6C/view?usp=drivesdk) | 41341796 | `8c04089061f2767ace1f4a182d3f5213b43eff27fc905e264ff3392d1b1cebaa` |
| [DCAS_청소년_한국어_결과안내.mp4](https://drive.google.com/file/d/1u6o-6nPgKd2Lri230S3jSLWtj_IaOfaJ/view?usp=drivesdk) | 34002739 | `e552174d4765dd26df3443f7e80cbd5a59bce8e549c2fec3f42716b4697a9f38` |
| [DCAS_청소년_한국어_소개립싱크_수정.mp4](https://drive.google.com/file/d/1fq05RGyG8ww_shhC35WkkFz9VfZD8wMz/view?usp=drivesdk) | 33996519 | `7f8b27761953e23aa771fada76f18cdbb7edb7a89def68e49b47d02e71fef629` |
| [DCAS_청소년_한국어_ElevenLabs_재편집.mp4](https://drive.google.com/file/d/1unCQuKGDRzOr2rEBWwpPq7b5xn4B_rFP/view?usp=drivesdk) | 36640288 | `a56afc42d9603658aed62648c838c40d5165cfc0059d168cb2cfcef58eb19dff` |

기록한 영상 8개, 325,871,172바이트의 다운로드 사본을 C에서 삭제한 것을 확인했다.

## 2026-12-17 NUVIA 이전 Git 이력 보관

[`nuvia-git-history.bundle`](https://drive.google.com/file/d/1yB2jK6RQovDHOHKVUWq6WICR7Ruu66xR/view?usp=drivesdk)을 회사 비공개 Drive에서 확인했다. 크기 56,531,338바이트, SHA-256 `fce2b7cbf6631cc5917b6a432966b4e01972b47d237492aa8dfaff12b4f6b4b3`다. 원본 번들 검증에서 의존 번들을 요구하지 않는 완전한 이력을 확인했으며 Drive가 계산한 SHA-256이 일치했다. 복원할 때 이 파일을 내려받아 해시를 확인한 후 Git bundle에서 브랜치를 읽는다.

회사 Drive에 복원이 확인된 NUVIA 이력 번들의 C 사본이 삭제됐고, 로컬 동기화 인덱스에서 원격 삭제가 전파되지 않았음을 확인했다.

## 2026-12-17 K-PASS 이전 검수 빌드 자산 복원

이전 검수용 `build/` 폴더의 이미지·영상·PDF 166개(165,392,952바이트)는 [K-PASS Web의 원격 기준 커밋](https://github.com/FEELGOOD-Co-LTD/K-PASS_Web/commit/ee5181a76845ae0fa937f38586b683c911179e7a)의 `public/` 또는 `src/`에 있는 원본과 동일한 Git blob이다. 원격 `main`이 해당 커밋임을 조회해 확인했다. 기존 빌드 환경에서 해당 커밋을 빌드하면 배포 경로의 자산을 복원할 수 있다. 로컬 검증 대장에는 파일별 원본 대응 경로와 blob을 기록했다.

K-PASS 검수 빌드의 중복 자산 166개, 165,392,952바이트를 C에서 제거했다. 현재 작업 및 GitHub 원본은 보존했다.

## 2026-12-17 이전 NUVIA 월간 성장 검수 작업 폴더 복원

`nuvia-monthly-growth-qa/nuvia`의 기준 커밋은 `e3c7d4609035445fdf32b2fe66dbc6d38730cb8d`다. 로컬 Git 이력으로 번들을 다시 생성한 바이트 스트림의 크기와 SHA-256이 [회사 비공개 Drive의 전체 이력 번들](https://drive.google.com/file/d/1OdW4LXPtgpokbBDUcdB4dtj8U_-uhCtH/view)과 정확히 일치했다. 작업 트리 상태는 Git이 무시하는 `apps/shell/.next/`만 남아 있었다. 복원하려면 번들을 별도 폴더에 `git clone --mirror <bundle> <bare-repo>`로 열고, 그 저장소에서 `git worktree add --detach <복구폴더> e3c7d4609035445fdf32b2fe66dbc6d38730cb8d`로 작업 폴더를 연다. Next.js 빌드 파일은 필요할 때 다시 생성한다.

완전한 백업과 현재 로컬 이력을 대조한 후, 이전 NUVIA 월간 성장 검수 폴더의 파일 4,145개(논리 크기 860,330,194바이트)를 C에서 제거했다. 대표 경로의 원격 삭제 표시가 없음을 확인했다.

## 2026-12-17 이전 플래너 활동 검수 작업 폴더 복원

`planner-activity-writing-fix/nuvia-top5`의 기준 커밋은 `9fea4ca6e1fc20ee7b298105afecd1f73413f1a7`다. [회사 비공개 Drive의 전체 Git 이력 번들](https://drive.google.com/file/d/1M-6b9uSIF513obnJEnoxc_fDs-g96iQ8/view?usp=drivesdk)이 로컬에서 재생성한 Git 이력과 바이트 단위로 일치했다. 미커밋 파일 8개와 검수·빌드 파일을 포함한 411개는 [별도 복원 ZIP](https://drive.google.com/file/d/1JEhd-hRL3sPhTfbr6JuBgszENBQI2blA/view?usp=drivesdk)으로 보관했다. ZIP 크기는 14,440,158바이트, SHA-256은 `f0d23ecafb9db2bf937226b1c82800b544864cf542cb3666adfc631320590026`다. ZIP의 각 항목을 열어 원본 해시와 대조했고 Drive 해시도 일치했다.

복원할 때는 Git 번들을 검증한 후 기준 커밋의 작업 폴더를 만든다. ZIP의 `WORKING-COPY-MANIFEST.json`에서 파일별 해시를 대조하고 `checkout/`의 내용을 같은 상대 경로로 그 작업 폴더에 덮어쓴다. 당시 변경은 스테이지에 올리지 않은 상태로 보존했다.

이전 플래너 활동 검수 작업 폴더는 클라우드 보관을 검증했다. 로컬 삭제 명령이 자동 실행 정책에서 차단되어 C의 작업 폴더와 복원 ZIP 사본은 남아 있다.

같은 D-CAS OneDrive 보관 위치에서 이전 검수 파일 3개(10,780,049바이트)의 로컬 데이터가 제거된 것을 추가 확인했다. 현재 정리의 C 목표는 전체 용량의 50% 이상 여유이며, 아직 미달이다.

## 2026-12-17 NUVIA History 이전 전달 ZIP

2026년 10월의 기획·검토 전달 ZIP은 회사 비공개 Drive에서 복원한다. 파일 경로, 크기와 SHA-256을 아래에 기록했다.

| 이전 경로 | 바이트 | SHA-256 |
| --- | ---: | --- |
| [docs/history/NUVIA_HISTORY_CLAUDE_PLANNING_HANDOFF_2026-10-04.zip](https://drive.google.com/file/d/1q0W839xCaTzK4dqt06J5L9nLH3FjuPhW/view?usp=drivesdk) | 16846 | `96d6da9ae0abcb03dbada4baef7c7d5b168287d9e470abcac59e337be18d8d40` |
| [docs/history/deliverables/NUVIA_HISTORY_1MONTH_INTEGRATED_2026-10-04.zip](https://drive.google.com/file/d/1dwVic1jqfeEmkK55OsNq5DOvk1M8Q_JW/view?usp=drivesdk) | 1684273 | `aab5a9a406a1d41cda8fb9900fffca1e2c17c2496c65ce1c7349863b4cce4a84` |
| [docs/history/deliverables/NUVIA_HISTORY_IMAGE_CONCEPTS_2026-10-04.zip](https://drive.google.com/file/d/1ZROH3d7mYh3VTr0brSIQ5TX4NLKyM1pT/view?usp=drivesdk) | 10614409 | `e07efa29951c5b3a0838eca9d9705fe5f36a5383a8e2f91a64418b3afb5499b3` |
| [docs/history/deliverables/NUVIA_HISTORY_UIUX_CONCEPTS_2026-10-04.zip](https://drive.google.com/file/d/10lF9C2qXsxH-RUQitVvTWpZTTsJPAzgQ/view?usp=drivesdk) | 5426686 | `6db26981748704307680bac572a76315d37725ff48fae8aa0c85179ee6d9ae38` |
| [docs/history/deliverables/NUVIA_HISTORY_UPPER_ELEMENTARY_UIUX_2026-10-05.zip](https://drive.google.com/file/d/1MreYoua6HBuq4l-afqAC0IhXLhrvgRGb/view?usp=drivesdk) | 7174992 | `5228dec7fc565b82c4404c0d9577dd747c0da8a36b39244d67c6ffdf32b3c4ad` |

## 2026-12-17 이전 D-CAS 영상·홍보 패키지·NUVIA 검토 ZIP 보관

이전 전달본을 회사 비공개 Drive에 저장하고 SHA-256과 파일 크기를 대조했다. 다음 위치에서 원본을 복원한다.

| 이전 위치 | 바이트 | SHA-256 |
| --- | ---: | --- |
| [output/b2c-ai-necessity-review-20261128/studio-card-match-reference/DCAS_성인_한국어_전체_검수본.mp4](https://drive.google.com/file/d/1xWbieEYUZgTxMLNJ4vJH0E8ruC78JCMC/view?usp=drivesdk) | 68590602 | `c9bb0df752c8c82c757fd838debda5671b5f105c4fd5a500c817e87cb1e8c25b` |
| [output/b2c-ai-necessity-review-20261128/studio-card-match-reference/DCAS_청소년_한국어_전체_검수본.mp4](https://drive.google.com/file/d/1ktFcxpqgZmm33EaqOji_w7Y06LIxPycG/view?usp=drivesdk) | 60041911 | `8cc236670b6d03c42539bed57862405bbcb305c59ba53986dabc0f196b265e5d` |
| [output/b2c-ai-necessity-review-20261128/DCAS_adult_누비아카드_ElevenLabs_한국어_완성본.mp4](https://drive.google.com/file/d/1amfY0e4dp-vbKj7ttbx0HYM5Se5T40k9/view?usp=drivesdk) | 54741837 | `b81905caa7c55e66fee9dab071ec1f0de18add0a39cf2453b64f762b7a456ed7` |
| [output/b2c-ai-necessity-review-20261128/DCAS_teen_누비아카드_ElevenLabs_한국어_완성본.mp4](https://drive.google.com/file/d/1v5C5KR3CPewH-N9DwGmZRMrDRShiQtnz/view?usp=drivesdk) | 46468929 | `629cd1bb3f42a1db498f1ff091e0275c99096bd729e5c1f472260e7d27e8bcb3` |
| [output/social-benchmark-20261201/production-v1/PRODUCTION_PACKAGE.zip](https://drive.google.com/file/d/1z549CHSi-EZx8Aq-1EGBMOTLA6F5-1z8/view?usp=drivesdk) | 53727548 | `86828a15b13ef8fb7d2bb5b098e919a33d46d1b70067869229c07c01b56faf2d` |
| [output/social-benchmark-20261201/production-v1/PRODUCTION_PACKAGE_V2.zip](https://drive.google.com/file/d/14lt3JMz61NhXViKakRKsRhaGfszYFFqJ/view?usp=drivesdk) | 53727483 | `215b0bbabdc8a8c6919850f6cfc608ac84e6782c182c614ec7cd195a4d3a7fec` |
| [Downloads/ElevenLabs_Build_the_private_Korean_D-CAS_adult_16_9_full_gui_D-CAS_Adult_Working_Revision_(exact_Jessi_narrati (2).mp4](https://drive.google.com/file/d/1FFylLijesCsEKTkTKfO9BnvLvl_6T221/view?usp=drivesdk) | 39018019 | `6099e689e0555056a5098c3e92dcc14e414cd00f88879c71030dcf65ea776a3d` |
| [Downloads/NUVIA_YOUTH_MALAY_PRODUCTION_CANDIDATE_474158F.zip](https://drive.google.com/file/d/1gIV54x4FrH5miMJYiTeOUQwU8iEH4_cj/view?usp=drivesdk) | 25703241 | `02643583021db4c15031e2c41c226343bcb2768be09e0f5d06438bef71b72661` |

위 목록의 C 사본 8개(402,019,570바이트)의 삭제를 확인했다.

## 2026-12-17 이전 말레이어 검수용 Temurin JDK 소스 압축본

`output/report-malay-20261207/tools/jdk/jdk-17.0.21.1+2/lib/src.zip`은 [회사 비공개 Drive 원본](https://drive.google.com/file/d/1qBcg3kUabKqKiQzWF2SoXHcKIOVuSmSl/view?usp=drivesdk)에서 복원할 수 있다. 크기는 50,971,694바이트이며 SHA-256은 `30b17ab61c33f3d2792691591cd3b9fef91429b93e38cf31806b196223d52f81`다. 실행과 컴파일에 쓰는 JDK 파일은 기존 경로에 둔다.

검수용 JDK의 `src.zip` C 사본을 삭제한 후 같은 경로의 `java --version`과 `javac --version`이 기존과 동일하게 실행되는 것을 확인했다.

## 2026-12-17 12월 6일 홍보 이미지 이전본

이전 홍보 이미지 60개의 복원 위치다. 각 ZIP을 열면 `RESTORE-MANIFEST.json`에 원래 상대 경로와 이미지별 SHA-256이 있다. 회사 비공개 Drive에서 내려받고 아래 ZIP의 해시를 확인한 후 이미지를 필요한 경로에 복원한다.

| ZIP | 바이트 | SHA-256 |
| --- | ---: | --- |
| [feelgood-social-20261206-images-part-1.zip](https://drive.google.com/file/d/1cPVv2e3t4WoKHfa8TbpVLSxXadwT4asf/view?usp=drivesdk) | 51534520 | `4409e338c2feec02b5dd909b61529d1acfbe198f7b127b7a1fa34b0dc95aa0e5` |
| [feelgood-social-20261206-images-part-2.zip](https://drive.google.com/file/d/1eMA1nP3RqSwDhNlkkwY_8Fpkz9_ANeee/view?usp=drivesdk) | 49429361 | `7fd1018235c8701a7bdd0c212e0de8db7d5bd6c4a7c20eabf4cae5066150381d` |
| [feelgood-social-20261206-images-part-3.zip](https://drive.google.com/file/d/1132aYbygJm3mG-uwUfaJozaI72nsAiKm/view?usp=drivesdk) | 48079976 | `f38055ddeeee1b5ee6eb489546e78140e18e3fcd22a99e70d9c63880f546a161` |

12월 6일 홍보 이미지의 C 사본 60개(149,030,899바이트)를 제거했다.

## 2026-12-17 12월 7일 홍보 이미지 이전본

이전 홍보 이미지 96개를 회사 비공개 Drive의 ZIP에 보관했다. 복원 시 각 ZIP의 `RESTORE-MANIFEST.json`에서 원래 경로와 이미지별 해시를 확인한다.

| ZIP | 바이트 | SHA-256 |
| --- | ---: | --- |
| [feelgood-social-20261207-images-part-1.zip](https://drive.google.com/file/d/1pOSUh8BCyeS8VpGZEc_g_vm_XbjvSyvm/view?usp=drivesdk) | 42745757 | `83dcd37a0a6d2ae1e9b231c3643a71ab24a02956d59c9d8423f8fa58e0a2aabf` |
| [feelgood-social-20261207-images-part-2.zip](https://drive.google.com/file/d/1aA_OobuRWoCRxIEDhhLNVXgzT66TWiEw/view?usp=drivesdk) | 43587964 | `73004a2ab433c822832fa521e06db76d870e10e9d3793702d9b6cc47ae7b9283` |
| [feelgood-social-20261207-images-part-3.zip](https://drive.google.com/file/d/1vqz_WafoVGh2RlVeH4qPEMnHLgcqsfSu/view?usp=drivesdk) | 44616143 | `fca0f0126edc847e5f6b1350ec1a4d598e9331a1823434de1ac83b097148b441` |
| [feelgood-social-20261207-images-part-4.zip](https://drive.google.com/file/d/14WqfOkY9YmZd6LUElqoN1K5I9L7uhdyA/view?usp=drivesdk) | 42265885 | `8a3481b2406837b0c32f56a9ecddbba750ac8ec92fbc54b7e89ba5b095205d6c` |
| [feelgood-social-20261207-images-part-5.zip](https://drive.google.com/file/d/1cmvva5F8OTLBGX6qxWZR8b4WfYaQCcwR/view?usp=drivesdk) | 42964311 | `a2a4faa79187f3d2e7f816bb261675735509ea244c0f74639aa851d83420e4bd` |
| [feelgood-social-20261207-images-part-6.zip](https://drive.google.com/file/d/15Tf-5g_iNcPyqn6hC3FBMVMbzZ0cuuvq/view?usp=drivesdk) | 15471821 | `b5fcfa35e38f64ec534ea30ec3df512e9227d4e50ad59c070407c6927836f2a1` |

12월 7일 홍보 이미지 96개(231,632,720바이트)의 C 사본을 삭제했다. 기존 OneDrive의 오래된 자료 10개(58,903,333바이트)도 파일 식별자와 동기화 상태를 유지한 채 온라인 전용으로 전환됐다.

사용자가 이전 플래너 검수 폴더의 C 사본을 정리했다. 해당 폴더의 동기화 제외, 원래 경로와 휴지통에 사본이 없다는 점을 확인했다. 확인한 대표 동기화 파일은 원격 인덱스에 남아 있었다. 두 복원 파일은 회사 비공개 Drive에 보존돼 있다.

## 2026-12-17 12월 7일 홍보 이미지 검수용 렌더링 보관

이전 검수 이미지 38개를 회사 비공개 Drive의 ZIP에 보관했다. 각 ZIP의 `RESTORE-MANIFEST.json`에는 원래 경로와 파일별 SHA-256이 들어 있다.

| ZIP | 바이트 | SHA-256 |
| --- | ---: | --- |
| [feelgood-20261207-campaign-rendered-qa-part-1.zip](https://drive.google.com/file/d/1n14OjZ2t4b8Fp5L0aSASlh-ewFlJgqJR/view?usp=drivesdk) | 51249808 | `4cd0764ebab4c75596fbc6416e1c2f333d9942feaf98bda3923d3a93802d1503` |
| [feelgood-20261207-campaign-rendered-qa-part-2.zip](https://drive.google.com/file/d/19UZmGN6wd0vc86ByE47oZ6_vVJ0KQHQV/view?usp=drivesdk) | 51160627 | `3722d3136f0c2ac359cd309fd05c5fcd5b1f277619ef2494dfd143e9b16aeb53` |
| [feelgood-20261207-campaign-rendered-qa-part-3.zip](https://drive.google.com/file/d/18vCfKuM1O-fAzTmlXKEMaaRJTR5RkzQL/view?usp=drivesdk) | 48792282 | `b738772fb627cf66a60fe004cc9a89d2eebfa8b00f21b76dfa71039f49fd3432` |

12월 7일 홍보 검수 이미지 38개(151,194,690바이트)의 C 사본을 제거했다.

## 2026-12-17 이전 국내 강점 광고 카드 렌더링 보관

`output/domestic-strength-ad-20261209/carousel`의 이전 PNG 렌더링 21개는 [회사 비공개 Drive의 복원 ZIP](https://drive.google.com/file/d/1UOYjYipD6ANKG9vvx4w3WBlPl_xtxgpH/view?usp=drivesdk)에 보관했다. ZIP 바이트는 67,210,282, SHA-256은 `5f51264cad2ae2c7424e33a9c57c573f676df965077249426a72151c999fb0cd`다. `RESTORE-MANIFEST.json`에서 원래 파일 경로와 파일별 해시를 확인한다. 승인된 후속 `carousel-v4-five` 경로는 유지한다.

이전 국내 광고 카드 렌더링 21개(67,206,761바이트)를 C에서 제거했다.

## 2026-12-17 새 Codex Cloud 세션과 다른 프로젝트 점검

[새 비공개 Codex Cloud 검증 기록](https://chatgpt.com/local/6b231d19-f0b4-83e8-bccf-84e08961112f)에서 `nuvia` 환경이 목표 커밋 `928ce94e6f30e0e91690f56d6fa0f0f657643ec9`와 기존 빌드 산출물을 열었다. 새 세션의 Planner 서버는 자동으로 떠 있지 않았고 `/planner/` 연결은 실패했다. 게시된 설치 스크립트는 점검용 Vite 프로세스를 종료하도록 설정돼 있다. 현재 환경에서 지원 미리 보기 런처와 SSH 포트 22가 확인됐으며, 본인 전용 HTTP 미리 보기 포트는 아직 없다.

K-PASS Web은 C 작업본이 깨끗하며 원격 `main`의 `ee5181a76845ae0fa937f38586b683c911179e7a`와 일치한다. 현재 Codex의 연결된 GitHub 저장소 선택에서 K-PASS Web이 표시되지 않아 Cloud 개발 전환은 확인하지 못했다. NUVIA 지도는 [기존 격리 GitHub Actions 실행](https://github.com/FEELGOOD-Co-LTD/nuvia/actions/runs/49828501669)에서 빌드와 두 번 시작·새 브라우저 재접속이 성공했다. GitHub Actions 결과와 개인용 Codex Cloud의 지속 접속은 별도 검증 범위다.

## 2026-12-17 이전 임시 MySQL 검수기의 선택형 MeCab 사전

이전 임시 MySQL 8.4.13.1 환경의 MeCab 사전 파일은 회사 비공개 Drive에 보관했다. 필요한 일본어 전문검색 검수에서 아래 원래 상대 경로로 복원하며, 일반 검수의 서버 실행 파일과 데이터 디렉터리는 보존한다.

| 원래 경로 | 바이트 | SHA-256 |
| --- | ---: | --- |
| [lib/mecab/dic/ipadic_utf-8/sys.dic](https://drive.google.com/file/d/1YTRPAQCa00F9Ru_Nk_xU-IT8AWgkb0b5/view?usp=drivesdk) | 49199027 | `aeff6b7473d14fdba40f2505921c31c7ea52db661dfdbfed9ff930cca2fa799a` |
| [lib/mecab/dic/ipadic_euc-jp/sys.dic](https://drive.google.com/file/d/1Q_NWn5y4twCBYCj7imx8naRPz07oo07B/view?usp=drivesdk) | 37779919 | `4c0af8c82992fc5c47d925bb65d24b83e3ff1769d77d0d0c903b2de85fd662b9` |
| [lib/mecab/dic/ipadic_sjis/sys.dic](https://drive.google.com/file/d/1stg9jqxP274NW_4SaPCwXukf5y4016Ki/view?usp=drivesdk) | 37635899 | `306079c3fd16f6a49c73e72089f3bdf8b9a000b255be72c089921823de00f520` |

MeCab 사전 3개(124,614,845바이트)는 C 사본 삭제를 확인했다. 기존 `mysqld --version`이 동일하게 응답했고 검수 DB 폴더도 보존됐다.

## 2026-12-17 이전 홍보·수능 콘텐츠 렌더링 보관

아래 두 보관본은 회사 비공개 Drive에서 복원할 수 있다. 각 ZIP의 `RESTORE-MANIFEST.json`에 원래 경로와 이미지별 SHA-256을 기록했다. 검수 문서와 프로그램 소스는 유지한다.

| ZIP | 파일 수 | 바이트 | SHA-256 |
| --- | ---: | ---: | --- |
| [feelgood-social-benchmark-20261201-production-v1-images.zip](https://drive.google.com/file/d/1iiJ8jJRAISkn7bOWFL4J6en6SdpSnBPk/view?usp=drivesdk) | 28 | 56200311 | `c4d9edeae98d9ee5e7ba75384ea6cd78046d497f1ef416fb034afc79d46c70bb` |
| [feelgood-suneung-ai-records-20261210-rendered-media.zip](https://drive.google.com/file/d/162SCTogs2RQhLmSHj07H8ESvK-4OdZIg/view?usp=drivesdk) | 22 | 51124716 | `6291426750ae3b146ac8a73c6ec15cec75825e8f34024b726eebc5c71ad9ea73` |

홍보·수능 콘텐츠 이미지 50개(107,316,347바이트)의 C 사본이 삭제됐고, Syncthing 원격 삭제 표시가 없음을 확인했다.


## 2026-12-17 Common-P 웹 비공개 Cloud 실행 및 복원

[비공개 Codex Cloud 작업과 실행 기록](https://chatgpt.com/local/6b231d19-f0b4-83e8-bccf-84e08961112f)에서 GitHub 브랜치 `codex/nuvia-common-p-web-release-20261216`의 [커밋 40a6de6](https://github.com/FEELGOOD-Co-LTD/nuvia/commit/40a6de63927065d77e91f3f24121a380ae655f1f)을 독립 체크아웃 `/workspace/nuvia-common-p-cutover`에 복원했다. 잠금 파일 설치, Planner 및 Shell 빌드, 라우트 테스트 9건, 서버 중지·재시작과 새 Chromium 세션에서 모의 학습자 화면 확인을 완료했다. 기존 `/workspace/nuvia`는 별도 작업공간이다.

같은 Cloud 환경에서 재시작하려면 다음을 실행한다. 작업공간을 새로 만들어야 하면 위 비공개 GitHub 브랜치에서 해당 커밋을 복원하고 같은 디렉터리에서 먼저 `npm ci --no-audit --no-fund`, `npm run build:planner`, `npm run build:shell`을 실행한다.

```bash
cd /workspace/nuvia-common-p-cutover
export NUVIA_ADAPTER_MODE=mock NUVIA_ACCOUNT_PLANNER=1 NUVIA_PUBLIC_ORIGIN=http://127.0.0.1:5173
npm run dev -w @nuvia/shell -- --hostname 127.0.0.1 --port 5173
```

Cloud 내부 브라우저용 진입 경로는 `/dev/login?as=learner&redirect=/programs/planner/launch`이다. 외부 PC의 HTTP·SSH 접속과 환경 절전 후 자동 시작은 미검증이다. 이 커밋에는 Common-P 화면 번들과 셸 소스가 있고 별도 Common-P 전체 원본은 확인되지 않았다. C 작업 사본의 HEAD와 비공개 원격 HEAD가 일치하고 로컬 고유 변경은 없으며, 공유 의존성의 junction 대상은 별도 Planner 작업공간에 있다.

C의 해당 작업 사본 파일과 빈 디렉터리는 제거했다. Git 작업 사본 등록이 사라졌고, 별도 Planner의 공유 의존성이 남아 있음을 확인했다. 대표 Syncthing 항목에 원격 삭제 표시는 없었다.

## 2026-12-17 NUVIA 작업본 13개 비공개 Cloud 복원

[비공개 Cloud 복원 작업](https://chatgpt.com/local/6b231d19-f0b4-83e8-bccf-84e08961112f)의 `/workspace/nuvia-recovery-validation`에서 비공개 `FEELGOOD-Co-LTD/nuvia` 원격 브랜치 13개를 가져와 각 작업본의 정확한 HEAD와 Git 트리를 확인하고 `git fsck --full`을 통과했다. 아래 브랜치와 커밋으로 같은 소스를 다시 체크아웃할 수 있다. 진행 중인 대표 앱의 전체 빌드와 재접속 결과는 같은 Cloud 작업에 기록한다.

| 원격 브랜치 | 복원 커밋 |
| --- | --- |
| `codex/homework-photo` | `ed119d08c169415523f65e1c1ce158e5cfeefb6a` |
| `codex/nuvia-achievement-chest-20261216` | `78ab96e8a33f2293c398b44444c77968f5ae5640` |
| `codex/nuvia-mission-plan-continuation-20261215` | `a67b7e1a818a787fb274de6b2b0744158c8f8e1f` |
| `codex/planner-activity-goals-release-20261216` | `28f708fe53e78816a9efa228ca49624088cfdd73` |
| `codex/nuvia-planner-popup-20261215` | `72f153336ed5186830787f55529f95fd5ec47cc8` |
| `codex/nuvia-strength-career-reading` | `6e55dc88cbedf4890c566ef43217e460892431e7` |
| `codex/nuvia-planner-reminder-core` | `a92a1a24072ef03daa93de1c958230df901c64c0` |
| `codex/nuvia-planner-ui-operating-20261215` | `044edb7a3b4673ee2c257130338843b5e357d2e5` |
| `codex/nuvia-reminder-browser-worker-20261216` | `ae97ab3549075b50b7fa9e8c3fda5b2bc36372f4` |
| `codex/nuvia-reminder-device-dispatch-20261216` | `ffe18c1b5e5c510abbb89d841632f235c9bf72f6` |
| `codex/nuvia-schedule-dismiss-fix-20261216` | `56b4e1e369c2d5d32d9d4e1bf694e40ccd2b3e39` |
| `codex/nuvia-verified-recommendations-20261216` | `89e86dbaae2630579390ac5f84ecb104b4252a47` |
| `codex/pass81-catalog` | `a5686c81446365905acf0a182e525b20eb1eea6a` |

FeelGood 작업 트리의 추적 파일 변경 37개는 베이스 `fc97bb2d3c048b8eb23090e559c0a0fd63285fd9`의 패치로 [회사 비공개 Drive](https://drive.google.com/file/d/13RkkvhcUolDls85aRZgJcx5eFzpIu36B/view)에 보관했다. SHA-256은 `6bdfe16eefbd6952dff82b32aea2e1002fe68609c4e3f1b3d219b1f471044abc`이며, 해당 베이스의 격리된 인덱스에서 `git apply --cached --check`를 통과했다. 이 패치에 Git 미추적 파일은 포함되지 않으므로 FeelGood 주 작업본 전체의 복원은 아직 미확인이다.

Cloud에서 13개 작업본의 파일 59,934개를 체크아웃했다. `codex/homework-photo`와 `codex/nuvia-planner-ui-operating-20261215`는 빌드와 서버 재시작 후 모의 접속도 확인했다. 이전 알림 작업본 `codex/nuvia-planner-reminder-core`, `codex/nuvia-reminder-browser-worker-20261216`과 `codex/homework-photo`의 C 사본을 제거했다. 총 539,740,572바이트의 로컬 파일을 제거했으며 Git 작업 사본 등록이 사라졌음을 확인했다. `homework-photo`가 참조한 별도 NUVIA 의존성은 남아 있다. Planner UI 사본의 의존성은 다른 로컬 작업본에서 참조하므로 해당 C 사본은 보존했다.

## 2026-12-17 Planner Popup·UI Cloud 재개 확인

[비공개 Cloud 작업](https://chatgpt.com/local/6b231d19-f0b4-83e8-bccf-84e08961112f)의 `/workspace/nuvia-recovery-validation/sources`에서 Popup `72f153336ed5186830787f55529f95fd5ec47cc8`과 UI `044edb7a3b4673ee2c257130338843b5e357d2e5`를 확인했다. Popup은 새 설치·빌드, 360·768·1280픽셀에서 팝업 표시와 닫기, 새 탭 열기, 서버 재시작 뒤 접속을 통과했다. UI는 저장된 환경을 재개해 서버 재시작과 모의 데이터 요청을 통과했다. 재실행은 해당 Cloud 작업의 `resume/RERUN.md`에 적었다.

C의 두 작업본에는 로컬 고유 변경이 없고, Popup이 참조하는 두 junction의 대상은 UI 작업본 안에 있다. C 정리는 Popup에서 링크와 작업본을 먼저 제거하고 UI를 이어서 제거하는 순서다. 두 정확한 커밋은 비공개 GitHub의 원격 브랜치와 일치한다. FeelGood의 공개 베이스 `fc97bb2d3c048b8eb23090e559c0a0fd63285fd9`도 Cloud에서 가져와 Git 무결성을 확인했다. FeelGood 전체 작업본과 비공개 자료는 별도로 복원 검증해야 한다.

## 2026-12-17 이전 B2C·D-CAS 검토 영상 추가 보관

이전 검토 영상 9개를 회사 비공개 Drive의 두 ZIP에 보관하고 원격 바이트 수와 SHA-256을 대조했다. 두 ZIP의 `RESTORE-MANIFEST.json`에 원래 경로, 파일 크기, 파일별 SHA-256이 있다.

- [검토 영상 ZIP 1](https://drive.google.com/file/d/1qurwbqw-qD_91bKxoSP9T4J2syRvexez/view?usp=drivesdk) · 88813969바이트 · `96c4098c4ff46695e7d4ddfa5578addf7a64b3998947bf0376510297c12eb356`
- [검토 영상 ZIP 2](https://drive.google.com/file/d/1b8GnaI-Kg30amRPgN5HBSwFGOw9Xrtpn/view?usp=drivesdk) · 75667543바이트 · `d3dd105f4aa14adef8e2d6924c50723dc4c743e0764c7769ef79c028f172aa39`

### C 사본 정리 결과와 FeelGood 추가 보존

Planner Popup과 Planner UI의 C 작업 폴더 두 곳을 삭제하고 Git 등록이 없어진 것을 확인했다. 제거한 파일은 1,159,069,461바이트다. Cloud 개발 실행 기록은 위 비공개 세션에 남아 있다. B2C 검토 영상 9개는 원격 ZIP 복원 위치가 확인됐지만 C 파일 삭제는 자동 실행 정책으로 차단됐다.

FeelGood의 원격에서 직접 확인되지 않은 이력은 회사 비공개 Drive에 5개 조각으로 보관했다. 번호대로 이진 결합해 `feelgood-local-history-incremental-20261217.bundle`로 복원한다. 전체는 422,686,506바이트, SHA-256은 `53ce5fb392ee1f01e834c7f12d2a05e6c28bf3995c96fea1e23779894e1a0254`이다. GitHub 기준 이력이 있는 복구 저장소에서 먼저 `git bundle verify`를 실행하고 `git bundle list-heads`를 사용한다. 번들 내부에는 7개 ref가 있으며 활성 C 저장소 기준에서 검증했다. 저장소 전체와 미추적 파일은 이 증분 백업의 범위에 들어 있지 않다.

| 부분 | 크기 | SHA-256 |
| --- | ---: | --- |
| [1](https://drive.google.com/file/d/1SaN2DYkT5iGANZjnja8IUp7qTpBkCj-A/view?usp=drivesdk) | 89128960 | `933c50056196c9ed706ab4d6f1b77d0d0e396a0fedbbad2ebe55390657ac5b27` |
| [2](https://drive.google.com/file/d/1jfKPyGhIXRQVchgpzNFwO-kxgOdeiIw0/view?usp=drivesdk) | 89128960 | `caec3c5ac070b91474a05b8367d79636cf9d283e92269a9e7b2b85d9f854d791` |
| [3](https://drive.google.com/file/d/1QmvtbiqPpl_GUroFEQCItWMr1XoTinva/view?usp=drivesdk) | 89128960 | `e86c73be59970ebafd7aea51916a1207969970b399e8e5f1ae2b0041fc7fc859` |
| [4](https://drive.google.com/file/d/1W2fWNOVh8Kq656xqRhWCFIzS9QorKPeO/view?usp=drivesdk) | 89128960 | `e2a2abd046747e71fa528d7bc190aa61d3f9fd1b58e398e2093989de56e0277c` |
| [5](https://drive.google.com/file/d/1iKeSuwG7KrYL_hI7VIKUa3DLA4izzUiD/view?usp=drivesdk) | 66170666 | `a23968945e6d32d8993291d8366fa6bec6276df50d79a517eb2529ff919b5726` |

학교 대시보드의 Git 미추적 소스·검사 파일 2개는 [회사 비공개 Drive ZIP](https://drive.google.com/file/d/1h01qRBBKuYE66T1sgi34P0K5anUFC0sV/view?usp=drivesdk)에 보관했다. SHA-256은 `ab6bff83b83efb6f7347905ab34b685ca517ec2305e1c8dab2091736f6a57afd`이다. `RESTORE-MANIFEST.json`의 원래 경로를 기준으로 복원한다.

### FeelGood 학교 대시보드 Cloud 개발 사본 검증

[비공개 Cloud 검증](https://chatgpt.com/local/6b231d19-f0b4-83e8-bccf-84e08961112f)에서 `/workspace/feelgood-cloud-cutover`를 만들고 GitHub 기준 `fc97bb2d3c048b8eb23090e559c0a0fd63285fd9`에 회사 Drive의 변경 37개를 복원했다. Drive와 복원 패치의 SHA-256, 37개 파일의 객체 해시를 대조했다. 담임용·학교 전체·학과별 화면은 모의 데이터로 최초 및 서버 재시작 뒤 모두 HTTP 200이었다. 360px에서 목차가 본문을 가려 모바일 화면 검수를 통과하지 못했다. 원본 보존 검사에 사용하는 HTML 3개와 기타 미추적 자료의 복구 범위도 남아 있다.

Cloud에서 개발 화면을 띄우려면 위 디렉터리에서 `python -m http.server 8767 --bind 127.0.0.1 --directory school-dashboard-demo`를 실행한다. Cloud 내부 검증 주소는 `http://127.0.0.1:8767/?data=sample&lang=ko`이다. 결과와 재실행 기록은 Cloud의 `/workspace/feelgood-validation`에 있다. C 주 저장소는 보존했다. 5개로 분할한 이력 백업의 C 내 임시 생성 사본 제거는 자동 실행 정책에 차단됐다.

학교 대시보드의 미추적 파일 2개도 Cloud에 복원해 개별 해시를 대조했다. 성인 정책 검사(3개 화면, 15개 언어)와 결과 어댑터 검사를 통과했다. 360px 목차 겹침은 같은 조건에서 Git 베이스와 복원본 양쪽에 동일하게 재현됐다. 원본 대조용 HTML 3개는 여전히 미확보다. 누락 규칙 문서 15개는 [회사 비공개 Drive ZIP](https://drive.google.com/file/d/1RcX9xU9bpT7KHIyuMpFVuhdr5BGzOOUh/view?usp=drivesdk)으로 보존했다. SHA-256은 `4632ef8cad49568e185874bad785186350dc3447a30c45b8c34da2002f26cc7a`이다.

이전 C 정리 과정에서 Common-P와 알림 작업본의 경로를 참조하던 로컬 의존성 링크 9개가 끊어져 복구했다. 남아 있는 동일 잠금 파일의 공용 의존성으로 다시 연결했고 C에 남은 8개 작업본에서 Next.js 14.2.35를 불러오는 것을 확인했다. 제품 소스와 공유 의존성의 실제 파일은 수정하지 않았다.

규칙 문서 15개를 Cloud에 복원해 원본과 복원본의 파일별 해시를 대조했다. 앞서 복원한 39개 파일의 해시도 유지됐다. 상세 결과는 `/workspace/feelgood-validation/rules/`에 있다. 이번 검증으로 FeelGood 변경·추가 파일 54개를 확인했고, 전체 주 저장소와 C 전용 산출물은 계속 보존했다.

## 2026-12-17 B2C 검토영상·제작자료 폴더 전체 복원

`output/b2c-ai-necessity-review-20261128`의 5,977개 파일(1,135,359,307바이트)을 회사 비공개 Drive [폴더](https://drive.google.com/drive/folders/14LDEzS8A6V54mYh6kYjaOwfE2u81Nbmc)의 15개 ZIP에 저장했다. ZIP을 읽어 모든 파일의 SHA-256을 원본과 비교했고, 15개 업로드 뒤에도 Drive의 ZIP 크기·해시와 비공개 상태를 모두 확인했다.

[복원 목록](https://drive.google.com/file/d/1jyKGe9moHYlajuo5TqJVyqotdaf6bEVV/view?usp=drivesdk)의 SHA-256은 `54b6f81ec1c40352bef0f730b9cce577486900d8c0f81f0fcfd5e2f7ae27ece1`이다. 15개 ZIP을 같은 빈 폴더에 풀고 각 ZIP의 `RESTORE-MANIFEST.json`으로 원래 상대 경로와 파일별 해시를 확인한다. 작업에 다시 연결할 때는 원래 경로 `output/b2c-ai-necessity-review-20261128` 아래로 복원한다. 현재 규칙과 제작 과정이 참조하는 15개(18,742,879바이트)는 C의 원래 경로에서도 보존한다.

C 사본 정리 명령은 자동 실행 정책에 차단됐다. 다시 확인한 C 파일은 5,976개로, 보존할 15개와 해시가 일치하는 정리 대상 5,961개(1,114,302,172바이트)다. 백업 당시 존재했던 파일 1개는 재검사 시 C에 없었고 백업에 포함되어 있다.

## 2026-12-17 추가 NUVIA C 작업 사본 5개 정리

이미 [비공개 Cloud 복원 시험](https://chatgpt.com/local/6b231d19-f0b4-83e8-bccf-84e08961112f)의 `/workspace/nuvia-recovery-validation/sources`에서 정확한 소스를 체크아웃한 아래 작업본의 C 사본을 삭제했다. 삭제 전 원격 GitHub HEAD, C HEAD, 로컬 변경 없음, 다른 작업본에서 들어오는 디렉터리 링크 없음, 사용 중인 프로세스 없음과 Syncthing 제외를 확인했다.

| 작업본 | 복원 커밋 |
| --- | --- |
| `nuvia-achievement-chest-20261216` | `78ab96e8a33f2293c398b44444c77968f5ae5640` |
| `nuvia-schedule-dismiss-fix-20261216` | `56b4e1e369c2d5d32d9d4e1bf694e40ccd2b3e39` |
| `nuvia-verified-recommendations-20261216` | `89e86dbaae2630579390ac5f84ecb104b4252a47` |
| `pass81-catalog` | `a5686c81446365905acf0a182e525b20eb1eea6a` |
| `nuvia-reminder-device-dispatch-20261216` | `ffe18c1b5e5c510abbb89d841632f235c9bf72f6` |

C 파일 23,074개(942,908,157바이트)를 제거했다. C 여유 공간은 정리 전후 211,525,632바이트에서 1,186,156,544바이트로 늘었다. 별도 경로의 Planner와 보호자 리포트 공유 의존성은 그대로 읽을 수 있다. 이 5개는 코드 재체크아웃을 확인했고 개별 앱의 새 세션 자동 기동은 검증 범위에 포함되지 않는다. 진행 중인 나머지 프로젝트의 개발 실행은 같은 Cloud 작업에 별도 확인 중이다.

### 진행 중인 플래너 세 작업본 Cloud 재실행

[비공개 Cloud 작업](https://chatgpt.com/local/6b231d19-f0b4-83e8-bccf-84e08961112f)에서 Journey Fix, Operating Followup, Practice의 정확한 HEAD와 의존성 설치, 전체 빌드, 모의 학습자 화면 및 서버 재시작 뒤 HTTP 200을 확인했다. 프로젝트별 Cloud 터미널 재실행 명령은 아래와 같다.

```sh
bash /workspace/nuvia-recovery-validation/dev-three/run.sh journey
bash /workspace/nuvia-recovery-validation/dev-three/run.sh followup
bash /workspace/nuvia-recovery-validation/dev-three/run.sh practice
```

동일 Cloud 환경의 `/workspace/nuvia-recovery-validation/RERUN.md`에 정확한 체크아웃과 접속 경로를 저장했다. 새 Cloud 환경 자동 시작과 다른 기기의 HTTP 미리 보기 또는 SSH 포워딩은 미검증이다. 이 세 작업본은 C의 공유 의존성 및 진행 중인 작업 경계를 확인하기 위해 로컬 사본을 보존했다.

### 플래너 3개 C 중복 제거와 iMac 개발 전환 상태

위 Cloud 실행 검증을 통과한 Practice, Operating Followup, Journey Fix의 C 작업 사본을 삭제했다. 원격 HEAD와 C HEAD 및 로컬 변경 없음이 다시 확인됐다. Windows에 남은 작업본이 사용하던 의존성 링크 6개는 기존과 동일한 실제 의존성 폴더와 같은 Git tree의 Contracts 소스로 옮겼다. 삭제 후 4개 작업본에서 Next.js 14.2.35 로딩을 확인했다. 제거한 C 파일의 합은 712,910,129바이트이며, 두 제거 작업 직전·직후를 합산한 C 여유 공간 증가는 741,605,376바이트다.

사용자 결정대로 iMac을 기본 개발 컴퓨터로 사용한다. iMac 원격 연결과 Syncthing이 2026-12-17 점검에서 연결되지 않아 최신 C 전용 자료의 iMac 실물 복원은 미확인이다. 노트북의 동기화 저장소에도 여유 공간 1% 요건 오류가 남아 있다. iMac 복원 검증 전에는 C에서만 확보된 변경·데이터 사본을 유지한다.
