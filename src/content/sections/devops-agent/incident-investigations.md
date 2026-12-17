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
cards:
  - id: devops-agent-004
    q: "After an AWS DevOps Agent investigates a production incident, what information can its summary give responders?"
    a: "It can present cause hypotheses, observations, and mitigation actions."
    facts: [summary]
  - id: devops-agent-005
    q: "A responder needs to review the sequence of an AWS DevOps Agent incident investigation. Which part records the investigation steps?"
    a: "The investigation Timeline records its steps."
    facts: [summary]
  - id: devops-agent-006
    q: "An incident team expects an AWS DevOps Agent mitigation plan to change production automatically. What does the plan provide?"
    a: "It proposes incident fixes, checks to confirm recovery, and guidance for reverting changes."
    trap: true
    facts: [mitigation]
  - id: devops-agent-007
    q: "A monitoring system detects a production issue and should trigger an AWS DevOps Agent investigation. What can start the investigation?"
    a: "A connected ticketing tool or an incoming webhook can start an investigation."
    facts: [starts]
  - id: devops-agent-008
    q: "Why should responders check for investigation gaps before acting on an AWS DevOps Agent's analysis?"
    a: "The agent may not have accessed some accounts or repositories, so the evidence behind its analysis may be incomplete."
    facts: [gaps]
  - id: devops-agent-009
    q: "New evidence changes the likely cause during an AWS DevOps Agent investigation. How can an operator add it to the ongoing analysis?"
    a: "Use Chat with investigation to add evidence or redirect the analysis."
    facts: [chat]
  - id: devops-agent-010
    q: "Several alerts may describe the same production issue. How can AWS DevOps Agent keep a related incident with an active investigation?"
    a: "Incident triage can link the related incoming incident to the active investigation."
    facts: [correlation]
revised:
  - date: 2026-12-16
    note: "The incident workflow cards now test investigation findings, evidence, and mitigation."
    cards: [devops-agent-004, devops-agent-005, devops-agent-006, devops-agent-007, devops-agent-008, devops-agent-009, devops-agent-010]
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

### Remember

- Support escalation needs an eligible plan and `support:CreateCase` plus `support:DescribeCases`.
- Basic Support cannot open technical cases; Developer Support correspondence uses Support Center.

> **Trap:** Standing instructions are loaded at session startup; a skill depends on task relevance.
