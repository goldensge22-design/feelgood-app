/**
 * D-CAS 성인 리포트 — 개인화 엔진 (1단계: 이름 + 숫자)
 *
 * ★★★ 스코프 안내 ★★★
 * 이번 1단계는 "이름 하드코딩 제거"와 "정답률 숫자를 실제 점수로 교체"까지만
 * 다룹니다. "논리설계형 실행가" 같은 유형명, 서술형 문단, 역사적 인물 매칭은
 * K-PASS처럼 축 조합(7종) 기반 콘텐츠 뱅크가 별도로 필요합니다 — 성인 커리어
 * 맥락에 맞는 문구를 새로 설계해야 해서 이번 패스에는 포함하지 않았습니다.
 * 지금은 기존 문구(순차처리+계획력 조합 기준 "논리설계형 실행가")가 그대로
 * 남아있으니, 다른 점수 조합의 사용자에게는 유형명이 실제와 안 맞을 수 있다는
 * 점을 감안해 주세요.
 *
 * ===== D-CAS와 K-PASS의 중요한 차이 =====
 * D-CAS는 "또래 대비 백분위"가 아니라 "정답률(%)" 그 자체를 점수로 씁니다.
 * 그래서 K-PASS처럼 정규분포로 백분위를 재계산하는 로직이 없습니다 —
 * PROFILE.scores에 들어오는 값을 그대로 화면에 반영하기만 합니다.
 *
 * ===== PROFILE 계약 =====
 *   const PROFILE = window.__TEST_PROFILE__ || DEFAULT_PROFILE;
 * K-PASS와 동일한 계약이라 verify-personalization.js를 그대로 재사용합니다.
 */
(function (global) {

  const DEFAULT_PROFILE = {
    fullName: '박준서',
    givenName: '준서',
    genderKey: 'M',
    ageYears: 20,
    gradeLabel: '대학교 2학년',
    testDate: { y: 2026, m: 8, d: 23 },
    scores: { P: 84, A: 71, S: 66, Q: 91 } // 정답률(%) 그대로. 규준/백분위 아님.
  };
  const PROFILE = (typeof window !== 'undefined' && window.__TEST_PROFILE__) || DEFAULT_PROFILE;

  const AXIS_LABEL = { P: '계획력', A: '주의력', S: '동시처리', Q: '순차처리' };
  // 레이더 SVG 좌표 계산 — 원본 파일의 실제 좌표(반경 27~95, 중심 150,150)를 역산해 재사용
  const RADAR_CX = 150, RADAR_CY = 150;
  const RADAR_ANGLES = { P: 0, S: 90, Q: 180, A: 270 }; // 상=계획 우=동시 하=순차 좌=주의 (원본 배치 유지)
  function radarPoint(pct, angleDeg) {
    // 원본 91%가 반경(150,68)~(150,171) 즉 82px 만큼 이동 → 91% 대비 약 90px/100 스케일로 역산
    const r = 20 + (pct / 100) * 75; // 20~95 범위, 원본 91%→약 88 근사치와 유사하게 보정
    const rad = (angleDeg * Math.PI) / 180;
    return { x: RADAR_CX + r * Math.sin(rad), y: RADAR_CY - r * Math.cos(rad) };
  }

  function byId(id) { return document.getElementById(id); }
  function setText(id, text) { const el = byId(id); if (el) el.textContent = text; }
  function setHTML(id, html) { const el = byId(id); if (el) el.innerHTML = html; }
  function hasBatchim(str) {
    const ch = str.charCodeAt(str.length - 1);
    if (ch < 0xAC00 || ch > 0xD7A3) return false;
    return (ch - 0xAC00) % 28 !== 0;
  }
  // 패치: 균형형(4축 최고-최저 차이 20 미만)을 평균 점수로 3단계(LOW/MID/HIGH) 세분화하는 공용 헬퍼
  function getBalTier(s) {
    const vals = [s.P, s.A, s.S, s.Q];
    const max = Math.max.apply(null, vals), min = Math.min.apply(null, vals);
    const levels = vals.map(function (v) { return v >= 75 ? 'HIGH' : (v <= 52 ? 'LOW' : 'MID'); });
    if (max - min >= 20) return null;
    if (levels.every(function (level) { return level === levels[0]; })) return levels[0];
    const avg = (s.P + s.A + s.S + s.Q) / 4;
    if (avg <= 52) return 'LOW';
    if (avg < 75) return 'MID';
    return 'HIGH';
  }
  function balPick(tier, variants) { return variants[tier]; }

  function resolveProfile81Lang() {
    const requested = global.__DCAS_LANG__ || document.documentElement.lang || 'ko';
    return (typeof DCasProfile81 !== 'undefined') ? DCasProfile81.normalizeLang(requested) : 'ko';
  }

  function ensureProfile81Note(sectionId, id, label, text, dir, lang) {
    const section = byId(sectionId);
    if (!section) return;
    let note = byId(id);
    if (!note) {
      note = document.createElement('div');
      note.id = id;
      note.className = 'tip-box';
      section.appendChild(note);
    }
    note.dir = dir || 'ltr';
    note.lang = lang || '';
    note.textContent = label + ' · ' + text;
  }

  function processingSummary(processing) {
    if (processing.isBalanced) {
      return '균형형(동시처리·순차처리 균형) · 두 점수 차이 ' + processing.diff + '%p로, 균형 기준인 10점 이하입니다.';
    }
    if (processing.dominant === 'S') {
      return '우뇌우세형(동시처리 우세) · 동시처리가 순차처리보다 ' + processing.diff + '%p 높아, 우세형 기준인 11점 이상입니다.';
    }
    return '좌뇌우세형(순차처리 우세) · 순차처리가 동시처리보다 ' + processing.diff + '%p 높아, 우세형 기준인 11점 이상입니다.';
  }

  function applyProfile81() {
    if (typeof DCasProfile81 === 'undefined') return null;
    restoreProse();
    const lang = resolveProfile81Lang();
    DCasProfile81.setLang(lang);
    const p81 = DCasProfile81.classify(PROFILE.scores, lang);
    global.__DCAS_PROFILE81__ = p81;

    // 표지와 기질 특성에 4축×3수준의 실제 81유형을 노출한다.
    setText('pf-cover-code', 'NO. ' + p81.code);
    setText('pf-cover-typename', p81.title);
    setText('pf-herotag', p81.labels.profile + ' · ' + p81.code);
    setText('pf-herotype', p81.title);
    ['pf-cover-typename', 'pf-herotag', 'pf-herotype'].forEach(function (id) {
      const el = byId(id);
      if (el) el.lang = p81.lang;
    });

    const temperament = byId('temperament');
    if (temperament) {
      let card = byId('pf-profile81-card');
      if (!card) {
        card = document.createElement('div');
        card.id = 'pf-profile81-card';
        card.className = 'card';
        const hero = temperament.querySelector('.hero-card');
        if (hero && hero.parentNode) hero.parentNode.insertBefore(card, hero.nextSibling);
        else temperament.insertBefore(card, temperament.firstChild);
      }
      card.dir = p81.dir;
      card.lang = p81.lang;
      card.innerHTML = '<h4 style="margin:0 0 8px;font-size:14px;color:var(--navy);">' + p81.labels.profile + ' · ' + p81.code + '</h4>' +
        '<p style="margin:0 0 10px;font-size:13.5px;line-height:1.7;"><b>' + p81.title + '</b> — ' + p81.summary + '</p>' +
        '<div class="two-col">' + p81.fragments.map(function (f) {
          const cls = f.level === 'L' ? 'watch' : 'good';
          return '<div class="temp-block ' + cls + '"><b>' + f.axisLabel + ' · ' + f.levelLabel + '</b><p style="margin:6px 0 0;">' + f.text + '</p></div>';
        }).join('') + '</div>';
    }

    // 81유형은 동일 점수를 직무 점수에 다시 더하지 않고, 지원 강도·추천 이유·환경 조건을 바꾸는 입력으로 사용한다.
    ensureProfile81Note('efficiency', 'pf-profile81-learning-note', p81.labels.learning, p81.recommendations.learning, p81.dir, p81.lang);
    ensureProfile81Note('major', 'pf-profile81-career-note', p81.labels.career, p81.recommendations.career, p81.dir, p81.lang);
    ensureProfile81Note('jobs', 'pf-profile81-job-note', p81.labels.job, p81.recommendations.job, p81.dir, p81.lang);
    ensureProfile81Note('expert', 'pf-expert-processing-note', '두뇌유형', processingSummary(p81.processing), 'ltr', 'ko');
    setText('pf-opinion-summary', p81.title + ' — ' + p81.summary);

    // 전영역 저·중·고 및 동점 균형형은 기존 BAL의 과도한 강점 문구를 상속하지 않는다.
    if (p81.kind === 'ALL_L' || p81.kind === 'ALL_M' || p81.kind === 'ALL_H' || p81.kind === 'BAL') {
      setText('pf-workstyle', p81.recommendations.learning);
      setText('pf-collabstyle', p81.recommendations.job);
      setText('pf-opinion', PROFILE.givenName + ' 님은 ' + p81.summary);
    }
    if (global.FeelGoodGuidanceUI) global.FeelGoodGuidanceUI.apply('dcas-adult', PROFILE, lang);
    if (global.DCasWorkContext) global.DCasWorkContext.afterRender(PROFILE, lang);
    describeSelection(lang);
    return p81;
  }

  if (global.document) document.addEventListener('fg-report-locale-changed', event => {
    if (event.detail.reportId !== 'dcas-adult' || PROFILE.workContext?.status === 'employed') return;
    restoreProse();
    describeSelection(event.detail.locale);
  });

  function setProfile81Language(lang) {
    if (typeof DCasProfile81 === 'undefined') return null;
    global.__DCAS_LANG__ = DCasProfile81.normalizeLang(lang);
    return applyProfile81();
  }
  function josa(word, pair) {
    const map = { '은는': ['은', '는'], '이가': ['이', '가'], '을를': ['을', '를'] };
    const [withB, withoutB] = map[pair];
    return word + (hasBatchim(word) ? withB : withoutB);
  }

  function applyIdentity() {
    // 패치: <select id="majorSelect">의 "컴퓨터공학과" 옵션이 HTML에 selected로 하드코딩돼 있어,
    // PROFILE.majorName을 다르게 넣어도(예: 심리학과) 화면은 항상 컴퓨터공학과로 표시되던 문제 수정.
    // 프로필에 majorName이 있고 select 옵션 목록에 실제로 존재하면 그 값으로 초기 선택을 맞춘다.
    const majorSelectInit = byId('majorSelect');
    if (majorSelectInit && PROFILE.majorName) {
      let hasOption = Array.prototype.some.call(majorSelectInit.options, function (o) { return o.value === PROFILE.majorName; });
      if (!hasOption) {
        const profileOption = document.createElement('option');
        profileOption.value = PROFILE.majorName;
        profileOption.textContent = PROFILE.majorName;
        const customOption = majorSelectInit.querySelector('option[value="__custom__"]');
        const optionHost = customOption && customOption.parentNode ? customOption.parentNode : majorSelectInit;
        optionHost.insertBefore(profileOption, customOption || null);
        hasOption = true;
      }
      if (hasOption) majorSelectInit.value = PROFILE.majorName;
      // 서버에서 받은 전공이 기본 select에 없더라도 컴퓨터공학과로 대체하지 않는다.
      // 알려진 47개 학과/확장 분야면 기존 직무 자료에 연결하고, 알 수 없는 전공이면
      // "매칭 데이터 미연결" 상태를 명시적으로 보여준다.
      const alreadyRegistered = global.DCasJobEngine && global.DCasJobEngine.MAJOR_TO_NCS_MIDDLE[PROFILE.majorName];
      const aviation = global.DCasAviationCatalog && global.DCasAviationCatalog.resolve(PROFILE.majorName);
      if (aviation) {
        global.DCasJobEngine.registerMajor(PROFILE.majorName, 'aviation-major::' + aviation.id);
      } else if (alreadyRegistered) {
        // 항공보안학과처럼 복수 직무군이 명시된 전공은 단일 키워드 추정값으로 덮어쓰지 않는다.
      } else if (global.DCasJobEngine && global.DCasMajor47 && global.DCasMajor47.CATALOG[PROFILE.majorName]) {
        global.DCasJobEngine.registerMajor(PROFILE.majorName, '전공진로::' + PROFILE.majorName);
      } else if (global.DCasJobEngine && global.DCasJobsExtra && typeof global.DCasJobsExtra.guessCategory === 'function') {
        const guess = global.DCasJobsExtra.guessCategory(PROFILE.majorName);
        if (guess && guess.ncsMiddle) global.DCasJobEngine.registerMajor(PROFILE.majorName, guess.ncsMiddle);
      }
    }
    // {{FULLNAME}} / {{GIVEN}} 플레이스홀더를 실제 값으로 전역 치환
    // (SECTIONS가 innerHTML로 꽂힌 뒤 실행되어야 하므로 render() 마지막에 호출)
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    const toFix = [];
    let node;
    while ((node = walker.nextNode())) {
      if (node.nodeValue.indexOf('{{FULLNAME}}') !== -1 || node.nodeValue.indexOf('{{GIVEN}}') !== -1) {
        toFix.push(node);
      }
    }
    toFix.forEach(function (n) {
      n.nodeValue = n.nodeValue
        .replace(/\{\{FULLNAME\}\}/g, PROFILE.fullName)
        .replace(/\{\{GIVEN\}\}/g, PROFILE.givenName);
    });
    // title, attribute 등 텍스트노드 밖에 있는 것도 처리
    if (document.title.indexOf('{{FULLNAME}}') !== -1) {
      document.title = document.title.replace(/\{\{FULLNAME\}\}/g, PROFILE.fullName);
    }
    // t-meta (성별·나이·학년·검사일) — HEADER.meta는 정적 문자열이라 별도로 덮어씀
    const genderLabel = PROFILE.genderKey === 'F' ? '여' : '남';
    const dateStr = PROFILE.testDate.y + '.' + String(PROFILE.testDate.m).padStart(2,'0') + '.' + String(PROFILE.testDate.d).padStart(2,'0');
    setText('t-meta', genderLabel + ' · 만 ' + PROFILE.ageYears + '세 (' + PROFILE.gradeLabel + ') · 성인 진로직무 트랙 · ' + dateStr);

    // 패치: 표지(COVER_HTML)는 {{FULLNAME}}만 전역 치환되고 나머지는 완전 고정이었음 —
    // 성별·나이·학과·인지유형(COGNITIVE ID)·해시태그·핵심추천까지 실제 값으로 교체
    const majorSelectEl = byId('majorSelect');
    const coverMajor = (majorSelectEl && majorSelectEl.value && majorSelectEl.value !== '__custom__') ? majorSelectEl.value : (PROFILE.majorName || '희망 학과');
    setText('pf-cover-meta', genderLabel + ' · 만 ' + PROFILE.ageYears + '세 · ' + coverMajor + ' ' + PROFILE.gradeLabel + ' · 검사일 ' + dateStr);
    if (typeof DCasComboBank !== 'undefined') {
      const coverCombo = DCasComboBank.getCombo(PROFILE.scores).combo;
      setText('pf-cover-code', 'NO. ' + coverCombo.code);
      setText('pf-cover-typename', coverCombo.heroType);
      const coverChipsEl = byId('pf-cover-chips');
      if (coverChipsEl) coverChipsEl.innerHTML = coverCombo.chips.map(function (c) { return '<span class="chip">' + c + '</span>'; }).join('');
    }
    // 패치: 첫화면 후크 문항의 "브레인스토밍 불편"·"코드/문서 꼼꼼" 고정 전제를 실제 최고축 기준으로 교체
    const rankedHook = [{k:'P',v:PROFILE.scores.P},{k:'A',v:PROFILE.scores.A},{k:'S',v:PROFILE.scores.S},{k:'Q',v:PROFILE.scores.Q}].sort(function(a,b){return b.v-a.v;});
    const isBalancedHook = getBalTier(PROFILE.scores) !== null;
    const balTierHook = getBalTier(PROFILE.scores);
    const topHookKey = rankedHook[0].k;
    const HOOK1 = { P:'과제나 프로젝트 순서를 정리하는 건 자신 있는데, 팀원과 아이디어를 자유롭게 주고받는 브레인스토밍은 왠지 불편하다', A:'하나의 작업에 깊게 몰입하는 건 자신 있는데, 여러 사람과 짧게 자주 소통해야 하는 자리는 왠지 피곤하다', S:'전체 그림을 파악하고 아이디어를 연결하는 건 자신 있는데, 그걸 세부 절차로 쪼개서 실행하려면 막막하다', Q:'세부 절차를 순서대로 처리하는 건 자신 있는데, 여러 아이디어를 한 번에 종합해야 하는 브레인스토밍은 왠지 불편하다' };
    const HOOK2 = { P:'세부 자료는 꼼꼼히 검토하는데, 정작 "이 전공으로 뭘 해야 하지"라는 질문엔 답을 못 찾겠다', A:'관심 있는 주제는 끝까지 파고드는데, 정작 "이 전공으로 뭘 해야 하지"라는 질문엔 답을 못 찾겠다', S:'전체 흐름은 금방 파악하는데, 정작 "이 전공으로 뭘 해야 하지"라는 질문엔 답을 못 찾겠다', Q:'세부 자료는 꼼꼼히 검토하는데, 정작 "이 전공으로 뭘 해야 하지"라는 질문엔 답을 못 찾겠다' };
    setText('pf-cover-hook1', isBalancedHook ? balPick(balTierHook, {
      LOW: '이것저것 다 시도는 해보는데, 정작 끝까지 완료한 게 별로 없는 것 같다',
      MID: '상황마다 다른 방식으로 접근하는 편인데, 정작 어떤 방식이 진짜 내 강점인지는 스스로도 헷갈린다',
      HIGH: '여러 가지를 동시에 잘 해내는 편인데, 정작 어디에 제일 집중해야 할지 우선순위를 정하기 어렵다'
    }) : HOOK1[topHookKey]);
    setText('pf-cover-hook2', isBalancedHook ? balPick(balTierHook, {
      LOW: '아직 이렇다 할 강점을 못 찾은 것 같은데, 정작 "이 진로로 뭘 해야 하지"라는 질문엔 답을 못 찾겠다',
      MID: '이것저것 웬만큼 다 하는데, 정작 "이 진로로 뭘 해야 하지"라는 질문엔 답을 못 찾겠다',
      HIGH: '여러 분야를 두루 잘하는데, 정작 "어디에 집중해야 하지"라는 질문엔 답을 못 찾겠다'
    }) : HOOK2[topHookKey]);
  }

  function applyScores() {
    const s = PROFILE.scores;
    // 레이더 SVG 텍스트 + 폴리곤
    ['P', 'A', 'S', 'Q'].forEach(function (k) {
      const el = byId('pf-radar-' + k);
      if (el) el.textContent = AXIS_LABEL[k] + ' ' + s[k] + '%';
    });
    const poly = byId('pf-radarpoly');
    if (poly) {
      const pts = ['P', 'S', 'Q', 'A'].map(function (k) {
        const p = radarPoint(s[k], RADAR_ANGLES[k]);
        return p.x.toFixed(1) + ',' + p.y.toFixed(1);
      }).join(' ');
      poly.setAttribute('points', pts);
    }
    // 4개 하위척도 막대
    ['P', 'A', 'S', 'Q'].forEach(function (k) {
      const bar = byId('pf-bar-' + k);
      if (bar) bar.style.width = s[k] + '%';
      setText('pf-barval-' + k, s[k] + '%');
    });
    // 패치: "강점 키워드 매핑표"가 항상 순차→계획→동시→주의 고정 순서였던 것을,
    // 실제 점수 순위(강점부터) 순서로 재정렬하고 "(보완중)" 표시도 최약축에 정확히 부착
    const RESUME_KW = {
      Q: { keyword: '정확성 · 꼼꼼함 · 문제추적력', example: '"원인을 단계적으로 분석", "재현 절차를 문서화"',
           weakKeyword: '보완 방향 · 체크리스트 습관화', weakExample: '"절차를 체크리스트로 만들어 누락을 방지하는 습관을 훈련 중"' },
      P: { keyword: '일정관리 · 태스크 분해력', example: '"작업을 세부 단위로 분해해 일정 내 완수"',
           weakKeyword: '보완 방향 · 목표 쪼개기 연습', weakExample: '"큰 목표를 작은 단위로 나눠 우선순위를 정하는 연습을 진행 중"' },
      S: { keyword: '구조적 이해력 · 종합적 사고', example: '"흩어진 정보를 하나의 아키텍처로 종합"',
           weakKeyword: '보완 방향 · 전체 구조화 연습', weakExample: '"마인드맵으로 전체 그림을 먼저 그려보는 습관을 훈련 중"' },
      A: { keyword: '몰입 지속력', example: '"장시간 집중이 필요한 작업을 완수"',
           weakKeyword: '보완 방향 · 몰입 루틴 만들기', weakExample: '"짧은 시간 단위로 나눠 집중력을 끌어올리는 루틴을 연습 중"' }
    };
    const rankedForTable = [{k:'P',v:s.P},{k:'A',v:s.A},{k:'S',v:s.S},{k:'Q',v:s.Q}].sort(function(a,b){return b.v-a.v;});
    const isBalancedTable2 = getBalTier(PROFILE.scores) !== null;
    const balTierTable2 = getBalTier(s);
    const balancedKw2 = balPick(balTierTable2, { LOW:'기초역량 다지기 · 전영역', MID:'균형 발달 · 상황별 유연 활용', HIGH:'균형 발달 · 고역량 통합 활용' });
    const balancedEx2 = balPick(balTierTable2, { LOW:'"짧은 과제를 하나씩 끝까지 완료"', MID:'"상황에 맞게 접근 방식을 유연하게 전환"', HIGH:'"복합적인 업무에서 여러 역량을 통합해 활용"' });
    const strengthTable2 = byId('pf-strengthtable2');
    if (strengthTable2) {
      strengthTable2.innerHTML = '<tr><th>인지영역</th><th>이력서 키워드</th><th>서술 예시 단어</th></tr>' +
        rankedForTable.map(function (r, i) {
          if (isBalancedTable2) {
            return '<tr><td>' + AXIS_LABEL[r.k] + ' ' + s[r.k] + '%</td><td>' + balancedKw2 + '</td><td>' + balancedEx2 + '</td></tr>';
          }
          const isWeakest = (i === rankedForTable.length - 1);
          const kw = RESUME_KW[r.k];
          const keywordText = isWeakest ? kw.weakKeyword : kw.keyword;
          const exampleText = isWeakest ? kw.weakExample : kw.example;
          return '<tr><td>' + AXIS_LABEL[r.k] + ' ' + s[r.k] + '%' + (isWeakest ? ' (보완중)' : '') + '</td><td>' + keywordText + '</td><td>' + exampleText + '</td></tr>';
        }).join('');
    }
    // pf-toppct-note는 백분위/응시자 순위 claim을 완전히 제거하고 정답률 기준 범례만 남김 (위 str_replace 참고)
  }

  // 패치: 01번 기질카드 4개 + 02번 인지역량 카드 4개 + 자소서 활용팩 2개가
  // 점수와 무관하게 완전 고정이었던 것을 실제 P/A/S/Q 수준에 맞춰 동적화
  function tcBlock2(strongTitle, growTitle, pair) {
    return '<div class="temp-block good"><b>✓ 강점 · ' + strongTitle + '</b><ul>' + pair[0].map(function(t){return '<li>'+t+'</li>';}).join('') + '</ul></div>' +
           '<div class="temp-block watch"><b>△ 보완 포인트 · ' + growTitle + '</b><ul><li>' + pair[1] + '</li></ul></div>';
  }
  function applyTempCards2(s, given) {
    // 기질적 특징은 P/A/S/Q 네 축을 각각 상·중·하로 판정한다.
    // D-CAS 저장값은 0~100% 정답률이므로 160점 기준(85/120)을 53%/75%로 환산한다.
    function axisLevel(v) { return v >= 75 ? 'high' : (v >= 53 ? 'mid' : 'low'); }
    const pLevel = axisLevel(s.P), aLevel = axisLevel(s.A);
    const sLevel = axisLevel(s.S), qLevel = axisLevel(s.Q);
    const ranked = [{k:'P',v:s.P},{k:'A',v:s.A},{k:'S',v:s.S},{k:'Q',v:s.Q}].sort(function(a,b){return b.v-a.v;});
    const isBalancedTemp = getBalTier(PROFILE.scores) !== null;
    const balTierTemp = getBalTier(s);

    // ── 01번 기질카드 ──
    const TEMP_AXIS = {
      P:{label:'계획력',high:['목표를 구조화하고 실행 순서를 스스로 세운 뒤 시작하는 경향이 뚜렷해요.','상황이 바뀌면 대안 한두 가지를 비교한 뒤 계획을 조정하는 연습이 도움이 돼요.'],mid:['목표와 과제가 구체적이면 계획을 세워 안정적으로 진행하는 편이에요.','첫 행동과 중간 점검 시점을 미리 정하면 실행이 더 안정돼요.'],low:['고정된 계획보다 현재 상황에 맞춰 유연하게 반응하는 편이에요.','세 단계 이내의 짧은 계획을 만들고 하나씩 완료 표시해보세요.']},
      A:{label:'주의력',high:['선택한 활동에 집중을 오래 유지하고 끝까지 이어가는 경향이 뚜렷해요.','과몰입과 피로를 막기 위해 계획된 휴식 시간을 함께 두는 것이 좋아요.'],mid:['목표와 시간이 분명한 활동에서는 비교적 안정적으로 집중을 유지해요.','흥미가 낮은 활동은 짧은 시간 단위와 분명한 종료점을 정하면 좋아요.'],low:['주변 변화와 여러 자극을 빠르게 알아차리고 주의가 쉽게 이동하는 편이에요.','경쟁 자극을 줄이고 짧은 집중과 휴식을 반복하는 구조가 도움이 돼요.']},
      S:{label:'동시처리',high:['여러 정보를 빠르게 하나의 전체 구조나 의미로 통합하는 경향이 뚜렷해요.','전체를 파악한 뒤 세부 항목을 한 번 점검하면 누락을 줄일 수 있어요.'],mid:['과제에 따라 전체 그림과 세부 정보를 비교적 유연하게 오가는 편이에요.','정보가 복잡할 때 먼저 전체 구조를 간단히 그려보면 도움이 돼요.'],low:['정보를 바로 종합하기보다 구체적인 세부 내용부터 신중하게 접근하는 편이에요.','그림·도식·완성 예시로 전체 구조를 먼저 보여주면 이해가 쉬워져요.']},
      Q:{label:'순차처리',high:['순서와 규칙을 정확히 따라 단계적으로 처리하는 경향이 뚜렷해요.','절차 확인에 시간이 길어지지 않도록 검토 시간을 정해두면 좋아요.'],mid:['순서와 규칙이 분명한 활동은 비교적 안정적으로 수행하는 편이에요.','단계가 길어질 때 체크리스트를 사용하면 순서를 유지하는 데 도움이 돼요.'],low:['고정된 절차보다 유연하고 비선형적인 방식으로 접근하는 편이에요.','두세 단계의 짧은 순서부터 시작해 완료 여부를 눈에 보이게 표시해보세요.']}
    };
    const LEVEL_LABEL = {high:'상',mid:'중',low:'하'};
    function renderAxisTemper2(k, level) {
      const d = TEMP_AXIS[k], pair = d[level];
      return '<div class="temp-block good"><b>✓ 특징 · ' + d.label + ' (' + LEVEL_LABEL[level] + ')</b><ul><li>' + pair[0] + '</li></ul></div>' +
        '<div class="temp-block watch"><b>△ 지원 포인트 · ' + d.label + '</b><ul><li>' + pair[1] + '</li></ul></div>';
    }
    setHTML('pf-tc1-react', renderAxisTemper2('P', pLevel));
    setHTML('pf-tc1-adapt', renderAxisTemper2('A', aLevel));
    setHTML('pf-tc1-mood', renderAxisTemper2('S', sLevel));
    setHTML('pf-tc1-think', renderAxisTemper2('Q', qLevel));

    // ── 02번 인지역량 카드 ──
    const ACC = { high:[['정해진 순서와 규칙이 있는 작업을 실수 없이 끝까지 완수해요','문제 원인을 하나씩 추적해 밝혀내는 작업에 강해요'],'여러 옵션을 한 번에 비교해 빠르게 결정해야 하는 상황에서는 시간이 더 필요할 수 있어요'],
               mid:[['정해진 순서와 규칙이 있는 작업을 비교적 정확하게 완수해요'],'복잡한 다단계 작업에서는 중간 점검 체크리스트를 두면 완성도가 더 올라가요'],
               low:[['필요할 땐 세부 절차도 끝까지 챙기려 노력하는 편이에요'],'여러 단계를 거치는 정밀 작업에서는 체크리스트를 만들어 완료 표시하는 습관이 누락을 줄여줘요'] };
    const EXEC = { high:[['큰 과제를 세부 태스크로 쪼개고 일정대로 완수하는 힘이 뛰어나요'],'요구사항이 갑자기 바뀌면 잠시 흔들릴 수 있어요 — "계획은 언제든 수정될 수 있다"는 사고 연습이 도움이 돼요'],
               mid:[['큰 과제를 세부 태스크로 나눠 진행하는 편이에요'],'일정이 타이트해질 때는 우선순위 3가지만 먼저 정하는 습관이 도움이 돼요'],
               low:[['맡은 일을 끝까지 마무리하려는 책임감이 있어요'],'큰 과제를 시작할 때 "가장 먼저 할 일 3가지"부터 메모하면 실행이 한결 쉬워져요'] };
    const COLLAB = { high:[['회의에서 먼저 의견을 꺼내고 논의를 이끄는 데 익숙해요'],'듣는 시간을 의도적으로 늘리면 팀 의견을 더 폭넓게 반영할 수 있어요'],
               mid:[['맡은 파트는 끝까지 책임지고 완성도 있게 마무리해요'],'회의에서 먼저 의견을 꺼내기보다 듣는 편이에요 — 짧게라도 먼저 말해보는 연습이 도움이 돼요'],
               low:[['다른 사람의 의견을 주의 깊게 듣고 받아들이는 편이에요'],'회의 전 미리 할 말을 1~2줄 메모해가면 발언이 한결 수월해져요'] };
    const CONSIST = { high:[['같은 유형의 작업을 여러 번 수행해도 품질 편차가 적어요 — 스타일·포맷이 항상 일관돼요'],'익숙한 방식을 새 방식으로 바꿔야 할 때 적응에 약간의 시간이 걸릴 수 있어요 — 작은 범위부터 시범 적용해보는 게 도움이 돼요'],
               mid:[['비슷한 작업을 반복할 때 대체로 안정적인 결과물을 내는 편이에요'],'전체 상황이 자주 바뀌는 업무에서는 핵심만 먼저 요약해두는 습관이 도움이 돼요'],
               low:[['새로운 정보가 많은 상황에서도 하나씩 정리해가며 적응해요'],'여러 정보를 한 번에 종합해야 할 땐 마인드맵으로 먼저 구조를 그려보면 도움이 돼요'] };
    setHTML('pf-tc2-accuracy', tcBlock2('정밀한 절차 수행', '즉흥적 종합', ACC[qLevel]));
    setHTML('pf-tc2-execution', tcBlock2('계획 기반 실행', '계획 변경 대응', EXEC[pLevel]));
    setHTML('pf-tc2-collab', tcBlock2('책임감 있는 역할 수행', '능동적 의견 제시', COLLAB[aLevel]));
    setHTML('pf-tc2-consistency', tcBlock2('반복 작업의 안정적 재현', '새 방식으로의 전환 속도', CONSIST[sLevel]));

    // ── 02번 자소서/이력서 활용팩 — 실제 최고축 기준으로 STAR 예시문 교체 ──
    const DOC1 = {
      Q: { body: '"[프로젝트명] 진행 중 [문제 상황]을 발견했습니다. 저는 문제를 [N단계]로 나누어 순서대로 원인을 추적했고, 그 결과 [정량적 성과]를 달성했습니다. 이 과정에서 절차를 체계적으로 기록하는 습관 덕분에 재발을 방지할 수 있었습니다."', tip: '"단계별로", "체계적으로"는 ' + given + ' 님의 순차처리 강점을 가장 잘 드러내는 표현이에요.' },
      P: { body: '"[프로젝트명]을 맡았을 때 목표까지 남은 기간 동안 해야 할 일을 [N단계] 마일스톤으로 나눠 일정표를 세웠습니다. 매주 진행률을 스스로 점검했고, 그 결과 [기한] 내 [정량적 성과]를 달성했습니다."', tip: '"마일스톤", "일정 관리"는 ' + given + ' 님의 계획력 강점을 가장 잘 드러내는 표현이에요.' },
      S: { body: '"[프로젝트명]에서 여러 팀·자료에 흩어져 있던 정보를 하나로 모아 전체 그림을 먼저 그렸습니다. 이를 바탕으로 방향을 제안했고, 그 결과 [정량적 성과]를 이끌어냈습니다."', tip: '"전체 그림", "종합"은 ' + given + ' 님의 동시처리 강점을 가장 잘 드러내는 표현이에요.' },
      A: { body: '"[프로젝트명]에서 장시간 이어진 [문제 상황]을 끝까지 파고들어 원인을 찾아냈습니다. 짧게 끝낼 수도 있었지만 몰입을 유지해 [정량적 성과]까지 완주했습니다."', tip: '"끝까지 파고들어", "몰입"은 ' + given + ' 님의 주의력 강점을 가장 잘 드러내는 표현이에요.' },
      BAL_LOW: { body: '"[프로젝트명]을 진행하며 계획 세우기·정보 정리·절차 확인 등 여러 방식을 하나씩 짧게 시도해봤습니다. 그 결과 [작은 성과]를 완료할 수 있었습니다. 짧은 단위로 나누어 꾸준히 반복한 경험이 완료까지 이어질 수 있었던 이유였습니다."', tip: '"하나씩", "꾸준히"는 ' + given + ' 님이 기초 역량을 쌓아가는 모습을 잘 드러내는 표현이에요.' },
      BAL_MID: { body: '"[프로젝트명]을 진행하며 상황에 따라 계획을 세우거나, 전체를 조망하거나, 절차를 점검하는 등 여러 접근 방식을 유연하게 오갔습니다. 그 결과 [정량적 성과]를 달성했습니다. 한 가지 방식에 갇히지 않고 상황에 맞는 방식을 고르는 유연함 덕분에 예상치 못한 변수에도 대응할 수 있었습니다."', tip: '"상황에 맞게", "유연하게"는 ' + given + ' 님의 균형잡힌 강점을 가장 잘 드러내는 표현이에요.' },
      BAL_HIGH: { body: '"[프로젝트명]에서 계획 수립·정보 종합·절차 점검을 상황에 맞게 통합적으로 활용해 여러 이해관계자가 얽힌 복합적인 문제를 해결했습니다. 그 결과 [정량적 성과]를 달성했습니다. 여러 접근을 안정적으로 통합하는 힘 덕분에 예상치 못한 변수가 겹쳐도 흔들림 없이 대응할 수 있었습니다."', tip: '"통합적으로", "안정적으로"는 ' + given + ' 님의 고른 고역량을 가장 잘 드러내는 표현이에요.' }
    };
    const DOC2 = {
      Q: { action: 'Action: "요구사항을 [N개] 작업 단위로 분해하고 절차를 체크리스트로 관리"' , tip: 'Action 항목에 순차처리 강점을 수치와 함께 넣으면 설득력이 커져요.' },
      P: { action: 'Action: "요구사항을 [N개] 작업 단위로 분해하고 일정표를 작성해 관리"', tip: 'Action 항목에 계획력 강점을 수치와 함께 넣으면 설득력이 커져요.' },
      S: { action: 'Action: "흩어진 요구사항을 하나의 아키텍처 문서로 종합해 팀 방향을 제시"', tip: 'Action 항목에 동시처리 강점을 수치와 함께 넣으면 설득력이 커져요.' },
      A: { action: 'Action: "장시간 이어진 이슈를 끝까지 파고들어 근본 원인을 규명"', tip: 'Action 항목에 주의력 강점을 수치와 함께 넣으면 설득력이 커져요.' },
      BAL_LOW: { action: 'Action: "요구사항을 작은 단위로 나눠 하나씩 짧게 완료"', tip: 'Action 항목에 꾸준한 완료 경험을 수치와 함께 넣으면 설득력이 커져요.' },
      BAL_MID: { action: 'Action: "상황에 따라 계획 수립·정보 종합·절차 점검 방식을 유연하게 오가며 대응"', tip: 'Action 항목에 상황별 유연한 대응력을 구체적 사례와 함께 넣으면 설득력이 커져요.' },
      BAL_HIGH: { action: 'Action: "계획 수립·정보 종합·절차 점검을 통합해 복합적인 이해관계를 조율"', tip: 'Action 항목에 여러 역량을 동시에 발휘한 사례를 수치와 함께 넣으면 설득력이 커져요.' }
    };
    const docKey = isBalancedTemp ? ('BAL_' + balTierTemp) : ranked[0].k;
    const d1 = DOC1[docKey], d2 = DOC2[docKey];
    setText('pf-doc1-body', d1.body);
    setHTML('pf-doc1-tip', '<b>Tip.</b> ' + d1.tip);
    setText('pf-doc2-body', 'Situation: [배경] / Task: [내가 맡은 역할] / ' + d2.action + ' / Result: "[기한] 내 [정량 결과]로 완료"');
    setHTML('pf-doc2-tip', '<b>Tip.</b> ' + d2.tip);
  }

  function applyCombo() {
    if (typeof DCasComboBank === 'undefined') return;
    const g = DCasComboBank.getCombo(PROFILE.scores);
    const combo = g.combo;
    const vars = { weak: g.weakAxisLabel, name: PROFILE.givenName };
    setText('pf-herotag', '인지 나침반 · ' + combo.code);
    setText('pf-herotype', combo.heroType);
    setText('pf-oneliner', DCasComboBank.fill(combo.oneliner, vars));
    const chipsEl = byId('pf-chips');
    if (chipsEl) chipsEl.innerHTML = combo.chips.map(function (c) { return '<span class="chip">' + c + '</span>'; }).join('');
    setText('pf-workstyle', combo.workStyle);
    setText('pf-collabstyle', combo.collabStyle);
    applyTempCards2(PROFILE.scores, PROFILE.givenName);
    // opinion 문단: "{이름} 님은 ..." 형태로 직접 조립
    const opinionEl = byId('pf-opinion');
    if (opinionEl) opinionEl.textContent = PROFILE.givenName + ' 님은 ' + DCasComboBank.fill(combo.opinion, vars);
    // 역사적 인물 카드 (균형형 성장/전략탐색 구간에서는 인물 비교를 표시하지 않음)
    const figureCard = byId('pf-figurecard');
    if (figureCard) {
      if (combo.figure) {
        figureCard.style.display = '';
        figureCard.innerHTML = '<h4>🌟 이런 인물과 닮은 점이 있어요</h4><p>' +
          combo.figure.name + (hasBatchim(combo.figure.name) ? '은' : '는') + ' ' + DCasComboBank.fill(combo.figure.why, { name: PROFILE.givenName }) + '</p>';
      } else {
        figureCard.style.display = 'none';
        figureCard.innerHTML = '';
      }
    }
  }

  // Keep the report's own translated nodes for locale and selection changes.
  // Only replace prose; never hold a copy of a test profile or change the input.
  const proseNodes = new Map();
  function restoreProse() {
    proseNodes.forEach((children, node) => node.replaceChildren(...children));
    proseNodes.clear();
  }
  function explain(target, ...lines) {
    const node = typeof target === 'string' ? document.querySelector(target) : target;
    if (!node) return;
    if (!proseNodes.has(node)) proseNodes.set(node, Array.from(node.childNodes));
    const copy = document.createElement('span');
    copy.style.overflowWrap = 'anywhere';
    copy.dataset.fgGuidance = 'career';
    lines.filter(Boolean).forEach((line, i) => {
      if (i) copy.append(document.createElement('br'));
      copy.append(document.createTextNode(line));
    });
    node.replaceChildren(copy);
  }

  const AXIS_KO = {P:'계획력', A:'주의력', S:'동시처리', Q:'순차처리'};
  // Select a practice prompt using the existing guidance level, not a new cut score.
  const practice = {
    P:{L:'예시를 보고 첫 단계 하나만 정해요.', M:'완성 기준부터 쓰고 할 일을 둘로 나눠요.', H:'기한이 짧아질 때 무엇을 먼저 할지 설명해요.'},
    A:{L:'확인할 한 곳을 표시하고 원본과 맞춰 봐요.', M:'초안 작성과 검토를 나눠 놓친 점을 표시해요.', H:'예외 사례를 넣고 검토 기준이 통하는지 확인해요.'},
    S:{L:'자료 두 개를 나란히 놓고 공통점 하나를 찾아요.', M:'조건별 차이를 표로 묶어 선택 이유를 적어요.', H:'상충하는 조건을 찾아 두 대안의 장단점을 설명해요.'},
    Q:{L:'순서표를 보며 끝낸 단계에 표시해요.', M:'작업 순서를 적고 한 단계씩 다시 따라가 봐요.', H:'다른 사람이 내 설명만으로 과정을 재현할 수 있는지 살펴요.'}
  };
  function promptFor(axis, model) {
    return AXIS_KO[axis] + ' ' + model.scores[axis] + '% · ' + practice[axis][model.levels[axis]];
  }

  // Exploration examples only: task, adjacent roles, international search term, related field, display group.
  const fieldExamples = {
    "국어국문학과": ["원고의 인용과 사실 대조","문화부 기자 · 교정 담당자","Korean Language and Literature","저널리즘","인문계열"],
    "영어영문학과": ["대상별 영문 안내문 수정","국제홍보 담당자 · 외국어 관광가이드","English Literature","언어학","인문계열"],
    "사학과": ["복수 사료로 사건 연표 검증","문화유산 해설사 · 역사전문 기자","History","고고학","인문계열"],
    "철학과": ["갈등 사례의 논거와 반론 구분","시사 기자 · 기업윤리 교육담당","Philosophy","종교학","인문계열"],
    "문헌정보학과": ["검색 실패 사례로 분류 개선","정보시스템 분석가 · 정보검색 교육강사","Library and Information Science","디지털 인문학","인문계열"],
    "중어중문학과": ["중국어 일정표와 변경사항 전달","국제물류 주선인 · 중국어 관광가이드","Chinese Studies","국제통상","인문계열"],
    "일어일문학과": ["일본어 고객 문의를 요약해 답변","여행예약 상담원 · 일본시장 홍보담당","Japanese Studies","관광학","인문계열"],
    "문예창작학과": ["취재 기록을 독자별로 재구성","인터뷰 기자 · 광고기획자","Creative Writing","극작","인문계열"],
    "경영학과": ["견적과 납기 조건 비교","구매담당자 · 운영개선 분석가","Business Administration","마케팅·회계","사회계열"],
    "경제학과": ["원가 변화의 영향 설명","대출 심사담당 · 전략구매 담당자","Economics","금융·보험","사회계열"],
    "행정학과": ["지침을 심사표로 전환","인허가 담당자 · 공공인사 담당자","Public Administration","인사관리","사회계열"],
    "사회학과": ["면담 내용을 주제별로 분류","채용연구 담당자 · 소비자 인사이트 분석가","Sociology","문화연구","사회계열"],
    "심리학과": ["행동 관찰을 가설과 구분","교육훈련 설계자 · 소비자 행동 분석가","Psychology","인지과학","사회계열"],
    "정치외교학과": ["여러 국가의 정책 차이 요약","국제홍보 담당자 · 국제부 기자","International Relations","지역학","사회계열"],
    "법학과": ["계약 예외조항 검토표 작성","법률 보조원 · 인허가 심사담당","Law","노동관계","사회계열"],
    "사회복지학과": ["서비스 요건과 신청 경로 안내","복지급여 행정담당 · 취업지원 상담사","Social Work","노인복지","사회계열"],
    "수학과": ["모형의 가정과 한계 표시","수리모형 프로그래머 · 통계모형 연구원","Mathematics","보험수리","자연계열"],
    "물리학과": ["측정 오차의 원인 분리","기상 연구원 · 센서 개발 엔지니어","Physics","천체물리","자연계열"],
    "화학과": ["측정 결과를 고객 요건과 대조","수처리 공정 엔지니어 · 분석장비 기술영업","Chemistry","생화학","자연계열"],
    "생명과학과": ["관찰 자료의 적용 범위 설명","생태보전 전문가 · 생명과학 장비 기술영업","Biological Sciences","생태·수의학","자연계열"],
    "통계학과": ["불확실성을 포함한 비교 보고","보험계리 분석가 · 서비스 운영 분석가","Statistics","공중보건통계","자연계열"],
    "지구환경과학과": ["공간자료의 관측 누락 확인","기상예측 전문가 · 지도제작 전문가","Earth and Environmental Sciences","산림·해양학","자연계열"],
    "식품영양학과": ["대상별 영양표시 해설","지역보건 교육담당 · 식품 원료 기술영업","Food and Nutrition","식품가공","자연계열"],
    "컴퓨터공학과": ["장애 사례의 재현 조건 기록","데이터베이스 관리자 · 사용자 기술지원","Computer Science","데이터베이스 운영","공학계열"],
    "전자공학과": ["신호 측정과 규격 비교","항공통신 장비기술자 · 전자부품 기술영업","Electronic Engineering","전기·에너지","공학계열"],
    "기계공학과": ["치수 공차와 사양 차이 설명","기계제도 기술자 · 기계장비 기술영업","Mechanical Engineering","자동차·항공우주","공학계열"],
    "화학공학과": ["공정 변수와 품질 관계 정리","공정제어 기술자 · 산업소재 기술영업","Chemical Engineering","에너지공학","공학계열"],
    "산업공학과": ["공급 단계별 병목 표시","조달 분석담당 · 업무시스템 분석가","Industrial Engineering","공급망관리","공학계열"],
    "건축학과": ["동선과 사용 제약 도면화","실내공간 디자이너 · 조경 설계자","Architecture","조경·도시계획","공학계열"],
    "토목공학과": ["노선 대안의 영향 비교","도시교통 계획가 · 토목 현장기술자","Civil Engineering","교통공학","공학계열"],
    "신소재공학과": ["재료별 성능과 비용 비교","금속시험 기술자 · 신소재 기술영업","Materials Science","섬유공학","공학계열"],
    "환경공학과": ["점검 일지의 이탈 항목 식별","수처리 설비 운영원 · 환경 검사원","Environmental Engineering","수자원·환경위생","공학계열"],
    "시각디자인학과": ["접근성과 출력 규격 점검","웹 콘텐츠 개발자 · 인쇄 전처리 기술자","Visual Communication Design","인터랙션 디자인","예체능계열"],
    "산업디자인학과": ["시제품 사용성 개선","제품제도 기술자 · 공간 스타일리스트","Industrial Design","패션·가구 디자인","예체능계열"],
    "음악학과": ["공연 전환 순서표 작성","방송 제작기술자 · 음악행사 코디네이터","Music","음향기술","예체능계열"],
    "체육학과": ["경기 규정과 일정 조율","경기 심판 · 스포츠행사 운영자","Sport Science","여가·레크리에이션","예체능계열"],
    "영화영상학과": ["장면별 촬영 조건 기록","방송 송출기술자 · 스틸 사진가","Film and Media","애니메이션","예체능계열"],
    "실용음악학과": ["청중별 공연 소개 구성","실용음악 강사 · 아티스트 홍보담당","Contemporary Music","공연제작","예체능계열"],
    "무용학과": ["동작 난이도별 수업 재구성","그룹운동 지도자 · 무대 연출가","Dance","공연예술","예체능계열"],
    "공예학과": ["재료와 제작비 비교","장신구 디자이너 · 공예품 매입담당","Craft and Design","순수미술","예체능계열"],
    "간호학과": ["인계 기록의 누락 확인","건강정보 관리기술자 · 의료기기 교육영업","Nursing","지역보건","의약계열"],
    "약학과": ["근거와 주의사항 구분","의약품 정보영업 · 의학 문서 작성자","Pharmacy","의약품 규제과학","의약계열"],
    "의예과": ["의학 자료를 대상별로 설명","의학 저술가 · 기초의학 대학강사","Medicine","보건학","의약계열"],
    "치의예과": ["장비 비교와 교육안 작성","치과장비 기술영업 · 치의학 대학강사","Dentistry","치위생학","의약계열"],
    "한의예과": ["근거 수준과 한계 설명","전통의학 정보저술가 · 전통의학 대학강사","Traditional Medicine","의학사","의약계열"],
    "물리치료학과": ["보조기기 사용 안내 설계","재활기기 기술영업 · 직업훈련 강사","Physical Therapy","작업치료","의약계열"],
    "임상병리학과": ["검사 기록의 품질 점검","진단장비 기술영업 · 검사실 기술자","Medical Laboratory Science","의료기술","의약계열"],
    "보건행정학과": ["대기 흐름과 예약 절차 개선","의료행정 비서 · 병원 운영 분석가","Health Administration","의료정보학","의약계열"],
    "경찰행정과": ["기록 근거와 의견 분리","국경 심사담당 · 수사행정 보조원","Police Administration","범죄학","공공서비스계열"],
    "항공보안학과": ["인계 기준과 교육자료 작성","세관 검사담당 · 보안 교육기획자","Aviation Security","안전관리","공공서비스계열"],
    "사회복지과": ["필요 자원과 기관 연결","지역복지 실무지원 · 취업 알선담당","Community Services","청소년 복지","공공서비스계열"],
    "유아교육과": ["연령별 놀이 관찰표 작성","학급 운영 보조원 · 놀이교육 설계자","Early Childhood Education","아동발달","공공서비스계열"],
    "평생교육융합학부": ["성인 학습 수요 조사","디지털 활용 강사 · 직업전환 상담사","Lifelong Learning","인적자원개발","공공서비스계열"],
    "유아교육": ["연령별 놀이 관찰표 작성","학급 운영 보조원 · 놀이교육 설계자","Early Childhood Education","놀이교육","사범교육계열"],
    "초등교육": ["아동용 탐구 활동 구성","정보활용 강사 · 박물관 학습지원","Primary Education","교육공학","사범교육계열"],
    "특수교육": ["대체 의사소통 자료 구성","통합수업 보조원 · 접근성 교수설계자","Special Education","보조공학","사범교육계열"],
    "언어교육": ["어휘 난이도별 자료 비교","교육자료 번역가 · 기업 언어훈련 담당","Language Education","다문화교육","사범교육계열"],
    "사회인문교육": ["쟁점별 근거를 수업안으로 전환","문화유산 해설사 · 교육 기자","Social Studies Education","박물관교육","사범교육계열"],
    "수학과학교육": ["문제 해결 과정을 단계별 시각화","코딩 강사 · 과학 저술가","Mathematics and Science Education","융합과학 교육","사범교육계열"],
    "기술생활교육": ["실습 안전 체크리스트 설계","직업기술 강사 · 현장학습 설계자","Technology and Home Economics Education","직업교육","사범교육계열"],
    "예술체육교육": ["수준별 참여 활동 조정","예술축제 운영자 · 여가활동 지도자","Arts and Physical Education","지역문화교육","사범교육계열"],
    "항공외국어학과": ["운항 공지의 쉬운 표현 비교","항공언어 강사 · 여행전문 기자","Aviation English","관광·호텔경영","항공 분야"],
    "항공교통물류학과": ["입출고 기록과 예외 처리","화물 재고담당 · 물류시스템 분석가","Air Transport and Logistics","국제물류","항공 분야"],
    "공항행정학과": ["방문객 흐름과 혼잡 자료 연결","공항행사 기획자 · 공항접근 교통계획가","Airport Management","교통계획","항공 분야"]
  };

  // A sample work product for each distinct displayed occupation. These are
  // exercises, not measured aptitudes, mandatory qualifications or ranking data.
  const workSamples = {
    "출판편집자": "원고와 출처를 대조한 교정표",
    "콘텐츠기획자": "독자 질문을 묶은 주간 발행안",
    "카피라이터": "같은 상품의 독자별 광고 문구 두 가지",
    "한국어교원": "초급 학습자의 혼동 표현을 풀어 쓴 대화문",
    "문학·문화연구원": "두 작품의 시대 배경을 비교한 인용 노트",
    "번역가": "원문과 번역문 사이 뉘앙스 차이를 적은 용어집",
    "통역가": "발표의 숫자와 고유명사를 담은 통역 메모",
    "해외영업기획자": "국가별 거래 조건을 비교한 제안서",
    "영문콘텐츠에디터": "대상 독자에 맞게 다듬은 영문 기사",
    "영어교육콘텐츠개발자": "영어 오답의 원인별 해설 카드",
    "학예연구사(큐레이터)": "전시 동선을 따라 읽는 작품 설명문",
    "기록물관리전문요원": "기록의 생산일과 출처를 정리한 목록",
    "역사연구원": "두 사료에서 엇갈리는 사건 연표",
    "문화유산교육기획자": "연령별 문화유산 탐방 질문지",
    "아카이브콘텐츠기획자": "사진의 배경을 연결한 온라인 전시 구성안",
    "인문사회연구원": "찬반 주장의 근거를 구분한 문헌표",
    "윤리·컴플라이언스 담당자": "가상 이해충돌 사례의 확인 질문 목록",
    "논술·교육콘텐츠개발자": "주장과 근거를 따로 평가하는 논술 기준표",
    "출판기획자": "유사 도서와 차별점을 비교한 출간안",
    "정책·리서치분석가": "통계의 출처와 한계를 밝힌 정책 요약",
    "사서": "주제어를 바꿔 본 자료 검색 기록",
    "지식정보관리자": "사내 자료의 중복을 줄일 분류표",
    "데이터큐레이터": "공개 자료의 단위와 결측값 설명서",
    "디지털아카이브기획자": "오래된 자료를 쉽게 찾는 검색 화면안",
    "중국어통번역가": "중국어 발주서의 수량과 날짜 대조표",
    "중국지역전문가": "중국 지역별 소비 경향 비교 요약",
    "해외영업담당자": "가상 해외 고객의 납기 문의 회신",
    "중국어콘텐츠기획자": "중국어권 독자를 위한 제목과 소개글",
    "국제교류담당자": "시차를 반영한 교류 행사 일정표",
    "일본어통번역가": "일본어 문의의 경어와 의도를 반영한 답신",
    "일본지역전문가": "일본 지역별 관광 자료 비교표",
    "일본어콘텐츠기획자": "일본어 서비스 공지의 표현 수정안",
    "콘텐츠에디터": "사실과 의견을 구분한 기사 수정본",
    "작가·시나리오작가": "인물의 목표가 달라지는 장면 구성표",
    "웹소설작가": "회차별 복선과 회수 시점 목록",
    "방송작가": "방송 분량에 맞춘 인터뷰 질문 순서표",
    "경영기획자": "목표 대비 실적 차이를 설명한 한 쪽 보고서",
    "마케팅전문가": "고객 반응을 비교하는 홍보 실험안",
    "인사·조직담당자": "신입 구성원의 첫 주 안내 일정",
    "재무·회계담당자": "모의 거래 내역과 증빙의 차이 목록",
    "사업개발담당자": "협력사별 기대 효과와 부담 비교표",
    "경제연구원": "물가 변화의 원인과 대안 설명을 담은 도표",
    "금융분석가": "두 가상 회사의 수익과 현금 흐름 비교표",
    "데이터분석가": "중복 행 처리 전후의 지표 변화표",
    "정책분석가": "두 제도의 대상과 예외 비교표",
    "시장조사분석가": "응답 집단별 구매 이유와 반례 요약",
    "일반행정공무원": "민원 문의를 절차별로 바꾼 안내문",
    "공공기관기획담당자": "지역 수요와 사업 목표를 연결한 기획안",
    "예산·재정담당자": "모의 예산의 계획 대비 집행 차이표",
    "지역개발기획자": "주민 의견을 반영한 공간 활용안",
    "사회조사분석가": "설문 문항별 응답 누락 점검표",
    "정책연구원": "정책 시행 전후의 다른 영향 요인 목록",
    "여론조사전문가": "유도 질문을 중립적으로 고친 설문지",
    "지역사회기획자": "참여자별 역할을 정한 주민 워크숍 계획",
    "ESG·사회가치담당자": "환경 지표별 측정 범위와 출처 목록",
    "상담심리사": "가상 대화의 요지와 열린 질문 세 가지",
    "임상심리전문가": "관찰 사실과 추론을 구분한 모의 기록",
    "산업·조직심리담당자": "가상 직원 설문의 부서별 공통 주제표",
    "사용자경험리서처": "화면에서 사용자가 멈춘 지점과 개선 가설",
    "심리검사·연구원": "예시 문항의 모호한 표현 표시본",
    "국제관계연구원": "두 나라의 공동 성명 쟁점 비교표",
    "외교·국제협력담당자": "참여 기관별 요청과 합의 사항을 나눈 회의록",
    "정책보좌·분석가": "현안별 찬반과 미확인 사실 요약",
    "국제기구프로젝트담당자": "국가별 담당자와 마감일을 담은 일정표",
    "정치·여론조사분석가": "표본 구성이 다른 두 조사의 비교 메모",
    "변호사": "가상 분쟁의 주장과 자료를 연결한 사건 연표",
    "준법감시·컴플라이언스담당자": "내부 지침별 확인 자료 목록",
    "노무·인사법무담당자": "가상 근무규정 문의의 쟁점 정리표",
    "법률·정책연구원": "제도 변경 전후 용어 비교표",
    "법무담당자": "모의 계약의 의무와 기한 대조표",
    "사회복지사": "가상 이용자의 이동 조건을 반영한 기관 안내지도",
    "정신건강사회복지사": "공개된 지역 지원 자원과 문의처 목록",
    "복지정책연구원": "서비스 이용 격차를 보여주는 비교표",
    "사례관리자": "가상 사례의 후속 확인 일정",
    "사회서비스기획자": "이용자 의견을 반영한 서비스 신청 절차도",
    "수학교육콘텐츠개발자": "한 문제의 두 풀이를 비교한 해설",
    "수학연구원": "가정 하나를 바꿨을 때의 반례 노트",
    "데이터사이언티스트": "예측이 빗나간 사례의 공통 조건표",
    "보험계리사": "가정별 예상 비용 차이 그래프",
    "금융퀀트분석가": "기간을 바꿔 비교한 모형의 오차표",
    "물리학연구원": "측정치와 이론값 차이 그래프",
    "반도체공정·소자연구원": "공개 소자 특성표의 조건별 차이 요약",
    "광학·레이저엔지니어": "조명 조건별 영상 선명도 비교표",
    "계측·시험연구원": "반복 측정값의 편차 기록",
    "화학연구원": "공개 물성 자료의 단위 대조표",
    "분석화학시험원": "시험 결과표의 누락 항목 점검 목록",
    "의약품품질관리자": "예시 품질기록의 버전 변경 이력",
    "화장품연구원": "제품 사용감 설문 비교표",
    "소재연구원": "재료별 내구성과 가격 비교표",
    "생명과학연구원": "공개 관찰 자료의 계절별 차이표",
    "바이오인포매틱스분석가": "공개 연구 통계의 변수 설명서",
    "임상시험코디네이터": "모의 연구 일정의 겹치는 방문 시간표",
    "바이오품질관리자": "예시 품질 문서의 필수 항목 확인표",
    "환경생물연구원": "지역별 생물 관찰 빈도 지도",
    "통계연구원": "표본 크기에 따른 추정 범위 비교표",
    "리스크분석가": "가상 수요 변화에 따른 손실 범위표",
    "지질학연구원": "지층 사진과 관찰 기록을 연결한 단면도",
    "기후데이터분석가": "기온 그래프의 관측 누락 표시본",
    "환경영향평가원": "개발 대안별 환경 영향 비교표",
    "GIS공간정보분석가": "서로 다른 두 지도의 경계 차이 표시본",
    "자원탐사연구원": "공개 지질도의 조사 공백 지역 목록",
    "영양사": "급식 메뉴의 표시 항목 대조표",
    "임상영양사": "가상 식사 일지의 추가 확인 질문",
    "식품개발연구원": "시식 의견을 반영한 제품 개선안",
    "식품품질관리자": "모의 표시사항과 제품 사양 대조표",
    "식생활교육·정책담당자": "영양표시를 읽는 소비자 퀴즈",
    "백엔드 개발자": "주문 요청의 정상·예외 응답 명세",
    "프론트엔드 개발자": "입력 오류가 보이도록 수정한 신청 화면",
    "모바일 앱 개발자": "통신이 끊겼을 때의 앱 화면 흐름도",
    "데이터 엔지니어": "자료 병합 전후의 누락·중복 검증표",
    "AI·머신러닝 엔지니어": "오분류 예시와 모델 적용 한계 요약",
    "DevOps 엔지니어": "배포 전후 지표와 복구 판단 기준표",
    "QA·테스트 엔지니어": "오류 재현 단계와 기대 결과를 적은 보고서",
    "IT 서비스기획자": "가입 중 이탈을 줄이기 위한 화면 기획안",
    "시스템·클라우드 운영": "모의 장애 시각과 서비스 영향 기록",
    "주니어 웹퍼블리셔": "화면 폭별 글자 잘림과 키보드 이동 점검표",
    "전자회로설계엔지니어": "회로도와 부품 목록의 기호 대조표",
    "반도체설계엔지니어": "모의 입력별 기대 출력 비교표",
    "임베디드시스템엔지니어": "장치 상태별 화면 반응 순서도",
    "통신장비개발자": "통신 지연 구간을 표시한 시험 기록",
    "전자제품시험·품질엔지니어": "제품 사양과 반복 시험 결과 대조표",
    "기계설계엔지니어": "조립도와 부품 치수 비교표",
    "자동차연구개발엔지니어": "두 시제품의 시험 조건과 차이 요약",
    "생산기술엔지니어": "작업 대기 시간을 표시한 공정도",
    "로봇기구설계엔지니어": "로봇 관절의 이동 범위 스케치",
    "설비보전엔지니어": "설비 이력의 반복 중단 원인 목록",
    "공정설계엔지니어": "공정 단계별 투입·산출 흐름도",
    "화학플랜트운전·관리자": "모의 교대 기록의 미확인 항목표",
    "배터리소재연구원": "공개 소재 성능의 사용 조건 비교표",
    "품질관리엔지니어": "불량 유형별 발생 빈도 그래프",
    "안전환경엔지니어": "가상 현장 점검의 후속 조치표",
    "품질경영전문가": "개선 전후의 재작업 비율표",
    "물류·공급망분석가": "납기 지연의 구간별 원인표",
    "데이터기반프로세스혁신가": "승인 절차의 중복 작업 개선안",
    "경영컨설턴트": "가상 고객사의 비용 증가 가설 검토표",
    "생산관리자": "주문 변경을 반영한 생산 일정표",
    "BIM매니저": "도면 간 간섭 위치 표시본",
    "건축시공관리자": "공사 일정의 선행 작업 목록",
    "건축환경·에너지컨설턴트": "시간대별 건물 에너지 사용 그래프",
    "도시·공간기획자": "보행 경로와 혼잡 지점 지도",
    "건축설계사": "이용자별 공간 동선 스케치",
    "토목설계엔지니어": "두 노선의 지형 제약 비교도",
    "구조엔지니어": "구조 도면과 설명의 기호 대조표",
    "건설사업관리자": "공정 변경이 후속 일정에 미치는 영향표",
    "측량·공간정보기술자": "좌표와 지명 불일치 목록",
    "수자원·교통시설엔지니어": "시간대별 시설 이용량 그래프",
    "반도체소재엔지니어": "소재별 공개 규격의 차이 요약",
    "금속재료엔지니어": "금속 종류별 강도와 무게 비교표",
    "세라믹·고분자연구원": "용도별 고분자 물성 비교표",
    "재료시험·품질엔지니어": "모의 성적서의 단위와 누락 항목표",
    "환경공학기술자": "환경 설비 대안별 유지비 비교표",
    "수질관리전문가": "수질 공개 자료의 계절별 추세표",
    "대기환경전문가": "관측소별 미세먼지 자료의 빈 구간 표시본",
    "폐기물자원화엔지니어": "품목별 회수량과 재활용량 흐름도",
    "환경안전·ESG담당자": "사업장별 환경 공시 범위 대조표",
    "모션그래픽디자이너": "장면별 움직임과 자막 시간을 맞춘 스토리보드",
    "편집디자이너": "제목과 본문의 가독성을 비교한 지면 시안",
    "브랜드디자이너": "매체별 로고 적용 예시",
    "UI·UX디자이너": "신청 오류에서 돌아오는 화면 흐름도",
    "그래픽디자이너": "행사 정보를 우선순위별로 배치한 포스터",
    "UX디자이너": "사용자가 헤맨 단계의 수정 전후 화면",
    "CMF디자이너": "조명별 색과 표면 질감 견본표",
    "디자인리서처": "사용자 말과 관찰 행동을 나눈 메모",
    "제품디자이너": "손잡이 형태를 달리한 모형 비교도",
    "서비스디자이너": "문의부터 해결까지의 고객 여정 지도",
    "연주자": "반복 구간별 표현 차이를 표시한 악보",
    "작곡가": "같은 주제의 두 가지 선율 스케치",
    "음악감독": "장면 감정과 음악 전환 시점표",
    "음향엔지니어": "녹음본의 음량 차이와 잡음 구간 기록",
    "음악교육·콘텐츠기획자": "초보 청중을 위한 감상 활동지",
    "생활스포츠지도사": "참여 수준별 경기 규칙 변형안",
    "스포츠마케팅기획자": "관객 유형별 경기 홍보 문구",
    "경기분석가": "득점 전후 움직임을 표시한 장면표",
    "체육교육기획자": "모두에게 차례가 돌아가는 수업 배치도",
    "운동처방사": "가상 참여자의 목표와 질문을 구분한 면담지",
    "영화감독·연출가": "인물 시선과 장면 전환을 담은 콘티",
    "영상촬영감독": "같은 장면의 구도별 전달 효과 비교표",
    "영상편집자": "두 편집본의 장면 길이와 리듬 비교",
    "콘텐츠프로듀서": "예산과 촬영 일정을 맞춘 제작표",
    "시나리오작가": "대사 없이 갈등을 보여 주는 장면 초안",
    "보컬·연주자": "녹음본에서 발음과 박자를 비교한 연습 일지",
    "작곡·편곡가": "악기 구성을 달리한 편곡 비교본",
    "음악프로듀서": "데모 음원의 수정 우선순위표",
    "공연기획자": "출연진 교체 시간을 반영한 공연 진행표",
    "무용수": "동작 전환과 박자를 표시한 연습 영상 기록",
    "안무가": "무대 위치별 이동 경로도",
    "무용교육자": "동작을 단계별로 나눈 그림 카드",
    "움직임·문화예술 프로그램기획자": "공간 크기별 참여 방식 대안",
    "공예작가": "재료별 질감과 제작 시간 견본표",
    "제품·소품디자이너": "소품 사용 장면별 모형 스케치",
    "문화상품개발자": "지역 문양의 출처와 활용 시안",
    "공방운영자": "수강 인원별 재료 준비표",
    "전시·공예교육기획자": "작품 관찰 질문과 체험 순서가 담긴 활동지",
    "보건간호사": "지역 행사 대상별 보건 안내문",
    "임상연구간호사": "가상 연구의 방문 일정 확인표",
    "간호교육·QI담당자": "교육 전후의 기록 누락 비교표",
    "전문간호사": "가상 사례의 협업 요청과 회신 정리표",
    "임상간호사": "모의 인계 기록에서 추가로 물어볼 질문",
    "제약연구원": "공개 연구의 결과와 한계 요약",
    "의약품인허가담당자": "가상 제출 문서의 버전 대조표",
    "약사": "예시 안내문의 어려운 용어 풀이",
    "약물안전관리자": "가상 신고 기록의 누락 정보 목록",
    "병원약사": "모의 입고 목록과 재고 기록 대조표",
    "공중보건의료전문가": "지역별 보건 서비스 접근성 지도",
    "의료데이터연구자": "공개 집계표의 결측 구간 표시본",
    "의료정책·병원관리전문가": "예약 대기를 줄이는 절차 개선안",
    "의사": "가상 면담에서 사실과 추가 질문을 나눈 기록",
    "임상연구자": "두 연구의 대상과 관찰 기간 비교표",
    "구강보건정책전문가": "지역별 구강보건 교육 참여율 그래프",
    "치과의사": "모형 그림을 이용한 구강 구조 설명문",
    "구강악안면외과전문의": "모의 다학제 회의의 협업 질문 목록",
    "치과교정전문의": "가상 경과 기록의 날짜별 변화표",
    "치의학연구원": "두 치의학 논문의 평가 지표 비교표",
    "한의사": "가상 상담 기록의 표현을 풀어 쓴 요약문",
    "한방임상연구자": "임상 문헌의 대상과 해석 한계 비교표",
    "한약·천연물연구원": "공개 문헌의 원료 이름과 출처 대조표",
    "한방병원운영·기획자": "외래 이용자 동선의 혼잡 구간 표시본",
    "보건정책전문가": "제도별 서비스 대상과 범위 비교표",
    "신경계재활전문가": "가상 일상 활동의 관찰과 추정 구분표",
    "재활프로그램기획자": "참여 목표별 프로그램 일정안",
    "물리치료사": "가상 활동 일지에서 반복되는 불편 요인 목록",
    "스포츠재활전문가": "모의 운동 기록의 변화 그래프",
    "근골격계재활전문가": "일상 동작별 관찰 질문 카드",
    "임상시험검체관리자": "가상 접수대장의 번호 불일치 목록",
    "바이오진단연구원": "공개 평가 자료의 표본 구성 비교표",
    "분자진단검사전문가": "모의 결과지의 기호와 설명 대조표",
    "병리검사품질관리자": "가상 품질기록의 수정 이력표",
    "임상병리사": "모의 검사 요청서의 누락 항목 목록",
    "보건의료정보관리사": "가상 문서의 용어를 통일한 색인",
    "병원행정담당자": "예약 변경과 접수 순서 안내문",
    "건강보험심사담당자": "모의 청구 내역의 중복 항목표",
    "보건정책분석가": "정책 전후 이용량과 해석 한계 요약",
    "의료서비스기획자": "이용자 문의가 반복되는 단계의 개선안",
    "경찰공무원": "모의 신고의 확인 사실과 진술 구분표",
    "교정직 공무원": "가상 교육 프로그램의 참여 일정표",
    "범죄분석관": "공개 통계의 지역별 집계 기준 비교표",
    "보호관찰관": "가상 면담의 약속과 후속 일정 목록",
    "범죄예방기획담당자": "주민 불편 공통 주제와 캠페인 초안",
    "공항보안 사무직": "공항 이용 안내문 변경 사항표",
    "항공사보안 사무직": "항공사 교육 공지의 대상별 확인 목록",
    "항공경비요원": "가상 교대 기록의 미처리 요청표",
    "대테러보안요원": "모의 합동 훈련의 소통 개선 메모",
    "항공사보안요원": "여객 문의별 담당 부서 안내표",
    "항공화물보안요원": "가상 화물 서류의 번호 대조표",
    "산업보안 사무직": "사내 교육 자료의 개정 이력",
    "산업보안 경비요원": "모의 방문 문의 인계 메모",
    "산업보안검색요원": "방문객 안내문을 쉽게 쓴 수정본",
    "항공보안검색요원": "다국어 대기 안내 문구 비교표",
    "지역사회복지사": "지역별 돌봄 자원 지도",
    "의료사회복지사": "가상 보호자의 지원 문의 정리표",
    "사회복지행정담당자": "가상 사업별 신청과 이용 건수 비교표",
    "유치원교사": "놀이 중 아이가 한 말과 관찰자 해석 구분표",
    "보육교사": "일과 전환을 돕는 그림 순서표",
    "유아교육프로그램개발자": "한 가지 교구의 연령별 놀이안",
    "어린이집 원장 · 기관운영자": "학급 행사와 담당자 일정표",
    "유아교육콘텐츠개발자": "그림책 장면별 열린 질문 카드",
    "유아교육연구·기획자": "놀이 관찰 양식의 모호한 표현 수정안",
    "평생교육사": "성인 학습자 시간대별 강좌 편성표",
    "기업교육담당자(HRD)": "신입 직원의 업무별 실습 과제표",
    "교육프로그램기획자": "활동과 학습 목표의 연결표",
    "학습컨설턴트": "가상 공부 일지의 시간 사용 비교표",
    "성인학습상담가": "학습 중단 이유별 대안 질문지",
    "초등학교교사": "오개념을 살피는 수업 마무리 질문",
    "초등돌봄전담사": "하교 시간별 활동 전환표",
    "방과후프로그램기획자": "수강 수요를 반영한 방과후 수업안",
    "교육과정개발자": "단원별 선수 개념 연결도",
    "초등교육콘텐츠개발자": "같은 개념을 글과 그림으로 설명한 자료",
    "특수학교교사": "다양한 응답 방식을 담은 수업안",
    "통합교육지원교사": "모둠 활동의 참여 방식 선택표",
    "특수교육 치료지원사": "가상 관찰 기록의 협업 질문 목록",
    "특수교육행정가": "지원 요청별 담당 기관 안내표",
    "보조공학·특수교육콘텐츠개발자": "글자 크기와 음성 안내를 비교한 시안",
    "국어교사": "글의 주장과 근거를 나눈 읽기 활동지",
    "외국어교사": "수준별로 달리 쓴 대화 예시",
    "언어재활사": "가상 대화에서 관찰한 의사표현 목록",
    "언어교재·콘텐츠개발자": "초급 독자용 어휘 풀이와 예문",
    "언어평가·교재개발자": "문항별 평가 목표와 답안 예시",
    "사회교사": "지역 통계와 생활 사례를 잇는 질문",
    "역사교사": "두 사료의 관점 차이를 찾는 활동지",
    "시민교육강사": "찬반 발언 기회를 나눈 토론안",
    "사회·인문 교육콘텐츠기획자": "사회 쟁점별 자료와 토론 순서표",
    "사회교육콘텐츠개발자": "같은 사건을 다룬 기사 비교 학습지",
    "수학교사": "오답이 생긴 단계를 찾아보는 질문지",
    "과학교사": "예상과 관찰을 구분하는 탐구 일지",
    "STEM 교육콘텐츠개발자": "공학 문제를 그림으로 바꾼 설명 카드",
    "과학관 교육사": "전시물을 관찰하는 가족용 질문 지도",
    "STEM교육프로그램개발자": "역할별 결과물이 이어지는 탐구 수업안",
    "기술·가정교사": "재료비 한도를 반영한 제작 수업안",
    "진로직업교사": "직무 인터뷰 질문과 관찰 기록지",
    "창업교육강사": "고객 가설을 검토할 인터뷰 계획",
    "메이커교육지도사": "시제품의 수정 전후 비교판",
    "에듀테크·메이커교육기획자": "디지털 도구별 학습 참여 방식표",
    "음악교사": "같은 리듬을 다르게 표현하는 활동안",
    "체육교사": "참여 수준별 경기 역할 카드",
    "예술강사": "한 작품을 세 매체로 해석한 예시",
    "문화예술교육기획자": "관람과 창작을 연결한 체험안",
    "예술체육교육프로그램기획자": "공간이 좁을 때의 대체 활동표",
    "항공 안내·콘텐츠 현지화": "다국어 탑승 안내의 시간과 장소 대조표",
    "항공 수익관리": "기간별 좌석 수요와 판매 추세표",
    "항공 영업·GSA 협업": "판매 대행사별 문의와 회신 목록",
    "공항 교통약자 서비스 지원": "가상 이동 지원 요청의 인계 메모",
    "공항 국제협력 지원": "해외 공항과의 회의 안건 및 합의표",
    "공항 운영": "시간대별 여객 혼잡 지도",
    "수하물 고객지원": "가상 수하물 문의의 접수·회신 기록",
    "항공객실 서비스": "좌석별 요청과 후속 확인을 담은 인계표",
    "고객지원·고객경험": "고객 불만 유형과 답변 개선안",
    "수출입·통관 협업": "모의 운송 서류의 품목 대조표",
    "회의·전시·행사 기획": "참가자 동선과 행사 진행 시간표",
    "숙박 접객·예약": "예약 조건이 바뀐 고객의 확인서",
    "통번역·현지화": "언어별 표현 차이를 남긴 번역 검토표",
    "비정상운항 고객 안내": "지연 공지에서 확정 사항과 다음 안내를 구분한 방송문",
    "시장·고객 조사": "여객 후기의 공통점과 반례 요약",
    "공항 여객운송": "탑승구 변경 전후의 환승 안내문",
    "홍보·대외 소통": "언론 문의에 답할 사실 확인표",
    "국내외 서비스 영업": "가상 고객의 요구별 서비스 비교안",
    "국내외 여행 안내": "방문객 수준별 관광 해설 문구",
    "여행 상담·상품 운영": "여행 일정 변경 시 대체 코스표",
    "항공화물 운송": "화물 인계 시간과 운송장 대조표",
    "항공교통관제사": "공개 직업 소개에서 정리한 관제 협업 역할도",
    "노선·공급 계획": "노선별 수요와 좌석 공급 그래프",
    "공항 상업시설 운영 지원": "시설 이용 동선과 문의 위치 지도",
    "항공장비 보급 행정": "모의 장비 신청과 수령 대조표",
    "화물터미널 운영": "도착 시간별 화물 처리량 그래프",
    "의약품·신선화물 물류 지원": "가상 운송 기록의 시간 누락 표시본",
    "승무 일정·로스터 지원": "예시 근무 일정에서 중복 배정된 시간표",
    "국제물류 포워딩": "운송 구간별 책임과 인계 목록",
    "사건 자료 분석": "가상 사건의 출처별 사실 연표",
    "물류 데이터 분석": "물류 지연 구간의 분포도",
    "물류 공정 개선": "재작업이 반복되는 구간의 개선안",
    "경영기획·업무 개선": "결재 대기 시간을 줄이는 제안서",
    "구매·조달": "견적서별 포함 비용과 납기 대조표",
    "보안 사건 기록·분석 지원": "모의 사건 기록의 사실과 미확인 내용 구분표",
    "공급망 관리": "공급 지연에 따른 후속 일정표",
    "운송·배송 운영": "배송 요청 변경과 전달 상태 목록",
    "교통 계획·분석": "시간대별 교통 수요 비교도",
    "ULD 운영 지원": "모의 항공화물 탑재용기 이동 대장",
    "기내식 공급·물류 지원": "가상 기내식 요청 수량과 인수 기록 대조표",
    "운항관리사": "공개 운항 정보의 변경 시각 정리표",
    "생산·작업 일정 관리": "작업 순서 변경 전후의 대기 시간표",
    "출입 승인·기록 행정": "모의 신청서의 필수 기재 항목 목록",
    "항공 안전·품질 문서 지원": "품질 문서의 최신 개정일 대조표",
    "예산·재무 지원": "예산과 지출 내역 차이표",
    "준법·규정 준수": "공개 규정의 변경 전후 용어표",
    "기록·문서 체계 관리": "문서 이름과 버전 관리 색인",
    "비상기획·재난 협력": "모의 기관 협업 회의의 후속 작업표",
    "인사·교육 운영": "교육 신청과 참여 현황표",
    "산업보안 기획": "사내 보안 인식 교육 기획안",
    "사무행정": "회의 결정 사항별 담당과 기한 목록",
    "해외지점 정산 지원": "모의 지점 정산표의 통화 단위 대조표",
    "프로젝트 운영": "프로젝트 지연이 다른 과업에 미치는 영향도",
    "항공보안 교육 운영": "교육 이수 현황과 추가 일정표",
    "정비기획·정비행정 지원": "모의 정비 문서의 개정·확인 이력표"
  };

  let displayedJobs = [];
  const jobDomains = {planning:'P', attention:'A', simultaneous:'S', successive:'Q'};
  function focusOf(job) {
    const ref = job.pass_profile;
    return Object.keys(jobDomains).sort((a,b) => ref[b] - ref[a]).map(k => jobDomains[k]);
  }

  function describeSelection(lang) {
    const model = global.__PASS_GUIDANCE_MODEL__;
    if (!model || model.kind !== 'dcas-adult' || PROFILE.workContext?.status === 'employed') return;
    const field = byId('majorSelect')?.value;
    if (global.DCasAviationCatalog?.resolve(field)?.mode === 'exploration-unranked') return;
    const examples = fieldExamples[field];
    const first = displayedJobs[0]?.job;
    const korean = lang === 'ko';
    const advice = global.FeelGoodPassGuidance.describe('dcas-adult', PROFILE, lang);
    const axisCard = k => advice.cards.find(card => card.axis === k);

    if (korean) {
      explain('#major > h2', '전공에서 배운 내용을 어떤 일에 쓸 수 있을까요?');
      explain('#major > .sub', '학과를 고르고, 해 보고 싶은 과제와 실제 수업을 비교하세요. 학교마다 학과명이 달라 해외 검색어는 관련 교육과정을 찾기 위한 예시로만 활용하세요.');
      explain('#major .cat-badge', examples?.[4] || '전공 선택');
      if (!SHOW_MAJOR_REQUIREMENT && global.DCasAviationCatalog?.resolve(field)?.mode !== 'major-ranked') {
        explain('#major .gauge-wrap + .card h4', '네 영역의 검사 정답률');
        explain('#major .gauge-wrap + .card .sub', '주황색 표시는 본인 정답률입니다. 검수 중인 학과 기준과의 차이는 표시하지 않습니다.');
      }
      explain('#major > .tip-box:not([id])', ...(examples
        ? ['전공 체험 · ' + examples[0], '해외 전공 검색어 · ' + examples[2] + '  /  함께 살펴볼 분야 · ' + examples[3]]
        : ['전공명이 다르면 학교의 교과목과 실습 내용을 먼저 비교하세요.']));
      explain('#major > .recommend-box',
        examples ? '추천 순위와 별도로 비교할 직무 · ' + examples[1] : '전공과 업무 연결하기',
        '두 직무의 공고에서 공통으로 요구하는 일과 한쪽에만 있는 일을 구분하세요. 국가별 교육·자격·면허 조건은 해당 기관에서 별도로 확인하세요.');
      explain('#jobs > .sub', '선택한 학과의 직무 후보를 기존 적합도 순으로 보여 드립니다. 같은 수치는 우열을 뜻하지 않으며 목록 밖의 직무도 탐색할 수 있습니다.');
      explain('#jobskill > h2', '두 직무에서 어떤 방법을 써 볼까요?');
      explain('#jobskill > .sub', '회색 막대는 직무별 추정 참고치, 주황색 표시는 검사 정답률입니다. 아래는 연습 방법이며 실무 평가나 채용 기준이 아닙니다.');
      if (first) {
        explain('#pf-jobs-h2', field + ' · 직무별로 해 볼 일');
        explain('#pf-jobs-combotag', '한 가지를 골라 공개 자료나 가상 사례로 만들어 보세요. 시간, 다시 확인한 부분, 필요했던 도움을 기록하세요.');
        explain('#pf-cover-teaser', '06~08번에서 ' + field + ' 관련 직무와 검사 결과를 함께 살펴보세요. 첫 번째 예시: ' + first.label_ko + '.');
      }
    }

    const jobs = document.querySelectorAll('#pf-jobcards > .dept-card');
    const skills = document.querySelectorAll('#pf-jobskillcards > .card');
    displayedJobs.forEach(({job}, i) => {
      const axes = focusOf(job);
      const sample = workSamples[job.label_ko];
      const card = axisCard(axes[0]);
      const row = jobs[i]?.querySelector('p');
      if (sample && korean) {
        explain(row, '과제 예시 · ' + sample, '연습할 영역 · ' + axes.slice(0,2).map(k => AXIS_KO[k] + ' ' + model.scores[k] + '%').join(' / '));
      } else if (!korean) {
        explain(row, card.title, card.method);
      }
      if (!skills[i]) return;
      const summary = skills[i].querySelector('p:last-child');
      if (korean) {
        explain(skills[i].querySelector('.sub'), '실습 · ' + (sample || '관심 있는 업무의 작업 기록'));
        const legend = skills[i].querySelector('.req-legend span:first-child');
        if (legend) {
          const icon = legend.querySelector('i')?.cloneNode();
          explain(legend, '직무 참고치(추정)');
          if (icon) legend.prepend(icon);
        }
        explain(summary, ...axes.map(k => promptFor(k, model)));
      } else {
        explain(summary, card.method, card.check);
      }
    });
    if (!first) {
      explain('#pf-interviewcard .q2', korean ? '관심 직무를 정하기 전이라면' : advice.t('evidence.observation'));
      explain('#pf-interviewcard .a2', korean ? '최근 해 본 일에서 맡은 역할과 결과를 확인한 방법을 이야기해 보세요.' : advice.t('evidence.template'));
      if (korean) {
        explain('#jobskill > h2', '직무별 비교를 준비 중입니다');
        explain('#jobskill > .sub', '직무가 연결되지 않은 전공에는 적합도나 순위를 붙이지 않습니다.');
        describePreparation(null,model);
      }
      return;
    }
    if (!korean) {
      explain('#pf-interviewcard .a2', advice.t('evidence.template'), advice.t('evidence.verify'));
      return;
    }
    describePreparation(first, model);
  }

  function describePreparation(job, model) {
    const label = job?.label_ko || '관심 직무';
    const sample = workSamples[label] || '업무 절차 요약문';
    const focus = job ? focusOf(job)[0] : null;
    const mode = PROFILE.workContext?.status || 'student';
    if (job) explain('#pf-interviewcard .q2', label + ' 면접 연습 · 일을 어떻게 점검했나요?');
    if (job) explain('#pf-interviewcard .a2', '“' + sample + '”처럼 직접 만든 자료가 있다면, 처음 놓친 점과 수정한 근거를 설명해 보세요. 연습 과제는 실무 경력과 구분하세요.');
    const practiceCard = document.querySelector('#growth > .mission-card:last-of-type') ||
      [...document.querySelectorAll('#growth > .mission-card')].pop();
    explain(practiceCard?.querySelector('h4'), '플래너에 옮길 주간 실습');
    explain(practiceCard?.querySelector('p'), label + ' · ' + sample + '. 초안을 만들고 피드백 한 가지를 반영해 보세요. 바꾼 이유와 확인된 결과를 한 줄로 남기세요.');
    explain(practiceCard?.querySelector('.link-skill'),'11번 자소서에는 직접 해 본 일만 활용하세요.');
    const next = ['실제로 해 본 일과 근거를 연결하세요.', '망설인 항목 하나를 실습해 보세요.', '예시를 보고 작은 과제부터 해 보세요.'];
    document.querySelectorAll('#growth .interpret-band .band').forEach((el,i) => {
      if (next[i]) explain(el, el.querySelector('b')?.textContent || ['5~6개','3~4개','0~2개'][i], next[i]);
    });
    const seeker = mode === 'jobseeker';
    const student = mode === 'student';
    const plan = [
      [seeker ? '지원 공고 읽기' : '관심 분야 비교', seeker
        ? '공고 두 건의 필수 조건과 우대 조건을 나누고, 실제 경험으로 입증할 수 있는 항목에 표시하세요.'
        : '관심 있는 두 수업의 과제를 비교하고 직접 만들어 보고 싶은 결과물을 고르세요.'],
      ['작게 실습하기', '예시: ' + sample + '. ' + (focus ? promptFor(focus,model) : '진행한 순서를 적고 한 단계씩 확인하세요.')],
      ['피드백 반영하기', '다른 사람이 이해하기 어려웠던 대목을 물어보고, 수정 전후와 바꾼 이유를 함께 보관하세요.'],
      [seeker ? '면접과 지원서 준비' : '다음 경험 정하기', seeker
        ? '공고의 업무 하나에 실제 경험 하나를 연결해 1분 안에 설명하세요. 부족한 요건은 보완 일정과 구분하세요.'
        : '더 해 보고 싶은 일과 도움이 필요했던 일을 나눠 다음 수업·현장 체험을 선택하세요.']
    ];
    if (!student) explain('#roadmap > .eyebrow', '10 · ' + (seeker ? '취업 준비' : '진로 탐색') + ' 로드맵');
    explain('#roadmap > h2', seeker ? '공고에서 면접까지, 무엇을 준비할까요?' : '관심을 실제 경험으로 옮기는 네 단계');
    explain('#pf-roadmap-sub', label + ' 예시입니다. 원하는 다른 직무에 맞춰 바꿔도 됩니다.');
    document.querySelectorAll('#pf-roadmap-timeline .yr-step').forEach((step,i) => {
      if (!plan[i]) return;
      explain(step.querySelector('.yr-tag'), (i+1) + (student ? '학년 예시' : '단계'));
      explain(step.querySelector('h4'), plan[i][0]);
      const list = step.querySelector('ul');
      if (list) {
        proseNodes.set(list, Array.from(list.childNodes));
        const li = document.createElement('li');
        list.replaceChildren(li);
        explain(li, plan[i][1]);
      }
    });

    explain('#docs > .sub', '검사 수치를 지원서에 옮기는 대신, 실제로 해 본 일을 근거로 쓰세요.');
    explain('#pf-docs-step1', 'STEP 1 · ' + label + ' 공고에서 설명할 업무 한 가지를 고르세요.');
    explain('#pf-docs-step3', 'STEP 3 · 맡은 일 → 직접 한 행동 → 확인된 변화 순으로 적고, 도움받은 부분은 따로 밝히세요.');
    explain('#docs > .tip-box', '아래는 경험을 떠올리기 위한 질문입니다. 경험하지 않은 결과나 수치는 만들지 마세요.');
    const prompts = [
      ['지원 동기', label + ' 업무 중 직접 해 보니 더 궁금해진 부분은 무엇인가요?', '수업·프로젝트·직무 체험 중 한 장면을 고르세요.'],
      ['문제 해결', '처음 시도한 방법이 통하지 않았을 때 어떤 기준으로 바꿨나요?', (AXIS_KO[focus] || '문제 해결') + ' 관련 행동이 보이는 메모나 수정본을 찾아보세요.'],
      ['협업', '내가 책임진 부분은 무엇이고 누구의 의견을 반영했나요?', '팀의 성과와 본인의 기여를 나눠서 적으세요.'],
      ['개선 경험', '누락을 발견하고 다음 작업에 반영한 적이 있나요?', '실제 전후 차이를 보여 주는 사례를 쓰세요.'],
      ['다음 목표', '아직 해 보지 못한 업무를 어떻게 익힐 계획인가요?', '완성할 자료와 피드백을 받을 시점을 정하세요.']
    ];
    const cards = document.querySelectorAll('#pf-doccards .doc-card');
    cards.forEach((el,i) => {
      const row = prompts[i === cards.length-1 ? 4 : i];
      if (!row) return;
      ['.doc-tag','.body','.tip'].forEach((sel,j) => explain(el.querySelector(sel),row[j]));
    });
    explain('#docs label[for="es1"]', '쓴 수치와 결과에 확인할 수 있는 근거가 있다');
    explain('#docs label[for="es2"]', '수업·개인 연습·실무 경험의 차이를 밝혔다');
    const answers = [
      '학과별로 후보가 달라지지만 같은 직무가 여러 학과에 포함되기도 합니다.',
      '아니요. 흥미, 실제 과제 경험, 교육과정을 함께 살펴보세요. 적합도는 전공 선택의 정답을 판정하지 않습니다.',
      '점수만으로 직무를 제외하지 마세요. 공고의 필수 요건을 확인한 뒤 관련 작업을 작게 시도해 보세요.',
      '주전공과 부전공을 한 번씩 선택해 공통 업무와 서로 다른 과제를 비교하세요.',
      '06번에서 재직중을 선택하고 현재 업무에 맞는 방법을 점검해 보세요.'
    ];
    document.querySelectorAll('#faq .faq-item .a').forEach((el,i) => { if (answers[i]) explain(el,answers[i]); });
  }

  function applyJobs() {
    if (typeof DCasJobEngine === 'undefined' || typeof window.JOB_POOL === 'undefined') return null;
    const majorSelect = byId('majorSelect');
    const majorName = (majorSelect && majorSelect.value) || '컴퓨터공학과';
    const ranked = DCasJobEngine.rankJobsForMajor(PROFILE.scores, majorName, window.JOB_POOL);
    displayedJobs = ranked ? ranked.slice(0,5) : [];
    const container = byId('pf-jobcards');
    if (!ranked) {
      if (container) container.textContent = '이 학과는 아직 직무 매칭 데이터가 연결되지 않았어요. (' + majorName + ')';
      setText('pf-jobs-h2', majorName + ' — 직무 매칭 준비 중');
      setText('pf-jobs-combotag', '');
      setText('pf-major-examplename', '"' + majorName + '"');
      setHTML('pf-faq-lowjob', '아니에요. 적합도는 "지금 프로파일 기준 상대적 우선순위"일 뿐, 훈련과 경험으로 얼마든지 보완할 수 있어요. 순위가 낮은 직무도 09번 자신감·성장 트래커를 활용하면 충분히 도전 가능해요.');
      return null;
    }
    const top5 = ranked.slice(0, 5);
    const medalClass = ['r1', 'r2', 'r3', 'r4', 'r5'];
    if (container) {
      container.innerHTML = top5.map(function (item, i) {
        const cautionHtml = (item.job.entry_level === 'retool' && item.job.caution)
          ? '<p style="margin:6px 0 0;font-size:12px;color:#C25E00;">⚠️ ' + item.job.caution + '</p>' : '';
        return '<div class="dept-card">' +
          '<div class="rank" style="display:flex;align-items:center;gap:8px;"><span class="rank-medal ' + medalClass[i] + '">' + (i + 1) + '</span>RANK ' + (i + 1) + ' · 적합도 ' + item.fit + '%</div>' +
          '<h4>' + item.job.label_ko + '</h4>' +
          '<p>' + item.reason + '</p>' +
          cautionHtml +
          '</div>';
      }).join('');
    }
    setText('pf-jobs-h2', majorName + ' 안에서, ' + PROFILE.givenName + ' 님에게 맞는 직무');
    setText('pf-major-examplename', '"' + majorName + '"');
    setHTML('pf-faq-lowjob', '아니에요. 적합도는 "지금 프로파일 기준 상대적 우선순위"일 뿐, 훈련과 경험으로 얼마든지 보완할 수 있어요. ' +
      (ranked && ranked.length >= 5 ? ranked[4].job.label_ko : '순위가 낮은 직무') + '도 09번 자신감·성장 트래커를 활용하면 충분히 도전 가능해요.');
    if (top5.length) {
      const ranked1 = topAxesLabel(top5[0].job.pass_profile);
      setText('pf-jobs-combotag', '🔗 03번 [' + ranked1 + '] 패턴이 TOP 직무 순위의 핵심 근거예요');
    }
    return ranked;
  }
  function topAxesLabel(jobProfile) {
    const map = { planning:'계획력', attention:'주의력', simultaneous:'동시처리', successive:'순차처리' };
    return Object.keys(jobProfile).map(function(k){return {k:k,v:jobProfile[k]};})
      .sort(function(a,b){return b.v-a.v;}).slice(0,2)
      .map(function(x){return map[x.k];}).join('×');
  }

  /* ===== 학과 요구 인지패턴 (06/08번 "need" 회색 막대) =====
   * ★ dcas-major-requirements.js는 1차 추정치입니다 (attr_confidence 0.5).
   *   감수 전에는 화면에 노출하지 않도록 기능 플래그로 잠갔습니다.
   *   감수 완료 후 SHOW_MAJOR_REQUIREMENT를 true로 바꾸면 즉시 활성화됩니다.
   */
  const SHOW_MAJOR_REQUIREMENT = false;

  function applyMajorGauge() {
    const majorSelect = byId('majorSelect');
    const majorName = (majorSelect && majorSelect.value) || '컴퓨터공학과';
    const s = PROFILE.scores;

    // "내 정답률"(주황 막대·있음 마커)은 감수와 무관하게 항상 실데이터로 갱신
    ['Q', 'P', 'S', 'A'].forEach(function (k, i) {
      // 06번 4개 req-row: 순차·계획·동시·주의 순서 고정
    });
    const rows06 = document.querySelectorAll('#major .req-row');
    const order06 = ['Q', 'P', 'S', 'A']; // 원본 마크업 순서: 순차처리·계획력·동시처리·주의력
    rows06.forEach(function (row, i) {
      const k = order06[i]; if (!k) return;
      const have = row.querySelector('.have');
      const label = row.querySelector('b');
      if (have) have.style.left = s[k] + '%';
      if (label) label.textContent = s[k] + '%';
    });

    const rankedAviation = global.DCasAviationCatalog?.resolve(majorName)?.mode === 'major-ranked';
    if ((!SHOW_MAJOR_REQUIREMENT && !rankedAviation) || typeof window.DCAS_MAJOR_REQUIREMENTS === 'undefined') {
      // 패치: 학과 요구치 데이터가 아직 감수 전이라 실제 적합도를 계산할 수 없는데,
      // 기존엔 샘플 87%가 마치 실제 개인화 결과처럼 그대로 노출되고 있었음 — 정직한 안내문으로 교체
      const gaugeCircle0 = document.querySelector('#major .gauge-circle');
      const gaugeB0 = gaugeCircle0 && gaugeCircle0.querySelector('b');
      const gaugeH40 = document.querySelector('#major .gauge-txt h4');
      if (gaugeB0) gaugeB0.textContent = '검수 중';
      if (gaugeH40) gaugeH40.textContent = majorName + ' 적합도 (검수 중)';
      const gaugeDescEl0 = byId('pf-major-gaugedesc');
      if (gaugeDescEl0) gaugeDescEl0.textContent = '학과별 요구 인지패턴 데이터는 전문가 감수 후 공개될 예정이에요. 지금은 07번 "추천직무 TOP5"에서 개인 프로파일 기반 직무 적합도를 먼저 확인해보세요.';
      // 패치: 숫자(87%)만 가리고 회색 '학과 요구 수준' 막대·범례는 계속 샘플값을 보여주고 있었음 — 함께 숨김
      rows06.forEach(function (row) {
        const need = row.querySelector('.need');
        if (need) need.style.display = 'none';
      });
      const legend0 = document.querySelector('#major .req-legend');
      if (legend0) legend0.innerHTML = '<span><i style="background:var(--orange)"></i>내 정답률</span>';
      return;
    }
    const req = window.DCAS_MAJOR_REQUIREMENTS[majorName];
    if (!req) return;
    rows06.forEach(function (row, i) {
      const k = order06[i]; if (!k) return;
      const need = row.querySelector('.need');
      if (need) need.style.width = req[k] + '%';
    });
    // 적합도 게이지(87%) — 4축 평균 거리 기반 재계산
    const gaugeFit = DCasJobEngine ? DCasJobEngine.computeFit(
      { P: s.P, A: s.A, S: s.S, Q: s.Q },
      { planning: req.P, attention: req.A, simultaneous: req.S, successive: req.Q }
    ) : null;
    if (gaugeFit !== null) {
      const gaugeCircle = document.querySelector('#major .gauge-circle');
      const gaugeB = gaugeCircle && gaugeCircle.querySelector('b');
      const gaugeH4 = document.querySelector('#major .gauge-txt h4');
      if (gaugeCircle) gaugeCircle.style.setProperty('--pct', gaugeFit);
      if (gaugeB) gaugeB.textContent = gaugeFit + '%';
      if (gaugeH4) gaugeH4.textContent = majorName + ' 적합도 ' + gaugeFit + '%';
      const gaugeDescEl = byId('pf-major-gaugedesc');
      if (gaugeDescEl) {
        const AXIS_LABEL_REQ = { P:'계획력', A:'주의력', S:'동시처리', Q:'순차처리' };
        // 패치: req(DCAS_MAJOR_REQUIREMENTS)는 P/A/S/Q 키인데 reqKeyMap으로
        // planning/attention...을 조회해서 항상 undefined→항상 false가 되던 버그 수정
        const metAxes = ['P','A','S','Q'].filter(function(k){ return s[k] >= req[k]; }).map(function(k){return AXIS_LABEL_REQ[k];});
        const shortAxes = ['P','A','S','Q'].filter(function(k){ return s[k] < req[k]; }).map(function(k){return AXIS_LABEL_REQ[k];});
        if (shortAxes.length === 0) {
          gaugeDescEl.textContent = metAxes.join('·') + '이(가) 모두 학과 요구 수준을 웃돌아요.';
        } else if (metAxes.length === 0) {
          gaugeDescEl.textContent = shortAxes.join('·') + '이(가) 학과 요구 수준보다 낮아요. 미션보드에서 관련 훈련을 시작해보세요.';
        } else {
          gaugeDescEl.textContent = metAxes.join('·') + '이(가) 학과 요구 수준을 웃돌아요. ' + shortAxes.join('·') + '은(는) 요구 수준보다는 낮지만 필요 최저선은 충족해요.';
        }
      }
    }
  }

  function applyJobSkill(ranked) {
    const container = byId('pf-jobskillcards');
    if (!container) return;
    if (!ranked || !ranked.length) {
      container.innerHTML = '<div class="tip-box">이 학과는 아직 직무 매칭 데이터가 연결되지 않아, 역량 비교를 표시할 수 없어요.</div>';
      return;
    }
    const s = PROFILE.scores;
    const top2 = ranked.slice(0, 2);
    container.innerHTML = top2.map(function (item, i) {
      const req = item.job.pass_profile;
      const rows = [
        { label: '계획력', need: req.planning, have: s.P },
        { label: '주의력', need: req.attention, have: s.A },
        { label: '동시처리', need: req.simultaneous, have: s.S },
        { label: '순차처리', need: req.successive, have: s.Q },
      ].sort(function (a, b) { return b.need - a.need; });
      const rowsHtml = rows.map(function (r) {
        return '<div class="req-row"><div class="rlabel">' + r.label + '</div><div class="req-dual">' +
          '<div class="need" style="width:' + r.need + '%"></div><div class="have" style="left:' + r.have + '%"></div></div>' +
          '<b style="font-size:12.5px;color:var(--orange)">' + r.have + '%</b></div>';
      }).join('');
      const verdict = '검사 결과와 실제 과제 경험을 함께 살펴보세요.';
      return '<div class="card">' +
        '<h4 style="margin:0 0 4px;font-size:14.5px;color:var(--navy);">RANK ' + (i + 1) + ' · ' + item.job.label_ko + '</h4>' +
        '<p class="sub" style="margin-bottom:10px;">신입 채용공고 기준 요구 역량 프로파일 (추정치)</p>' +
        rowsHtml +
        '<div class="req-legend"><span><i style="background:#DCE4F6"></i>직무 요구 수준</span><span><i style="background:var(--orange)"></i>내 정답률</span></div>' +
        '<p style="margin:10px 0 0;font-size:13.5px;color:var(--ink);">' + verdict + '</p>' +
        '</div>';
    }).join('');
    if (top2.length) {
      const q = byId('pf-interviewcard');
      if (q) {
        q.querySelector('.q2').textContent = top2[0].job.label_ko + ' 직무, 면접에서 이렇게 어필해보세요';
        const answer = q.querySelector('.a2');
        if (answer) answer.textContent = '직접 맡은 일과 결과를 확인한 방법을 적어 보세요.';
      }
    }
  }

  function applyGrowthAndDocs(ranked) {
    if (typeof DCasAxisContent === 'undefined') return;
    const s = PROFILE.scores;
    const rankedAxes = [{k:'P',v:s.P},{k:'A',v:s.A},{k:'S',v:s.S},{k:'Q',v:s.Q}].sort(function(a,b){return b.v-a.v;});
    const weak2 = rankedAxes.slice(-2).map(function(r){return r.k;});
    const strong2 = rankedAxes.slice(0,2).map(function(r){return r.k;});
    // 패치: 4개 축이 사실상 동점(균형형)일 때도 배열 순서상 상위 2개(계획력·주의력)를
    // "강점"으로 단정해 자소서 STEP1 등에 그대로 쓰이던 것을 수정
    const isBalancedDocs = getBalTier(PROFILE.scores) !== null;
    const balTierDocs = getBalTier(s);

    // 09번 growth
    const checklistEl = byId('pf-growthchecklist');
    if (checklistEl) checklistEl.innerHTML = DCasAxisContent.buildChecklistHTML(rankedAxes);
    const missionsEl = byId('pf-missions');
    if (missionsEl) missionsEl.innerHTML = DCasAxisContent.buildMissionsHTML(isBalancedDocs ? ['BAL_' + balTierDocs] : weak2);
    const weakLabel = DCasAxisContent.AXIS_LABEL[weak2[weak2.length-1]];
    setText('pf-growthtip', isBalancedDocs
      ? balPick(balTierDocs, {
          LOW: '💡 4개 영역이 비슷한 수준에서 함께 발달하는 중이에요. 특정 항목보다는 네 영역 모두에서 짧고 반복 가능한 습관을 쌓는 데 집중해보세요.',
          MID: '💡 4개 영역이 고르게 나타나, 특정 항목이 유독 낮기보다는 전반적으로 비슷한 수준일 가능성이 높아요. 관심 있는 영역을 자유롭게 골라 훈련해보세요.',
          HIGH: '💡 4개 영역이 고르게 높아요. 여러 영역을 동시에 요구하는 복합 과제나 관심 분야의 심화 도전으로 한 단계 더 나아가보세요.'
        })
      : '💡 체크가 유독 낮은 항목이 있다면, 이는 프로파일과도 일치해요 — ' + weakLabel + ' 요구가 높은 항목이기 때문이에요. 이런 항목은 "약점"이 아니라 "의식적 훈련이 더 필요한 영역"으로 접근하면 좋아요.');

    // 11번 docs
    const topJobName = (ranked && ranked.length) ? ranked[0].job.label_ko : '지원 직무';
    const step1El = byId('pf-docs-step1');
    if (step1El) {
      if (isBalancedDocs) {
        step1El.innerHTML = '<b>STEP 1 · 핵심 강점 3개 선정</b>' + balPick(balTierDocs, {
          LOW: '02·03번에서 확인했듯 4개 영역이 비슷한 수준에서 함께 발달하는 균형형이에요. 특정 축 점수보다는, 짧은 과제를 꾸준히 완료해온 "기초 실행력"을 자소서 전체를 관통하는 핵심 키워드로 확정해요.',
          MID: '02·03번에서 확인했듯 4개 영역이 고르게 나타나는 균형형이에요. 특정 축 점수보다는, 상황에 맞게 접근 방식을 유연하게 바꾸는 "상황 대응력"을 자소서 전체를 관통하는 핵심 키워드로 확정해요.',
          HIGH: '02·03번에서 확인했듯 4개 영역이 고르게 높은 균형형이에요. 특정 축 점수보다는, 여러 역량을 안정적으로 통합해내는 "통합 실행력"을 자소서 전체를 관통하는 핵심 키워드로 확정해요.'
        });
      } else {
      const s1 = strong2[0], s2 = strong2[1];
      // 패치: 3번째 키워드가 축과 무관하게 "절차적 정밀함"으로 고정돼 있던 것을 실제 3순위 축 기준으로 교체
      const s3 = rankedAxes[2].k;
      const KEYWORD3 = { P: '전략적 실행력', A: '몰입 지속력', S: '통합적 사고', Q: '절차적 정밀함' };
      const kw3 = KEYWORD3[s3];
      step1El.innerHTML = '<b>STEP 1 · 핵심 강점 3개 선정</b>02·03번에서 확인한 ' +
        DCasAxisContent.AXIS_LABEL[s1] + '(' + s[s1] + '%)·' + DCasAxisContent.AXIS_LABEL[s2] + '(' + s[s2] + '%)·' + kw3 + (hasBatchim(kw3)?'을':'를') + ' 자소서 전체를 관통하는 핵심 키워드 3개로 확정해요.';
      }
    }
    // 패치: STEP 3 Action 문구가 축과 무관하게 항상 "순서대로", "단계별로"(순차처리·계획력 전제)로
    // 고정돼 있던 것을 실제 최고축 기준 표현으로 교체
    const step3El = byId('pf-docs-step3');
    if (step3El) {
      const ACTION_WORDS = { P: '"일정에 맞춰", "우선순위를 정해"', A: '"끝까지 파고들어", "집중해서"', S: '"전체를 종합해", "큰 그림을 그려"', Q: '"순서대로", "단계별로"' };
      const topActionKey = isBalancedDocs ? strong2[0] : strong2[0];
      step3El.innerHTML = '<b>STEP 3 · STAR 구조화</b>Situation(상황)-Task(과제)-Action(행동)-Result(결과) 순서로 에피소드를 정리해요. Action에는 반드시 ' + ACTION_WORDS[topActionKey] + ' 같은 {{GIVEN}} 님 강점 언어를 넣어요.'.replace('{{GIVEN}}', PROFILE.givenName);
    }
    // 패치: 제출 전 체크리스트의 "순차처리·계획력 관련 표현" 항목이 실제 강점축과 무관하게 고정돼 있던 것을 수정
    const es3labelText = isBalancedDocs
      ? balPick(balTierDocs, {
          LOW: '강점 키워드(꾸준한 완료·반복 훈련 관련 표현)가 최소 2개 문항에 걸쳐 반복된다',
          MID: '강점 키워드(상황에 맞는 유연한 접근 관련 표현)가 최소 2개 문항에 걸쳐 반복된다',
          HIGH: '강점 키워드(통합적 역량 발휘 관련 표현)가 최소 2개 문항에 걸쳐 반복된다'
        })
      : '강점 키워드(' + DCasAxisContent.AXIS_LABEL[strong2[0]] + '·' + DCasAxisContent.AXIS_LABEL[strong2[1]] + ' 관련 표현)가 최소 2개 문항에 걸쳐 반복된다';
    setText('pf-docs-es3label', es3labelText);
    const docsTableEl = byId('pf-docs-table');
    if (docsTableEl) {
      const REASON = {
        P: '일정·태스크 분해 능력이 실행력의 증거가 돼요', A: '반복 검증 습관을 몰입력의 증거로 제시',
        S: '"보완 방식을 스스로 설계했다"는 성장형 스토리로 강점화', Q: '원인을 단계적으로 추적한 경험이 논리적으로 잘 드러나요',
      };
      const FIELD = { P:'목표달성 경험 / 입사 후 포부', A:'성실성·직무 전문성', S:'협업·갈등 경험', Q:'문제해결 경험 / 지원동기' };
      docsTableEl.innerHTML = '<tr><th>인지 강점</th><th>가장 잘 맞는 문항</th><th>이유</th></tr>' +
        rankedAxes.map(function (r, i) {
          const suffix = (!isBalancedDocs && i === rankedAxes.length - 1) ? ' (보완중)' : '';
          return '<tr><td>' + DCasAxisContent.AXIS_LABEL[r.k] + ' ' + s[r.k] + '%' + suffix + '</td><td>' + FIELD[r.k] + '</td><td>' + REASON[r.k] + '</td></tr>';
        }).join('');
    }
    const docCardsEl = byId('pf-doccards');
    if (docCardsEl) docCardsEl.innerHTML = DCasAxisContent.buildDocCardsHTML(isBalancedDocs ? ['BAL_' + balTierDocs] : strong2, topJobName);
    const es3 = document.querySelector('label[for="es3"]');
    if (es3) es3.textContent = es3labelText;
  }

  /* ===== roadmap 공용 뼈대 — entry_level 기반 톤 조절, 기술스택 세부는 미포함 ===== */
  const ENTRY_LEVEL_COPY = {
    direct: { tag: '신입 직행 가능', note: '이 직무는 신입 채용 비중이 높아요 — 아래 흐름을 따라가면 4학년 때 바로 지원할 수 있어요.' },
    bridge: { tag: '유관 경험 권장', note: '이 직무는 관련 인턴·프로젝트 경험이 있으면 유리해요 — 3학년부터 관련 활동을 의식적으로 쌓아보세요.' },
    retool: { tag: '추가 역량 필요', note: '이 직무는 전공 지식 외에 추가로 익혀야 할 도구·자격이 있을 수 있어요 — 학과 상담센터에서 구체적 요건을 확인해보세요.' },
  };
  function buildRoadmapSkeleton(topJob, gradeLabel) {
    const entryLevel = topJob ? topJob.job.entry_level : 'bridge';
    const copy = ENTRY_LEVEL_COPY[entryLevel] || ENTRY_LEVEL_COPY.bridge;
    const jobName = topJob ? topJob.job.label_ko : '희망 직무';
    // 패치: '2학년(현재)' 고정 라벨을 실제 학년(gradeLabel)에서 추출한 학년으로 교체
    const gradeMatch = (gradeLabel || '').match(/([1-4])\s*학년/);
    const currentYear = gradeMatch ? parseInt(gradeMatch[1], 10) : (/대학원|졸업|취준/.test(gradeLabel || '') ? 4 : 2);
    const yearTags = [1,2,3,4].map(function(y){ return y + '학년' + (y === currentYear ? ' (현재)' : ''); });
    return {
      subtitle: '1순위 직무(' + jobName + ') 기준으로 설계했어요 · ' + copy.tag,
      years: [
        { tag: yearTags[0], title: '기초 체력 쌓기', items: [
          '전공 기초 과목을 탄탄히 다지기', '동아리·소모임에서 협업 도구 익히기', '작은 프로젝트로 "완주 경험" 만들기'
        ]},
        { tag: yearTags[1], title: '전공 심화 + 직무 이해', items: [
          copy.note,
          jobName + ' 관련 과목·프로젝트를 의식적으로 선택하기',
          '06·07번에서 확인한 강점 축을 살릴 수 있는 소규모 프로젝트 시도'
        ]},
        { tag: yearTags[2], title: '실전 스펙 채우기', items: [
          jobName + ' 관련 심화 프로젝트 1개 완성',
          jobName + ' 인턴십 지원 시작 — 06번 학과적합도·07번 직무순위 근거를 자소서에 활용',
          '2·3순위 직무도 함께 살펴보고 겹치는 역량이 있다면 함께 준비'
        ]},
        { tag: yearTags[3], title: '취업 실전', items: [
          '포트폴리오 완성 — "강점을 발휘해 ' + jobName + ' 관련 문제를 해결한 과정"을 문서로 정리',
          jobName + ' 면접 대비: 강점이 드러난 구체 경험 정리',
          jobName + ' 채용공고 요구역량과 11번 자소서 설계 문구 매칭해 지원서 작성'
        ]},
      ],
    };
  }
  function applyRoadmap(ranked) {
    const topJob = ranked && ranked.length ? ranked[0] : null;
    const rm = buildRoadmapSkeleton(topJob, PROFILE.gradeLabel);
    setText('pf-roadmap-sub', rm.subtitle);
    const timeline = byId('pf-roadmap-timeline');
    if (!timeline) return;
    timeline.innerHTML = rm.years.map(function (y) {
      return '<div class="yr-step"><div class="yr-tag">' + y.tag + '</div><h4>' + y.title + '</h4><ul>' +
        y.items.map(function (it) { return '<li>' + it + '</li>'; }).join('') + '</ul></div>';
    }).join('');
  }

  function applyEfficiency(d, ranked) {
    if (typeof DCasComboBank === 'undefined') return;
    const s = PROFILE.scores;
    const top2Keys = d.ranked.slice(0, 2).map(function (r) { return r.k; });
    const isBalancedEff = (d.comboKey === 'BAL');
    const pat1Key = isBalancedEff && d.balTier ? ('BAL_' + d.balTier) : d.comboKey;
    const p1 = DCasComboBank.DIAG_PATTERN1[pat1Key];
    const weakKey = d.ranked[d.ranked.length - 1].k;
    const pat2Key = isBalancedEff && d.balTier ? ('BAL_' + d.balTier) : weakKey;
    const p2 = DCasComboBank.DIAG_PATTERN2[pat2Key];
    const AXIS_LABEL_CLASS = { P: 'p', A: 'a', S: 's', Q: 'q' };
    const AXIS_TO_JOBKEY_EFF = { P: 'planning', A: 'attention', S: 'simultaneous', Q: 'successive' };
    const topJob = (ranked && ranked.length) ? ranked[0] : null;
    if (p1) {
      const isBalCombo = (d.comboKey === 'BAL');
      const isSoloCombo = /_SOLO$/.test(d.comboKey);
      const balLabelKo = isBalCombo ? balPick(d.balTier, {LOW:'균형형(성장)',MID:'균형형',HIGH:'균형형(고역량)'}) : null;
      setText('pf-eff-h2', isBalCombo ? '[' + balLabelKo + '] 조합이 만드는 패턴'
        : isSoloCombo ? '[' + AXIS_LABEL[top2Keys[0]] + ' 단일 강점] 만드는 패턴'
        : '[' + AXIS_LABEL[top2Keys[0]] + '×' + AXIS_LABEL[top2Keys[1]] + '] 조합이 만드는 패턴');
      setHTML('pf-eff-pair1', isBalCombo
        ? ['P','A','S','Q'].map(function (k) { return '<span class="axis-tag ' + AXIS_LABEL_CLASS[k] + '">' + AXIS_LABEL[k] + ' ' + s[k] + '%</span>'; }).join('<span class="vs">·</span>')
        : isSoloCombo
        ? '<span class="axis-tag ' + AXIS_LABEL_CLASS[top2Keys[0]] + '">' + AXIS_LABEL[top2Keys[0]] + ' ' + s[top2Keys[0]] + '%</span>'
        : top2Keys.map(function (k) {
        return '<span class="axis-tag ' + AXIS_LABEL_CLASS[k] + '">' + AXIS_LABEL[k] + ' ' + s[k] + '%</span>';
      }).join('<span class="vs">×</span>'));
      setText('pf-eff-title1', '① ' + p1.title);
      setHTML('pf-eff-sym1', '<b>이런 모습으로 나타나요 —</b> ' + p1.sym);
      /* ===== 패치: 활용법(rx)을 06·07번에서 선택한 학과/직무 기준으로 동적 생성.
       * 학과/직무를 아직 안 고른 상태(topJob 없음)에서는 기존 범용 문구로 폴백. ===== */
      const rx1Text = topJob
        ? (isSoloCombo
           ? ('07번에서 확인한 1순위 직무 <b>' + topJob.job.label_ko + '</b>에서 특히 강점이 돼요 — 이 직무는 ' +
              AXIS_LABEL[top2Keys[0]] + (hasBatchim(AXIS_LABEL[top2Keys[0]])?'을':'를') + ' 핵심으로 요구하는데, ' +
              PROFILE.givenName + ' 님의 ' + AXIS_LABEL[top2Keys[0]] + ' ' + s[top2Keys[0]] + '% 강점과 정확히 맞닿아 있어요(적합도 ' + topJob.fit + '%). 지원 시 이 강점을 구체적 경험과 엮어서 어필해보세요.')
           : ('07번에서 확인한 1순위 직무 <b>' + topJob.job.label_ko + '</b>에서 특히 강점이 돼요 — 이 직무는 ' +
           (function(){ const t = top2Keys.map(function (k) { return AXIS_LABEL[k]; }).join('·'); return t + (hasBatchim(t)?'을':'를'); })() + ' 핵심으로 요구하는데, ' +
           PROFILE.givenName + ' 님의 ' + top2Keys.map(function (k) { return AXIS_LABEL[k] + ' ' + s[k] + '%'; }).join('×') +
           ' 조합과 정확히 맞닿아 있어요(적합도 ' + topJob.fit + '%). 지원 시 이 조합을 구체적 경험과 엮어서 어필해보세요.'))
        : p1.rx;
      setHTML('pf-eff-rx1', '<b>이렇게 활용해보세요 —</b> ' + rx1Text);
    }
    if (p2) {
      const isBalCombo2 = (d.comboKey === 'BAL');
      setHTML('pf-eff-pair2', isBalCombo2
        ? ['P','A','S','Q'].map(function (k) { return '<span class="axis-tag ' + AXIS_LABEL_CLASS[k] + '">' + AXIS_LABEL[k] + ' ' + s[k] + '%</span>'; }).join('<span class="vs">·</span>')
        : '<span class="axis-tag ' + AXIS_LABEL_CLASS[weakKey] + '">' + AXIS_LABEL[weakKey] + ' ' + s[weakKey] + '%</span><span class="vs">↓</span>');
      setText('pf-eff-title2', '② ' + p2.title);
      setHTML('pf-eff-sym2', '<b>이런 모습으로 나타나요 —</b> ' + p2.sym);
      let rx2Text = p2.rx;
      if (topJob && !isBalCombo2) {
        const weakJobKey = AXIS_TO_JOBKEY_EFF[weakKey];
        const need = topJob.job.pass_profile ? topJob.job.pass_profile[weakJobKey] : null;
        const have = s[weakKey];
        if (typeof need === 'number' && have < need) {
          rx2Text = '<b>' + topJob.job.label_ko + '</b> 직무는 ' + josa(AXIS_LABEL[weakKey], '을를') + ' 평균 ' + need +
            '% 정도 요구해요 — 지금(' + have + '%)보다 끌어올려두면 실무 적응이 더 수월해질 거예요. ' + p2.rx;
        } else if (typeof need === 'number') {
          rx2Text = '<b>' + topJob.job.label_ko + '</b> 직무 기준으로는 ' + josa(AXIS_LABEL[weakKey], '이가') + ' 이미 충분한 수준(요구 ' + need +
            '% vs 보유 ' + have + '%)이에요. 다른 직무·상황을 대비해 이렇게 훈련해두면 더 좋아요 — ' + p2.rx;
        }
      }
      setHTML('pf-eff-rx2', '<b>이렇게 훈련해보세요 —</b> ' + rx2Text);
    }
    /* ===== 패치: "{{GIVEN}} 님 vs 컴퓨터공학과 평균 비교" 카드가 학과·축·점수 전부 고정값이었던 것을
     * 실제 최강축/최약축과 사용자 본인의 점수로 재구성 (학과평균 비교는 미검수 데이터라 사용하지 않음)
     * 패치: 균형형(4축 사실상 동점)일 때도 특정 두 축을 골라 "강점 vs 약점"으로 비교하던 것을 수정 */
    const compareTopEl = byId('pf-eff-compare-top');
    if (compareTopEl) {
      const b = compareTopEl.querySelector('b'), sp = compareTopEl.querySelector('span');
      if (b) b.textContent = s[top2Keys[0]] + '%';
      if (sp) sp.textContent = AXIS_LABEL[top2Keys[0]];
    }
    const compareWeakEl = byId('pf-eff-compare-weak');
    if (compareWeakEl) {
      const b = compareWeakEl.querySelector('b'), sp = compareWeakEl.querySelector('span');
      if (b) b.textContent = s[weakKey] + '%';
      if (sp) sp.textContent = AXIS_LABEL[weakKey];
    }
    const gapVal = s[top2Keys[0]] - s[weakKey];
    if (isBalancedEff) {
      setText('pf-eff-compare-h4', '📊 ' + PROFILE.givenName + ' 님의 프로파일 — 균형형');
      setHTML('pf-eff-compare-caption', balPick(d.balTier, {
        LOW: '4개 영역이 비슷한 수준에서 함께 발달하는 중이에요. 특정 영역을 강점으로 내세우기보다, 짧고 반복적인 훈련으로 네 영역의 기초를 고르게 다지는 전략이 효과적이에요.',
        MID: '4개 영역의 정답률이 고르게 나타나, 특정 영역을 강점 삼아 다른 영역을 보완하기보다는 상황에 맞는 접근 방식을 유연하게 골라 쓰는 전략이 효과적이에요.',
        HIGH: '4개 영역이 고르게 높아, 여러 영역을 동시에 안정적으로 활용하고 통합하는 전략이 효과적이에요. 복합적인 업무나 리더십 포지션에서 이 통합력이 강점이 돼요.'
      }));
    } else {
      setText('pf-eff-compare-h4', '📊 ' + PROFILE.givenName + ' 님의 강점 조합 — ' + AXIS_LABEL[top2Keys[0]] + ' vs ' + AXIS_LABEL[weakKey]);
      setHTML('pf-eff-compare-caption', josa(AXIS_LABEL[top2Keys[0]], '이가') + ' ' + AXIS_LABEL[weakKey] + '보다 ' + gapVal + '%p 높아, "' +
        AXIS_LABEL[top2Keys[0]] + ' 중심으로 강점을 발휘하고 ' + josa(AXIS_LABEL[weakKey], '은는') + ' 의식적으로 보완"하는 전략이 효과적이에요.');
    }
    {
      const cpRows = byId('pf-eff-preview');
      if (cpRows) {
        cpRows.dataset.unranked = String(!ranked || !ranked.length);
        const top1Job = ranked && ranked[0], lastJob = ranked && ranked[ranked.length - 1];
        const rows = cpRows.querySelectorAll('.cp-row');
        if (top1Job) rows.forEach(function (row) {
          const note = row.querySelector('.cp-desc');
          if (note) note.removeAttribute('data-fg-guidance');
        });
        // 패치: cp-row의 두 번째 칸(축%×축% 텍스트)이 "순차처리 91%×계획력 84%"/"동시처리 66%"로
        // 고정돼 있어 실제 top2Keys/weakKey가 반영되지 않던 것을 동적으로 교체
        if (rows[0]) {
          const textDiv = rows[0].children[1];
          if (textDiv) textDiv.innerHTML = AXIS_LABEL[top2Keys[0]] + ' ' + s[top2Keys[0]] + '% <span class="cp-x">×</span> ' + AXIS_LABEL[top2Keys[1]] + ' ' + s[top2Keys[1]] + '%';
          rows[0].querySelector('.cp-desc').textContent = top1Job ? '→ 07번 1순위(' + top1Job.job.label_ko + ') 근거' : '';
        }
        if (rows[1]) {
          const textDiv2 = rows[1].children[1];
          if (textDiv2) textDiv2.textContent = AXIS_LABEL[weakKey] + ' ' + s[weakKey] + '%';
          rows[1].querySelector('.cp-desc').textContent = lastJob && lastJob !== top1Job ? '→ 07번 ' + lastJob.job.label_ko + ' 후순위 이유' : '';
        }
      }
    }
  }

  function applyEmotional(d, ranked) {
    const s = PROFILE.scores;
    const topAxisKey = d.ranked[0].k;
    const weakAxisKey = d.ranked[d.ranked.length - 1].k;
    const isBalancedEmo = (d.comboKey === 'BAL');
    const statsEl = byId('pf-emo-stats');
    if (statsEl) {
      const jobCount = ranked ? ranked.length : 0;
      statsEl.innerHTML = (isBalancedEmo
        ? '<div class="stat-chip"><b>' + s.P + '%</b><span>' + balPick(d.balTier, {LOW:'4개 영역 함께 성장',MID:'4개 영역 균형',HIGH:'4개 영역 고른 고역량'}) + '</span></div>'
        : '<div class="stat-chip"><b>' + s[topAxisKey] + '%</b><span>' + AXIS_LABEL[topAxisKey] + ' 최고강점</span></div>') +
        '<div class="stat-chip"><b>' + jobCount + '개</b><span>학과 안 세부 직무</span></div>';
    }
    /* ===== 패치: p1·li2가 "컴퓨터공학과"·"동시처리"로 고정돼 있던 것을
     * 06번에서 선택한 학과명, 실제 최약 축으로 동적화 ===== */
    const majorSelect = byId('majorSelect');
    const majorName = (majorSelect && majorSelect.value && majorSelect.value !== '__custom__') ? majorSelect.value : '희망 학과';
    const p1El = byId('pf-emo-p1');
    if (p1El) {
      p1El.innerHTML = '다음 06번에서 보게 될 "학과 적합도"는 ' + PROFILE.givenName + ' 님이 ' +
        josa(majorName, '을를') + ' 잘 선택했는지 채점하는 점수가 아니에요. 같은 학과 안에서도 사람마다 다른 인지 프로파일을 가지고 있고, 그 차이가 "어떤 세부 직무가 더 잘 맞는지"를 알려줄 뿐이에요. 적합도가 낮게 나오는 영역이 있더라도, 그건 "학과를 잘못 골랐다"는 뜻이 결코 아니에요.';
    }
    const li2El = byId('pf-emo-li2');
    if (li2El) {
      li2El.innerHTML = isBalancedEmo
        ? balPick(d.balTier, {
            LOW: '"동기들보다 점수가 낮으면 뒤처진 건가요" → 아니에요. 지금은 네 영역이 함께 발달하는 출발점일 뿐이에요. 09번 성장 트래커에서 짧고 반복적인 훈련으로 기초를 다져보세요',
            MID: '"동기들보다 점수가 낮으면 뒤처진 건가요" → 아니에요. 4개 영역이 고르게 나타나는 것 자체가 강점이에요. 09번 성장 트래커에서 관심 있는 영역을 더 훈련해볼 수 있어요',
            HIGH: '"동기들보다 점수가 낮으면 뒤처진 건가요" → 전혀요. 4개 영역 모두 고르게 높은 수준이에요. 09번 성장 트래커에서 복합적인 도전 과제로 한 단계 더 나아가보세요'
          })
        : '"동기들보다 점수가 낮으면 뒤처진 건가요" → 아니에요. ' + AXIS_LABEL[weakAxisKey] +
        '처럼 낮게 나온 영역도 훈련으로 충분히 성장해요. 09번 성장 트래커에서 구체적인 훈련법을 확인할 수 있어요';
    }
  }

  function applyExpert(d, ranked) {
    const s = PROFILE.scores;
    // 정답률·판정만 실데이터로 갱신. 원점수·종합지수·SS는 developer 연동 예정이라 손대지 않음.
    const tbody = byId('pf-expert-table');
    if (tbody) {
      const rows = tbody.querySelectorAll('tr');
      const order = ['Q', 'P', 'S', 'A']; // 표 순서: 순차·계획·동시·주의
      rows.forEach(function (row, i) {
        const k = order[i]; if (!k) return;
        const tds = row.querySelectorAll('td');
        if (tds[1]) tds[1].textContent = s[k] + '%'; // 정답률 칸 (원점수 칼럼은 제거함 — 실데이터 없이 "확인필요"로 노출되던 문제 수정)
        const judge = row.querySelector('.judge');
        if (judge) {
          // 판정 상/중/하 경계값: 75/53 (확인된 최종 기준 — 160점 만점 SS구간(하84↓/중85~119/상120↑) 환산 기준 반영)
          const level = s[k] >= 75 ? 'high' : (s[k] >= 53 ? 'mid' : 'low');
          judge.className = 'judge ' + level;
          judge.textContent = level === 'high' ? '상' : (level === 'mid' ? '중' : '하');
        }
      });
    }
    /* ===== 패치: "컴퓨터공학과 재학생 평균 대비" 카드 — h4의 학과명 고정, 두 번째 서클의
     * "학과평균 72%" 숫자가 전혀 갱신되지 않던 것을 실제 최고축·최약축 비교로 재구성
     * (학과평균은 미검수 데이터라 사용하지 않음 — 03번 pf-eff-compare와 동일한 방침)
     * 패치: 균형형일 때도 특정 두 축을 골라 비교하던 것을 수정 */
    const compareEl = byId('pf-expert-compare');
    if (compareEl) {
      const circles = compareEl.querySelectorAll('.ds-circle b');
      const spans = compareEl.querySelectorAll('.ds-circle span');
      const topKey = d.ranked[0].k;
      const weakKey = d.ranked[d.ranked.length - 1].k;
      if (circles[0]) circles[0].textContent = s[topKey] + '%';
      if (circles[1]) circles[1].textContent = s[weakKey] + '%';
      if (d.comboKey === 'BAL') {
        if (spans[0]) spans[0].textContent = AXIS_LABEL[topKey] + '·' + PROFILE.givenName;
        if (spans[1]) spans[1].textContent = AXIS_LABEL[weakKey] + '·' + PROFILE.givenName;
        setText('pf-expert-compare-h4', PROFILE.givenName + ' 님의 프로파일 — 균형형(4개 영역 고르게 발달)');
      } else {
        if (spans[0]) spans[0].textContent = AXIS_LABEL[topKey] + '·' + PROFILE.givenName;
        if (spans[1]) spans[1].textContent = AXIS_LABEL[weakKey] + '·' + PROFILE.givenName;
        setText('pf-expert-compare-h4', PROFILE.givenName + ' 님의 강점 조합 — ' + AXIS_LABEL[topKey] + ' vs ' + AXIS_LABEL[weakKey]);
      }
    }
  }

  function render(nextProfile) {
    restoreProse();
    displayedJobs = [];
    if (global.DCasAviationCatalog) global.DCasAviationCatalog.beforeRender();
    if (global.DCasWorkContext) global.DCasWorkContext.beforeRender();
    if (nextProfile && typeof nextProfile === 'object') {
      Object.assign(PROFILE, nextProfile);
      if (nextProfile.scores) PROFILE.scores = Object.assign({}, nextProfile.scores);
      if (nextProfile.testDate) PROFILE.testDate = Object.assign({}, nextProfile.testDate);
    }
    if (global.DCasAviationCatalog) global.DCasAviationCatalog.ensureMajorOptions();
    applyIdentity();
    applyScores();
    applyCombo();
    const rankedJobs = applyJobs();
    if (rankedJobs && rankedJobs.length) {
      const topJob = rankedJobs[0];
      const majorSelectEl2 = byId('majorSelect');
      const majorNameForTeaser = (majorSelectEl2 && majorSelectEl2.value && majorSelectEl2.value !== '__custom__') ? majorSelectEl2.value : '전공';
      setHTML('pf-cover-teaser', majorNameForTeaser + ' 안에서도 ' + PROFILE.givenName + ' 님의 프로파일은 <b>' + topJob.job.label_ko + '</b>에 가장 강하게 맞아요. 06·07번에서 학과 선택 로직과, 같은 학과 동기들과는 다른 나만의 직무 순위를 확인하세요.');
    } else {
      setText('pf-cover-teaser', '06·07번에서 학과 선택 로직과, 나에게 맞는 직무 순위를 확인하세요.');
    }
    applyJobSkill(rankedJobs);
    applyMajorGauge();
    applyGrowthAndDocs(rankedJobs);
    applyRoadmap(rankedJobs);
    if (typeof DCasComboBank !== 'undefined') {
      const d = DCasComboBank.getCombo(PROFILE.scores);
      applyEfficiency(d, rankedJobs);
      applyEmotional(d, rankedJobs);
      applyExpert(d, rankedJobs);
    }
    applyProfile81();
    if (global.DCasAviationCatalog) global.DCasAviationCatalog.render();
    if (global.DCasLabTop5Bridge) global.DCasLabTop5Bridge.render(PROFILE, rankedJobs);
  }

  // SECTIONS가 이미 DOM에 꽂힌 뒤(render() 호출 후) 실행되도록,
  // 리포트의 기존 render() 호출부 바로 다음에 이 스크립트가 실행되게 배치합니다.
  global.DCasAdultEngine = { render: render, applyProfile81: applyProfile81, setProfile81Language: setProfile81Language, PROFILE: PROFILE };

})(typeof window !== 'undefined' ? window : globalThis);
