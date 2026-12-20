# Moe Wai Kyaw Café & Restaurant — Customer app v1.6
Part 03 refinement of the approved Part 02 v1.3 app, not a different application.

## Run
Extract all files into one folder and open **index.html** in a modern browser.
The target desktop preview frame remains 390 × 844 px, with responsive mobile presentation.
All images and fonts are local. No build tools or web server are required.
The standalone HTML preview is generated from this same source with `python build_preview.py`.

## Changes (v1.6 — Dark Luxury color theme only)
- Exact supplied palette: Deep Espresso #211816, Vintage Burgundy #913B3D, Champagne Gold #D6B477, Warm Ivory #F3E9D9, Mocha Brown #302522, Secondary Text #B9AAA0, Border #5A4034, Divider #49382F, Success #6F9975, Error #C65B55.
- Applied to every main screen, authentication, detail view, modal, settings, desktop review rail and native browser theme color. Body/background dark espresso; cards mocha; buttons burgundy with ivory, secondary buttons gold outlines, reward figures and active icons champagne gold; neutral text and dividers updated for dark surfaces.
- Kept the original logo and all photographs/fonts exactly as supplied, every page's markup and interaction logic unchanged. The physical-card-inspired membership card's geometry, serial, benefit and disclaimer are unchanged; only surface and label colors adapted. QR retains its exact matrix and encoded demo token, with Warm Ivory quiet zone / Deep Espresso modules for contrast.
- Only color styling and version metadata changed. Existing carousel and membership tests are retained; additional theme test verifies non-color declarations and non-color JS are unchanged. No admin dashboard changes.
- Visual browser review pending (local Chromium binary is unavailable). The design is a local working prototype; not a live service.

## Historical changes (v1.5 — restore approved profile layout)
- Reused the original v1.3 member identity / Card QR panel including the photo, name, VIP status, email, phone, member ID, and QR tile on the right. The QR tile still opens the secure demo QR detail screen from Part 03.
- Removed the Personal Information and Card QR side-by-side feature cards beneath the digital card.
- Restored exactly the previous Membership and Settings groups. Personal Information and Rules & Policy are in Membership; Notification Settings, Account Settings, Change Password, Help & Support and Logout are in Settings.
- Preserved the physical-card-inspired single-sided VIP digital card, its serial and validity disclaimer, Personal Information detail, demo QR detail, Rules & Policy content, and every other app screen.
- No backend changes. Run both tests below for regression checks.

## Historical changes (v1.4 — Part 03 membership and profile; profile layout superseded by v1.5)
- Profile order: header, single-sided VIP membership card, Personal Information and Card QR side by side, then Rules & Policy, Notification Settings, Account Settings, Help & Support, Logout.
- The front of the supplied physical card inspires the warm-white/red/copper-gold card with unchanged official app logo, VIP Member Card label, large 10% OFF and sample serial 0125 (derived from the existing sample ID MWK-000125). No reverse side, flip interaction or rules inside the card. The sample card is not proof of current membership eligibility.
- Dedicated Personal Information and Card QR screens share the same serial. Birthday was not supplied, so it reads Not provided. New demo registrations have no serial or VIP discount assigned.
- QR is a real static demo QR matrix with a quiet zone, encoding only `MWK-DEMO-TOKEN-01`; it is not a member-specific or verifiable credential and contains no personal information. Production needs a backend-issued unique opaque member identifier and staff verification, with live validity checks. The original physical QR is not reused.
- Rules & Policy faithfully paraphrases the four membership conditions visible on the supplied back image in English. The printed 31.12.2024 expiry is retained as historical reference, with current validity and expiry requiring café confirmation. No new terms are assumed.
- Change Password remains inside Account Settings. The approved Home carousel, other Phase 1 pages, assets, fonts, palette, navigation and demo interactions are retained.
- Run `node tests/membership.test.js` and `node tests/carousel.test.js`. Both use simulated DOM/logic; browser-rendered layout and physical QR camera scanning are not verified here.

## Changes (v1.3 — Home banner carousel only)
- Starting from the approved v1.2 source; every original photo, font, logo, page, and existing banner content is retained.
- The carousel advances every 5 seconds (5000 ms), using a 320 ms sliding transition.
- Pagination buttons and touch/mouse pointer swipes support manual switching in either direction. Looping uses edge clones and an unanimated snap to the matching slide, so the last-to-first transition does not jump across the track.
- Playback pauses during pointer gestures, mouse hover, keyboard focus, and hidden browser tabs; it resumes with a full interval after interaction ends.
- The original 184 px banner height, width, image crop, typography, overlay, border radius and pagination placement remain consistent.
- Leaving Home clears the timer and event listeners; returning reinitializes exactly one carousel controller.
- To change autoplay from 5 to 3 seconds, edit only `const BANNER_AUTOPLAY_MS = 5000;` to `3000` in script.js.
- Reduced-motion users get immediate changes rather than sliding animation.
- Automated fake-time / simulated DOM test: `node tests/carousel.test.js`. Browser/actual touch visual testing remains pending (local Chromium executable unavailable).

## Historical changes (v1.2 — Profile-only; superseded by v1.4)
- Kept the existing identity panel and Card QR tile in their original positions.
- Removed the redundant “Show membership QR” action strip.
- Restored the original single-sided espresso/gold Digital Membership Card directly below the identity panel; removed its secondary QR link on Profile only.
- Membership now contains exactly Personal Information and Rules & Policy.
- Preserved Settings in the original order, and all other app pages and actions.

## Historical changes (v1.1)
- Home: fixed 184 px promotional image banner; text and CTA over the image; existing slide buttons and swipe interaction retained.
- My Point: condensed two-column available/earned balance summary; filters and transaction history unchanged.
- Branches: compact horizontal photo, branch name, opening/closing times, full address, phone, map preview and directions; existing Directions interaction retained.
- Profile: one cream/soft-white membership identity and Card QR panel with copper-gold border, avatar, name, VIP status, email, phone, member ID and QR actions. Existing digital membership card detail and all profile settings are unchanged.

## Source structure
- index.html — document shell and app frame
- style.css — styles using the existing Part 01 palette and typefaces
- script.js — original app views, state, interactions and the targeted refinements
- assets/logo.webp — original supplied logo, unchanged
- assets/fonts/ — original embedded typefaces extracted from the prior app
- assets/photos/ — original illustrative photographs extracted from the prior app
- build_preview.py — optional standalone preview generator

## Prototype boundaries
The original sample data, photo credits and simulation behavior are retained. No live customer authentication, branch routing, points synchronization, shopping/cart/checkout or Phase 2 features. The QR code is an existing demonstration credential, not a valid live account QR.
