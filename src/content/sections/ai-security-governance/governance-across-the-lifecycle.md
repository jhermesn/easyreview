---
title: Governance checkpoints across the AI lifecycle
level: foundational
order: 45
facts:
  - id: every-stage
    text: AWS recommends applying AI governance at every lifecycle stage, from inception and design through testing, deployment, operation and re-evaluation to retirement.
    source: https://aws.amazon.com/blogs/security/ai-lifecycle-risk-management-iso-iec-420012023-for-ai-governance/
  - id: decide-early
    text: The required level of explainability should be agreed with business stakeholders early in the project, before a model is chosen.
    source: https://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/mlops01-bp02.html
  - id: late-change
    text: Personal data used to tune a model cannot be deleted from it directly; removing it means retraining the model, which costs time and money.
    source: https://aws.amazon.com/blogs/security/securing-generative-ai-data-compliance-and-privacy-considerations/
  - id: inventory
    text: A central AI register records each asset's owner, business purpose, permissions and data access patterns.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/govern-architect-agentic-ai/what-needs-to-be-governed.html#agent-tool-and-mcp-registry-management
  - id: shutdown
    text: High-risk generative AI systems need a shutdown capability and a way to detect operation outside acceptable limits.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/prod-monitoring-security.html
  - id: legal-role
    text: Teams should consult their legal function to identify the regulations that apply to an AI use case in each location.
    source: https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/raiuc05-bp01.html
  - id: enterprise-risk
    text: AI risk reporting should pass through the existing enterprise risk committees and governance boards so that oversight does not split into isolated groups.
    source: https://aws.amazon.com/blogs/security/enabling-ai-adoption-at-scale-through-enterprise-risk-management-framework-part-2/
  - id: policy-review
    text: AWS guidance on ISO/IEC 42001 calls for reviewing AI policies at least once a year and after a major change to the AI system.
    source: https://aws.amazon.com/blogs/security/ai-lifecycle-risk-management-iso-iec-420012023-for-ai-governance/
  - id: caf-ai
    text: The AWS Cloud Adoption Framework has a version for AI, known as CAF-AI, that adds AI-specific guidance and capabilities to the general framework.
    source: https://aws.amazon.com/what-is/cloud-adoption-framework/
cards:
  - id: ai-security-governance-061
    q: At which stages of an AI initiative does governance apply?
    a: At all of them, from the first idea to retirement. Planning, building, launch and operation each need their own checks.
    facts: [every-stage]
  - id: ai-security-governance-062
    q: A company wants to launch its AI system now and add governance afterward. Why is this more costly than planning governance first?
    a: Early choices are hard to undo after launch. Removing personal data from a tuned model, for example, requires retraining, and records that were never kept cannot be produced.
    trap: true
    facts: [late-change, every-stage]
  - id: ai-security-governance-063
    q: The only governance review of an AI project takes place just before launch. What is the weakness of this approach?
    a: The review can mostly approve, delay or reject. Data use, autonomy and explainability are easier to change during planning.
    facts: [decide-early, every-stage, late-change]
  - id: ai-security-governance-064
    q: A committee discusses an AI system, but nobody has been named to stop it if it causes harm. What should governance establish?
    a: One named owner with authority to approve or halt the system, backed by a working shutdown procedure.
    facts: [inventory, shutdown]
  - id: ai-security-governance-065
    q: An executive asks which AI systems the company runs and what data each one uses. Which governance record should answer this?
    a: A central AI register with each system's owner, purpose, permissions and data access.
    facts: [inventory]
  - id: ai-security-governance-066
    q: The coordinator of an AI rollout is asked to decide how a law applies to one of the use cases. Who should make that call?
    a: The legal function. Coordinating delivery does not include the authority to interpret the law or grant exceptions.
    trap: true
    facts: [legal-role]
---
A governance structure says who decides. The lifecycle view says when they decide. Placing a checkpoint at every stage keeps choices cheap to change and leaves evidence behind as the project moves.

### How it works

1. Register the use case early, with an owner and the data it will use.
2. Set the risk class, the legal requirements and the explainability needs before design choices are fixed.
3. Build logging, access control and escalation into the system.
4. Hold a go or no-go decision before launch, made by someone with authority to stop it.
5. Monitor in production and report through the existing enterprise risk committees.
6. Review again when the system changes, and close down data and access at retirement.

| Stage | Question for governance |
|---|---|
| Planning | What is the risk class, who owns it and which rules apply? |
| Building | Are logging, access and escalation in place? |
| Launch | Does the evidence support release, and who can say no? |
| Operation | Are results within limits, and who acts when they are not? |
| Change or retirement | Does the earlier approval still hold? |

### Exam cues

- If the question says governance will be added later, think governance by design, because late fixes cost more and missing records stay missing.
- If the question says a committee exists but nobody can halt the system, think a named owner with authority, because discussion alone does not control risk.
- If the question says nobody knows which AI systems are running, think a central register, because unknown systems cannot be governed.

### Remember

- Governance runs from inception to retirement.
- Review AI policies at least yearly and after a major system change.
- Use existing risk committees for AI reporting.

> **Trap:** A review held only before launch comes too late to shape the design.

> **Trap:** Managing the rollout does not give someone authority over legal questions.
