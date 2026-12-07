# FeelGood proposal promotion videos

The proposal cover selects a video from `proposal-v2/i18n/manifest.js`.

- `feelgood-promo-ko.mp4`: shown when `lang=ko`
- `feelgood-promo-en.mp4`: shown for the other 14 supported languages
- University cover: `dcas-result-guide-adult-ko.mp4` for Korean and `dcas-result-guide-adult-en.mp4` for every other proposal language.

Replace either file with the final export while keeping the filename. The cover will load the new video without an HTML change. Use an H.264 MP4 with a 16:9 frame for the broadest browser support.

## Video language and release updates (2026-12-07)

Korean selection must expose Korean videos and video links only. All other proposal languages use English videos. The Korean education-manager section therefore retains its Korean guide link and no longer offers the English guide. Hero, assessment, walkthrough, report guides and enterprise guides must follow the same selection, including after playback, refresh and rapid language changes. Preserve the current audience, section and other URL parameters.

When a revised video is complete, verify its final playback, language, approved source and public availability before changing the manifest/template reference. When a program upgrade has passed independent QA and is deployed, update the proposal's corresponding explanation, screenshot, demo and video together using that deployed version. Keep incomplete candidates out of public feature claims. Bump the manifest asset version and its HTML query together; validate all proposal languages and desktop/tablet/mobile. Record the candidate hash, Claude QA and deployed commit separately. This rule does not install background monitoring or authorize unrelated deployments.
