---
title: SOPs, alarms, experiments and measured recovery
level: professional
order: 30
facts:
  - id: sop-templates
    text: "Recommended standard operating procedures come as a CloudFormation template with an IAM role, an FIS experiment to test the procedure and an SSM parameter naming the document to run."
    source: https://docs.aws.amazon.com/resilience-hub/latest/userguide/sops.html
  - id: custom-documents
    text: "You can copy or replace the default SSM documents, and documents you create yourself must be associated with SSM parameters so the SOP calls the right one."
    source: https://docs.aws.amazon.com/resilience-hub/latest/userguide/sops.html
  - id: sop-in-code
    text: "AWS advises adding the finished SSM documents to the application code base, so each deployment ships the current procedure."
    source: https://docs.aws.amazon.com/resilience-hub/latest/userguide/sops.html
  - id: alarm-recommendations
    text: "An assessment recommends CloudWatch alarms from the current components, so it should be run again when resources change."
    source: https://docs.aws.amazon.com/resilience-hub/latest/userguide/alarms.html
  - id: existing-alarms
    text: "Resilience Hub detects CloudWatch alarms you already configured, and an undetected one can be excluded as already implemented."
    source: https://docs.aws.amazon.com/resilience-hub/latest/userguide/alarms.html
  - id: experiments-time
    text: "FIS experiments in Resilience Hub simulate disruptions to measure resilience and the time to recover from application, infrastructure, Availability Zone and Region incidents."
    source: https://docs.aws.amazon.com/resilience-hub/latest/userguide/testing.html
  - id: score-parts
    text: "The resiliency score reflects how closely the application follows the recommendations for its policy, alarms, SOPs and tests, up to 100 points."
    source: https://docs.aws.amazon.com/resilience-hub/latest/userguide/resil-score.html
  - id: tests-recent
    text: "For the score, a recommended test counts as implemented only if it ran successfully in the last 30 days."
    source: https://docs.aws.amazon.com/resilience-hub/latest/userguide/calculate-score.html
  - id: excluded-recommendations
    text: "Operational recommendations can be excluded, and a new assessment is needed to see the effect on the score."
    source: https://docs.aws.amazon.com/resilience-hub/latest/userguide/resil-score.html
  - id: fis-schedule
    text: "AWS FIS can schedule experiments as one-time or recurring tasks through EventBridge Scheduler."
    source: https://docs.aws.amazon.com/fis/latest/userguide/experiment-scheduler.html
  - id: cross-account
    text: "To assess an application with resources in other accounts, a role must be created in each of those accounts."
    source: https://docs.aws.amazon.com/resilience-hub/latest/userguide/security-iam-resilience-cross-account-roles.html
  - id: original-experience
    text: "The next generation of Resilience Hub became available in May 2026, and existing customers can keep using their current experience."
    source: https://aws.amazon.com/about-aws/whats-new/2026/05/aws-announces-next-gen-aws-resilience-hub/
cards:
  - id: resilience-hub-014
    q: "An AWS Resilience Hub assessment recommends a standard operating procedure. What does it give you to put in place?"
    a: "A CloudFormation template.\nIt has the role, the SSM parameter for the document and an FIS experiment to test the procedure."
    facts: [sop-templates]
  - id: resilience-hub-015
    q: "A team writes its own Systems Manager document for an AWS Resilience Hub SOP, but the SOP does not call it. What is missing?"
    a: "The association through SSM parameters.\nNew custom documents must be linked so that the SOP runs them."
    facts: [custom-documents]
  - id: resilience-hub-016
    q: "Every recommended test for an AWS Resilience Hub application passed two months ago. Why can the resiliency score have dropped?"
    a: "Old runs no longer count.\nA test counts only if it ran successfully in the last 30 days."
    trap: true
    facts: [tests-recent]
  - id: resilience-hub-017
    q: "How can a team keep its recovery tests for AWS Resilience Hub current without starting each AWS FIS experiment by hand?"
    a: "Schedule the experiments in AWS FIS.\nIt supports recurring runs through EventBridge Scheduler."
    facts: [fis-schedule, tests-recent]
  - id: resilience-hub-018
    q: "Does a high AWS Resilience Hub resiliency score mean only that the resources are redundant enough?"
    a: "No. It also depends on operations.\nAlarms, SOPs and tests are scored along with the resiliency policy."
    trap: true
    facts: [score-parts]
  - id: resilience-hub-019
    q: "AWS Resilience Hub recommends an alarm the team already has under another design and does not detect. What should the team do?"
    a: "Exclude the recommendation as already implemented.\nThen run a new assessment to see the score."
    facts: [existing-alarms, excluded-recommendations]
  - id: resilience-hub-020
    q: "An AWS Resilience Hub application has its database in a second account. What lets the assessment read it?"
    a: "An IAM role created in that account for Resilience Hub.\nEach account that holds resources needs one."
    facts: [cross-account]
  - id: resilience-hub-021
    q: "A team needs evidence of how long its application really takes to recover from a zone failure, using AWS Resilience Hub. What should it do?"
    a: "Run the FIS experiment for the disruption and measure the recovery.\nAn assessment alone does not exercise the application."
    facts: [experiments-time]
---
AWS Resilience Hub assesses an application and recommends alarms, standard operating procedures (SOPs) and experiments. An assessment alone does not improve recovery: alarms notice the failure, procedures fix it, and experiments show how long that takes.

This describes the original Resilience Hub experience. The next generation, available since May 2026, organizes assessments differently.

### How it works

1. Run an assessment and read the operational recommendations.
2. Create the alarms, SOPs and experiments from the templates.
3. Adapt the SSM documents and keep them with the application code.
4. Run the experiments and note how long recovery takes.
5. Fix the design or the procedure where the result misses the target.
6. Assess again, and repeat the tests on a schedule.

| Item | Answers |
|---|---|
| Alarm | How is the failure noticed |
| SOP | How is it repaired |
| FIS experiment | Does the repair work, and how fast |
| Resiliency score | How much of the advice is in place |

### Exam cues

- If the question says automate the recovery steps Resilience Hub suggests, think SOPs with SSM documents, because the template wires them up.
- If the question says prove the recovery time, think FIS experiments, because they exercise the application.
- If the question says the score fell without a design change, think stale tests, because old runs stop counting.
- If the question says resources in several accounts, think a role in each account.

### Remember

- Score: policy, alarms, SOPs and tests, up to 100.
- Tests count for 30 days.
- Reassess after resources change.
- A role is needed in every resource account.

> **Trap:** Creating the recommended alarms and documents does not show that recovery works. Run the experiments.
