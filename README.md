# KI-Kompass · Community Edition

**A browser-based AI readiness and pilot planning toolkit for tax advisory practices.**

KI-Kompass helps tax advisory teams assess AI readiness, prioritize a manageable use case, plan a supervised pilot, and measure results before making adoption decisions. It is an independently developed MVP, not a commissioned client product or a validated certification.

![KI-Kompass demonstration](media/demo-overview.jpg)

## Try the live demo

[Open KI-Kompass / AI Compass (DE / EN)](https://krisi26.github.io/ki-kompass/) · [Executive One-Pager (English PDF)](media/AI-Compass-Executive-Onepager_EN.pdf)

## Try it locally

1. Download `index.html`.
2. Open it in a current desktop browser. No installation, account, API key, or backend is required.
3. Choose **Beispiel ansehen** to explore one of three fictional example practices, or **Schnellcheck starten** to begin an assessment.
4. Save an optional project JSON file or export a PDF report for internal review.

The user interface is bilingual: German and English. Choose DE or EN in the header to change languages. The HTML contains its CSS, JavaScript, fonts and PDF library. It is a standalone, editable source file.

## What it does

- A 10-question quick check and a deeper, adaptive assessment across up to seven dimensions.
- Rules-based readiness scoring, explicit uncertainty and prioritized next steps.
- Workflow exploration, time and cost assumptions, and scenario-based ROI estimates.
- Role-based learning paths and a 30-day pilot plan.
- Paired fictional cases to measure elapsed time and errors, including review effort.
- Local project management, optional browser storage, JSON import/export and PDF reports.
- Example profiles and local, rule-based conversation drafts.

[Watch the 90-second reference film](media/KI-Kompass-Demo.mp4) (compressed preview). The film is in German and demonstrates an earlier pilot iteration of the same workflow. Any firm names, example values or results shown there are illustrative, not evidence of adoption. The community version uses generic sample labels and disables external AI calls.

## Privacy and limitations

This edition has no live AI integration. Its application logic does not make API requests. Optional browser localStorage and downloaded JSON/PDF files are not encrypted by the app. Do not enter identifiable client or employee information, financial records, credentials, or confidential firm data. GitHub hosting, if enabled, has its own access logs and policies.

Scores, thresholds, ROI and suggested actions are transparent model assumptions, not validated benchmarks, professional tax/legal advice, a compliance certification or a prediction of actual savings. Always verify results with qualified staff. A pilot is not authorization for production use.

## Source and development

Edit `index.html` in a text editor. It contains the bundled vendor dependencies and readable application logic toward the end. Run the lightweight checks with Node.js:

```sh
node tests/smoke.cjs
```

See [validation notes](docs/VALIDATION.md) for what has and has not been tested, [contributing](CONTRIBUTING.md) for maintenance guidance and [third-party notices](THIRD_PARTY_NOTICES.md) for bundled components.

## Project status

Community Edition, initial open-source release. No external users, customer contracts, or measured adoption are claimed. See the validation notes for tested and untested behavior.

## License

The original application code and automated test code are licensed under [GNU GPL-3.0-only](LICENSE). Embedded third-party components retain their own licenses. The original logo, branding, illustrations, screenshot and demo film are excluded from the software license; see [asset rights](ASSET-RIGHTS.md).

Maintainer: Kerstin Schrapf.
