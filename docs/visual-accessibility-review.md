# Visual and accessibility review

Reviewed November 30, 2026 against the local production build. Content accuracy and public disclosure remain for Paul's review. The site has not been deployed.

## Changes from the review

- Preserve normal initial keyboard order so the first Tab reaches the visible-on-focus skip link. Move focus to main content on client-side page changes.
- Restore direct section links after React renders, move focus to the destination and remove temporary focus attributes when leaving it. Verify fragment Back navigation.
- Keep the truth-table buttons' accessible names aligned with their visible Inspect/Selected labels; give the formula an appropriate math role.
- Give repeated disclosure controls application/project context in their accessible names.
- Let navigation, footer links, editorial grids and the sample table wrap with enlarged text. Improve footer layout and link targets on narrow screens.
- Increase small instructional/feedback text and preserve a visible gallery selection in forced-colors mode.

## Verification

- `npm run build`: TypeScript and production build passed.
- `npm run format:check` and `git diff --check` passed.
- Headless Chrome 158.0.8127.37 with axe-core 4.14.1: 15 scans across home, LogicLab, Remynt, About and not-found, including mobile and selected/expanded states, returned no detected violations. Scans used WCAG 2 A/AA, 2.1 A/AA, 2.2 AA and best-practice tags.
- Axe left the formula's arrow glyph for manual contrast review because it could not assess the character. Its computed foreground/background colors yield 7.68:1. The check was recorded rather than suppressing the result.
- Reflow checked at 1440, 1024, 768, 390 and 320 CSS pixels, plus 200% root text at 320px. No page-level horizontal overflow in the checked states.
- Increased line, letter, word and paragraph spacing checked at 320px. Text resizing/reflow checks are distinct from a physical browser zoom walkthrough.
- Keyboard checks cover initial skip navigation, section links, client-side page focus, all truth-table rows, gallery controls, native disclosures and the résumé download. Direct fragment URLs and fragment history passed.
- Reduced-motion scrolling and forced-colors selected-state styling checked. Representative desktop/mobile screenshots reviewed. No uncaught page errors in the browser run.
- No application dependencies were added for this review. Axe and the browser script ran from local tooling; report/screenshots and a copy of the script are ignored under `.codex-local/verification/visual-accessibility/`. The script currently references local tool paths and is not a CI suite.

## Remaining review

Paul's content/disclosure review, hosting configuration and hosted validation remain. Live screen-reader use, Safari/Firefox, real touch devices and PDF tagging/reading-order accessibility were not assessed. Automated scans and focused browser checks do not establish complete accessibility conformance.

Reference guidance: [reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html), [contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html), [target size and spacing](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html).
