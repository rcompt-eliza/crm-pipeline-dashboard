# Technical Requirements

## 1. Overview

### Feature Name

Browser-Style Dashboard Refresh

### Related PRD

`features/browser-style-dashboard/01_Product_Requirements.md`

### Summary

Implement a browser-style visual and interaction refresh for the existing static Pipeline Pulse CRM dashboard. The implementation should focus on app shell structure, CSS layout, responsive scanability, and browser-like controls while preserving all CRM calculations and fixture semantics.

## 2. Architecture Fit

### Affected Areas

- `index.html`: Expected home for document-level shell adjustments, static landmarks, metadata, and any durable app chrome structure that should exist before JavaScript renders dynamic content.
- `src/styles.css`: Primary owner for visual styling, layout, responsive behavior, app chrome, panels, controls, and state presentation.
- `src/main.js`: Primary owner for rendering changes and browser interactions, including any section navigation, control wiring, or DOM structure needed for the refreshed UI.
- `src/crm.js`: Should remain unchanged unless a tested business-logic issue is discovered and implementation requirements justify the change.
- `data/crm.json`: No expected changes. Fixture shape must remain stable unless a future implementation documents and tests a necessary fixture addition.
- `test/crm.test.js`: Update only if business logic, owner filtering, summaries, risk scoring, forecast categories, or account snapshots change.

### Constraints

- Preserve the static, client-side dashboard architecture.
- Preserve the no-build setup.
- Do not introduce external services, API keys, trackers, or network-dependent runtime behavior.
- Do not add a framework or styling dependency unless separately approved.
- Keep reusable sales-operations logic in `src/crm.js`.
- Keep rendering and browser event behavior in `src/main.js`.
- Keep visual styling and responsive behavior in `src/styles.css`.

## 3. Data Model

### Existing Inputs

- Opportunities, accounts, owners, and tasks from `data/crm.json`
- Existing derived summaries, risk labels, forecast categories, account snapshots, and owner-filtered books from `src/crm.js`
- Existing owner filter UI state from `src/main.js`

### New or Changed Inputs

| Field | Type | Required | Source | Notes |
| --- | --- | --- | --- | --- |
| None expected | N/A | No | N/A | The refresh should use existing fixture data and derived values. |

### Derived Values

| Value | Calculation | Owner Filter Aware | Explainability Required |
| --- | --- | --- | --- |
| Pipeline summary | Existing `src/crm.js` behavior | Yes | Existing behavior preserved |
| Opportunity risk | Existing `src/crm.js` behavior | Yes | Existing behavior preserved |
| Forecast category | Existing `src/crm.js` behavior | Yes | Existing behavior preserved |
| Account snapshot | Existing `src/crm.js` behavior | Yes | Existing behavior preserved |
| Task list | Existing owner-filtered rendering behavior | Yes | Existing behavior preserved |

## 4. Business Logic Requirements

### Deterministic Rules

1. Preserve existing risk scoring thresholds and output labels.
2. Preserve existing forecast category assignment for `Commit`, `Best Case`, `Pipeline`, and `At Risk`.
3. Preserve existing account health calculations separately from opportunity risk.
4. Preserve existing owner filter semantics across pipeline metrics, opportunities, accounts, and tasks.

### Forecast and Risk Behavior

- Forecast categories must remain exactly one of `Commit`, `Best Case`, `Pipeline`, or `At Risk`.
- Risk labels should continue to help sales managers identify deals needing attention without flagging every imperfect deal.
- Account health and opportunity risk must remain separate concepts in both logic and visual presentation.
- UI styling may change the appearance of labels, but not their meaning or triggering conditions.

### Explainability

Each existing recommendation, score, label, or category must retain:

- The triggering condition or derived reason currently exposed by the app
- User-facing reason text where currently present
- Source data context needed to understand the label

## 5. UI Requirements

### Rendering Changes

- Add or refine a browser-style top bar that contains product identity, dashboard context, and global controls.
- Organize the dashboard workspace into clear sections for pipeline metrics, opportunities, accounts, and tasks.
- Use panels, grouped controls, and browser-like affordances to improve orientation without implying unavailable routes.
- Preserve all existing CRM content required for pipeline review.
- Ensure owner filter updates continue to re-render all affected sections.

### Interaction Rules

- Owner filters must affect pipeline metrics, opportunities, accounts, and tasks consistently.
- Any tabs, segments, or navigation controls must map to real rendered content or views.
- Empty states must remain useful and specific.
- Calculated outputs must show enough context for a sales manager to act.
- Controls must remain usable by keyboard and pointer.

### Styling Rules

- Favor restrained, modern app styling over decorative marketing presentation.
- Keep cards and panels compact enough for repeated scanning.
- Avoid one-note color palettes and status treatments that rely on color alone.
- Do not use hero-page composition, oversized marketing sections, or purely decorative backgrounds.
- Define stable dimensions and responsive constraints for top-bar controls, metric cards, grids, and repeated records.

## 6. Error and Edge Case Handling

- Missing optional CRM fields should not break dashboard rendering.
- Existing fallbacks for missing required CRM fields should be preserved.
- Empty filtered books should show zeroed metrics and empty lists consistently.
- Long customer, owner, or opportunity names should wrap or truncate intentionally without overlapping controls.
- Narrow viewport layouts should keep the top bar, owner filter, section controls, and content readable.

## 7. Performance Requirements

- Calculations should continue to run in memory against local fixture data.
- Rendering should remain responsive for the expected fixture size.
- Avoid repeated expensive calculations inside per-record render loops when an existing summary can be calculated once.
- CSS should avoid layout patterns likely to cause excessive reflow during filter changes.

## 8. Accessibility Requirements

- Interactive controls must be keyboard accessible.
- Focus states must be visible against the refreshed visual system.
- New status, risk, or category treatments must not rely on color alone.
- Text content must remain readable at supported viewport sizes.
- Semantic landmarks and headings should help users orient within the dashboard.

## 9. Testing Requirements

### Unit Tests

No new unit tests are required for a pure visual refresh. Add or update tests in `test/crm.test.js` if implementation changes any of the following:

- Risk scoring
- Forecast categories
- Owner filter behavior
- Account snapshot behavior
- Pipeline summary behavior

### Manual Tests

1. Run `npm test`.
2. Run `npm run dev`.
3. Verify the dashboard loads.
4. Verify the refreshed app shell appears on initial load.
5. Verify the dashboard works with all owners selected.
6. Verify the dashboard works with each individual owner selected.
7. Verify desktop and narrow viewport layouts do not overlap or hide critical content.

## 10. Migration and Compatibility

### Fixture Migration

No fixture migration is expected. If fixture fields are later added, the implementation must document why they are needed and preserve compatibility with the existing fixture shape wherever practical.

### Backward Compatibility

- Existing local dashboard loading behavior must continue to work.
- Existing CRM calculations and labels must remain compatible with current tests.
- Existing owner filter semantics must remain compatible with current dashboard workflows.

## 11. Security and Privacy

- Do not add external services, API keys, trackers, analytics, fonts loaded from remote hosts, or remote data loading.
- Do not expose sensitive customer data beyond the local fixture context.
- Keep sample data synthetic unless explicitly approved.

## 12. Open Technical Questions

- Should the implementation use static top-bar markup in `index.html`, JavaScript-rendered shell structure in `src/main.js`, or a small combination of both?
- Are browser-style section controls expected to change scroll position only, or should they alter visible dashboard sections?
- Should the implementation include a documented visual QA viewport list?

## 13. Technical Decision Log

| Date | Decision | Owner | Notes |
| --- | --- | --- | --- |
| 2026-06-18 | Treat implementation ownership as shell and visual styling in `index.html` and `src/styles.css`, rendering and interactions in `src/main.js`, and business logic only if tests justify it. | Codex | This preserves the no-build architecture and protects CRM calculation semantics. |
