# UM GECC meeting materials — final production record

Date: 2 December 2026, Asia/Seoul. Scope: meeting presentation and private preparation documents for 3 December 2026. Rule version: existing rules retained; **규칙 변경 없음**. No application, assessment, result, scoring, translation resource, student record or deployment code changed.

## Delivered content

- Korean presentation: existing Page `page_6c648f4d6da0819196008ac47894dd3b`, 14 slides, current connected ref `artifact_external_cfe96a71-6a18-45bb-bd0a-19d51ab945d2`, committed version 8.
- English presentation: existing Page `page_b0ef88399ec88191a3cdc9b8a5668c2e`, 14 slides, current connected ref `artifact_external_c1c912fb-d311-494f-b09b-909d24be097f`, committed version 11.
- `UM_GECC_예상질문_한영답변.docx`: private 20-question bilingual FAQ plus eight questions for GECC, 12 pages. Initial blank page fixed, first-page overflow removed.
- `UM_GECC_한영_발표대본.docx`: private bilingual presenter script, one slide per page, 14 pages. Not a handout for the university. Existing video links are reference resources, labelled as not fully replay/audio checked in this task.

The story begins with verified strengths: GECC individual guidance, UMStepUp employer/mentor exposure, and UM cross-unit industry discussions. Three proposed uses connect these strengths to role comparisons, event learning/next actions, and experience evidence for CV review. Needs and added usefulness remain questions for GECC. D-CAS is optional subject to evidence and permissions. Five existing product screenshot/video frames per deck, editable diagrams and fictional output examples replace the previous paragraph-heavy treatment. No new AI illustration, UM/BD logo, campus photo, real student data or paid video production.

## Actual Claude collaboration

| Stage | Actual session | Result and limits |
|---|---|---|
| Original attempt | f8d5d34c-99b1-4843-ab24-bf0822632ff7 | ENOTFOUND, no review received; retained as failure evidence |
| Initial copy review | a7033eb7-c643-4e58-8c77-fdf84eb6f5bb | Actual response received; identified programme-design vs delivery wording and paired-language fixes |
| University-specific visual planning | 15b429af-af51-4bd6-8740-6cfba7b03219 | Actual 14-slide story/art plan received. Reasoned from Codex-supplied official evidence; no independent browsing or source-file reading in that session |
| Built-story review | 2a6ece79-7071-4093-b48d-e9110e40b113 | Read sources and opened images. Nine mandatory issues identified, including wrong event frame and fictional-statement inflation |
| Correction recheck | df91e88e-69ce-4260-9748-579ad03917f0 | M1–M9 PASS; required two English proper-name capitalisation fixes |
| Final exact-copy check | 922fd0e9-3928-4efd-895c-c445f6c128ec | Two exact fixes PASS, task-local screenshot references confirmed, no new blocking claim |

Requests, responses, timestamps, receipts and manifests are preserved in the corresponding `claude-*` folders. Claude did not perform independent web checks, full video playback, rendered slide/Word layout approval, or product QA. Codex checked the official sources listed in SOURCE_EVIDENCE.md and performed visual layout QA.

Adopted Claude planning: strengths-first opening, strength/opportunity/activity/output map, three university use cases, product previews, fictional comparison and evidence statement, adviser loop/pilot and GECC questions. Adaptations: existing owned screenshots and precisely selected video frames; native paper motif on cover; no unlicensed campus pictures; no previous multi-step LAB activity shown as current required workflow. Final event frames are at 32 seconds and match employer-keyword exploration. The earlier wrong frame is absent from the saved final slides.

## Final verification

- Both native Spaces decks saved in place; no duplicate decks created. Each remains 1280×720 with 14 slides. Native shapes/text are editable; screenshots are labelled previews/samples.
- Rendered and visually inspected all 28 slides, then inspected changed slides again after repairs. Checked titles/subtitles, source footers, image content/captions, table wrapping, fictional labels and student/adviser output consistency. No unresolved clipping/overlap or blocking claim found.
- Rendered actual final DOCX files through Microsoft Word COM to PDF, then to 120-dpi PNG. Visually inspected every FAQ page 1–12 and every script page 1–14. No blank page, orphan source page, footer collision, missing glyph or clipped answer remains. No claim of LibreOffice or PowerPoint testing.
- `qa-final/render-report.json`: FAQ 12 pages, script 14 pages, zero blank pages. Word content and page order checked against all 20 FAQ and 14-slide story. Direct hyperlinks in the documents point to the intended official/source resources. The English subtitle-only capitalisation changes do not occur in the Word builder's rendered fields; final DOCX bytes remain the tested bytes.
- Meeting materials only: Korean and English requested. 15-language app QA, membership, storage, devices, authentication and production integration are N/A for this artifact edit. No claim of product release QA.
- Meeting schedule is the prior 27 November record, KST 13:00–14:00 / MYT 12:00–13:00; latest invitation not freshly checked here.

## Preservation and cleanup

Current checkout remains `codex/enterprise-scoring-rules`, HEAD `fc97bb2d3c048b8eb23090e559c0a0fd63285fd9`, with all unrelated dirty files preserved. Remote branch had advanced to `b4b6776cde0c9dc3eb5777e0bf1097f778b73c6e`. Preserve only this task folder using an isolated Git index and a new scoped `codex/um-gecc-meeting-20261203` branch, without changing the current checkout, HEAD, or normal index. No main/master/devel push or deployment. Actual remote result is recorded in GITHUB_PRESERVATION.json after verification.

Final native presentations are in Spaces; source, selected asset bytes/hashes, Word deliverables and QA evidence are in this folder. `visual-story.json` and `content.json` are the final canonical copy. `build-story.py` and `build-slides.mjs` are historical generators; do not run them alone over the final copy. `revise-visual-slides.mjs` applies the final story to the same existing Pages. `build-documents.py` generates the private Word files. New generation always requires fresh rendering.

`rendered/*-page-*.png` are superseded initial renders, including the old blank-page evidence. Current Word QA images are `qa-final/faq-01.png` through `faq-12.png` and `script-01.png` through `script-14.png`; slide QA images are under `qa-final/en` and `qa-final/ko`. After verified GitHub preservation, obsolete local diagnostic crops/contact sheets and superseded initial PNG copies may be removed, preserving their Git blobs. Latest deliverables, canonical sources, received review evidence and current QA images remain needed for delivery/review. Cleanup receipt records exact paths and hashes. No sole source or student data is removed.
