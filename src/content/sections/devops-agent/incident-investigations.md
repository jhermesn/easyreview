---
title: Starting and steering incident investigations
level: associate
order: 20
facts:
  - id: starts
    text: Investigations can begin through connected ticketing tools, incoming webhooks or a manual request in the Incident Response tab.
    source: https://docs.aws.amazon.com/devopsagent/latest/userguide/production-operations-autonomous-incident-response.html#starting-investigations
  - id: webhook
    text: External monitoring and paging systems can send authenticated webhook events to start AWS Ops Agent investigations.
    source: https://docs.aws.amazon.com/devopsagent/latest/userguide/configuring-integrations-and-knowledge-invoking-devops-agent-through-webhook.html
  - id: summary
    text: The investigation summary can show cause hypotheses, observations and mitigation actions; Timeline records investigation steps.
    source: https://docs.aws.amazon.com/devopsagent/latest/userguide/production-operations-autonomous-incident-response.html#viewing-the-investigation-summary
  - id: gaps
    text: The Incident RCA dashboard identifies investigation gaps such as accounts or repositories the agent could not access.
    source: https://docs.aws.amazon.com/devopsagent/latest/userguide/working-with-devops-agent-managed-agents.html#reading-the-incident-rca-blocks
  - id: chat
    text: Chat with investigation lets an operator redirect analysis or add evidence within the existing investigation.
    source: https://docs.aws.amazon.com/devopsagent/latest/userguide/production-operations-autonomous-incident-response.html#chat-with-an-investigation
  - id: correlation
    text: Incident triage can link a related incoming incident to an active investigation.
    source: https://docs.aws.amazon.com/devopsagent/latest/userguide/production-operations-autonomous-incident-response.html#incident-triage
  - id: mitigation
    text: Mitigation plans propose incident fixes with checks to confirm recovery and guidance for reverting changes.
    source: https://docs.aws.amazon.com/devopsagent/latest/userguide/about-aws-devops-agent.html#production-operations
  - id: support-context
    text: Escalating through Ask for human support includes the investigation context in an AWS Support case.
    source: https://docs.aws.amazon.com/devopsagent/latest/userguide/production-operations-autonomous-incident-response.html#ask-for-human-support
  - id: support-plan
    text: Basic Support cannot escalate technical investigations; Developer Support requires correspondence in Support Center rather than integrated chat.
    source: https://docs.aws.amazon.com/devopsagent/latest/userguide/production-operations-autonomous-incident-response.html#support-plan-requirements
  - id: support-iam
    text: Support escalation requires IAM permissions for support:CreateCase and support:DescribeCases.
    source: https://docs.aws.amazon.com/devopsagent/latest/userguide/production-operations-autonomous-incident-response.html#getting-started
  - id: instructions
    text: Agent instructions supply standing guidance at session startup; skills load when relevant to the task.
    source: https://docs.aws.amazon.com/devopsagent/latest/userguide/about-aws-devops-agent-agent-instructions.html#what-are-agent-instructions
  - id: runbooks
    text: Ops Agent skills can package a team's runbooks as reusable operational procedures.
    source: https://docs.aws.amazon.com/devopsagent/latest/userguide/about-aws-devops-agent.html#production-intelligence
  - id: events
    text: AWS Ops Agent sends investigation and mitigation lifecycle events to the default EventBridge event bus with the source aws.aidevops.
    source: https://docs.aws.amazon.com/devopsagent/latest/userguide/configuring-integrations-and-knowledge-integrating-devops-agent-into-event-driven-applications-using-amazon-eventbridge-index.html
  - id: summary-api
    text: An AWS Ops Agent completed event holds only identifiers; a consumer reads the summary text with ListJournalRecords, using the agent space ID and execution ID from the event.
    source: https://docs.aws.amazon.com/devopsagent/latest/userguide/configuring-integrations-and-knowledge-integrating-devops-agent-into-event-driven-applications-using-amazon-eventbridge-index.html
  - id: constellation
    text: Connected Ops Agent Spaces, a constellation, let AWS Ops Agent coordinate one investigation across teams while each space keeps its own IAM role.
    source: https://docs.aws.amazon.com/devopsagent/latest/userguide/configuring-integrations-and-knowledge-agent-space-constellations-index.html
cards:
  - id: devops-agent-004
    q: A paging tool lacks a built-in AWS Ops Agent integration. How can it start an investigation automatically?
    a: Send an authenticated event to an Agent Space webhook.
    facts: [webhook]
  - id: devops-agent-005
    q: An AWS Ops Agent investigation missed evidence from a repository. Which dashboard information helps identify the missing access?
    a: Investigation gaps on the Incident RCA dashboard.
    facts: [gaps]
  - id: devops-agent-006
    q: A team wants AWS Ops Agent to apply standing operational guidance whenever a session starts. Should it rely on skill matching?
    a: Use agent instructions. Skills load on demand when relevant.
    trap: true
    facts: [instructions]
  - id: devops-agent-007
    q: How can a team give AWS Ops Agent reusable runbook procedures?
    a: Package them as Ops Agent skills.
    facts: [runbooks]
  - id: devops-agent-008
    q: An AWS Ops Agent operator on Basic Support wants to escalate a technical incident. Is the support plan eligible?
    a: No. Basic Support cannot escalate technical investigations to AWS Support.
    facts: [support-plan]
  - id: devops-agent-009
    q: An operator has new evidence during an AWS Ops Agent investigation. How can the operator redirect the current analysis?
    a: Use Chat with investigation to supply the evidence and steer the analysis.
    facts: [chat]
  - id: devops-agent-010
    q: Several related alerts reach AWS Ops Agent during an active investigation. Which capability can consolidate them?
    a: Incident triage can link related incidents to the active investigation.
    facts: [correlation]
  - id: devops-agent-011
    q: A workflow must start when AWS Ops Agent finishes an investigation. What does it listen to?
    a: An Amazon EventBridge rule on the default event bus that matches source `aws.aidevops`.
    facts: [events]
  - id: devops-agent-012
    q: An AWS Lambda function receives the completed event of an AWS Ops Agent investigation but finds no summary in it. How does it get the text?
    a: It calls `ListJournalRecords` with the agent space ID and execution ID from the event.
    facts: [summary-api]
  - id: devops-agent-013
    q: Two teams have separate AWS Ops Agent Spaces, and incidents cross both. Must they merge the spaces?
    a: "No. Connect them in a constellation.\nOne investigation spans both, and each space keeps its own access."
    facts: [constellation]
---
AWS Ops Agent investigates from an incident signal and produces evidence for an operator's response.

### How it works

1. Start from a ticket integration, webhook or manual request.
2. Review observations, the cause hypothesis and Timeline. Check investigation gaps for missing access.
3. Add evidence through chat. Triage can link related incidents.
4. Review the mitigation plan's changes, recovery checks and rollback guidance.

### Exam cues

- If the question says automate investigation from a paging event, think webhook, because it accepts signals from external systems.
- If the question says a runbook must be available for a specific task, think skills, because they load when relevant.
- If the question says react when an investigation ends, think EventBridge with source `aws.aidevops`, because AWS Ops Agent publishes its lifecycle events there.

### Remember

- Support escalation needs an eligible plan and `support:CreateCase` plus `support:DescribeCases`.
- Basic Support cannot open technical cases; Developer Support correspondence uses Support Center.

> **Trap:** Standing instructions are loaded at session startup; a skill depends on task relevance.
