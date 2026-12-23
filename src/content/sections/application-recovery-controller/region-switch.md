---
title: ARC Region switch
level: professional
order: 30
facts:
  - id: plan-model
    text: "A Region switch plan has workflows of steps whose execution blocks run in sequence or parallel to recover an active-passive or active-active application, replacing hand-maintained scripts."
    source: https://docs.aws.amazon.com/r53recovery/latest/dg/region-switch.html
  - id: blocks
    text: "Execution blocks cover Auto Scaling, ECS and EKS scaling, Aurora and DocumentDB global clusters, routing controls, Route 53 health checks, Lambda functions, manual approval and child plans."
    source: https://docs.aws.amazon.com/r53recovery/latest/dg/working-with-rs-execution-blocks.html
  - id: parent-plans
    text: "A parent plan orders several application plans, with only two levels, and blocks can act on other accounts through a target IAM role."
    source: https://docs.aws.amazon.com/r53recovery/latest/dg/region-switch-plans.html
  - id: evaluation
    text: "Plan evaluation checks IAM permissions, resource configurations and running capacity when a plan changes and then at least every 30 minutes."
    source: https://docs.aws.amazon.com/r53recovery/latest/dg/region-switch-plans.html
  - id: no-capacity-promise
    text: "Scaling steps in Region switch are no promise of capacity, so AWS advises reserving it for critical applications."
    source: https://docs.aws.amazon.com/r53recovery/latest/dg/best-practices.region-switch.html
  - id: run-from-target
    text: "A plan is executed from the Region being activated, using that Region's data plane, so recovery does not depend on the impaired Region."
    source: https://docs.aws.amazon.com/r53recovery/latest/dg/data-and-control-planes-rs.html
  - id: replicated-plan
    text: "Creating and updating plans are control plane operations, mainly in US East (N. Virginia), and a plan is replicated automatically to both Regions."
    source: https://docs.aws.amazon.com/r53recovery/latest/dg/data-and-control-planes-rs.html
  - id: graceful-ungraceful
    text: "Graceful execution runs all steps in a healthy environment, while ungraceful execution uses only the necessary ones, changing or skipping blocks during an unplanned event."
    source: https://docs.aws.amazon.com/r53recovery/latest/dg/region-switch-plans.html
  - id: aurora-block
    text: "The Aurora Global Database block can switch over with no data loss or fail over, which can lose data, and ungraceful behavior can be set to failover."
    source: https://docs.aws.amazon.com/r53recovery/latest/dg/aurora-global-database-block.html
  - id: recovery-time
    text: "Each execution reports an actual recovery time, including the time until configured application health alarms return to green, to compare with the RTO."
    source: https://docs.aws.amazon.com/r53recovery/latest/dg/region-switch-plans.html
  - id: triggers
    text: "A plan can be executed manually or triggered automatically by CloudWatch alarms."
    source: https://docs.aws.amazon.com/r53recovery/latest/dg/plan-execution-rs.html
  - id: readiness-closed
    text: "The ARC readiness check feature is closed to new customers, while routing controls and Region switch remain supported."
    source: https://docs.aws.amazon.com/r53recovery/latest/dg/arc-readiness-availability-change.html
cards:
  - id: application-recovery-controller-024
    q: "A regional failover needs compute scaled, a database promoted and traffic moved in order, without maintaining scripts. Which ARC capability fits?"
    a: "A Region switch plan.\nIts steps run execution blocks in sequence or parallel. A routing control alone only moves traffic."
    facts: [plan-model, blocks]
  - id: application-recovery-controller-025
    q: "Several applications in different accounts must recover into a Region in a set order. How does ARC Region switch do this?"
    a: "A parent plan with child plans, and cross-account roles for the resources.\nThe hierarchy has two levels."
    facts: [parent-plans]
  - id: application-recovery-controller-026
    q: "An ARC Region switch plan passes plan evaluation. Is the recovery Region sure to have enough instances?"
    a: "No. Evaluation checks running capacity but Region switch does not guarantee it.\nReserve capacity for critical applications."
    trap: true
    facts: [evaluation, no-capacity-promise]
  - id: application-recovery-controller-027
    q: "The primary Region is impaired. From which Region should an operator execute the ARC Region switch plan?"
    a: "From the Region being activated.\nExecution then uses that Region's data plane."
    trap: true
    facts: [run-from-target, replicated-plan]
  - id: application-recovery-controller-028
    q: "An ARC Region switch plan must lose no data in planned rotations but still work when the old Region does not respond. How is it run?"
    a: "Graceful for planned switches, ungraceful for outages.\nThe Aurora block switches over normally and can be set to fail over when ungraceful, with possible data loss."
    facts: [graceful-ungraceful, aurora-block]
  - id: application-recovery-controller-029
    q: "A team must show auditors how long its ARC Region switch recovery really took compared with the objective. What provides it?"
    a: "The actual recovery time of each execution.\nAdd application health alarms so it counts the time until the application is healthy."
    facts: [recovery-time]
  - id: application-recovery-controller-030
    q: "Can ARC Region switch start a Regional recovery without an operator?"
    a: "Yes, through triggers based on CloudWatch alarms.\nUse a manual approval block if a person must still decide."
    facts: [triggers, blocks]
  - id: application-recovery-controller-031
    q: "A new ARC user wants to check continuously that a multi-Region recovery is ready to run. Should they create readiness checks?"
    a: "No. Readiness checks are closed to new customers.\nRegion switch plan evaluation checks the plan regularly."
    trap: true
    facts: [readiness-closed, evaluation]
---
Region switch orchestrates the whole move of an application to another Region. Where a routing control flips traffic, a Region switch plan also scales, promotes and approves, in a defined order.

### How it works

1. Build a plan for one multi-Region application, with workflows to activate or deactivate Regions.
2. Add steps with execution blocks, and roles for resources in other accounts.
3. ARC evaluates the plan regularly and warns about problems.
4. During an event, execute from the Region being activated, or let an alarm trigger it.
5. Choose graceful or ungraceful execution.
6. Compare the actual recovery time with the objective.

| Tool | What it does |
|---|---|
| Routing control | Switches traffic by changing health check state |
| Region switch | Orchestrates all recovery steps, traffic included |
| Readiness check | Older audit of resources, closed to new customers |
| Own runbooks or scripts | Custom logic that you maintain and test |

### Exam cues

- If the question says orchestrate failover of many resources across accounts, think Region switch, because plans and parent plans order them.
- If the question says only redirect traffic reliably, think routing controls, because no orchestration is needed.
- If the question says the old Region does not answer, think ungraceful execution, because it skips or changes steps.
- If the question says guarantee capacity, think reservations, because Region switch does not promise it.

### Remember

- Parent and child: two levels.
- Evaluation: on change and at least every 30 minutes.
- Execute in the Region you activate.
- Readiness check is closed to new customers.

> **Trap:** A clean plan evaluation is not a test. Execute the plan regularly to prove that recovery works.
