---
title: A governed AI assistant for customers
level: foundational
order: 8
facts:
  - id: kb
    text: Amazon Bedrock Knowledge Bases brings proprietary information into generative AI applications with RAG, without retraining the model.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html#knowledge-base
  - id: citations
    text: Knowledge Bases can include citations in the generated response, so readers can check the original source and its accuracy.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html#knowledge-base
  - id: knowledge-maintenance
    text: Production maintenance includes refreshing the knowledge sources used to ground generated answers.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/prod-monitoring-maintenance.html#prod-monitoring-maintenance-scaling
  - id: quality-signals
    text: Production AI quality monitoring should track relevance, false or misleading answers and unfair outputs.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/prod-monitoring-performance.html
  - id: alerts-response
    text: Monitoring alerts should reach the relevant stakeholders with an action and a documented investigation and response procedure.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/prod-monitoring-performance.html
  - id: rollback
    text: A limited production rollout should return to the previous stable version when a critical monitored measure deteriorates.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/prod-monitoring-advanced-operations.html#prod-monitoring-advanced-operations-deployment
  - id: incident-plan
    text: Production AI needs incident procedures written for model failures, security breaches and harmful outputs.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/prod-monitoring-security.html
  - id: guardrails
    text: Amazon Bedrock Guardrails applies configurable safeguards to user inputs and model responses, consistently across foundation models, to filter undesirable content and protect sensitive information.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html#guardrails
  - id: sensitive
    text: Sensitive information filters block or mask personally identifiable information (PII), such as SSNs, birth dates and addresses, and can also match custom regular expressions.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html#guardrails
  - id: grounding
    text: Contextual grounding checks detect hallucinations by flagging responses that aren't grounded in the reference source or aren't relevant to the user's query, for example in RAG and summarization applications.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-contextual-grounding-check.html
  - id: bedrock-training
    text: AWS and third-party model providers do not use Amazon Bedrock inputs or outputs to train Amazon or third-party models.
    source: https://aws.amazon.com/bedrock/faqs/
  - id: consequential-review
    text: Human review belongs at points where AI quality is difficult to judge or mistakes could have significant consequences.
    source: https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/raiuc04-bp02.html
  - id: escalation-triggers
    text: Cases with high stakes or low confidence should be routed from an AI agent to a human for judgment.
    source: https://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentops01-bp02.html#implementation-guidance
  - id: authority
    text: Human oversight workflows should specify escalation authority and retain the reasons and outcomes of review decisions.
    source: https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/raimon01-bp05.html
  - id: gate
    text: Production approval should depend on objective criteria defined before the release decision.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/preprod-advancing.html
  - id: owner
    text: Launch includes a responsibility table and defined operational roles for AI services.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-gen-ai-maturity-model/level-3.html
  - id: governance
    text: Launch requires governance approvals and documented risk assessments.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-gen-ai-maturity-model/level-3.html
  - id: feedback
    text: Preproduction feedback processes turn user-reported failures into test cases and evaluate
      fixes before release.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/preprod-hardening.html
  - id: consumption
    text: Amazon Bedrock text model pricing can charge separately for input and output tokens.
    source: https://aws.amazon.com/bedrock/pricing/
  - id: budgets
    text: AWS Budgets can notify recipients when actual or forecast spending crosses a chosen threshold.
    source: https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-best-practices.html#budgets-best-practices-alerts
  - id: baseline
    text: Measuring current performance before introducing AI provides a starting point for evaluating later changes.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-accelerate-software-dev-lifecycle-gen-ai/measuring-success.html
  - id: traceability
    text: Production AI evaluation should connect each technical measure to a business result.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/prod-value.html#prod-value-success
diagrams:
  - id: governed-ai-assistant
    title: A customer assistant answers from approved documents, hands hard cases to people and reports to its owners
    facts: [kb, citations, knowledge-maintenance, quality-signals, alerts-response, rollback, incident-plan, guardrails, sensitive, grounding, bedrock-training, consequential-review, escalation-triggers, authority, gate, owner, governance, consumption, budgets, baseline, traceability]
    width: 1240
    height: 720
    groups:
      - { label: AWS account, x: 210, y: 20, w: 1010, h: 460, tone: neutral, icon: group-aws-account }
      - { label: Business teams, x: 210, y: 500, w: 1010, h: 200, tone: neutral, icon: cat-business-applications }
    nodes:
      - { id: customer, label: Customer, sub: asks a question, x: 20, y: 220, w: 150, h: 86, tone: user, icon: res-users }
      - { id: app, label: Assistant, sub: support website, x: 250, y: 220, w: 160, h: 86, tone: compute, icon: res-generic-application }
      - { id: guard, label: Guardrail, sub: checks both directions, x: 500, y: 70, w: 180, h: 86, tone: security, icon: bedrock }
      - { id: model, label: Foundation model, sub: Amazon Bedrock, x: 500, y: 220, w: 180, h: 86, tone: integration, icon: bedrock, info: "Charged by input and output tokens. The provider does not train on the prompts or answers." }
      - { id: kb, label: Knowledge base, sub: finds passages, x: 790, y: 220, w: 180, h: 86, tone: database, icon: bedrock }
      - { id: docs, label: Approved documents, sub: Amazon S3, x: 1030, y: 220, w: 170, h: 86, tone: storage, icon: simple-storage-service }
      - { id: watch, label: Monitoring, sub: quality and alerts, x: 500, y: 370, w: 180, h: 86, tone: mgmt, icon: cloudwatch }
      - { id: budget, label: AWS Budgets, sub: spending alerts, x: 790, y: 370, w: 180, h: 86, tone: mgmt, icon: budgets }
      - { id: agent, label: Support agent, sub: decides hard cases, x: 250, y: 570, w: 160, h: 86, tone: user, icon: res-users }
      - { id: owner, label: Product owner, sub: KPIs and response, x: 500, y: 570, w: 180, h: 86, tone: user, icon: res-users }
      - { id: steward, label: Document owner, sub: keeps content current, x: 1030, y: 570, w: 170, h: 86, tone: user, icon: res-users }
      - { id: board, label: Governance group, sub: approves the launch, x: 790, y: 570, w: 180, h: 86, tone: user, icon: res-users }
    edges:
      - { from: board, to: owner, step: 1 }
      - { from: steward, to: docs, step: 2 }
      - { from: docs, to: kb, step: 2 }
      - { from: customer, to: app, step: 3 }
      - { from: app, to: model, step: 5 }
      - { from: kb, to: model, step: 5 }
      - { from: guard, to: model, step: 4 }
      - { from: app, to: agent, step: 6 }
      - { from: model, to: watch, step: 7 }
      - { from: model, to: budget, step: 7 }
      - { from: watch, to: owner, step: 8, dashed: true }
    steps:
      - "The governance group approves the launch against criteria set in advance. A product owner is named and the baseline is recorded."
      - "Each document owner keeps the approved documents current, and the knowledge base is refreshed from them."
      - "A customer asks a question on the support website."
      - "The guardrail screens the question. Later it also checks the answer for harmful content, personal data and claims the documents do not support."
      - "The knowledge base finds the relevant passages, and the model answers from them with citations."
      - "Cases with high stakes or low confidence go to a support agent, who decides and records the reason."
      - "Monitoring follows answer quality, and AWS Budgets follows spending."
      - "When a measure crosses its limit, the owner is alerted, follows the response procedure and can return to the previous version."
cards:
  - id: reference-architectures-336
    q: "A customer assistant must answer from company policies that change every month. Which part of the design keeps its answers current, and who is responsible?"
    a: "The **knowledge base**, refreshed from approved documents. A named document owner keeps the documents current; the model itself is not retrained."
    facts: [kb, knowledge-maintenance]
  - id: reference-architectures-337
    q: "An AI assistant answers from the right documents, but customers cannot verify what it says. What should the design add?"
    a: "**Citations** that point to the source passages. They let a reader check the original document."
    facts: [citations]
  - id: reference-architectures-338
    q: "In a customer assistant, which safeguard is automatic and which depends on people?"
    a: "A **guardrail** automatically filters harmful content, personal data and unsupported claims. **Human review** decides the cases with high stakes or low confidence."
    facts: [guardrails, sensitive, grounding, escalation-triggers]
  - id: reference-architectures-339
    q: "An assistant already has a guardrail. Can it now decide disputed refunds without a person?"
    a: "No. A guardrail filters content; it does not judge a decision with serious consequences. Send those cases to a person who has the authority to decide."
    trap: true
    facts: [guardrails, consequential-review, authority]
  - id: reference-architectures-342
    q: "Who should approve an AI assistant for launch, and against what?"
    a: "The governance group, against **objective criteria defined before** the decision, with documented risks and named owners."
    facts: [gate, governance, owner]
  - id: reference-architectures-343
    q: "An assistant handles far more conversations than last quarter. Does that prove business value?"
    a: "No. Volume shows activity. Compare a business measure, such as resolution time, with the **baseline recorded before launch**."
    trap: true
    facts: [baseline, traceability]
  - id: reference-architectures-344
    q: "The answer quality of a live assistant drops below its limit after a new version is released. What should happen?"
    a: "Alert the owner, follow the documented response and **return to the previous stable version** while the cause is investigated."
    facts: [alerts-response, rollback, quality-signals]
  - id: reference-architectures-345
    q: "Use of an AI assistant is growing, and finance wants a warning before the bill is too high. What fits?"
    a: "**AWS Budgets** alerts on actual or forecast spending. The Amazon Bedrock text model bill follows the input and output tokens."
    facts: [budgets, consumption]
---
Business questions about generative AI often describe one assistant and ask what is missing: current information, a safeguard, a person, an owner or a measure. This design puts all of them in one picture.

### How it works

1. Before launch, a governance group approves the assistant against agreed criteria, and an owner and a baseline are set.
2. The assistant answers from approved documents through a knowledge base, with citations.
3. A guardrail screens the questions and the answers.
4. People decide the cases with high stakes or low confidence.
5. Monitoring and budget alerts reach the owner, who can return to the previous version.

| The problem | The part that solves it |
|---|---|
| Answers are out of date | Document owner and a refreshed knowledge base |
| Harmful content or personal data in answers | Guardrail |
| A mistake would seriously affect someone | Human review |
| Nobody responds when quality falls | Product owner with a response procedure |
| Value cannot be shown | Baseline and a business KPI |
| Spending grows unnoticed | AWS Budgets alerts |

### Exam cues

- If the question says answers use old policies, think knowledge base and document owner, because the model does not need retraining.
- If the question says a decision affects a person seriously, think human review, because a content filter does not judge the decision.
- If the question says quality fell after a release, think return to the previous version, because it contains the damage while the cause is found.
- If the question says the pilot is ready and nobody can approve it, think governance group and criteria set in advance.

### Remember

- Documents, safeguards, people, owners and measures are all part of the solution.
- Record the baseline before launch.
- User-reported failures become test cases before the next release.

> **Trap:** A better model does not replace an owner, a human decision or a current document. Find the missing part first.
