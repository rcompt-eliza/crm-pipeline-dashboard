# Product Requirements Document

## 1. Overview

### Feature Name

Browser-Style Dashboard Refresh

### Summary

Refresh Pipeline Pulse CRM so the dashboard feels like a polished modern web browser and web app while preserving the existing static client-side architecture and CRM business behavior. The refresh should improve scanability, navigation, control clarity, and responsive layout without changing how pipeline value, account health, opportunity risk, forecast categories, or owner filtering are calculated.

### Background

Pipeline Pulse CRM is a static dashboard for reviewing open pipeline, account health, and deal risk. The current product already includes the core sales-operations logic in `src/crm.js` and browser rendering in `src/main.js`, with fixture data in `data/crm.json`. This feature is a UX shell and visual hierarchy refresh, not a business logic rewrite.

The desired direction is closer to a mature browser-hosted operations tool: clear app chrome, a top bar, structured navigation affordances, refined controls, strong but restrained hierarchy, and responsive sections that remain easy to scan during pipeline review. This is not a marketing landing page.

## 2. Goals

### Business Goals

- Increase confidence and speed for sales managers reviewing pipeline risk and account health.
- Make the dashboard feel credible enough for recurring forecast and deal-review workflows.
- Preserve the explainability and determinism of all existing CRM calculations.

### User Goals

- Quickly orient to the active book, selected owner, pipeline state, and priority deal risks.
- Move through metrics, opportunities, accounts, and tasks with familiar app-like controls.
- Read the dashboard comfortably across desktop and narrower viewports without losing context.

### Non-Goals

- Do not change CRM data shape, risk scoring, forecast category rules, account health logic, or owner filter semantics.
- Do not add authentication, remote data loading, external services, trackers, or API keys.
- Do not introduce a build step, framework migration, or package dependency solely for styling.
- Do not create a marketing homepage, hero landing page, or decorative brand campaign.
- Do not implement app code in the documentation branch.

## 3. Users and Use Cases

### Primary Users

- Sales managers
- Account executives
- Revenue operations

### Key Use Cases

1. A sales manager needs to scan the whole pipeline quickly so they can identify which deals need attention before forecast review.
2. An account executive needs to filter to their own book so they can understand deal risk, account health, and tasks without unrelated noise.
3. Revenue operations needs a dashboard structure that makes metric definitions and owner-scoped behavior easy to verify.

## 4. Current Experience

Users land on a single static dashboard that renders summary metrics, opportunities, account snapshots, and tasks from local CRM fixture data. The dashboard is functional, but the visual structure can do more work: the application shell, navigation hierarchy, controls, and responsive composition should better signal that this is an operational web app built for repeated use.

### Pain Points

- The dashboard can feel more like a static report than an interactive application workspace.
- Global controls and view context are not visually distinguished enough from content sections.
- Dense sales data needs stronger grouping, spacing, and hierarchy to stay scannable.
- Responsive states should feel intentionally designed rather than simply stacked.

## 5. Proposed Experience

The refreshed dashboard opens inside a browser-like application shell. A top bar establishes product identity, active context, and primary controls. Dashboard sections sit in a clear workspace with restrained panels, predictable spacing, and status treatments that support quick comparison. Navigation and segmented controls are used only where they make the current workflow clearer.

### User Flow

1. User lands on the Pipeline Pulse CRM dashboard and immediately sees the app chrome, current dashboard context, and owner filter control.
2. User reviews high-level pipeline metrics and forecast/risk distribution in a scan-friendly workspace.
3. User moves through opportunities, accounts, and tasks using the refreshed section hierarchy and browser-like affordances.
4. User changes the owner filter and sees metrics, opportunities, accounts, and tasks update consistently with the existing filter semantics.

### UX Requirements

- The first viewport must present the actual dashboard experience, not a landing page or marketing hero.
- App chrome should include a modern top bar, clear product identity, and a logical place for global controls.
- Visual hierarchy should be strong but restrained, suitable for a sales operations dashboard.
- Controls should feel familiar: segmented controls, select menus, buttons, tabs, or panels only where they clarify real workflow.
- Cards and panels should support scanning, comparison, and repeated review rather than decorative presentation.
- Responsive layouts must keep key metrics and controls legible without overlapping or truncating important text.
- Risk labels, forecast categories, account health, and recommendations must keep their existing meaning and explainability.
- Owner filters must continue to apply consistently to pipeline metrics, opportunities, accounts, and tasks.

## 6. Functional Requirements

| ID | Requirement | Priority | Notes |
| --- | --- | --- | --- |
| FR-1 | Present the dashboard inside a browser-style app shell with top-level chrome and global controls. | Must | Product identity, active context, and owner filter should be easy to find. |
| FR-2 | Improve visual hierarchy for metrics, opportunities, accounts, and tasks. | Must | The same underlying data should be easier to scan and compare. |
| FR-3 | Preserve all existing CRM calculations and owner-scoped behavior. | Must | Business logic, CRM data shape, risk scoring, forecast categories, and owner filter semantics must not change. |
| FR-4 | Provide responsive layouts for desktop, tablet, and mobile-width screens. | Must | Controls and text must not overlap or become unusable. |
| FR-5 | Use browser-like affordances where useful, such as a top bar, panels, and lightweight navigation. | Should | Avoid tabs or segments that do not map to a real workflow. |
| FR-6 | Maintain explainable risk, health, and forecast presentation. | Should | Reasons and labels should remain visible or easily discoverable where currently available. |

## 7. Data Requirements

### Inputs

- Existing fields in `data/crm.json`
- Existing derived values from `src/crm.js`
- Existing owner filter state from the browser UI

### Outputs

- Refreshed visual presentation of existing pipeline summaries
- Refreshed visual presentation of existing opportunity, account, and task records
- Existing risk, health, forecast, and owner-filtered results with unchanged meanings

### Data Shape Changes

No data shape changes are expected. If a future implementation discovers that a visual state requires new fixture data, the change must be documented and tested before implementation. Prefer fixture data changes in `data/crm.json` over hardcoded UI special cases.

## 8. Business Logic

This feature should not change business logic. Existing deterministic rules in `src/crm.js` remain the source of truth for:

1. Opportunity risk scoring and labels
2. Forecast categories: `Commit`, `Best Case`, `Pipeline`, and `At Risk`
3. Account health snapshots
4. Pipeline summaries
5. Owner filtering across metrics, opportunities, accounts, and tasks

### Explainability

Any existing reason text, category label, risk indicator, or account-health explanation must remain available to users after the visual refresh. If the implementation changes where explanations appear, it must keep the explanation discoverable at the point where a sales manager would make a decision.

## 9. Edge Cases

- Empty owner book after filtering
- Long owner, account, or opportunity names in compact layouts
- Opportunities with stale activity but strong account health
- Healthy accounts with high-risk opportunities
- Multiple reasons contributing to one recommendation or risk label
- Narrow viewport where top-bar controls need to wrap or collapse

## 10. Success Metrics

### Product Metrics

- A sales manager can identify the selected owner scope and top pipeline risks within the first screen.
- Dashboard sections are scannable without relying on color alone.
- The refreshed UI preserves all existing content needed for forecast review.

### Quality Metrics

- Existing CRM business logic tests pass with `npm test`.
- Dashboard loads successfully through `npm run dev`.
- Manual viewport checks show no overlapping text, clipped controls, or inaccessible owner filtering.

## 11. Rollout Plan

### Release Scope

The first implementation should ship the browser-style shell, refined dashboard layout, updated controls, responsive styling, and visual hierarchy improvements. It should not change fixture schema or CRM calculations unless a tested bug fix is explicitly approved.

### Dependencies

- Existing static HTML, CSS, and JavaScript architecture
- Existing CRM fixture data and business logic tests
- Current browser rendering path in `src/main.js`

### Risks

- Visual refresh could accidentally change workflow semantics: mitigate by preserving labels, filter behavior, and content ordering unless intentionally documented.
- CSS changes could introduce responsive overlap: mitigate with viewport checks during `npm run dev`.
- App-like controls could imply unavailable navigation: mitigate by using controls only where they correspond to working dashboard views or filters.

## 12. Testing Plan

### Automated Tests

- Run `npm test` to confirm existing business logic remains unchanged.
- Add or update `test/crm.test.js` only if implementation changes risk scoring, forecast categories, owner filters, account snapshots, or pipeline summaries.

### Manual Verification

1. Run `npm test`.
2. Run `npm run dev`.
3. Verify the dashboard loads.
4. Verify owner filtering affects metrics, opportunities, accounts, and tasks consistently.
5. Verify risk, forecast, and account-health labels retain their current meanings.
6. Verify desktop and narrow viewport layouts do not overlap, truncate critical controls, or hide required explanations.

## 13. Open Questions

- Should the top bar include only global controls, or should it also include lightweight section navigation?
- Are there specific browser-inspired details the team wants to avoid because they imply functionality that will not ship?
- Should visual QA require a fixed set of viewport widths for future implementation sign-off?

## 14. Decision Log

| Date | Decision | Owner | Notes |
| --- | --- | --- | --- |
| 2026-06-18 | Document the browser-style dashboard refresh as a UX shell and visual hierarchy project. | Codex | Business logic, CRM data shape, risk scoring, forecast categories, and owner filter semantics are explicitly out of scope for change. |
