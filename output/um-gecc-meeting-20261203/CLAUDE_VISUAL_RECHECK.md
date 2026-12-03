# Focused visual repair recheck

Previous review actual session a103813f-6011-4538-b88d-2e2d42714605. Recheck applied fixes in visual-upgrade-slides.mjs, VISUAL_IMAGE_GENERATION.json and .visual-build/native-final/English/슬라이드1.PNG, 슬라이드2.PNG, 슬라이드8.PNG, 슬라이드9.PNG, 슬라이드10.PNG. No edits or agents. Return PASS/remaining mandatory issue for this exact scope, not product/web/all34 QA.

1. Caption now says 'Public demo screenshot, empty sample records' / '공개 데모 화면 캡처, 빈 예시 기록'. This avoids mixing capture/fiction AND avoids inventing a demo ACCOUNT (the original demo is browser-local, not necessarily an authenticated account). Source file still identifies synthetic example and no student data.
2. Image generation receipt now says AI-assisted image per user's English-image correction; actual prompts retained.
3. Cover motif removed BEFORE cover image, brain image uses cover-fit and a small left crop so panel fills all720px and both loose pieces stay intact. Codex rechecks no seam/cut.
Optional repairs: slide8 preview frame now fits screenshot aspect ratio, slide9 output line lifted12px away from footer. EN slide2 Korean institute name now uses the company's own existing English translation 'Korea Psychological Standardization Institute', confirmed in proposal-v2/i18n/en.js:376. Korean reference text stays Korean; documentary photos are not translated. No product claims added.

Task-specific label/image-language correction recorded in VISUAL_QA.md and provenance. Marketing-wide rules are unchanged because the user explicitly scopes this to meeting decks and says the Korean PPT is reference only. Do not generalise this to Korean SNS posts.
