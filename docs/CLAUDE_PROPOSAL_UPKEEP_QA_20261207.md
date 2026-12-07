# Claude independent QA

Session: d1aaf644-f595-4718-82e8-991aef3dd8c0

## Status: PASS

I found no P0, P1 or P2 issues in the candidate, and two P3 notes.

### Exact candidate
| File | SHA256 as tested (CRLF, working tree) | SHA256 of committed blob (LF) |
|---|---|---|
| `proposal-v2 (1).html` | `31fb4de4839dfd98d4f095b40119e0bef337832505960231b55eaf61bcd092a6` | `11a46fbb95d87d8f531f03cbb1982b9cb85913001844bb07f2073c312a56c2a1` |
| `proposal-v2/i18n/manifest.js` | `4d224a6e362ec3e427418b3e9d339b461b5e3364ab9eb2a1f038308d55792ba9` | `91d764b0f3d137093d38d6b070d708300dc67e8777e43660236cce6a4c4fe854` |

**HEAD moved during QA:** another process committed `8a2c22d8` on top of `ac712dab`. Both tested files kept the same hashes and have no uncommitted changes, so the result applies to that commit. It also changes `proposal/videos/README.md`. I made no commits.

**Diff:** the HTML and manifest changes match your description, and locale data files are untouched.

### Tests run
**1. Supplied script, media network blocked:** PASS, 90 combinations and 360 section checks. This proves DOM state and video selection only, not playback.

**2. My own tests:** Chrome 158 headless over local HTTP, **2,139 assertions, 0 failures**. They covered 360/768/1440 × Korean/English/Arabic × general/university.

| Area | Result |
|---|---|
| Direct entry to `#school`, `#biz`, `#assessment`, `#company` | PASS: section, tab, hash, language and text direction |
| Query and audience kept, including an encoded parameter | PASS |
| Refresh, rapid en→ko switching, then refresh again | PASS |
| Home video on direct section entry | PASS: `play()` never called, time stays at 0 |
| Home entry (`#home`, no hash, unknown hash) | PASS: video really plays |
| Back, forward and hash changes | PASS |
| Korean admin guide hidden; English guides kept for English/Arabic | PASS |
| Horizontal overflow, scroll position, page errors | PASS |
| Saved language; one `file://` entry | PASS |

**Control:** the old `ac712dab` HTML opened with `#school` jumped to `#home` and played the home video, so the test does detect the original bug.

**3. Actual playback:** PASS, using the real MP4s from git. There were 54 home starts, plus 34 school video plays at 360 and 1440. Each played about 0.4 seconds.

### Findings
- **P3, pre-existing:** `dcas-result-guide-youth-en.mp4` is referenced but not in git, so it returns a 404. Its card stays hidden, so visitors see nothing broken.
- **P3, style only:** the body of the new `if` block around home autoplay is not indented.

### Remaining limits
- **Playback:** I did not check full-length video, audio or lip-sync. Home autoplay was muted where I logged it (1440), through the existing browser-policy fallback.
- **Browsers:** Safari, Firefox and physical phones were not tested.
- **Live site:** the deployed site, CDN caching, YouTube and other external links were not tested.
- **Languages:** the other 12 were covered only by the supplied script.
- **Accounts and saving:** N/A for a static proposal.
