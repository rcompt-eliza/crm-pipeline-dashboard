# Browser-Style Dashboard QA Checklist

Use this checklist when reviewing the browser-style frontend refresh. The goal is a more polished app shell without changing deterministic CRM calculations, owner filtering semantics, risk labels, forecast categories, or the separation between account health and opportunity risk.

## Automated Checks

- [ ] Run `npm test` and confirm all CRM business-logic tests pass.
- [ ] Run `git diff --check` before handoff to catch whitespace and conflict-marker issues.
- [ ] Confirm no new build step, package dependency, API key, or network-dependent runtime behavior was introduced.
- [ ] Review any changes to `src/crm.js`, `data/crm.json`, or `test/crm.test.js` for explainable and deterministic pipeline behavior.

## Browser Load

- [ ] Run `npm run dev` and open `http://localhost:5173`.
- [ ] Confirm the dashboard loads from the local CRM data with no console errors.
- [ ] Refresh the page and confirm the same metrics, opportunity ordering, owner options, account cards, and task data render deterministically.
- [ ] Confirm the app still works as a static browser experience and does not require authentication or external services.

## Responsive Layout

- [ ] Verify desktop layout around 1440px width: app chrome, summary metrics, filters, opportunity list, account health, and tasks are visible and aligned.
- [ ] Verify tablet layout around 768px width: columns collapse or resize without clipped controls, overlapping panels, or hidden primary content.
- [ ] Verify mobile layout around 390px width: owner filter, metrics, opportunity cards, account snapshots, and tasks remain usable without horizontal scrolling.
- [ ] Confirm fixed-format UI elements such as filters, buttons, metrics, and cards keep stable dimensions during hover, focus, and data changes.

## Owner Filter Consistency

- [ ] Select `All Owners` and confirm pipeline metrics, opportunities, accounts, and tasks represent the full dataset.
- [ ] Select each individual owner and confirm open pipeline, weighted pipeline, critical deals, overdue tasks, opportunities, accounts, and tasks all reduce to that owner's book.
- [ ] Switch owners repeatedly and confirm stale state does not remain in any section.
- [ ] Confirm empty owner-specific sections render clear empty states rather than blank space, broken layout, or misleading totals.

## Empty And Edge States

- [ ] Check empty opportunity, account, task, and activity sections if fixture data or filters produce no rows.
- [ ] Confirm missing optional fields such as `nextStep` render safely and do not create broken text, undefined labels, or layout gaps.
- [ ] Confirm long account names, opportunity names, owner names, next steps, task labels, and activity summaries wrap or truncate cleanly.
- [ ] Confirm numeric values such as amount, weighted amount, probability, ARR, activity age, and task counts remain legible at all supported viewport sizes.

## Readability And Accessibility

- [ ] Confirm text contrast is readable for body copy, subdued metadata, metric values, status labels, risk labels, and forecast categories.
- [ ] Confirm focus states are visible for interactive controls, especially the owner filter and any buttons or links.
- [ ] Confirm color is not the only signal for risk, health, or forecast category; labels must remain visible.
- [ ] Confirm text does not overlap icons, badges, cards, section headers, or adjacent content.

## Business Logic Drift Review

- [ ] Risk labels remain `Low`, `Medium`, `High`, and `Critical`.
- [ ] Forecast categories remain `Commit`, `Best Case`, `Pipeline`, and `At Risk`.
- [ ] Account health remains a separate account-level concept and is not relabeled as opportunity risk.
- [ ] Opportunity risk remains explainable from CRM fields such as activity age, next step, contact coverage, close-date pressure, amount, and account health.
- [ ] Owner filters continue to affect pipeline metrics, opportunities, accounts, and tasks consistently.
- [ ] Any new recommendation or highlight explains why it appears.
