---
title: Trade-offs and governance by design
level: foundational
order: 50
facts:
  - id: early-design
    text: Responsible AI practices should cover design through operation, with particular attention to resolving issues during design.
    source: https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/design-principles.html
  - id: narrow-scope
    text: A smaller use case can retain meaningful business value while reducing complexity and risk exposure.
    source: https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/raibr04-bp01.html
  - id: stakeholder-benefits
    text: Benefit assessment should identify helpful outcomes for each affected stakeholder type and assess their impact and likelihood.
    source: https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/raibr01-bp01.html
  - id: explicit-tradeoffs
    text: Criteria for balancing AI benefits and risks should reflect organizational policy and stakeholder needs.
    source: https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/raibr04-bp02.html
  - id: criteria
    text: Expected benefits and potential harms should become measurable pass-or-fail release questions that identify who is affected by failure.
    source: https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/rairc01-bp01.html
  - id: before-build
    text: AI performance targets should be set before construction and used to decide whether release is acceptable.
    source: https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/rairc04-bp01.html
  - id: competing-thresholds
    text: Competing release thresholds should be reconsidered against use case priorities, with the decision and reasoning documented.
    source: https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/rairc04-bp02.html
  - id: mitigation-design
    text: Harm mitigation can be implemented through system features, guidance to stakeholders or both.
    source: https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/raibr04-bp03.html
  - id: find-conflicts
    text: Trade-off analysis reviews objectives, benefits and risks across the responsible AI dimensions to find conflicts, then ranks them for the use case.
    source: https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/raibr04-bp02.html
  - id: necessary-data
    text: Data policies should limit an AI system to the information its specific function needs.
    source: https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/responsible-ai.html#privacy-and-security
  - id: safeguard-cost
    text: The cost of human review should be compared with its benefit, directing reviewers to the cases where they add most value.
    source: https://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/mlperf06-bp01.html
  - id: legal-limits
    text: Approving an AI use case should include working out, with legal counsel, which legal and industry rules apply in each location.
    source: https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/raiuc05-bp01.html
cards:
  - id: responsible-ai-028
    q: A broad AI assistant creates risks the team cannot manage, but a limited domain would still deliver value. Which scope decision fits?
    a: Narrow the use case to that domain. A smaller scope can retain business value while reducing risk and complexity.
    facts: [narrow-scope]
  - id: responsible-ai-030
    q: A team wants to choose AI acceptance thresholds after seeing its completed system's results. When should those targets be established?
    a: Before building. Advance targets provide a clear basis for judging whether release is acceptable.
    trap: true
    facts: [before-build]
  - id: responsible-ai-031
    q: Stricter privacy limits make an AI project's original accuracy target harder to meet. How should the team handle the conflict?
    a: Reconsider the competing thresholds using use case priorities and document the rationale. Trade-offs need an explicit decision.
    facts: [competing-thresholds, explicit-tradeoffs]
  - id: responsible-ai-032
    q: An AI proposal describes benefits for the buyer but gives no account of other affected people. What should its release assessment add?
    a: Benefits by stakeholder and the people affected by each failed release criterion. This makes the distribution of value and harm visible.
    facts: [stakeholder-benefits, criteria]
  - id: responsible-ai-033
    q: Which two broad implementation routes can an AI team use for a proposed harm mitigation?
    a: Build protection into the system and provide guidance to affected stakeholders. Some mitigations use both routes.
    facts: [mitigation-design]
  - id: responsible-ai-059
    q: Two responsible AI principles conflict in one AI project. Does one of them always win?
    a: No. Name the two principles and let the use case decide. A legal duty or a safety limit in that context cannot be traded away; where stakes are low, neither may be fixed.
    trap: true
    facts: [find-conflicts, explicit-tradeoffs, legal-limits]
  - id: responsible-ai-060
    q: More personal data would improve an AI service's personalization but increase privacy exposure. Which approach balances the two?
    a: Data minimization. Use only the information the feature needs, and justify each addition by its benefit.
    facts: [necessary-data, find-conflicts]
  - id: responsible-ai-061
    q: Human review and output checks make an AI service slower and more expensive. How should the business decide how much to keep?
    a: By risk. Keep strong safeguards where errors do serious harm and lighter ones where they do not. Look for a mitigation that keeps both goals before giving one up.
    facts: [safeguard-cost, mitigation-design, find-conflicts]
---
Governance by design turns business goals and responsible AI concerns into decisions before construction starts. Set clear release criteria, meaning measurable conditions the system must satisfy before launch, and identify who benefits or bears harm.

### How it works

1. Describe the intended benefit for each stakeholder, meaning a person or group affected by the system.
2. Translate expected benefits and potential harms into measurable release questions. Record who is affected if each condition fails.
3. Set performance targets before building. Plan safeguards as part of design.
4. Weigh competing objectives against policy and stakeholder needs. Document threshold choices and their reasons.
5. Choose a scope and design that can satisfy the release criteria. Keep release on hold while required conditions remain unmet.

| Decision | When it fits |
|---|---|
| Add a mitigation | An explanation, a review step or less data can keep both goals |
| Narrow the use case | A smaller domain retains value with less risk |
| Adjust the design or thresholds | Objectives conflict and need an explicit, documented decision |
| Hold release | The system has not satisfied required release criteria |

### Exam cues

- If the question says valuable but too broad to manage safely, think narrower scope, because useful benefits can survive a reduction in complexity.
- If the question says personalization against privacy, think data minimization, because the system should use only what its function needs.
- If the question says choose targets after testing, think targets before construction, because release needs an agreed basis for judgment.
- If the question says privacy and accuracy requirements conflict, think documented trade-offs, because each threshold affects other objectives.
- If the question says only the buyer's benefits are counted, think stakeholder assessment, because affected groups also bear the consequences of failed criteria.

### Remember

- Set targets before building.
- Make harms and benefits testable.
- Name the conflict, look for a mitigation, then document the trade-off and affected stakeholders.

> **Trap:** Strong business results do not satisfy a failed harm-prevention criterion. Address the failure before release.

> **Trap:** Reducing scope can preserve useful value. A broad launch is not the only way to serve the business goal.
