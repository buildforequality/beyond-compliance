(function () {
  "use strict";

  const setupForm = document.querySelector("#tabletop-setup");
  const sessionPanel = document.querySelector("#tabletop-session");
  const decisionForm = document.querySelector("#decision-form");
  const summaryPanel = document.querySelector("#tabletop-summary");
  const choiceContainer = document.querySelector("#decision-choices");
  const guidance = document.querySelector("#choice-guidance");
  const ownerInput = document.querySelector("#decision-owner");
  const checkpointInput = document.querySelector("#decision-checkpoint");
  const triggerInput = document.querySelector("#decision-trigger");
  const concernInput = document.querySelector("#decision-concern");
  const liveStatus = document.querySelector("#live-status");

  let context = null;
  let decisions = [];
  let stageIndex = 0;

  function announce(message) {
    liveStatus.textContent = "";
    window.requestAnimationFrame(() => {
      liveStatus.textContent = message;
    });
  }

  function createTextElement(tagName, className, text) {
    const element = document.createElement(tagName);
    if (className) {
      element.className = className;
    }
    element.textContent = text;
    return element;
  }

  function addLocalDate(daysFromNow) {
    const date = new Date();
    date.setDate(date.getDate() + daysFromNow);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  function renderProgress() {
    const progress = document.querySelector("#stage-progress");
    progress.replaceChildren();

    for (let index = 0; index < 3; index += 1) {
      const item = document.createElement("li");
      const state = index < decisions.length
        ? "complete"
        : index === stageIndex
          ? "current"
          : "upcoming";
      item.className = `progress-${state}`;
      if (state === "current") {
        item.setAttribute("aria-current", "step");
      }
      item.append(
        createTextElement("span", "progress-number", String(index + 1).padStart(2, "0")),
        createTextElement(
          "span",
          "progress-label",
          ["Warning", "Operational impact", "Escalation"][index]
        )
      );
      progress.append(item);
    }
  }

  function updateGuidance() {
    const selected = decisionForm.querySelector('input[name="decision"]:checked');
    const response = selected
      ? window.getTabletopResponse(selected.dataset.stage, selected.value)
      : null;

    guidance.replaceChildren();
    if (!selected || !response) {
      guidance.hidden = true;
      return;
    }

    guidance.append(
      createTextElement("strong", "", "Trade-off to discuss"),
      createTextElement("p", "", response)
    );
    guidance.hidden = false;
  }

  function renderStage() {
    const stage = window.getTabletopStage(stageIndex);
    if (!stage) {
      finishSession();
      return;
    }

    renderProgress();
    document.querySelector("#stage-time").textContent = stage.time;
    document.querySelector("#stage-title").textContent = stage.title;
    document.querySelector("#stage-situation").textContent = stage.situation;
    document.querySelector("#stage-impact").textContent =
      `${context.impact}. ${stage.impact}`;
    choiceContainer.replaceChildren();

    stage.choices.forEach((choice, index) => {
      const label = document.createElement("label");
      label.className = "decision-choice";
      const input = document.createElement("input");
      input.type = "radio";
      input.name = "decision";
      input.value = choice.id;
      input.required = true;
      input.dataset.stage = stage.id;

      const indicator = createTextElement("span", "choice-indicator", "");
      indicator.setAttribute("aria-hidden", "true");
      const copy = document.createElement("span");
      copy.className = "choice-copy";
      copy.append(
        createTextElement("strong", "", choice.title),
        createTextElement("span", "", choice.description)
      );
      const key = createTextElement("span", "choice-number", String(index + 1));
      key.setAttribute("aria-hidden", "true");
      label.append(input, indicator, copy, key);
      choiceContainer.append(label);
    });

    ownerInput.value = context.decisionOwner;
    checkpointInput.value = addLocalDate(1);
    triggerInput.value = "";
    concernInput.value = "";
    guidance.hidden = true;
    guidance.replaceChildren();

    const button = document.querySelector("#record-decision");
    button.innerHTML = stageIndex === 2
      ? 'Complete exercise <span aria-hidden="true">→</span>'
      : 'Record decision <span aria-hidden="true">→</span>';
    document.querySelector("#decision-hint").textContent =
      "No score: focus on the trade-off, owner, and trigger.";
    document.querySelector("#stage-title").focus();
  }

  function startSession(formData) {
    context = {
      team: String(formData.get("team")).trim(),
      service: String(formData.get("service")).trim(),
      facilitator: String(formData.get("facilitator")).trim(),
      decisionOwner: String(formData.get("decisionOwner")).trim(),
      impact: String(formData.get("impact"))
    };
    decisions = [];
    stageIndex = 0;

    const sessionContext = document.querySelector("#session-context");
    sessionContext.replaceChildren(
      createTextElement("strong", "", context.service),
      createTextElement("span", "", context.team),
      createTextElement("span", "", `Facilitator: ${context.facilitator}`)
    );
    setupForm.hidden = true;
    summaryPanel.hidden = true;
    sessionPanel.hidden = false;
    renderStage();
    announce(`Tabletop started for ${context.service}. Stage 1 of 3.`);
  }

  function recordDecision(formData, choice) {
    const stage = window.getTabletopStage(stageIndex);
    const selectedChoice = stage.choices.find((item) => item.id === choice.value);
    const rationale = window.getTabletopResponse(stage.id, choice.value);
    if (!selectedChoice || !rationale) {
      return false;
    }

    decisions.push({
      stage: stage.title,
      choice: selectedChoice.title,
      rationale,
      owner: String(formData.get("owner")).trim(),
      checkpoint: String(formData.get("checkpoint")),
      trigger: String(formData.get("trigger")).trim(),
      concern: String(formData.get("concern")).trim()
    });
    return true;
  }

  function renderSummary() {
    const summaryContext = document.querySelector("#summary-context");
    summaryContext.replaceChildren(
      createTextElement("strong", "", context.service),
      createTextElement("span", "", context.team),
      createTextElement("span", "", `Facilitator: ${context.facilitator}`),
      createTextElement("span", "", `Decision authority: ${context.decisionOwner}`),
      createTextElement("span", "", `Potential impact: ${context.impact}`)
    );

    const log = document.querySelector("#decision-log");
    log.replaceChildren();
    decisions.forEach((decision, index) => {
      const item = document.createElement("li");
      item.className = "decision-log-item";
      const heading = document.createElement("div");
      heading.className = "log-heading";
      heading.append(
        createTextElement("span", "log-index", `0${index + 1}`),
        createTextElement("h4", "", decision.stage)
      );
      const details = document.createElement("dl");
      [
        ["Decision", decision.choice],
        ["Accountable role", decision.owner],
        ["Review by", new Date(`${decision.checkpoint}T00:00:00`).toLocaleDateString()],
        ["Evidence / stop trigger", decision.trigger],
        ["Unresolved concern or dissent", decision.concern || "Not recorded."],
        ["Trade-off to carry forward", decision.rationale]
      ].forEach(([term, description]) => {
        details.append(
          createTextElement("dt", "", term),
          createTextElement("dd", "", description)
        );
      });
      item.append(heading, details);
      log.append(item);
    });
  }

  function finishSession() {
    sessionPanel.hidden = true;
    summaryPanel.hidden = false;
    renderSummary();
    document.querySelector("#summary-title").focus();
    announce("Tabletop complete. Review, print, or download the action record.");
  }

  function markdownEscape(value) {
    return value.replace(/\r?\n/g, " ").trim();
  }

  function downloadSummary() {
    const lines = [
      `# Tabletop action record: ${markdownEscape(context.service)}`,
      "",
      `- **Team:** ${markdownEscape(context.team)}`,
      `- **Facilitator role:** ${markdownEscape(context.facilitator)}`,
      `- **Decision authority role:** ${markdownEscape(context.decisionOwner)}`,
      `- **Potential impact:** ${markdownEscape(context.impact)}`,
      `- **Generated:** ${new Date().toLocaleString()}`,
      "",
      "> Fictional training scenario. Review this record with accountable owners before using it as an operational plan.",
      "",
      ...decisions.flatMap((decision, index) => [
        `## ${index + 1}. ${markdownEscape(decision.stage)}`,
        "",
        `- **Decision:** ${markdownEscape(decision.choice)}`,
        `- **Accountable role:** ${markdownEscape(decision.owner)}`,
        `- **Review by:** ${markdownEscape(new Date(`${decision.checkpoint}T00:00:00`).toLocaleDateString())}`,
        `- **Evidence / stop trigger:** ${markdownEscape(decision.trigger)}`,
        `- **Unresolved concern or dissent:** ${markdownEscape(decision.concern || "Not recorded.")}`,
        `- **Trade-off:** ${markdownEscape(decision.rationale)}`,
        ""
      ]),
      "## Before using this record",
      "",
      "- Confirm that the assigned roles accept ownership and the review dates are realistic.",
      "- “Not recorded” does not mean there was no dissent; confirm this with participants.",
      "- Replace exercise assumptions with verified facts and approved internal procedures.",
      "- Store this file only in an organization-approved location."
    ];

    const blob = new Blob([lines.join("\n")], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    const safeName = context.service.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    link.href = url;
    link.download = `tabletop-action-record-${safeName || "exercise"}.md`;
    document.body.append(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    announce("Action record downloaded.");
  }

  function endSession() {
    if (!window.confirm("End this exercise? Decisions not exported will be discarded.")) {
      return;
    }
    resetSession();
  }

  function resetSession() {
    context = null;
    decisions = [];
    stageIndex = 0;
    sessionPanel.hidden = true;
    summaryPanel.hidden = true;
    setupForm.hidden = false;
    setupForm.reset();
    document.querySelector("#context-team").focus();
  }

  setupForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!setupForm.reportValidity()) {
      return;
    }
    startSession(new FormData(setupForm));
  });

  decisionForm.addEventListener("change", (event) => {
    if (event.target.matches('input[name="decision"]')) {
      updateGuidance();
    }
  });

  decisionForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const selected = decisionForm.querySelector('input[name="decision"]:checked');
    if (!selected) {
      document.querySelector("#decision-hint").textContent =
        "Choose a response before recording the decision.";
      choiceContainer.querySelector('input[name="decision"]').focus();
      return;
    }
    if (!decisionForm.reportValidity()) {
      return;
    }

    const formData = new FormData(decisionForm);
    if (!recordDecision(formData, selected)) {
      document.querySelector("#decision-hint").textContent =
        "That decision could not be recorded. Choose a response and try again.";
      return;
    }

    stageIndex += 1;
    if (stageIndex >= 3) {
      finishSession();
      return;
    }
    renderStage();
    announce(`Decision recorded. Stage ${stageIndex + 1} of 3.`);
  });

  document.querySelector("#end-session").addEventListener("click", endSession);
  document.querySelector("#restart-session").addEventListener("click", resetSession);
  document.querySelector("#export-summary").addEventListener("click", downloadSummary);
  document.querySelector("#print-summary").addEventListener("click", () => window.print());

  window.addEventListener("beforeprint", () => {
    if (!summaryPanel.hidden) {
      document.body.classList.add("print-summary");
    }
  });
  window.addEventListener("afterprint", () => {
    document.body.classList.remove("print-summary");
  });
})();
