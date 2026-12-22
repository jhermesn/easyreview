---
title: Classifying AI use case risks
level: foundational
order: 50
facts:
  - id: likelihood
    text: Harm likelihood estimates how probable a harmful event is when AI serves a particular use case.
    source: https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/raibr03-bp01.html
  - id: severity
    text: Harm severity considers the size of the impact and how difficult that impact would be to reverse.
    source: https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/raibr03-bp02.html
  - id: combined-rating
    text: An AI risk rating combines the likelihood and severity of each potential harmful event.
    source: https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/raibr03-bp03.html
  - id: proportional-controls
    text: AI application quality and approval standards should reflect the application's risk.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/govern-architect-agentic-ai/what-needs-to-be-governed.html#quality-control-and-approval-processes
  - id: evidence
    text: Release decisions with greater potential harm warrant stronger confidence in the evidence that performance requirements are met.
    source: https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/rairc04-bp03.html#implementation-considerations-42
  - id: risk-register
    text: A risk register records use cases, affected groups, harmful examples, likelihood, severity, ratings and proposed mitigations.
    source: https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/raibr03-bp04.html
  - id: reassess
    text: Risk register reviews should revise ratings when new evidence changes the estimated likelihood or severity of harm.
    source: https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/raibr03-bp04.html#implementation-considerations-23
  - id: residual
    text: An AI impact assessment should determine whether the risk remaining after mitigation is acceptable.
    source: https://aws.amazon.com/blogs/security/ai-lifecycle-risk-management-iso-iec-420012023-for-ai-governance/
  - id: legal-context
    text: Legal review of an AI use case should consider industry rules and where data collection, processing and decisions occur.
    source: https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/raiuc05-bp01.html#implementation-considerations-10
  - id: likelihood-factors
    text: Likelihood ratings should consider how often comparable systems have had similar problems and how strong the current safeguards are.
    source: https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/raibr03-bp03.html
  - id: severity-reach
    text: Severity ratings should cover direct harm to individuals, wider effects on communities and lasting damage to trust.
    source: https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/raibr03-bp03.html
  - id: reassess-triggers
    text: An AI impact assessment should define reassessment triggers, such as changes to the system, its operating environment or its context.
    source: https://aws.amazon.com/blogs/machine-learning/responsible-ai-governance-how-aws-positions-customers-to-align-with-iso-iec-420052025/
  - id: assessment-timing
    text: AWS guidance on ISO/IEC 42001 calls for AI impact assessments before a new AI function is deployed and at least yearly for existing systems.
    source: https://aws.amazon.com/blogs/security/ai-lifecycle-risk-management-iso-iec-420012023-for-ai-governance/
cards:
  - id: ai-security-governance-028
    q: An AI error is uncommon but could cause harm that is hard to reverse. Should its risk rating be low simply because it is rare?
    a: No. Assess severity as well as likelihood. Rare events can still have serious consequences.
    trap: true
    facts: [likelihood, severity, combined-rating]
  - id: ai-security-governance-029
    q: Two teams use the same AI model, one for internal suggestions and one for consequential customer decisions. Should both use the same approval requirements?
    a: Set requirements by use case risk. Greater potential harm calls for stronger controls and stronger release evidence.
    facts: [proportional-controls, evidence, severity]
  - id: ai-security-governance-030
    q: A team adds safeguards to an AI system and declares the risk assessment complete. What decision is still needed?
    a: Decide whether residual risk is acceptable. Residual risk is the risk left after safeguards reduce it.
    facts: [residual]
  - id: ai-security-governance-031
    q: An AI assistant expands to a new customer group, and incidents reveal more serious consequences than expected. What governance action fits?
    a: Reassess and update its risk register ratings. New evidence about likelihood or severity can change the classification.
    facts: [reassess, risk-register, severity]
  - id: ai-security-governance-032
    q: What record lets an organization compare AI harms and their planned mitigations across use cases?
    a: A risk register. It brings affected groups, likelihood, severity, ratings and mitigations into one maintained record.
    facts: [risk-register]
  - id: ai-security-governance-033
    q: A company moves an AI tool from a general office task into a regulated business process in another country. What should legal review examine?
    a: The new use case's industry and geographic requirements. The process and places where data and decisions are used shape the review.
    facts: [legal-context]
  - id: ai-security-governance-074
    q: An accurate AI pilot will be opened to a much wider audience with less human review, using the same model. Can it keep its risk class?
    a: Not without reassessment. A change in audience, autonomy or review changes the risk even when the model and its accuracy stay the same. Expansion waits for matching controls.
    trap: true
    facts: [reassess-triggers, likelihood-factors]
  - id: ai-security-governance-075
    q: When should an organization assess the risk of an AI system?
    a: Before launch, at least yearly afterward and whenever the system or its use changes. A complaint or audit finding means the assessment came too late.
    facts: [assessment-timing, reassess-triggers]
  - id: ai-security-governance-076
    q: Two AI systems make errors at the same rate. One acts automatically, and the other gives advice that a person checks. Which has the higher likelihood of harm?
    a: The one that acts automatically. Its errors take effect directly, while the person reviewing the advice is a safeguard.
    facts: [likelihood, likelihood-factors]
  - id: ai-security-governance-077
    q: Which factors help rate the severity of harm from an AI use case?
    a: How serious the harm is for people, how hard it is to reverse and how widely it spreads, including lasting loss of trust.
    facts: [severity, severity-reach]
---
AI risk classification connects potential harm to the scrutiny a use case needs. Assess each use case in context, then use the rating to guide controls, evidence and approval.

### How it works

1. Identify harmful outcomes and the people or groups they could affect.
2. Rate likelihood, meaning how probable an event is, and severity, meaning how serious and reversible its consequences are.
3. Combine those judgments into a risk rating. Apply consistent criteria across use cases.
4. Match controls and approval standards to risk. Require stronger evidence where a mistaken release decision could cause greater harm.
5. Keep a risk register, the maintained record of risks and mitigations. Assess residual risk, the risk left after mitigation, and decide whether it is acceptable.
6. Revisit the rating when use or evidence changes. Ask legal teams about the business process, industry and locations involved.

### Exam cues

- If the question says rare but irreversible harm, think severity alongside likelihood, because frequency alone cannot describe the risk.
- If the question says safeguards are installed, think residual risk, because mitigation still leaves an acceptance decision.
- If the question says a successful pilot is being widened, think reassessment, because good accuracy says nothing about the new exposure.
- If the question says a new process or country, think renewed legal review, because obligations depend on the use case and geographic context.

### Remember

- Risk combines likelihood and severity.
- Greater potential harm warrants stronger release evidence.
- Risk register entries and ratings need maintenance.
- Assess before launch, at least yearly and on every relevant change.

> **Trap:** Using the same model does not establish the same application risk. Judge the harm in each use case.

> **Trap:** Adding controls does not prove that the remaining risk is acceptable.
