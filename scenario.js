(function (root) {
  "use strict";

  const responses = {
    pause: {
      title: "Make the pause useful.",
      message: "A pause does not have to mean abandoning the project. Give the warning an owner, test the affected supplier format independently, and set a clear condition for resuming. What evidence would be enough to make that decision?"
    },
    monitor: {
      title: "Bound the exposure.",
      message: "A limited pilot can preserve learning if the limits are real: manual review for affected invoices, a named person watching outcomes, and a stop condition with authority behind it. How will the team know when the limit has been reached?"
    },
    launch: {
      title: "A green checklist is not new evidence.",
      message: "Recording the warning preserves a trace, but waiting for production data can expose more people to a known gap. If keeping the date is necessary, what temporary safeguard, accountable owner, and rollback trigger would make that choice defensible?"
    }
  };

  function getScenarioResponse(choice) {
    return responses[choice] || null;
  }

  root.getScenarioResponse = getScenarioResponse;

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { getScenarioResponse };
  }
})(globalThis);
