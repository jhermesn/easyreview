---
title: Build, buy or partner
level: foundational
order: 30
facts:
  - id: factors
    text: AI sourcing decisions should consider funding, delivery time, team capabilities, supplier proposals and regulatory obligations.
    source: https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01-domain2.html
  - id: managed
    text: AWS recommends using the most managed service that can meet a workload's requirements.
    source: https://docs.aws.amazon.com/decision-guides/latest/generative-ai-on-aws-how-to-choose/guide.html
  - id: control
    text: Amazon SageMaker AI supports models and customization needs that go beyond the capabilities available in Amazon Bedrock.
    source: https://docs.aws.amazon.com/decision-guides/latest/generative-ai-on-aws-how-to-choose/guide.html
  - id: partner
    text: AWS Partners offer specialist help with AI use cases, model adaptation and evaluation.
    source: https://aws.amazon.com/blogs/machine-learning/beyond-pilots-a-proven-framework-for-scaling-ai-to-production/
  - id: marketplace
    text: Buying a partner's generative AI solution through AWS Marketplace places that spending on the customer's AWS bill.
    source: https://docs.aws.amazon.com/decision-guides/latest/generative-ai-on-aws-how-to-choose/guide.html
  - id: supplier-review
    text: A partner solution needs review of its service commitments, data handling and security before it receives production traffic.
    source: https://docs.aws.amazon.com/decision-guides/latest/generative-ai-on-aws-how-to-choose/guide.html
  - id: rights
    text: AI feasibility reviews should check whether the proposed approach complies with data rules and intellectual property rights.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/dev-architecting.html#dev-architecting-feasibility
  - id: evidence
    text: Model selection should use evaluation tasks and measures relevant to the organization's own business needs.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-enterprise-ready-gen-ai-platform/model.html#objectives-of-custom-model-evaluation.cf6c6e06-7c6d-5670-9017-c45e4a156191
  - id: portability
    text: Separating model access from application logic through an AI gateway makes it easier to switch models without rewriting the application.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/preprod-architecting.html#preprod-architecting-monoliths
  - id: contract
    text: AWS Marketplace purchases are governed by buyer-seller agreements that can include negotiated terms in private offers.
    source: https://docs.aws.amazon.com/marketplace/latest/buyerguide/contract-structure.html
  - id: differentiator
    text: A common guideline is to build a capability that sets the business apart and to buy the ones that do not.
    source: https://aws.amazon.com/blogs/enterprise-strategy/revisiting-buy-vs-build-drawing-the-line/
  - id: boundary-moves
    text: The line between building and buying shifts over time because a distinctive capability can later become common.
    source: https://aws.amazon.com/blogs/enterprise-strategy/revisiting-buy-vs-build-drawing-the-line/
cards:
  - id: ai-strategy-013
    q: A business needs a standard AI capability soon and has little capacity to operate a custom solution. Which sourcing direction should it assess first?
    a: A purchased or managed option that meets its requirements. Timeline and operating skills matter to the decision.
    facts: [factors, managed]
  - id: ai-strategy-014
    q: A team wants to build a custom AI model mainly because it can. A managed service already meets the requirements. What should the sponsor prefer?
    a: The managed service. Extra control needs a workload requirement to justify the added responsibility.
    trap: true
    facts: [managed, control]
  - id: ai-strategy-015
    q: An AI proposal fits the budget, but the team lacks evaluation expertise. Which sourcing option can address the gap?
    a: A specialist partner. Partner expertise can support evaluation while the business assesses its own delivery capabilities.
    facts: [partner, factors]
  - id: ai-strategy-016
    q: A vendor's AI demonstration looks impressive, but its examples differ from the buyer's work. What evidence should the buyer request?
    a: Evaluation on business-relevant tasks. A demonstration on unrelated examples does not establish fit.
    trap: true
    facts: [evidence]
  - id: ai-strategy-017
    q: A manager assumes that buying an AI solution through AWS Marketplace removes the need to review the supplier. Is that sufficient?
    a: No. Review service commitments, data handling and security. Consolidated billing does not replace supplier assessment.
    trap: true
    facts: [marketplace, supplier-review]
  - id: ai-strategy-018
    q: An AI vendor proposal is fast and inexpensive but leaves permission to use business data unclear. What should procurement resolve?
    a: Data-use and intellectual property compliance. Price and speed do not establish permission to use the data.
    facts: [factors, rights]
  - id: ai-strategy-063
    q: A logistics company holds unique delivery data that shapes its main advantage. It also needs an ordinary meeting-notes tool. How should it source each one?
    a: "Build on the unique data and buy the meeting-notes tool.\nOwn what sets the business apart. A standard product covers the rest sooner."
    facts: [differentiator]
  - id: ai-strategy-064
    q: A company outsourced an AI capability two years ago and has since trained its own specialists. Should the original sourcing choice stand?
    a: Only after a new review. The line between build and buy moves as skills, products and the market change.
    trap: true
    facts: [boundary-moves, factors]
  - id: ai-strategy-065
    q: A valuable AI use case is ready, but the company has no machine learning staff. Should it cancel the project?
    a: "No. Look at buying a product or working with a partner.\nMissing skills change who delivers the work, not whether the work is worth doing."
    trap: true
    facts: [partner, factors]
---
Build, buy and partner describe who delivers an AI capability. Compare them against the same business requirements. A team can build a distinctive application using managed services and specialist help.

### How it works

1. Record the budget, deadline, required skills and regulatory constraints.
2. Compare proposals using the organization's own tasks and success measures.
3. Select the most managed option that meets the requirements. A managed service transfers more operating work to the provider.
4. Resolve supplier commitments, data handling and rights before production use. Review the applicable buyer-seller agreement and its exit terms, meaning how the relationship can end.
5. Review the choice again as internal skills and available products change.
6. Assess portability, meaning the ability to move the application to another model or provider. A shared model access layer, called an AI gateway, can reduce application changes when switching models.

| Choice | Fits when | What to assess | Main question |
|---|---|---|---|
| Build | The capability sets the business apart | Team skills and required control | Can the team deliver and operate it? |
| Buy | The capability is standard and needed soon | Existing capability and supplier commitments | Does the offering meet the requirements on time? |
| Partner | The case is good but skills are missing | Specialist experience | Can outside expertise close a delivery gap? |

Amazon Bedrock provides a managed starting point for using available models. Amazon SageMaker AI supports needs that require more model control or customization. Building a business application does not automatically require building a model.

### Exam cues

- If the question says short deadline and limited operating skills, think managed options first, because delivery capability constrains the choice.
- If the question says own data or logic is the advantage, think build, because the business should control what sets it apart.
- If the question says missing skills, think buy or partner, because a skills gap does not cancel a valuable use case.
- If the question says a supplier demonstration uses unrelated examples, think business-specific evaluation, because fit depends on the intended tasks.
- If the question says Marketplace purchase, think buying channel, because supplier review still applies.

### Remember

- Compare the budget, timeline, skills and regulatory requirements together.
- Buying first is a quick way to learn. Build later where the capability proves distinctive.
- Data rights need review before business data is used.

> **Trap:** A low proposal price can hide a poor fit. Compare the proposed solution with the business requirements and the team's ability to run it.
