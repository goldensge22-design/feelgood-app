# Proposal localisation

- User rule: every proposal update must cover all 16 languages together: ko, en, zh, mn, th, vi, ja, ar, ru, km, zh-TW, es, fr, it, az, ms.
- The shared language registry is `proposal-v2/i18n/manifest.js`. Both public proposal entry points load this registry.
- Institutional assessment, planner and career-world copy lives in `proposal/future-me/i18n/<code>.js`. Update all 16 files together, using natural language for school and institution staff and referring to students.
- Preserve the scope of 81 fields of study and 362 occupations, and the five steps in order: break down; find relationships; change one element; represent in another form; name the discovered principle and personal approach.
- Run `node scripts/check-proposal-locales.cjs` before committing proposal changes. Check both proposal URLs and all language parameters after deployment.
