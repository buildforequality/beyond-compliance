(function (root) {
  "use strict";

  const stages = [
    {
      id: "warning",
      time: "INJECT 01 · BEFORE WIDER RELEASE",
      title: "A warning arrives before launch",
      situation: "Your team is preparing to expand an AI-assisted invoice-screening tool tomorrow. Reviewers report repeated misses on a recently added supplier format. The alert is low-confidence, the evidence is incomplete, and the launch checklist is green.",
      impact: "Who can pause or limit the release? What evidence would be enough to proceed safely?",
      choices: [
        {
          id: "pause",
          title: "Pause the wider rollout",
          description: "Test the affected format independently and set an explicit go/no-go decision."
        },
        {
          id: "contain",
          title: "Continue only within a bounded pilot",
          description: "Route affected invoices to manual review; set a volume limit and a stop trigger."
        },
        {
          id: "proceed",
          title: "Proceed on schedule with heightened monitoring",
          description: "Name the risk acceptor, add a rollback path, and define who is watching outcomes."
        }
      ]
    },
    {
      id: "impact",
      time: "INJECT 02 · THE FIRST OPERATIONAL SIGNAL",
      title: "The queue begins to grow",
      situation: "After a limited rollout, operations reports that invoices from the affected format are accumulating. The team has not confirmed the full scope. Finance says late handling could disrupt scheduled payments; engineering is still investigating.",
      impact: "What do you contain first? Which manual fallback can absorb the work, and who confirms it is functioning?",
      choices: [
        {
          id: "route",
          title: "Route the affected format to a verified manual path",
          description: "Pause that format’s automation, reconcile items already processed, and monitor the manual queue."
        },
        {
          id: "rollback",
          title: "Roll back the wider release",
          description: "Return to the last known safe process, reconcile work in flight, and confirm service recovery."
        },
        {
          id: "sample",
          title: "Keep the limited rollout while sampling outcomes",
          description: "Set a strict exposure cap, assign independent checks, and pre-authorize a stop threshold."
        }
      ]
    },
    {
      id: "escalation",
      time: "INJECT 03 · PRESSURE TO MAKE A CALL",
      title: "The decision has wider consequences",
      situation: "A business leader asks whether the service is safe to resume. The team has partial evidence, a growing backlog, and pressure to meet payment commitments. The incident lead needs a clear update and a time for the next decision.",
      impact: "Who communicates what is known, what remains uncertain, and when affected teams will hear from you again?",
      choices: [
        {
          id: "command",
          title: "Set an incident lead and a decision cadence",
          description: "Keep a decision log, name owners, and issue audience-appropriate updates through approved channels."
        },
        {
          id: "restore",
          title: "Prioritize a verified fallback and reconcile the backlog",
          description: "State the recovery criteria, preserve evidence, and set a checkpoint before resuming automation."
        },
        {
          id: "hold",
          title: "Hold the current boundary until evidence improves",
          description: "Explain the uncertainty, keep the safe process running, and name the evidence needed to change course."
        }
      ]
    }
  ];

  const responses = {
    warning: {
      pause: "A pause buys time for a targeted test. Make it useful: name the decision authority, affected workflow, evidence needed, and a review time.",
      contain: "A bounded pilot can preserve learning only if the boundary is enforceable. Agree the volume limit, manual capacity, monitoring owner, and automatic stop trigger.",
      proceed: "Proceeding is an explicit risk decision, not a neutral default. Record who accepts the exposure, how work can be rolled back, and what signal forces a stop."
    },
    impact: {
      route: "Protect the affected path first, then reconcile items already touched by automation. Verify the manual fallback has capacity and a way to track every item.",
      rollback: "A rollback reduces further exposure but can shift risk to the fallback process. Confirm the last known safe version, work-in-flight handling, and service owner.",
      sample: "Sampling while operating leaves residual exposure. Make the cap small and time-bound, ensure checks are independent, and make the stop threshold observable."
    },
    escalation: {
      command: "A named incident lead and update cadence reduce conflicting decisions. Separate confirmed facts from estimates, and use approved communication channels.",
      restore: "Recovery should include reconciliation, not just restarting the tool. Agree who verifies the backlog, the safe operating mode, and the criteria for resuming.",
      hold: "Holding the boundary is actionable when it has an owner and exit criteria. Tell stakeholders what is known, what is uncertain, and when the decision will be revisited."
    }
  };

  function getTabletopStage(index) {
    return Number.isInteger(index) && index >= 0 && index < stages.length
      ? stages[index]
      : null;
  }

  function getTabletopResponse(stageId, choiceId) {
    const stageResponses = responses[stageId];
    return stageResponses && typeof stageResponses[choiceId] === "string"
      ? stageResponses[choiceId]
      : null;
  }

  root.getTabletopStage = getTabletopStage;
  root.getTabletopResponse = getTabletopResponse;

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { getTabletopStage, getTabletopResponse };
  }
})(globalThis);
