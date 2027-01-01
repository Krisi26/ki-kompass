# Release candidate validation — 2027-01-01

## Automated checks

`node tests/smoke.cjs` previously passed 11 checks: syntax of both inline scripts, no active network API in the application logic, separate storage key, unanswered and maximum assessment scores, example scoring, scenario and ROI arithmetic, worse-quality pilot result, paired totals, valid JSON import and invalid JSON rejection.

The author reports that browser functionality and PDF export worked in a previous manual test of the original application. The sanitized Community Edition has not yet been independently tested in a live browser.

This is a non-browser Node test using a small DOM stub. It does not prove a fully functioning browser interface, full security, accessibility, correctness of every input, or accurate PDF rendering.

## Privacy review

The Community Edition is a separate copy of the supplied HTML. The optional localhost /summary connection and request handler were removed. The local rule-based draft and prewritten example remain. The localStorage key is distinct to prevent importing an existing private browser state automatically. Sample firm B was renamed to a generic label. No conventional API-key pattern was detected in the reviewed application script. The original source and video were left untouched.

Browser storage and exports remain unencrypted; use fictional examples only. This is a static review, not a penetration test or a complete dependency/license audit.

## Required manual checks before public release

- Open index.html in Chrome, Firefox and Safari; confirm the home screen and no console errors.
- Complete quick and detailed checks, all three sample profiles, a pilot plan and paired-case evaluation.
- Verify input validation, clear/reset, optional local saving and JSON import/export.
- Export both PDFs and inspect all pages (including non-ASCII text).
- Check keyboard navigation, mobile layout and offline network behavior.
- Confirm rights and notices for all code, bundled assets, logo, screenshots and film; approve the license scope.
- Verify any published demo uses only this sanitized, offline edition and fictional data.

## Bilingual update — 2027-01-01

The supplied German/English version replaces the earlier application. Both language engines retain the Community Edition storage key; the language preference is separate from the private original. The optional live AI request and its controls were removed in both engines. Fictional practice labels are generic. The English executive PDF is included unchanged; the German reference film is unchanged.

The updated Node smoke test passed **22 checks**: syntax, no live request path, separate storage key, assessment scoring, ROI arithmetic, error-sensitive pilot decision, paired measurement totals, import validation in both languages, consistent sample scores and preservation of project data across the language engines. This is not a full browser or PDF export test.
