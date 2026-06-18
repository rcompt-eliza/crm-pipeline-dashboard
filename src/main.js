import {
  accountSnapshot,
  enrichOpportunities,
  filterByOwner,
  summarizeOwners,
  summarizePipeline
} from "./crm.js";

const state = {
  crm: null,
  owner: "all",
  status: "loading",
  error: null
};

const elements = {
  ownerFilter: document.querySelector("#owner-filter"),
  opportunityList: document.querySelector("#opportunity-list"),
  resultCount: document.querySelector("#result-count"),
  accountList: document.querySelector("#account-list"),
  metricOpen: document.querySelector("#metric-open"),
  metricWeighted: document.querySelector("#metric-weighted"),
  metricCritical: document.querySelector("#metric-critical"),
  metricOverdue: document.querySelector("#metric-overdue")
};

async function loadCrm() {
  renderLoading();

  try {
    const response = await fetchCrmData();
    state.crm = await response.json();
    state.status = "ready";
    populateOwnerFilter(state.crm);
    render();
  } catch (error) {
    state.status = "error";
    state.error = error;
    renderError(error);
  }
}

async function fetchCrmData() {
  try {
    const response = await fetch("/api/crm");
    if (response.ok) return response;
  } catch {
    // Static hosting has no API route, so fall back to the checked-in fixture.
  }

  const fallback = await fetch("data/crm.json");
  if (fallback.ok) return fallback;

  throw new Error(`CRM data request failed with status ${fallback.status}`);
}

function populateOwnerFilter(data) {
  const owners = summarizeOwners(data);
  const selectedOwner = owners.includes(state.owner) ? state.owner : "all";
  const options = [createOwnerOption("all", "All owners"), ...owners.map((owner) => createOwnerOption(owner, owner))];

  state.owner = selectedOwner;
  elements.ownerFilter.replaceChildren(...options);
  elements.ownerFilter.value = selectedOwner;
  elements.ownerFilter.disabled = false;
}

function createOwnerOption(value, label) {
  const option = document.createElement("option");
  option.value = value;
  option.textContent = label;
  return option;
}

function render() {
  if (state.status === "loading" || !state.crm) {
    renderLoading();
    return;
  }

  const opportunities = filterByOwner(enrichOpportunities(state.crm), state.owner);
  const metrics = summarizePipeline(state.crm, state.owner);
  const ownerLabel = state.owner === "all" ? "all owners" : state.owner;

  elements.metricOpen.textContent = `$${formatCompact(metrics.openPipeline)}`;
  elements.metricWeighted.textContent = `$${formatCompact(metrics.weightedPipeline)}`;
  elements.metricCritical.textContent = metrics.criticalDeals;
  elements.metricOverdue.textContent = metrics.overdueTasks;
  elements.resultCount.textContent = `${formatCount(opportunities.length, "deal")} / ${ownerLabel}`;

  renderAccounts(state.crm, state.owner);
  renderOpportunities(opportunities);
}

function renderLoading() {
  elements.ownerFilter.disabled = true;
  elements.metricOpen.textContent = "$...";
  elements.metricWeighted.textContent = "$...";
  elements.metricCritical.textContent = "...";
  elements.metricOverdue.textContent = "...";
  elements.resultCount.textContent = "Loading deals";
  elements.accountList.replaceChildren(createStateCard("Loading accounts", "Preparing account health and activity context."));
  elements.opportunityList.replaceChildren(createStateCard("Loading opportunities", "Scoring pipeline and ranking open deals."));
}

function renderError(error) {
  console.error(error);
  elements.ownerFilter.disabled = true;
  elements.metricOpen.textContent = "$0";
  elements.metricWeighted.textContent = "$0";
  elements.metricCritical.textContent = "0";
  elements.metricOverdue.textContent = "0";
  elements.resultCount.textContent = "Unable to load CRM data";
  elements.accountList.replaceChildren(createStateCard("Accounts unavailable", "Refresh the dashboard to try loading account health again.", "error"));
  elements.opportunityList.replaceChildren(createStateCard("Pipeline unavailable", "Refresh the dashboard to try loading opportunities again.", "error"));
}

function renderAccounts(data, owner) {
  const { accounts } = data;
  const visibleAccounts = owner === "all" ? accounts : accounts.filter((account) => account.owner === owner);

  if (visibleAccounts.length === 0) {
    elements.accountList.replaceChildren(createEmptyState("No accounts match this owner", "Choose another owner to review account health."));
    return;
  }

  elements.accountList.replaceChildren(
    ...visibleAccounts.map((account) => {
      const snapshot = accountSnapshot(data, account.id);
      const openTasks = snapshot.tasks.filter((task) => task.status === "open");
      const latest = latestActivity(snapshot.activities);
      const nextTask = nextOpenTask(openTasks);
      const row = document.createElement("article");
      row.className = "account-row";
      row.innerHTML = `
        <div class="account-main">
          <div>
            <strong>${escapeHtml(account.name)}</strong>
            <span>${escapeHtml(account.owner)}</span>
          </div>
          <p class="account-meta">${escapeHtml(account.segment)} / ${escapeHtml(account.industry)}</p>
          <dl class="account-stats">
            <div><dt>ARR</dt><dd>$${formatCompact(account.arr)}</dd></div>
            <div><dt>Renewal</dt><dd>${formatDate(account.renewalDate)}</dd></div>
            <div><dt>Open tasks</dt><dd>${openTasks.length}</dd></div>
            <div><dt>Last activity</dt><dd>${latest ? formatDate(latest.date) : "No activity"}</dd></div>
          </dl>
          <p class="account-next">${nextTask ? escapeHtml(nextTask.title) : "No open tasks"}</p>
        </div>
        <p class="health health-${cssToken(account.health)}">${escapeHtml(account.health)}</p>
      `;
      return row;
    })
  );
}

function renderOpportunities(opportunities) {
  if (opportunities.length === 0) {
    const action = state.owner === "all" ? null : { label: "Show all owners", action: "clear-owner-filter" };
    elements.opportunityList.replaceChildren(
      createEmptyState("No open opportunities found", "This owner has no deals in the current filtered pipeline.", action)
    );
    return;
  }

  elements.opportunityList.replaceChildren(
    ...opportunities.map((opportunity) => {
      const card = document.createElement("article");
      card.className = "opportunity-card";
      card.innerHTML = `
        <div class="card-topline">
          <div class="badge-row">
            <span class="risk risk-${cssToken(opportunity.riskLabel)}">${escapeHtml(opportunity.riskLabel)} risk</span>
            <span class="forecast forecast-${cssToken(opportunity.forecastCategory)}">${escapeHtml(opportunity.forecastCategory)}</span>
          </div>
          <span class="score" aria-label="Risk score ${opportunity.riskScore}">${opportunity.riskScore}</span>
        </div>
        <div class="opportunity-heading">
          <div>
            <h3>${escapeHtml(opportunity.name)}</h3>
            <p>${escapeHtml(opportunity.account.name)} / ${escapeHtml(opportunity.account.owner)}</p>
          </div>
          <span class="health health-${cssToken(opportunity.account.health)}">${escapeHtml(opportunity.account.health)}</span>
        </div>
        <p class="message">${opportunity.nextStep ? escapeHtml(opportunity.nextStep) : "No next step captured."}</p>
        <dl class="opportunity-details">
          <div><dt>Stage</dt><dd>${escapeHtml(opportunity.stage)}</dd></div>
          <div><dt>Close date</dt><dd>${formatDate(opportunity.closeDate)}</dd></div>
          <div><dt>Amount</dt><dd>$${formatCompact(opportunity.amount)}</dd></div>
          <div><dt>Weighted</dt><dd>$${formatCompact(opportunity.weightedAmount)}</dd></div>
          <div><dt>Probability</dt><dd>${opportunity.probability}%</dd></div>
          <div><dt>Last activity</dt><dd>${formatDays(opportunity.lastActivityDays)} ago</dd></div>
          <div><dt>Contacts</dt><dd>${formatCount(opportunity.contactCoverage, "contact")}</dd></div>
          <div><dt>Account health</dt><dd>${escapeHtml(opportunity.account.health)}</dd></div>
        </dl>
      `;
      return card;
    })
  );
}

function createStateCard(title, detail, variant = "loading") {
  const card = document.createElement("article");
  card.className = `empty-state empty-state-${variant}`;
  card.innerHTML = `
    <strong>${escapeHtml(title)}</strong>
    <p>${escapeHtml(detail)}</p>
  `;
  return card;
}

function createEmptyState(title, detail, action = null) {
  const card = createStateCard(title, detail, "empty");

  if (action) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "state-action";
    button.dataset.action = action.action;
    button.textContent = action.label;
    card.append(button);
  }

  return card;
}

function latestActivity(activities) {
  return [...activities].sort((a, b) => new Date(`${b.date}T00:00:00`) - new Date(`${a.date}T00:00:00`))[0];
}

function nextOpenTask(tasks) {
  return [...tasks].sort((a, b) => new Date(`${a.dueDate}T00:00:00`) - new Date(`${b.dueDate}T00:00:00`))[0];
}

function formatCompact(value) {
  return Intl.NumberFormat("en", {
    notation: "compact",
    maximumFractionDigits: 1
  }).format(value);
}

function formatDate(value) {
  if (!value) return "Not set";

  return Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric"
  }).format(new Date(`${value}T00:00:00`));
}

function formatDays(value) {
  return `${value} day${value === 1 ? "" : "s"}`;
}

function formatCount(value, noun) {
  return `${value} ${noun}${value === 1 ? "" : "s"}`;
}

function cssToken(value) {
  return value.toLowerCase().replaceAll(" ", "-");
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

elements.ownerFilter.addEventListener("change", (event) => {
  state.owner = event.target.value;
  render();
});

document.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) return;

  const action = event.target.closest("[data-action='clear-owner-filter']");
  if (!action) return;

  state.owner = "all";
  elements.ownerFilter.value = "all";
  render();
});

loadCrm();
