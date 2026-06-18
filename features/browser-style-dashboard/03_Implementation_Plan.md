# Implementation Plan

## 1. Overview

### Feature Name

Browser-Style Dashboard Refresh

### Related Documents

- PRD: `features/browser-style-dashboard/01_Product_Requirements.md`
- Technical Requirements: `features/browser-style-dashboard/02_Tech_Requirements.md`

### Implementation Summary

Future implementation should refresh the static dashboard into a modern browser-style web app experience by updating the application shell, visual hierarchy, controls, responsive layout, and rendering structure. The work should preserve all existing CRM calculations, data shape, risk scoring, forecast categories, account health behavior, and owner filter semantics.

This documentation branch does not implement app code.

## 2. Assumptions

- The dashboard remains a static no-build client-side app.
- Existing fixture data in `data/crm.json` is sufficient for the refresh.
- Existing business logic in `src/crm.js` is correct and should not change for this visual refresh.
- Sales managers are the primary audience for information hierarchy and scanability decisions.
- Browser-like affordances should clarify workflow without implying unsupported routing or persistence.

## 3. Work Breakdown

### Phase 1: Product and Technical Planning

| Task | Owner | Status | Notes |
| --- | --- | --- | --- |
| Create feature documentation folder from template | Codex | Complete | `features/browser-style-dashboard/` |
| Define PRD for browser-style dashboard refresh | Codex | Complete | Product goals, non-goals, acceptance criteria, and verification plan documented. |
| Define technical requirements and ownership boundaries | Codex | Complete | Implementation areas and protected business logic documented. |

### Phase 2: App Shell and Layout

| Task | Owner | Status | Notes |
| --- | --- | --- | --- |
| Review current `index.html`, `src/main.js`, and `src/styles.css` structure | Future implementer | Not Started | Identify the smallest shell and DOM changes needed. |
| Add or refine browser-style top bar and dashboard chrome | Future implementer | Not Started | Prefer `index.html` and `src/styles.css` for durable shell and visual styling. |
| Establish responsive dashboard layout primitives | Future implementer | Not Started | Stable grids, panels, controls, and content regions. |

### Phase 3: Rendering and Interactions

| Task | Owner | Status | Notes |
| --- | --- | --- | --- |
| Update dashboard rendering structure | Future implementer | Not Started | Keep rendering and event wiring in `src/main.js`. |
| Preserve owner filter re-render behavior | Future implementer | Not Started | Metrics, opportunities, accounts, and tasks must stay consistent. |
| Add section navigation or segmented controls only if useful | Future implementer | Not Started | Controls must map to real content or view states. |

### Phase 4: Styling and Responsive QA

| Task | Owner | Status | Notes |
| --- | --- | --- | --- |
| Apply restrained browser-style visual system | Future implementer | Not Started | Primary work expected in `src/styles.css`. |
| Verify desktop, tablet, and narrow viewport layouts | Future implementer | Not Started | No overlapping text, clipped controls, or hidden critical content. |
| Confirm status treatments remain explainable | Future implementer | Not Started | Labels should not rely on color alone. |

### Phase 5: Testing and Verification

| Task | Owner | Status | Notes |
| --- | --- | --- | --- |
| Run existing business logic tests | Future implementer | Not Started | `npm test` |
| Add tests only if CRM logic changes | Future implementer | Not Started | Required for risk, forecast, owner filters, account snapshots, or summaries. |
| Run local dashboard and verify load | Future implementer | Not Started | `npm run dev` |

## 4. Detailed Steps

1. Review this PRD and technical requirements for unresolved product or technical questions.
2. Inspect the current dashboard structure in `index.html`, `src/main.js`, and `src/styles.css`.
3. Sketch the target shell hierarchy: top bar, global controls, dashboard workspace, and major content sections.
4. Implement durable shell or landmark changes in `index.html` only where static markup is appropriate.
5. Update `src/main.js` for rendering structure, section controls, and browser interactions.
6. Update `src/styles.css` for the visual system, layout, responsive behavior, and states.
7. Avoid changes to `src/crm.js` unless a failing or newly required test justifies a business logic fix.
8. Avoid changes to `data/crm.json` unless a documented fixture need is approved.
9. Verify owner filtering across pipeline metrics, opportunities, accounts, and tasks.
10. Run automated and manual checks before handoff.

## 5. Test Plan

### Automated Checks

```bash
npm test
```

Expected result:

- Existing CRM business logic tests pass.
- Any new tests cover changed calculations, filters, summaries, or snapshots if business logic changed.

### Local App Verification

```bash
npm run dev
```

Expected result:

- Dashboard loads without console-breaking errors.
- Browser-style top bar and workspace shell appear on initial load.
- Owner filters update all affected views consistently.
- Forecast, risk, and account-health labels retain their current meanings.
- Responsive layouts remain usable at desktop and narrow viewport widths.

### Documentation Branch Validation

```bash
git diff --check
```

Expected result:

- No whitespace errors in the documentation changes.

## 6. Acceptance Criteria

- The implemented dashboard presents Pipeline Pulse CRM as a polished browser-style web app rather than a static report.
- The first screen remains the usable dashboard experience, not a marketing landing page.
- App chrome, global controls, and content sections are visually distinct and easy to scan.
- Owner filters continue to affect pipeline metrics, opportunities, accounts, and tasks consistently.
- Business logic, CRM data shape, risk scoring, forecast categories, account health logic, and owner filter semantics are preserved.
- Rendering and interactions are owned mainly in `src/main.js`.
- Shell and visual styling are owned mainly in `index.html` and `src/styles.css`.
- Business logic changes are avoided unless tests justify them.
- `npm test` passes.
- `npm run dev` confirms the dashboard still loads.

## 7. Rollback Plan

- Revert shell changes in `index.html`.
- Revert rendering and interaction changes in `src/main.js`.
- Revert visual styling changes in `src/styles.css`.
- Revert any business logic or fixture changes only if they were introduced and are not independently needed.
- Keep documentation if it remains accurate for a later implementation attempt.

## 8. Risks and Mitigations

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Visual changes accidentally alter CRM meaning | Sales managers may misread forecast or risk state | Preserve labels and run `npm test`; add tests before changing logic. |
| Browser-like controls imply unsupported routes | Users may expect navigation or persistence that does not exist | Use controls only for real content sections or filter states. |
| Dense dashboard becomes decorative instead of scannable | Pipeline review slows down | Favor compact panels, clear headings, and restrained status treatments. |
| Responsive layout breaks long sales data | Controls or account names may overlap | Verify multiple viewport widths during `npm run dev`. |

## 9. Dependencies

- Existing `index.html`, `src/main.js`, and `src/styles.css`
- Existing CRM fixture data in `data/crm.json`
- Existing business logic tests in `test/crm.test.js`
- No external runtime services or build tooling

## 10. Open Questions

- Should the top bar include persistent section navigation, or should sections remain scroll-first?
- Which viewport widths should be required for manual visual QA?
- Are there any brand constraints beyond a polished browser-style app feel?

## 11. Progress Log

| Date | Update | Owner | Notes |
| --- | --- | --- | --- |
| 2026-06-18 | Created feature documentation package for browser-style dashboard refresh. | Codex | No app code implemented in this branch. |
