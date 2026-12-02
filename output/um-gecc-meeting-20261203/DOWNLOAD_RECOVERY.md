# Offline presentation delivery recovery

2 December 2026, Asia/Seoul. User could not open or download the native presentation links. Existing Pages remain accessible to the connected source reader (EN sequence 11, KO sequence 8), but the prior local artifact-session handle returned “External document is no longer open” and the reconnect tool was unavailable. No cloud deck was duplicated or modified.

Recovered the same 14-slide copy/layout from the preserved canonical visual-story.json and revise-visual-slides.mjs into standalone editable PPTX with the bundled Artifact Tool. No meaning/content changes and no new programme rules (**규칙 변경 없음**). Actual screenshot bytes are embedded, five positive-length media parts in each PPTX. Explicit Malgun Gothic / Arial fonts and native paragraph wrapping fix export-only font/wrap differences. Two Korean side-panel paragraphs received soft line breaks only. No private presenter cues added to the deck.

Both final PPTX packages passed integrity, slide-count, dimensions, fonts and first-party import checks. Opened each final file read-only in the installed Microsoft PowerPoint with no document window, confirmed 14 slides, exported the same files to PDF and 1280×720 PNG. Visually reviewed all 28 native PowerPoint slides, then rechecked changed wrapping. Latest PowerPoint render evidence under .pptx-recovery/native-powerpoint. Latest validation receipts: ko-final-v2-validation.json and en-final-validation.json. No unresolved missing image or clipping. PDF files each contain 14 pages.

Final source files:
- download-files/UM_GECC_Korean_Final_v2.pptx and .pdf
- download-files/UM_GECC_English_Final.pptx and .pdf

Actual verified user copies, with the simpler names UM_GECC_Korean / UM_GECC_English, were saved to C:/Users/golde/Downloads/UM_GECC_20261203. Existing FAQ and presenter-script Word files were copied there too. All six file sizes/hashes were compared; DOWNLOAD_RECOVERY.json retains the exact paths and SHA256 values. These are actual filesystem files, independent of native viewer links. Previous experimental *_Ready and font-only draft files are not delivery files and are excluded from the recovery preservation commit.

Git preservation uses the same dedicated codex/um-gecc-meeting-20261203 branch with an isolated index. Current checkout, normal index and unrelated dirty files are preserved. No product deployment, outgoing email, pricing change, or new paid generation.
