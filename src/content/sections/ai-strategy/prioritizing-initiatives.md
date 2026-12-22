---
title: Prioritizing AI initiatives
level: foundational
order: 40
facts:
  - id: criteria
    text: AI initiative priorities should reflect business value, feasibility, sustainability and fit with business strategy.
    source: https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01-domain2.html
  - id: feasible
    text: An AI proof of concept should test data readiness and delivery feasibility before further investment.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/dev-architecting.html
  - id: portfolio
    text: An AI investment portfolio can balance early returns with longer initiatives and more uncertain transformative experiments.
    source: https://aws.amazon.com/blogs/machine-learning/beyond-pilots-a-proven-framework-for-scaling-ai-to-production/
  - id: thresholds
    text: AI experiments should establish acceptable quality, response time and cost thresholds in advance.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/dev-architecting.html#dev-architecting-risk
  - id: decision
    text: Moving an AI proof of concept forward calls for evidence of business value, technical viability, a positive return and continued strategic fit.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/dev-advancing.html#dev-advancing-decision
  - id: stop
    text: A proof of concept that misses its agreed thresholds should change direction or end to avoid further wasted effort.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/dev-architecting.html#dev-architecting-risk
  - id: investment
    text: AI investment levels should take account of industry maturity and competitive conditions.
    source: https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01-domain2.html
  - id: sustainable
    text: Sustaining an AI initiative requires resources for integration, staff training and continued operation beyond its initial development.
    source: https://aws.amazon.com/blogs/machine-learning/beyond-pilots-a-proven-framework-for-scaling-ai-to-production/
  - id: representative
    text: A useful proof of concept plans its path to deployment and is tried in real working conditions.
    source: https://aws.amazon.com/blogs/enterprise-strategy/generative-ai-getting-proofs-of-concept-to-production/
  - id: park
    text: A workflow that depends on untrusted data or deep system changes is better left for a later phase.
    source: https://aws.amazon.com/smart-business/resources-for-smb/ai-for-business/
cards:
  - id: ai-strategy-019
    q: Two AI ideas promise equal revenue. One lacks usable data and delivery skills. Should expected revenue alone determine priority?
    a: No. Assess feasibility alongside value. Missing data and skills can prevent the promised outcome.
    trap: true
    facts: [criteria, feasible]
  - id: ai-strategy-021
    q: A department funds only AI ideas with immediate returns. How should it reconsider its portfolio?
    a: Balance early returns with longer strategic initiatives. A portfolio can support learning and future value as well as quick results.
    facts: [portfolio]
  - id: ai-strategy-022
    q: An AI proof of concept achieves its original target, but the business has changed strategy. Should the team scale it automatically?
    a: No. Recheck strategic relevance before advancing. Meeting an old target does not establish current business value.
    trap: true
    facts: [decision]
  - id: ai-strategy-023
    q: A business can fund an AI demonstration but has no budget for training or ongoing operation. Which prioritization concern is unresolved?
    a: Sustainability. The initiative needs resources to deliver value after development ends.
    facts: [criteria, sustainable]
  - id: ai-strategy-024
    q: A board copies another industry's AI investment level without examining its own market. What should it assess before setting the budget?
    a: Its industry's maturity and competitive conditions. Investment decisions need the relevant business context.
    facts: [investment]
  - id: ai-strategy-072
    q: A team can pilot AI on a tidy sample that no other department resembles, or on a typical process with real data. The goal is to expand later. Which pilot teaches more?
    a: "The typical process. A pilot in real conditions shows whether later uses will work.\nA tidy sample makes an easy demonstration, but its lessons may not transfer."
    trap: true
    facts: [representative]
  - id: ai-strategy-073
    q: An AI idea has clear value, but the records it needs are full of errors. Should the business cancel it or start anyway?
    a: "Neither. Pause it, repair the data and assess it again.\nPoor data is a feasibility gap that may be fixable."
    facts: [park, feasible]
---
Prioritization decides which AI work deserves resources and when. Compare expected value with the evidence that the organization can deliver and sustain it.

### How it works

1. Rank proposals by business value, feasibility, sustainability and strategic fit.
2. Test data access and delivery capability through a proof of concept, a limited experiment to test the proposal. Choose a pilot that resembles the later uses.
3. Set quality, cost and response-time thresholds before testing.
4. Review the evidence before committing more resources. Reassess investment against industry maturity and competition.

Keep both quick wins and larger bets in the portfolio. Sustainability includes the ability to fund training, integration and continued operation.

### Exam cues

- If the question says high value but no usable data, think test feasibility, because a promise cannot substitute for readiness.
- If the question says data not ready, think pause and repair, because the idea may still be valuable.
- If the question says first pilot for a wider rollout, think representative process, because its lessons must transfer.
- If the question says continue because much has been spent, think agreed thresholds, because past spending does not establish future value.
- If the question says successful pilot with changed priorities, think reassess strategic fit, because scaling needs current justification.

### Remember

- Define decision criteria before the pilot.
- Test in real working conditions.
- Funding development alone does not sustain the service.

> **Trap:** A quick win is one part of a portfolio. Rejecting every longer initiative can exclude strategic opportunities.
