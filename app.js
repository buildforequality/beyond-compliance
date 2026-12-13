(function () {
  "use strict";

  const form = document.querySelector("#scenario-form");
  const feedback = document.querySelector("#scenario-feedback");
  const hint = document.querySelector("#form-hint");

  if (!form || !feedback || !hint) {
    return;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const selected = form.querySelector('input[name="decision"]:checked');
    if (!selected) {
      hint.textContent = "Choose an option before continuing. There is no score.";
      form.querySelector('input[name="decision"]').focus();
      return;
    }

    const response = window.getScenarioResponse(selected.value);
    if (!response) {
      hint.textContent = "That option could not be read. Please choose again.";
      return;
    }

    const heading = document.createElement("h3");
    const message = document.createElement("p");
    heading.textContent = response.title;
    message.textContent = response.message;
    feedback.replaceChildren(heading, message);
    feedback.hidden = false;
    hint.textContent = "Reflection only—there is no score or single universal answer.";
  });
})();
