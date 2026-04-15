import { countries, dashboards } from "./dashboard-data.js";

const countrySelect = document.querySelector("#country-select");
const dashboardSelect = document.querySelector("#dashboard-select");
const dashboardTabs = document.querySelector("#dashboard-tabs");
const workspaceTitle = document.querySelector("#workspace-title");
const workspaceSubtitle = document.querySelector("#workspace-subtitle");
const lensSummary = document.querySelector("#lens-summary");
const heroHeadline = document.querySelector("#hero-headline");
const heroCopy = document.querySelector("#hero-copy");
const trackingWindow = document.querySelector("#tracking-window");
const metricGrid = document.querySelector("#metric-grid");
const metricTableBody = document.querySelector("#metric-table-body");
const agentObjective = document.querySelector("#agent-objective");
const agentSources = document.querySelector("#agent-sources");
const agentOutput = document.querySelector("#agent-output");
const agentSummary = document.querySelector("#agent-summary");

const state = {
  countryId: countries[0].id,
  dashboardId: dashboards[0].id
};

function formatValue(metric, value, currency) {
  if (metric.format === "currency") {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
      maximumFractionDigits: 0
    }).format(value);
  }

  if (metric.format === "percent") {
    return `${value}%`;
  }

  if (metric.format === "score") {
    return `${value} / 100`;
  }

  if (metric.unit) {
    return `${new Intl.NumberFormat("en-US").format(value)} ${metric.unit}`;
  }

  return new Intl.NumberFormat("en-US").format(value);
}

function getCurrentCountry() {
  return countries.find((country) => country.id === state.countryId);
}

function getCurrentDashboard() {
  return dashboards.find((dashboard) => dashboard.id === state.dashboardId);
}

function renderSelectOptions() {
  countrySelect.innerHTML = countries
    .map((country) => `<option value="${country.id}">${country.name}</option>`)
    .join("");

  dashboardSelect.innerHTML = dashboards
    .map((dashboard) => `<option value="${dashboard.id}">${dashboard.name}</option>`)
    .join("");

  countrySelect.value = state.countryId;
  dashboardSelect.value = state.dashboardId;
}

function renderDashboardTabs() {
  dashboardTabs.innerHTML = dashboards
    .map((dashboard) => {
      const activeClass = dashboard.id === state.dashboardId ? "nav-pill nav-pill-active" : "nav-pill";
      return `<button class="${activeClass}" type="button" data-dashboard-tab="${dashboard.id}">${dashboard.name}</button>`;
    })
    .join("");

  dashboardTabs.querySelectorAll("[data-dashboard-tab]").forEach((button) => {
    button.addEventListener("click", () => {
      state.dashboardId = button.dataset.dashboardTab;
      render();
    });
  });
}

function renderMetrics() {
  const country = getCurrentCountry();
  const dashboard = getCurrentDashboard();

  metricGrid.innerHTML = dashboard.metrics
    .map((metric) => {
      const value = country.metrics[metric.id];
      return `
        <article class="metric-card">
          <p class="section-title">${metric.label}</p>
          <p class="metric-value">${formatValue(metric, value, country.currency)}</p>
          <p class="metric-meta">${metric.insight}</p>
        </article>
      `;
    })
    .join("");

  metricTableBody.innerHTML = dashboard.metrics
    .map((metric) => {
      const value = country.metrics[metric.id];
      return `
        <tr>
          <td>${metric.label}</td>
          <td>${formatValue(metric, value, country.currency)}</td>
          <td>${metric.insight}</td>
        </tr>
      `;
    })
    .join("");
}

function renderAgentSummary() {
  const lines = agentSources.value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  const outputLabels = {
    brief: "an analyst brief",
    table: "a structured table",
    alerts: "an alert feed"
  };

  agentSummary.innerHTML = `
    <p><strong>Mission:</strong> ${agentObjective.value}.</p>
    <p><strong>Scope:</strong> ${lines.length} source categories configured for the first browser-reading workflow.</p>
    <p><strong>Expected output:</strong> Deliver ${outputLabels[agentOutput.value]} back into the desk for review.</p>
    <p><strong>Next build step:</strong> connect a real browser automation runner that can open sources, extract signals, and map them into these dashboard fields.</p>
  `;
}

function renderWorkspace() {
  const country = getCurrentCountry();
  const dashboard = getCurrentDashboard();

  workspaceTitle.textContent = dashboard.name;
  workspaceSubtitle.textContent = dashboard.description;
  lensSummary.textContent = `${country.name} | ${dashboard.name} | ${dashboard.metrics.length} primary indicators`;
  heroHeadline.textContent = country.headline;
  heroCopy.textContent = country.note;
  trackingWindow.textContent = dashboard.trackingWindow;
}

function render() {
  renderSelectOptions();
  renderDashboardTabs();
  renderWorkspace();
  renderMetrics();
  renderAgentSummary();
}

countrySelect.addEventListener("change", (event) => {
  state.countryId = event.target.value;
  render();
});

dashboardSelect.addEventListener("change", (event) => {
  state.dashboardId = event.target.value;
  render();
});

[agentObjective, agentSources, agentOutput].forEach((field) => {
  field.addEventListener("input", renderAgentSummary);
  field.addEventListener("change", renderAgentSummary);
});

render();
