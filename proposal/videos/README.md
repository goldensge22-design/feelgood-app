# FeelGood proposal promotion videos

The proposal cover selects a video from `proposal-v2/i18n/manifest.js`.

- General cover: the `ko` / `en` entries in `promoVideos` (currently `feelgood-promo-ko-v27.mp4` / `feelgood-promo-en-v34.mp4`).
- University cover: `dcas-result-guide-adult-ko.mp4` for Korean; `dcas-result-guide-adult-en.mp4` for the other 14 languages.

Use H.264 MP4 with a 16:9 frame. After final playback and approval, update the manifest/template reference or its version query, and bump both the manifest `assetVersion` and the HTML manifest URL query. Keeping a filename alone does not invalidate browser caches.

## Ongoing updates (2026-12-07)

Korean selection uses Korean media; all other 14 proposal languages use English media. Keep the selected audience, section hash and other query parameters when changing language, opening a direct link or refreshing. Hidden cover video must not autoplay when a different section opens.

Keep the Korean education-manager guide unpublished until its Korean final is complete and approved. The English manager/user guides remain available in non-Korean mode; do not restore the older bilingual Korean guide links from an earlier patch.

Update program descriptions, screenshots, videos and direct links together only after the matching upgrade passes independent Claude QA and its production deployment/core workflows are verified. A partial Studio edit or a development build is not a released program. Preserve existing proposal URLs, locale aliases, translations and upstream changes. Record candidate hashes, QA scope and deployed version separately.
