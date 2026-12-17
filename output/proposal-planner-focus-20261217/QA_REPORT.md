# Proposal NUVIA / PLANNER focus — 2026-12-17

User scope: remove proposal-visible KIDS and HISTORY references and the growth/career umbrella; retain independent career LAB and AI personal statement. Emphasize NUVIA / PLANNER and enable the user-designated sample experience.

Operating baseline: a6becaba7120758651990aebd473aabb272cdfad. Claude candidate: 3b553032a0a83bc8f2334af52d8a4a970599f2b7. Released runtime: 31ecad5da78b689c27fe6d3f8490ee1721f5f6ed. Entire source tree is identical: 522599b90d94cb6bb603985fa44c58b34410f333. Only17 runtime files changed. No program, authentication, API or DB code changed.

Workflow1.4: actual Gemini acceptance conversation 2c0d9d5a45b4ca40 → Codex contract investigation → actual Claude implementation session0470a41c-de63-4570-b131-8a3a2a7ba1e2 → Codex independent QA. Codex did not edit runtime product code. Claude's implementation self-check is separate from Codex QA.

Codex local QA:45 cases (15 locales ×1440/768/360), four tabs per case, zero page errors or failures. Existing four-step overview, eight-page guide, career LAB, AI statement and465 previous overview/guide locale values preserved. Old #training and query/hash/language refresh retained. Static15-locale validation and explicit baseline-to-candidate hardcoded scan PASS. Inline scripts and media mappings unchanged. KO desktop/mobile section images inspected; Arabic sample instructions and CTA additionally inspected at360px. Promotional imagery was reused; no image generation.

Sample: manually verified original organization login → report → original planner button → current2.5D daily map → refresh. No schedule or user-record edits. Public CTA goes only to https://group-member.feel-good.io/login with manual sample instructions; no automatic login, private result URL or authentication token. The secondary NUVIA destination reached a separate login; parent profile/growth access was not verified. This is a sample experience, not a declaration of complete product/guardian-push release.

Removed user-facing cards, diagrams, screenshots, demo/QR references and labels across15 locales. Historical assets and orphan locale keys remain preserved. Main, school and university trial blocks are localized;14 non-KO locales intentionally quote actual Korean login button names with translated guidance. Corporate use can enter via the main block.

Claude's earlier generated tracked QA files were copied with SHA256 verification and restored to their prior baseline; six untracked generated QA images were moved into first-stage-regression. PRESERVATION.json records this. No other worker's source was discarded.

Public verification and Pages outcome are recorded separately in PUBLIC_VERIFIED.json and CHECK.json. Static root rule regression was executed: checker unit tests26 PASS,0 FAIL,1 SKIP; unrelated existing registry/historical ledger stale-source failures remain and are not silently repaired. The scoped task completion checker is recorded separately.

Rollback: revert only this17-file patch against the then-current main after inspecting concurrent work; preserve subsequent commits. Previous main baseline is available. No DB migration or DB restore.
