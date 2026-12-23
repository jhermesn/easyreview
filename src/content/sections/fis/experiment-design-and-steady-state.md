---
title: Designing a chaos experiment
level: professional
order: 40
facts:
  - id: steady-state
    text: Steady state describes normal operation with indicators that match what the business and clients experience, measured with observability that is in place before the experiment.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/chaos-engineering-on-aws/lifecycle.html
  - id: hypothesis
    text: FIS guidance writes a hypothesis as a fault action after which a business or technical metric impact should not exceed a stated value.
    source: https://docs.aws.amazon.com/fis/latest/userguide/getting-started-planning.html
  - id: start-small
    text: FIS guidance says to start in a test or pre-production environment with small experiments, such as stopping one instance.
    source: https://docs.aws.amazon.com/fis/latest/userguide/getting-started-planning.html
  - id: known-first
    text: AWS recommends reviewing outage history and fixing known weaknesses before running experiments.
    source: https://docs.aws.amazon.com/fis/latest/userguide/getting-started-planning.html
  - id: rollback
    text: AWS advises having rollback mechanisms ready, as well as observability, in case an experiment does not turn out as expected.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/chaos-engineering-on-aws/lifecycle.html
  - id: canary-scope
    text: Running experiments against a canary that receives a small share of traffic limits the impact on users.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/chaos-engineering-on-aws/implementation.html
  - id: two-kinds
    text: AWS guidance runs deterministic pass or fail resilience tests continuously in the delivery pipeline, and hypothesis-based chaos experiments in a separate chaos pipeline or ad hoc.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/chaos-engineering-on-aws/overview.html
  - id: game-day
    text: A chaos game day is a structured, recurring event that checks people, processes and technology, including incident response procedures.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/chaos-engineering-on-aws/implementation.html
  - id: repeat
    text: AWS guidance says chaos experiments and game days should be repeated periodically through an application's life.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/chaos-engineering-on-aws/scaling.html
  - id: schedule
    text: FIS can run experiments as one-time or recurring tasks through Amazon EventBridge Scheduler.
    source: https://docs.aws.amazon.com/fis/latest/userguide/experiment-scheduler.html
cards:
  - id: fis-021
    q: A team writes "the service should be resilient when an instance fails" as the hypothesis of an AWS FIS experiment. What is missing?
    a: |-
      A measurable metric and its limit.
      State the fault and how far a named metric, such as order success rate, may move.
    facts: [hypothesis, steady-state]
  - id: fis-022
    q: Before an AWS FIS experiment, host CPU is chosen as the only steady-state measure for a checkout service. Is that a good choice?
    a: |-
      No. Use indicators of what customers experience, such as completed orders, errors and latency.
      CPU can look normal while users fail.
    trap: true
    facts: [steady-state]
  - id: fis-023
    q: A team runs its first AWS FIS experiment. Should it begin with a zone-wide fault in production to get realistic results?
    a: |-
      No. Start in a test or pre-production environment with a small action, such as stopping one instance.
    trap: true
    facts: [start-small]
  - id: fis-024
    q: An incident review already showed that a service has a single point of failure. Should an AWS FIS experiment be run to confirm it now?
    a: |-
      Fix it first.
      Review outage history and remove known weaknesses, then experiment to test the fix.
    facts: [known-first]
  - id: fis-025
    q: An AWS FIS fault must be tested with production traffic while affecting few users. What limits the blast radius?
    a: |-
      Run the experiment against a canary that gets a small share of traffic.
      Keep monitoring and rollback ready.
    facts: [canary-scope, rollback]
  - id: fis-026
    q: A team wants a known failover behaviour checked on every release with a pass or fail result, and also wants open-ended FIS experiments. Where does each belong?
    a: |-
      The resilience test in the delivery pipeline; the chaos experiments in a separate chaos pipeline or ad hoc.
      Exploratory runs should not block deployments.
    facts: [two-kinds]
  - id: fis-027
    q: An organization must rehearse how on-call staff detect and handle a failure, not only whether the system recovers under AWS FIS. What should it run?
    a: |-
      A chaos game day.
      It covers people and processes as well as technology. An unattended FIS run does not test the response.
    facts: [game-day]
  - id: fis-028
    q: A proven AWS FIS experiment should run every week without anyone starting it. What provides that?
    a: |-
      An experiment schedule, which uses EventBridge Scheduler.
      Keep stop conditions on the template.
    facts: [schedule, repeat]
---
A chaos experiment tests a belief about how a workload behaves under a fault. AWS Fault Injection Service (FIS) applies the fault; the design decides what is learned and how much can be harmed.

### How it works

1. Define the steady state with user-facing metrics and record it before the run.
2. Write a hypothesis: the fault, the mechanism that should absorb it, the metric limit and the expected recovery time.
3. Limit the blast radius and set stop conditions and rollback.
4. Run it, watching the metrics, with someone able to stop it. Avoid overlap with a deployment or an incident.
5. Turn a disproved hypothesis into a backlog item, fix it and run the experiment again.
6. Schedule repeats so that changes do not undo the result.

| Practice | Purpose |
|---|---|
| Resilience test in the pipeline | catch regressions, pass or fail |
| Chaos experiment | find unknown failure modes |
| Game day | exercise people and procedures |

### Exam cues

- If the question says verify that the team follows the runbook, think game day.
- If the question says run experiments regularly, think experiment scheduling.
- If the question says limit customer impact, think pre-production first, few targets, a canary and stop conditions.

### Remember

- Steady state is measured before, so the change can be judged.
- Fix known weaknesses before experimenting.

> **Trap:** A passing experiment with no measurable hypothesis proves little.
